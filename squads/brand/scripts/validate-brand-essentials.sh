#!/usr/bin/env bash
set -euo pipefail

ROOT="${1:-squads/brand}"
# FAIL: falta agente, tarefa, workflow ou script, e o squad nao roda. WARN: modelo opcional ou contrato por completar.
fail=0
warn=0

echo "== Brand Essentials =="

echo "-- check: workspace integration contract"
missing_workspace_contract=$(for cfg in "$ROOT"/config.yaml; do
  if [ ! -f "$cfg" ]; then
    echo "$cfg -> missing file"
    continue
  fi
  name="$(basename "$cfg")"
  grep -Eq -- '^workspace_integration:' "$cfg" || echo "$name -> missing workspace_integration block"
  grep -Eq -- 'level:[[:space:]]*workspace_first' "$cfg" || echo "$name -> workspace_integration.level must be workspace_first"
  grep -Fq -- 'template_namespace: brand' "$cfg" || echo "$name -> missing template_namespace brand"
  grep -Fq -- 'canonical_outputs_root: workspace/businesses/{brand_name}/brand/' "$cfg" || echo "$name -> missing canonical_outputs_root"
  grep -Fq -- 'custom_outputs_root: docs/brand/{brand_name}/' "$cfg" || echo "$name -> missing custom_outputs_root"
  grep -Fq -- 'script: "scripts/bootstrap-brand-workspace.sh"' "$cfg" || echo "$name -> missing bootstrap script mapping"
  grep -Fq -- 'script: "scripts/validate-brand-essentials.sh"' "$cfg" || echo "$name -> missing essentials_validation script mapping"
done)
if [ -n "${missing_workspace_contract}" ]; then
  echo "FAIL workspace integration contract drift:"
  echo "${missing_workspace_contract}"
  fail=1
else
  echo "PASS"
fi

echo "-- check: task references"
missing_tasks=$(perl -ne 'if(/^\s*-\s*task:\s*([a-z0-9\-]+)\.md/){print "$1\n"}' "$ROOT"/workflows/*.yaml \
  | sort -u | while read -r id; do [ -f "$ROOT/tasks/$id.md" ] || echo "$id"; done)
if [ -n "${missing_tasks}" ]; then
  echo "FAIL missing tasks:"
  echo "${missing_tasks}"
  fail=1
else
  echo "PASS"
fi

echo "-- check: workflow executor references"
missing_agents=$(perl -ne 'if(/^\s*executor:\s*([a-z0-9\-]+)/){print "$1\n"}' "$ROOT"/workflows/*.yaml \
  | sort -u | while read -r id; do [ -f "$ROOT/agents/$id.md" ] || echo "$id"; done)
if [ -n "${missing_agents}" ]; then
  echo "FAIL missing executor agents:"
  echo "${missing_agents}"
  fail=1
else
  echo "PASS"
fi

echo "-- check: orchestrator reference"
orchestrator=$(perl -ne 'if(/^(?:\s*orchestrator|entry_agent):\s*([a-z0-9\-]+)/){print "$1\n"}' "$ROOT"/config.yaml | head -n 1)
if [ -z "${orchestrator}" ] || [ ! -f "$ROOT/agents/$orchestrator.md" ]; then
  echo "FAIL missing/invalid orchestrator: ${orchestrator:-<empty>}"
  fail=1
else
  echo "PASS"
fi

echo "-- check: workflow call references"
missing_workflows=$(perl -ne 'if(/^\s*workflow:\s*(wf-[a-z0-9\-]+)/){print "$1\n"}' "$ROOT"/workflows/*.yaml \
  | sort -u | while read -r id; do [ -f "$ROOT/workflows/$id.yaml" ] || echo "$id"; done)
if [ -n "${missing_workflows}" ]; then
  echo "FAIL workflow_call references unknown workflows:"
  echo "${missing_workflows}"
  fail=1
else
  echo "PASS"
fi

echo "-- check: task dependency references"
missing_dep_refs=$(perl -ne '
  if(/\*\*Dependencies:\*\*/){
    while(/\[([^\]]+)\]/g){
      for $id (split(/,\s*/, $1)){
        $id =~ s/^[`\s]+|[`\s]+$//g;
        print "$id\n" if $id =~ /^[a-z0-9-]+$/;
      }
    }
  }' "$ROOT"/tasks/*.md | sort -u | while read -r id; do
    [ -f "$ROOT/tasks/$id.md" ] || [ -f "$ROOT/workflows/$id.yaml" ] || echo "$id";
  done)
if [ -n "${missing_dep_refs}" ]; then
  echo "FAIL dependency refs without task/workflow:"
  echo "${missing_dep_refs}"
  fail=1
else
  echo "PASS"
fi

echo "-- check: load-workspace-context task"
if [ ! -f "$ROOT/tasks/load-workspace-context.md" ]; then
  echo "FAIL missing task: $ROOT/tasks/load-workspace-context.md"
  fail=1
else
  echo "PASS"
fi

echo "-- check: workflow output contract in tasks"
missing_output_contract=$(perl -ne '
  sub flush {
    if ($task ne "" && scalar(@outs) > 0) {
      for my $p (@outs) {
        $p =~ s/^\s+|\s+$//g;
        $p =~ s/^["\x27]|["\x27]$//g;
        $p =~ s#.*/##;
        print "$ARGV\t$task\t$p\n" if $p ne "";
      }
    }
    $task = "";
    @outs = ();
    $in_outputs = 0;
  }
  if (/^\s*-\s*(?:id:|workflow_end:)/) { flush(); next; }
  if (/^\s*-\s*task:\s*([a-z0-9\-]+)\.md/) { $task = $1; next; }
  if (/^\s*outputs:\s*$/) { $in_outputs = 1; next; }
  if ($in_outputs) {
    if (/^\s*-\s*(.+?)\s*$/) { push @outs, $1; next; }
    if (/^\s*[a-zA-Z_][a-zA-Z0-9_]*:\s*/ || /^\s*$/) { $in_outputs = 0; }
  }
  END { flush(); }
' "$ROOT"/workflows/*.yaml | sort -u | while IFS=$'\t' read -r wf task base; do
  if [ ! -f "$ROOT/tasks/$task.md" ]; then
    echo "$task -> missing task file"
  elif ! grep -Fq -- "$base" "$ROOT/tasks/$task.md"; then
    echo "$task -> missing output artifact $base"
  fi
done)
if [ -n "${missing_output_contract}" ]; then
  echo "WARN workflow/task output contract drift:"
  echo "${missing_output_contract}"
  warn=1
else
  echo "PASS"
fi

echo "-- check: canonical workspace output paths"
bad_output_paths=$(perl -ne '
  if (/^\s*outputs:\s*$/) { $in_outputs = 1; next; }
  if (/^\s*-\s*(?:id:|workflow_end:)/) { $in_outputs = 0; next; }
  if ($in_outputs) {
    if (/^\s*-\s*(.+?)\s*$/) {
      $p = $1;
      $p =~ s/^\s+|\s+$//g;
      $p =~ s/^["\x27]|["\x27]$//g;
      print "$ARGV:$.:$p\n" if $p !~ m#^workspace/businesses/\{\{brand_name\}\}/brand/#;
      next;
    }
    if (/^\s*[a-zA-Z_][a-zA-Z0-9_]*:\s*/ || /^\s*$/) { $in_outputs = 0; }
  }
' "$ROOT"/workflows/*.yaml)
if [ -n "${bad_output_paths}" ]; then
  echo "WARN non-canonical output paths:"
  echo "${bad_output_paths}"
  warn=1
else
  echo "PASS"
fi

echo "-- check: template coverage for workflow artifacts"
missing_templates=$(perl -ne '
  if (/^\s*-\s*(workspace\/businesses\/\{\{brand_name\}\}\/brand\/[^\s]+)\s*$/) {
    $p = $1;
    $p =~ s#^.*/##;
    print "$p\n";
  }' "$ROOT"/workflows/*.yaml | sort -u | while read -r artifact; do
    [ -n "$artifact" ] || continue   # saida que e uma pasta
    base="${artifact%.*}"
    ext="${artifact##*.}"
    if [ "$ext" = "yaml" ]; then
      [ -f "workspace/_templates/brand/$artifact" ] || echo "$artifact"
    else
      [ -f "workspace/_templates/brand/$base.yaml" ] || echo "$base.yaml"
    fi
  done)
if [ -n "${missing_templates}" ]; then
  echo "WARN missing brand templates for workflow artifacts:"
  echo "${missing_templates}"
  warn=1
else
  echo "PASS"
fi

echo "-- check: workflow_call required-input coverage"
missing_workflow_call_inputs=$(perl -0777 -ne '
  while(/workflow_call:\s*\n\s*workflow:\s*(wf-[a-z0-9\-]+)\s*\n\s*inputs:\s*\n((?:\s*-\s*[a-z0-9_]+\s*\n)+)/g){
    $called = $1;
    $block = $2;
    @ins = ();
    while($block =~ /-\s*([a-z0-9_]+)/g){ push @ins, $1; }
    print "$ARGV\t$called\t" . join(",", @ins) . "\n";
  }
' "$ROOT"/workflows/*.yaml | while IFS=$'\t' read -r caller called call_inputs; do
  called_file="$ROOT/workflows/$called.yaml"
  [ -f "$called_file" ] || continue
  req_inputs=$(perl -ne '
    if (/^inputs:\s*$/) { $in_inputs = 1; next; }
    if ($in_inputs && /^phases:\s*$/) { $in_inputs = 0; }
    if ($in_inputs && /^\s*required:\s*$/) { $in_req = 1; next; }
    if ($in_inputs && /^\s*optional:\s*$/) { $in_req = 0; next; }
    if ($in_inputs && $in_req && /^\s*-\s*name:\s*([a-z0-9_]+)/) { print "$1\n"; }
  ' "$called_file")
  IFS=',' read -r -a declared <<< "${call_inputs}"
  for req in ${req_inputs}; do
    found=0
    for inp in "${declared[@]}"; do
      if [ "$inp" = "$req" ]; then
        found=1
        break
      fi
    done
    if [ "$found" -eq 0 ]; then
      echo "$(basename "$caller") -> $called missing required input '$req'"
    fi
  done
done)
if [ -n "${missing_workflow_call_inputs}" ]; then
  echo "FAIL workflow_call input contract drift:"
  echo "${missing_workflow_call_inputs}"
  fail=1
else
  echo "PASS"
fi

echo "-- check: workflow preflight contract"
missing_workflow_preflight=$(for wf in "$ROOT"/workflows/*.yaml; do
  file="$(basename "$wf")"
  grep -Eq -- '^workspace_contract:' "$wf" || echo "$file -> missing workspace_contract"
  grep -Eq -- 'required_preflight:' "$wf" || echo "$file -> missing required_preflight"
  grep -Eq -- 'context_task:[[:space:]]*load-workspace-context' "$wf" || echo "$file -> missing context_task load-workspace-context"
  grep -Eq -- 'task:[[:space:]]*load-workspace-context\.md' "$wf" || echo "$file -> missing workspace context task call"
  grep -Fq -- 'bootstrap-brand-workspace.sh {{brand_name}}' "$wf" || echo "$file -> missing bootstrap preflight command"
  grep -Fq -- 'validate-brand-essentials.sh' "$wf" || echo "$file -> missing essentials preflight command"
done)
if [ -n "${missing_workflow_preflight}" ]; then
  echo "WARN workflow preflight contract drift:"
  echo "${missing_workflow_preflight}"
  warn=1
else
  echo "PASS"
fi

echo "-- check: bootstrap script coverage"
bootstrap="$ROOT/scripts/bootstrap-brand-workspace.sh"
if [ ! -f "$bootstrap" ]; then
  echo "FAIL missing bootstrap script: $bootstrap"
  fail=1
elif [ ! -x "$bootstrap" ]; then
  echo "FAIL bootstrap script is not executable: $bootstrap"
  fail=1
else
  missing_bootstrap_templates=$(for f in workspace/_templates/brand/*.yaml; do
    base="$(basename "$f")"
    grep -Fq -- "\${tmpl_root}/$base" "$bootstrap" || echo "$base"
  done)
  missing_bootstrap_dirs=$(for d in naming foundations positioning narrative activation; do
    grep -Fq -- "\${root}/$d" "$bootstrap" || echo "$d"
  done)
  if [ -n "${missing_bootstrap_templates}" ] || [ -n "${missing_bootstrap_dirs}" ]; then
    echo "WARN bootstrap script coverage drift:"
    if [ -n "${missing_bootstrap_templates}" ]; then
      echo " - missing template copy refs:"
      echo "${missing_bootstrap_templates}"
    fi
    if [ -n "${missing_bootstrap_dirs}" ]; then
      echo " - missing canonical directories:"
      echo "${missing_bootstrap_dirs}"
    fi
    warn=1
  else
    echo "PASS"
  fi
fi

echo "-- check: canonical agent handles in tasks"
known_agents=$(for f in "$ROOT"/agents/*.md; do basename "$f" .md; done | tr '\n' ' ')
unknown_handles=$(grep -hoE '@[a-z0-9-]+' "$ROOT"/tasks/*.md | sed 's/.*://' | sort -u | while read -r handle; do
  id="${handle#@}"
  case " ${known_agents} " in
    *" ${id} "*) ;;
    *) echo "${handle}" ;;
  esac
done)
if [ -n "${unknown_handles}" ]; then
  echo "FAIL unknown @handles in tasks:"
  echo "${unknown_handles}"
  fail=1
else
  echo "PASS"
fi

echo "-- check: veto conditions in all tasks"
missing_veto=$(for f in "$ROOT"/tasks/*.md; do grep -Eq -- '^## Veto Conditions' "$f" || echo "$f"; done)
if [ -n "${missing_veto}" ]; then
  echo "WARN tasks without Veto Conditions:"
  echo "${missing_veto}"
  warn=1
else
  echo "PASS"
fi

echo "-- check: bootstrap command in brand-chief"
if ! grep -Eq -- '\*bootstrap-zero' "$ROOT"/agents/brand-chief.md; then
  echo "FAIL brand-chief missing *bootstrap-zero command"
  fail=1
else
  echo "PASS"
fi

echo "-- check: workspace commands in brand-chief"
missing_brand_chief_tokens=$(for token in "*workspace-preflight" "*workspace-context" "load-workspace-context.md" "validate-brand-essentials.sh"; do
  grep -Fq -- "$token" "$ROOT"/agents/brand-chief.md || echo "$token"
done)
if [ -n "${missing_brand_chief_tokens}" ]; then
  echo "FAIL brand-chief missing workspace-first tokens:"
  echo "${missing_brand_chief_tokens}"
  fail=1
else
  echo "PASS"
fi

echo "-- check: workspace commands in README"
missing_readme_tokens=$(for token in "*workspace-preflight" "*workspace-context" "load-workspace-context" "validate-brand-essentials.sh"; do
  grep -Fq -- "$token" "$ROOT"/README.md || echo "$token"
done)
if [ -n "${missing_readme_tokens}" ]; then
  echo "FAIL README missing workspace-first tokens:"
  echo "${missing_readme_tokens}"
  fail=1
else
  echo "PASS"
fi

if [ "$fail" -ne 0 ]; then
  echo "RESULT: FAIL"
  exit 1
fi

if [ "$warn" -ne 0 ]; then
  echo "WARN nao impede o uso: aponta modelo ou contrato ainda por completar."
fi

echo "RESULT: PASS"
