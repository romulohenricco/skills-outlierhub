#!/usr/bin/env node

/**
 * Meta Pixel MCP Server
 *
 * Provides pixel management and CAPI (Conversions API) operations:
 *   - get_pixel_info: Pixel configuration and status
 *   - get_pixel_stats: Event statistics over time
 *   - send_event: Send server-side events via CAPI
 *   - test_event: Test events with test_event_code
 *   - get_emq_score: Event Match Quality score
 *
 * Env vars: META_ACCESS_TOKEN, META_PIXEL_ID (optional), META_API_VERSION (optional)
 */

import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';

// Meta retires each version about a year after release. Set META_API_VERSION (e.g. v27.0) to change it.
const API_VERSION = /^v\d+\.\d+$/.test(process.env.META_API_VERSION || '') ? process.env.META_API_VERSION : 'v26.0';
const API_BASE = `https://graph.facebook.com/${API_VERSION}`;
const ACCESS_TOKEN = process.env.META_ACCESS_TOKEN;
const DEFAULT_PIXEL_ID = process.env.META_PIXEL_ID || '';

if (!ACCESS_TOKEN) {
  console.error('Error: META_ACCESS_TOKEN is required.');
  process.exit(1);
}

// Meta repeats the access token in some errors and in paging links: it must never reach the chat
const hide = (text) => [ACCESS_TOKEN, encodeURIComponent(ACCESS_TOKEN)].reduce((t, secret) => t.split(secret).join('[token]'), text);

// IDs come from the chat. In the address, "123?method=post" would change the call
function graphUrl(path) {
  if (!/^(\/[A-Za-z0-9_]+){1,2}$/.test(path)) throw new Error(`Invalid ID in "${path}": use only letters, numbers and "_".`);
  const url = new URL(`${API_BASE}${path}`);
  url.searchParams.set('access_token', ACCESS_TOKEN);
  return url;
}

async function metaApi(path, params = {}) {
  const url = graphUrl(path);
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== null) url.searchParams.set(k, String(v));
  }

  const res = await fetch(url.toString());
  if (!res.ok) {
    const text = await res.text();
    throw new Error(hide(`Meta API error (${res.status}): ${text}`));
  }
  return JSON.parse(hide(await res.text()));
}

async function metaApiPost(path, body) {
  const url = graphUrl(path);

  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(body)) {
    if (value === undefined || value === null) continue;
    params.set(key, typeof value === 'object' ? JSON.stringify(value) : String(value));
  }

  const res = await fetch(url.toString(), {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: params.toString(),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(hide(`Meta API POST error (${res.status}): ${text}`));
  }
  return JSON.parse(hide(await res.text()));
}

// ── MCP Server Setup ────────────────────────────────────────────────────────

const server = new McpServer({
  name: 'meta-pixel',
  version: '1.0.0',
});

// ── Tool: get_pixel_info ────────────────────────────────────────────────────

server.tool(
  'get_pixel_info',
  'Get pixel configuration, status, and metadata',
  {
    pixel_id: z.string().optional().describe('Pixel ID (uses default from env if omitted)'),
  },
  async ({ pixel_id }) => {
    const pid = pixel_id || DEFAULT_PIXEL_ID;
    if (!pid) {
      return { content: [{ type: 'text', text: 'Error: No pixel_id provided and META_PIXEL_ID not set.' }] };
    }

    const data = await metaApi(`/${pid}`, {
      fields: 'name,id,is_unavailable,creation_time,last_fired_time,owner_business,data_use_setting,first_party_cookie_status',
    });

    return {
      content: [{ type: 'text', text: JSON.stringify(data, null, 2) }],
    };
  }
);

// ── Tool: get_pixel_stats ───────────────────────────────────────────────────

server.tool(
  'get_pixel_stats',
  'Get how many times each event fired. Meta returns at most the last 7 days, hour by hour',
  {
    pixel_id: z.string().optional().describe('Pixel ID'),
    period: z.enum(['last_hour', 'last_24h', 'last_7d']).optional().describe('Time period (default: last_7d)'),
  },
  async ({ pixel_id, period = 'last_7d' }) => {
    const pid = pixel_id || DEFAULT_PIXEL_ID;
    if (!pid) {
      return { content: [{ type: 'text', text: 'Error: No pixel_id provided.' }] };
    }

    const seconds = { last_hour: 3600, last_24h: 86400, last_7d: 604800 }[period];
    const end = Math.floor(Date.now() / 1000);
    const hours = [];
    for (let page = 0, after; page < 20; page++) {
      const res = await metaApi(`/${pid}/stats`, { aggregation: 'event', start_time: end - seconds, end_time: end, after });
      hours.push(...(res.data || []));
      after = res.paging?.next ? res.paging.cursors?.after : undefined;
      if (!after) break;
    }

    // One item per hour: { start_time, data: [{ value: event name, count }] }. In any other format, the rows go out as they came
    const fires = hours.flatMap((hour) => hour.data || []);
    const readable = fires.every((e) => e.value !== undefined && e.count !== undefined);
    const totals = new Map();
    if (readable) for (const e of fires) totals.set(e.value, (totals.get(e.value) || 0) + Number(e.count));

    return {
      content: [{
        type: 'text',
        text: JSON.stringify({
          pixel_id: pid,
          period,
          ...(readable ? { total_by_event: Object.fromEntries(totals) } : {}),
          ...(fires.length === 0 ? { note: 'Meta returned no event for this period.' } : {}),
          ...(readable && period === 'last_7d' ? {} : { hours }),
        }, null, 2),
      }],
    };
  }
);

// ── Tool: send_event ────────────────────────────────────────────────────────

server.tool(
  'send_event',
  'Send a server-side event via Conversions API (CAPI)',
  {
    pixel_id: z.string().optional().describe('Pixel ID'),
    event_name: z.string().describe('Event name (Purchase, Lead, ViewContent, AddToCart, etc.)'),
    event_time: z.number().optional().describe('Unix timestamp (default: now)'),
    event_id: z.string().describe('Unique event ID for deduplication with browser events'),
    event_source_url: z.string().min(1).describe('URL where the event occurred. Meta requires it for website events'),
    user_data: z.object({
      em: z.string().optional().describe('Hashed email (SHA-256 lowercase)'),
      ph: z.string().optional().describe('Hashed phone (SHA-256, E.164 format)'),
      fn: z.string().optional().describe('Hashed first name (SHA-256 lowercase)'),
      ln: z.string().optional().describe('Hashed last name (SHA-256 lowercase)'),
      client_ip_address: z.string().optional().describe('Client IP address'),
      client_user_agent: z.string().min(1).describe('Client user agent. Meta requires it for website events'),
      external_id: z.string().optional().describe('External user ID'),
      fbp: z.string().optional().describe('Facebook browser pixel cookie (_fbp)'),
      fbc: z.string().optional().describe('Facebook click ID cookie (_fbc)'),
    }).describe('User data for matching'),
    custom_data: z.object({
      currency: z.string().optional().describe('Currency code (BRL, USD)'),
      value: z.number().optional().describe('Event value'),
      content_ids: z.array(z.string()).optional().describe('Product IDs'),
      content_type: z.string().optional().describe('Content type (product, product_group)'),
      order_id: z.string().optional().describe('Order ID'),
      content_name: z.string().optional().describe('Content name'),
    }).optional().describe('Custom event data'),
    test_event_code: z.string().optional().describe('Test event code from Events Manager (for testing only)'),
    confirm: z.boolean().optional().describe('Set to true only after the user approved sending this event'),
  },
  async ({ pixel_id, event_name, event_time, event_id, event_source_url, user_data, custom_data, test_event_code, confirm }) => {
    if (confirm !== true) {
      throw new Error('Not sent. Meta counts this event and it cannot be deleted. Show it to the user and, once approved, call again with confirm=true.');
    }
    const pid = pixel_id || DEFAULT_PIXEL_ID;
    if (!pid) {
      return { content: [{ type: 'text', text: 'Error: No pixel_id provided.' }] };
    }

    const eventData = {
      event_name,
      event_time: event_time || Math.floor(Date.now() / 1000),
      event_id,
      event_source_url,
      action_source: 'website',
      user_data: Object.fromEntries(
        Object.entries(user_data).filter(([, v]) => v !== undefined && v !== null && v !== '')
      ),
    };

    if (custom_data) {
      eventData.custom_data = Object.fromEntries(
        Object.entries(custom_data).filter(([, v]) => v !== undefined && v !== null)
      );
    }

    const body = {
      data: [eventData],
    };

    if (test_event_code) {
      body.test_event_code = test_event_code;
    }

    const result = await metaApiPost(`/${pid}/events`, body);

    return {
      content: [{
        type: 'text',
        text: JSON.stringify({
          status: 'sent',
          event_name,
          event_id,
          pixel_id: pid,
          test_mode: !!test_event_code,
          response: result,
        }, null, 2),
      }],
    };
  }
);

// ── Tool: test_event ────────────────────────────────────────────────────────

server.tool(
  'test_event',
  'Send a test event to verify pixel/CAPI configuration (it shows in Test Events, in Events Manager). Meta does not drop test events: they count for targeting and measurement, so do not test with Purchase',
  {
    pixel_id: z.string().optional().describe('Pixel ID'),
    test_event_code: z.string().min(1).describe('Test event code from Events Manager → Test Events tab'),
    event_name: z.string().optional().describe('Event to test (default: PageView)'),
    confirm: z.boolean().optional().describe('Set to true only after the user approved sending this test event'),
  },
  async ({ pixel_id, test_event_code, event_name, confirm }) => {
    if (confirm !== true) {
      throw new Error('Not sent. Meta counts test events too, and they cannot be deleted. Show it to the user and, once approved, call again with confirm=true.');
    }
    const pid = pixel_id || DEFAULT_PIXEL_ID;
    if (!pid) {
      return { content: [{ type: 'text', text: 'Error: No pixel_id provided.' }] };
    }

    const eventId = `test_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

    const body = {
      data: [{
        event_name: event_name || 'PageView',
        event_time: Math.floor(Date.now() / 1000),
        event_id: eventId,
        action_source: 'website',
        event_source_url: 'https://test.example.com',
        user_data: {
          client_ip_address: '127.0.0.1',
          client_user_agent: 'Mozilla/5.0 (Test Event)',
        },
      }],
      test_event_code,
    };

    const result = await metaApiPost(`/${pid}/events`, body);

    return {
      content: [{
        type: 'text',
        text: JSON.stringify({
          status: 'test_sent',
          event_name: event_name || 'PageView',
          event_id: eventId,
          test_event_code,
          pixel_id: pid,
          message: 'Check Events Manager → Test Events to see this event.',
          response: result,
        }, null, 2),
      }],
    };
  }
);

// ── Tool: get_emq_score ─────────────────────────────────────────────────────

server.tool(
  'get_emq_score',
  'Get Event Match Quality (EMQ, out of 10) of each web event — measures how well user data matches Meta users',
  {
    pixel_id: z.string().optional().describe('Pixel ID'),
  },
  async ({ pixel_id }) => {
    const pid = pixel_id || DEFAULT_PIXEL_ID;
    if (!pid) {
      return { content: [{ type: 'text', text: 'Error: No pixel_id provided.' }] };
    }

    // Dataset Quality API. A failure goes out as a failure: hidden, it would look like a low score
    const quality = await metaApi('/dataset_quality', {
      dataset_id: pid,
      fields: 'web{event_name,event_match_quality{composite_score,match_key_feedback{identifier,coverage{percentage}}}}',
    });

    const level = (score) => (score >= 9 ? 'excellent' : score >= 7 ? 'good' : score >= 5 ? 'acceptable' : 'poor');
    const events = (quality.web || []).map(({ event_name, event_match_quality: emq }) => {
      const score = emq?.composite_score == null ? null : Number(emq.composite_score);
      return {
        event: event_name,
        score,
        quality: score === null ? 'no score' : level(score),
        match_keys: (emq?.match_key_feedback || []).map((k) => `${k.identifier}: ${k.coverage?.percentage ?? '?'}%`),
      };
    });
    const below7 = events.filter((e) => e.score !== null && e.score < 7).map((e) => e.event);

    return {
      content: [{
        type: 'text',
        text: JSON.stringify({
          pixel_id: pid,
          scale: 'out of 10',
          events,
          ...(events.some((e) => e.score !== null) ? {} : { note: 'Meta returned no score for this pixel. That is not a score of 0: check Events Manager.' }),
          ...(below7.length === 0 ? {} : {
            below_7: below7,
            recommendations: [
              'Send hashed email (em) and phone (ph, E.164 format) whenever you have them',
              'Send the fbp and fbc cookies and external_id',
              'Send client_ip_address and client_user_agent in every server event',
            ],
          }),
        }, null, 2),
      }],
    };
  }
);

// ── Start Server ────────────────────────────────────────────────────────────

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((err) => {
  console.error('Fatal error:', err);
  process.exit(1);
});
