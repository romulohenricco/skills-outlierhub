# localize-software

Task para localização de software (UI, strings, documentação técnica).

## Task Definition

```yaml
name: localize-software
description: "Localiza software para um locale específico (i18n/l10n)"
version: "1.0.0"

primary_agent: anthony-pym

inputs:
  - name: content
    type: string | file
    required: true
    description: "Strings, UI text, ou documentação a localizar"

  - name: target_locale
    type: string
    required: true
    default: "pt-BR"
    description: "Locale de destino (ex: pt-BR, es-LATAM, fr-FR)"

  - name: content_type
    type: enum
    options: ["ui_strings", "documentation", "api_docs", "error_messages"]
    required: true
    description: "Tipo de conteúdo"

  - name: i18n_check
    type: boolean
    default: true
    description: "Verificar internacionalização antes de localizar"

steps:
  - step: 1
    name: "Definir Locale"
    agent: anthony-pym
    action: |
      Definir parâmetros do locale:
      - Idioma (pt-BR)
      - Formato de data (DD/MM/YYYY)
      - Formato de hora (HH:MM, 24h)
      - Formato de número (1.000,00)
      - Moeda (R$)

  - step: 2
    name: "i18n Check"
    agent: anthony-pym
    condition: "Se i18n_check = true"
    action: |
      Verificar internacionalização:

      **Code Level:**
      - [ ] Strings externalizadas
      - [ ] UTF-8 encoding
      - [ ] Sem texto hardcoded
      - [ ] Layout suporta expansão de texto
      - [ ] Suporte a RTL (se necessário)

      **Content Level:**
      - [ ] Exemplos neutros culturalmente
      - [ ] Sem referências específicas de cultura
      - [ ] Formatos de data/número parametrizados

  - step: 3
    name: "Localização"
    agent: anthony-pym
    action: |
      Localizar strings:

      | Priority | Type |
      |----------|------|
      | 1 | User-facing (botões, labels, menus) |
      | 2 | Messages (erros, sucesso, confirmação) |
      | 3 | Documentation |

  - step: 4
    name: "Adaptações Específicas"
    agent: cultural-bridge-orchestrator
    action: |
      Adaptar para locale brasileiro:
      - Validação de telefone: (XX) XXXXX-XXXX
      - Campos de endereço: CEP, Bairro, Estado
      - Documentos: CPF/CNPJ
      - Pagamento: Boleto, PIX

  - step: 5
    name: "QA Locale"
    agent: juliane-house
    action: |
      Checklist de QA:
      - [ ] Todas as strings traduzidas
      - [ ] Formatação correta (datas, números)
      - [ ] UI não truncada
      - [ ] Revisão cultural aprovada
      - [ ] Testes funcionais em PT-BR

outputs:
  - name: localized_content
    type: object
    description: "Conteúdo localizado"

  - name: locale_definition
    type: object
    description: "Parâmetros do locale"

  - name: i18n_issues
    type: array
    description: "Problemas de internacionalização encontrados"

  - name: qa_checklist
    type: object
    description: "Resultado do QA"
```

## Usage

```bash
# Localizar UI strings
*localize-software "strings.json" --locale pt-BR --type ui_strings

# Localizar documentação
*localize-software "docs/" --locale pt-BR --type documentation

# Sem check de i18n
*localize-software "content" --locale pt-BR --type ui_strings --no-i18n-check
```

## Common Localizations

### UI Strings (EN → PT-BR)

| English | PT-BR | Notes |
|---------|-------|-------|
| Settings | Configurações | |
| Log in | Entrar | Não "Login" |
| Sign up | Criar conta | Não "Cadastrar" (formal demais) |
| Cancel | Cancelar | |
| Save | Salvar | |
| Delete | Excluir | |
| Search | Buscar | Ou "Pesquisar" |
| Submit | Enviar | |
| Close | Fechar | |

### Error Messages

| English | PT-BR |
|---------|-------|
| "An error occurred" | "Ocorreu um erro" |
| "Please try again" | "Por favor, tente novamente" |
| "Invalid input" | "Entrada inválida" |
| "Connection failed" | "Falha na conexão" |

### Formats

| Element | EN-US | PT-BR |
|---------|-------|-------|
| Date | 01/15/2026 | 15/01/2026 |
| Time | 3:00 PM | 15:00 |
| Number | 1,000.00 | 1.000,00 |
| Currency | $99.99 | R$ 99,99 |
| Phone | (555) 123-4567 | (11) 99999-9999 |

---

*Task Version: 1.0.0*
