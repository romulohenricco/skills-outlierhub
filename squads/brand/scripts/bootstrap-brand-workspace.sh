#!/usr/bin/env bash
set -euo pipefail

if [ $# -lt 1 ]; then
  echo "Usage: $0 <brand_slug> [--force]"
  exit 1
fi

brand_slug="$1"
[[ "$brand_slug" =~ ^[a-z0-9][a-z0-9_-]*$ ]] || { echo "Nome inválido: use letras minúsculas, números, - e _"; exit 1; }
force="${2:-}"

root="workspace/businesses/${brand_slug}/brand"
tmpl_root="workspace/_templates/brand"

mkdir -p \
  "${root}" \
  "${root}/naming" \
  "${root}/foundations" \
  "${root}/positioning" \
  "${root}/narrative" \
  "${root}/activation"

copy_template() {
  local src="$1"
  local dst="$2"
  if [ -f "$dst" ] && [ "$force" != "--force" ]; then
    echo "skip (exists): $dst"
    return 0
  fi
  if [ ! -f "$src" ]; then
    echo "sem modelo: $src (a tarefa correspondente cria $dst)"
    return 0
  fi
  cp "$src" "$dst"
  echo "write: $dst"
}

# Root artifacts
copy_template "${tmpl_root}/domain-decision.yaml" "${root}/domain-decision.yaml"
copy_template "${tmpl_root}/brandbook.yaml" "${root}/brandbook.yaml"
copy_template "${tmpl_root}/strategic-positioning.yaml" "${root}/strategic-positioning.yaml"
copy_template "${tmpl_root}/logo-concept.yaml" "${root}/logo-concept.yaml"
copy_template "${tmpl_root}/brand-master-plan.yaml" "${root}/brand-master-plan.yaml"
copy_template "${tmpl_root}/workspace-context.yaml" "${root}/workspace-context.yaml"

# Naming
copy_template "${tmpl_root}/naming-shortlist.yaml" "${root}/naming/naming-shortlist.yaml"
copy_template "${tmpl_root}/domain-legal-report.yaml" "${root}/naming/domain-legal-report.yaml"
copy_template "${tmpl_root}/naming-domain-recommendation.yaml" "${root}/naming/naming-domain-recommendation.yaml"

# Foundations
copy_template "${tmpl_root}/cbbe-report.yaml" "${root}/foundations/cbbe-report.yaml"
copy_template "${tmpl_root}/br-strategy-report.yaml" "${root}/foundations/br-strategy-report.yaml"
copy_template "${tmpl_root}/identity-architecture.yaml" "${root}/foundations/identity-architecture.yaml"
copy_template "${tmpl_root}/growth-availability-plan.yaml" "${root}/foundations/growth-availability-plan.yaml"
copy_template "${tmpl_root}/foundations-report.yaml" "${root}/foundations/foundations-report.yaml"

# Positioning
copy_template "${tmpl_root}/onlyness-statement.yaml" "${root}/positioning/onlyness-statement.yaml"
copy_template "${tmpl_root}/positioning-statement.yaml" "${root}/positioning/positioning-statement.yaml"
copy_template "${tmpl_root}/positioning-narrative-report.yaml" "${root}/positioning/positioning-narrative-report.yaml"

# Narrative
copy_template "${tmpl_root}/archetype-profile.yaml" "${root}/narrative/archetype-profile.yaml"
copy_template "${tmpl_root}/messaging-framework.yaml" "${root}/narrative/messaging-framework.yaml"

# Activation
copy_template "${tmpl_root}/identity-system-plan.yaml" "${root}/activation/identity-system-plan.yaml"
copy_template "${tmpl_root}/culture-alignment-plan.yaml" "${root}/activation/culture-alignment-plan.yaml"
copy_template "${tmpl_root}/dtc-playbook.yaml" "${root}/activation/dtc-playbook.yaml"
copy_template "${tmpl_root}/activation-system-report.yaml" "${root}/activation/activation-system-report.yaml"
copy_template "${tmpl_root}/activation-30-60-90.yaml" "${root}/activation/activation-30-60-90.yaml"

echo "bootstrap complete: ${root}"
