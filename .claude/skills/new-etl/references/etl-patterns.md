# ETL Service Patterns

Padrões de código e estrutura para serviços ETL em `infrastructure/services/etl/`.

## Estrutura de Diretórios

```
infrastructure/services/etl/
├── collectors/           # Classes que fazem o trabalho pesado
│   ├── pdf-collector.js      # Referência: PDF → Markdown
│   ├── web-collector.js      # Referência: Web → Markdown
│   └── ebook-collector.js    # Referência: Ebook → Markdown
├── bin/                  # CLIs que usam os collectors
│   ├── fetch-page.js         # Web fetcher
│   ├── ebook-to-markdown.js  # Ebook converter
│   └── youtube-*.js          # YouTube tools
├── data/                 # Dados de configuração
│   └── download-rules.yaml
├── package.json
└── service.js            # Entry point (opcional)
```

## Padrão: Collector Class

```javascript
/**
 * {Name} Collector - {Descrição curta}
 *
 * {Descrição detalhada do que faz}
 *
 * Dependencies:
 *   - {tool}: {como instalar}
 */

const { exec } = require('child_process');
const { promisify } = require('util');
const { readFile, writeFile, mkdir, access, unlink } = require('fs/promises');
const { basename, dirname, join, extname } = require('path');

const execAsync = promisify(exec);

/**
 * Supported input formats
 */
const SUPPORTED_FORMATS = ['.ext1', '.ext2'];

/**
 * Check if a command is available
 */
async function commandExists(cmd) {
  try {
    await execAsync(`which ${cmd}`);
    return true;
  } catch {
    return false;
  }
}

/**
 * Check all required dependencies
 */
async function checkDependencies() {
  const deps = {
    tool1: await commandExists('tool1'),
    tool2: await commandExists('tool2')
  };

  deps.ready = deps.tool1 && deps.tool2;
  deps.missing = [];

  if (!deps.tool1) deps.missing.push('Tool1 (brew install tool1)');
  if (!deps.tool2) deps.missing.push('Tool2 (brew install tool2)');

  return deps;
}

/**
 * Generate kebab-case output filename
 */
function generateOutputFilename(inputPath) {
  const name = basename(inputPath, extname(inputPath));

  const slug = name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-+/g, '-');

  return `${slug}.md`;
}

class {Name}Collector {
  constructor(options = {}) {
    this.options = {
      // Default options
      timeout: 120000,
      ...options
    };

    this.stats = {
      attempted: 0,
      successful: 0,
      failed: 0
    };

    this.deps = null;
  }

  /**
   * Initialize and check dependencies
   */
  async init() {
    if (this.deps === null) {
      this.deps = await checkDependencies();
    }
    return this;
  }

  /**
   * Get dependency status
   */
  getDependencies() {
    return this.deps;
  }

  /**
   * Process single file
   * @param {string} inputPath - Path to input file
   * @param {string} outputDir - Output directory (optional)
   * @param {object} options - Additional options
   * @returns {Promise<object>} Result
   */
  async collect(inputPath, outputDir = null, options = {}) {
    await this.init();
    this.stats.attempted++;

    // Check dependencies
    if (!this.deps.ready) {
      this.stats.failed++;
      return {
        success: false,
        inputPath,
        error: `Missing dependencies: ${this.deps.missing.join(', ')}`,
        stats: this.getStats()
      };
    }

    try {
      // 1. Validate input
      await access(inputPath);

      // 2. Process
      const result = await this.processFile(inputPath, options);

      // 3. Write output
      const outDir = outputDir || dirname(inputPath);
      const outFilename = options.outputFilename || generateOutputFilename(inputPath);
      const outputPath = join(outDir, outFilename);

      await mkdir(outDir, { recursive: true });
      await writeFile(outputPath, result.content, 'utf-8');

      this.stats.successful++;

      return {
        success: true,
        outputPath,
        inputPath,
        contentLength: result.content.length,
        stats: this.getStats()
      };

    } catch (error) {
      this.stats.failed++;
      return {
        success: false,
        inputPath,
        error: error.message,
        stats: this.getStats()
      };
    }
  }

  /**
   * Internal processing logic
   */
  async processFile(inputPath, options) {
    // Implementation specific to each collector
    throw new Error('Not implemented');
  }

  /**
   * Batch process multiple files
   */
  async collectBatch(inputPaths, outputDir, options = {}) {
    await this.init();
    const results = [];

    for (const inputPath of inputPaths) {
      const result = await this.collect(inputPath, outputDir, options);
      results.push(result);
    }

    return results;
  }

  /**
   * Get processing stats
   */
  getStats() {
    return { ...this.stats };
  }
}

module.exports = {
  {Name}Collector,
  checkDependencies,
  generateOutputFilename,
  SUPPORTED_FORMATS
};
```

## Padrão: CLI Script

```javascript
#!/usr/bin/env node
/**
 * {Name} CLI Tool
 * @module etl/bin/{name}
 * @version 1.0.0
 *
 * {Descrição do que faz}
 *
 * Usage:
 *   node {name}.js <input> [options]
 *
 * Exit codes:
 *   0 - Success
 *   1 - Missing dependencies
 *   2 - File not found
 *   3 - Unsupported format
 *   4 - Processing error
 *   5 - Other error
 */

const { {Name}Collector, checkDependencies, SUPPORTED_FORMATS } = require('../collectors/{name}-collector');

function parseArgs(args) {
  const parsed = {
    input: null,
    output: null,
    help: false
  };

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];

    if (arg === '--help' || arg === '-h') {
      parsed.help = true;
    } else if (arg === '--output' || arg === '-o') {
      parsed.output = args[++i];
    } else if (!arg.startsWith('-') && !parsed.input) {
      parsed.input = arg;
    }
  }

  return parsed;
}

function showHelp() {
  console.log(`
{Name} - ETL Service v1.0.0

{Descrição}

Usage:
  node {name}.js <input> [options]

Options:
  --output, -o    Output directory (default: same as input)
  --help, -h      Show this help message

Supported Formats:
  ${SUPPORTED_FORMATS.join(', ')}

Exit Codes:
  0 - Success
  1 - Missing dependencies
  2 - File not found
  3 - Unsupported format
  4 - Processing error
  5 - Other error
`);
}

async function main() {
  const args = parseArgs(process.argv.slice(2));

  if (args.help) {
    showHelp();
    process.exit(0);
  }

  if (!args.input) {
    console.error('Error: Input file is required');
    console.error('Use --help for more information');
    process.exit(5);
  }

  try {
    const collector = new {Name}Collector();

    await collector.init();
    const deps = collector.getDependencies();

    if (!deps.ready) {
      console.error('Error: Missing dependencies');
      deps.missing.forEach(m => console.error(`  - ${m}`));
      process.exit(1);
    }

    console.error(`Input: ${args.input}`);

    const result = await collector.collect(args.input, args.output);

    if (result.success) {
      console.error(`✓ Success: ${result.outputPath}`);
      console.log(result.outputPath); // stdout for piping
      process.exit(0);
    } else {
      console.error(`✗ Failed: ${result.error}`);
      process.exit(4);
    }

  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(5);
  }
}

main();
```

## Exit Codes Padronizados

| Code | Significado | Quando Usar |
|------|-------------|-------------|
| 0 | Success | Processamento completo |
| 1 | Missing dependencies | Ferramenta não instalada |
| 2 | File not found | Input não existe |
| 3 | Unsupported format | Formato não suportado |
| 4 | Processing error | Erro durante conversão |
| 5 | Other error | Qualquer outro erro |

## Convenções de Output

- **stderr**: Mensagens de status, progresso, erros
- **stdout**: Apenas o path do arquivo gerado (para piping)

```bash
# Exemplo de uso com piping
OUTPUT=$(node ebook-to-markdown.js book.azw3)
cat "$OUTPUT"
```

## Checklist de Qualidade

Antes de finalizar um novo serviço ETL:

- [ ] Collector tem método `init()` que verifica dependências
- [ ] Collector tem método `collect()` que retorna `{ success, outputPath, error }`
- [ ] Collector tem método `collectBatch()` para múltiplos arquivos
- [ ] Collector tem método `getStats()` com contadores
- [ ] CLI tem `--help` funcional
- [ ] CLI usa exit codes padronizados
- [ ] CLI separa stderr (mensagens) de stdout (output)
- [ ] Dependências externas documentadas com comando de instalação
- [ ] Formatos suportados listados em constante exportada
- [ ] Cleanup de arquivos temporários implementado

## Exemplos de Collectors Existentes

| Collector | Input | Output | Dependências |
|-----------|-------|--------|--------------|
| `pdf-collector.js` | PDF | Markdown | pdftotext (poppler) |
| `web-collector.js` | URL | Markdown | - (Node.js nativo) |
| `ebook-collector.js` | AZW3, MOBI, EPUB | Markdown | Calibre, Pandoc |
