# Avisos de terceiros

Os arquivos listados abaixo vêm de outros projetos, no todo ou em parte, e seguem a licença do projeto de origem. A licença deste
repositório (`LICENSE`) não se aplica a eles. Os textos foram adaptados: nomes de marca, caminhos, idioma e correções.

| Pasta | Origem | Licença |
|---|---|---|
| `squads/ads-audit` | [AgriciDaniel/claude-ads](https://github.com/AgriciDaniel/claude-ads) v1.2.0 | MIT, © 2026 Daniel Agrici |
| `.claude/skills/ui-ux-pro-max` | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | MIT, © 2024 Next Level Builder |
| `.claude/skills/taste-skill` | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | MIT, © 2026 Leonxlnx |
| `.claude/skills/design-review` | [OneRedOak/claude-code-workflows](https://github.com/OneRedOak/claude-code-workflows) | MIT, © 2025 Patrick Ellis |
| `squads/curator`, `squads/seo`, `squads/deep-research`, `squads/brand` | [SynkraAI/aiox-squads](https://github.com/SynkraAI/aiox-squads). Em `deep-research`, menos 4 arquivos de `templates/`; em `brand`, 39 dos 97 arquivos (veja a nota abaixo da tabela) | MIT, © 2026 AIOX Squads (declarada no README do projeto de origem, que não traz o arquivo de licença) |
| `.claude/skills/tech-search`, `.claude/skills/tech-research/prompts`, `squads/design-ops/data` | [SynkraAI/aiox-core](https://github.com/SynkraAI/aiox-core), em parte. Outros squads seguem o formato de agente desse projeto | MIT, © 2025 BMad Code, LLC e © 2025 SynkraAI Inc. |
| `.claude/skills/x-research` | [rohunvora/x-research-skill](https://github.com/rohunvora/x-research-skill) | MIT (declarada no README do projeto de origem, que não traz o arquivo de licença) |
| `squads/megabrain-ads/data/knowledge/meta` | Baseado em [mathiaschu/meta-ads-analyzer](https://github.com/mathiaschu/meta-ads-analyzer) e, em `bid_strategies.md`, em [amekala/ads-mcp](https://github.com/amekala/ads-mcp) | MIT, © 2026 Mathias Chu; MIT, © 2025-2026 Adspirer |
| `.claude/skills/frontend-design` | [anthropics/skills](https://github.com/anthropics/skills), pasta `frontend-design` | Apache-2.0 |
| `.claude/skills/pdf-design` | Autoria não informada; a estrutura e as regras visuais foram adaptadas da skill `frontend-design` de [anthropics/skills](https://github.com/anthropics/skills) | Apache-2.0 na parte adaptada |
| `squads/design-ops/data/design-mappings.yaml`, `squads/design-ops/templates/design-generation-prompt-tmpl.md`, `squads/design-ops/tasks/ds-enhance-prompt.md`, `squads/design-ops/tasks/ds-generate-stitch-design-md.md`, `squads/brand/data/brand-mappings.yaml`, `squads/copy/data/copy-mappings.yaml`, `squads/storytelling/data/story-mappings.yaml` | Adaptados de [google-labs-code/stitch-skills](https://github.com/google-labs-code/stitch-skills) | Apache-2.0 |
| `squads/design-ops/scripts/extract-from-url`, `.claude/skills/design-md` | Formato `DESIGN.md` de [google-labs-code/design.md](https://github.com/google-labs-code/design.md) | Apache-2.0 |
| `squads/media-buyer-squad`, `squads/megabrain-ads` | Thiago Finch, BILHON e SynkraAI | MIT (declarada em `squads/media-buyer-squad/config/squad.yaml` e `squads/megabrain-ads/squad.yaml`) |

Em `squads/brand`, vêm do `aiox-squads`: `README.md`, `config.yaml`, `squad.yaml`, os agentes `alexandra-watkins`, `april-dunford`, `brand-chief`,
`emily-heyward`, `marty-neumeier`, `michael-johnson` e `sagi-haviv`, e parte de `checklists/`, `data/`, `tasks/`, `templates/` e `workflows/`.
Em `squads/deep-research`, os 4 arquivos que não vêm de lá são `competitive-intel-tmpl.md`, `cross-domain-handoff-tmpl.yaml`,
`evidence-synthesis-tmpl.yaml` e `research-report-tmpl.md`.

Não são copiados, mas aparecem em exemplos ou são baixados quando você usa: componentes e cores padrão do
[shadcn/ui](https://github.com/shadcn-ui/ui) (MIT) e o catálogo [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md).

## Autoria declarada sem arquivo de licença

Os itens abaixo trazem autoria no próprio arquivo, mas a origem não publicou um texto de licença para eles. Se você tem direitos sobre
algum e quer ajustar o crédito ou pedir a retirada, abra uma issue.

| Pasta | Autoria declarada |
|---|---|
| `squads/copy`, `squads/pitch-deck`, `squads/spy`, `squads/storytelling`, `squads/visual-architect` | AIOX Team |
| `squads/photo-lab`, `squads/romantasia`, `squads/slides-creator`, `squads/video-loops` | AIOX Community e AIOX |
| `squads/face-forge` | AIOS Team |
| `squads/etl-ops` | Alan Nicolas |
| `squads/design-ops` | Synkra Hub; extrator de `DESIGN.md` de Alan Nicolas |
| `squads/dashboard-design` | Ebillion, Playbook de Produto |
| `squads/brand` (57 arquivos acrescentados, fora `data/brand-mappings.yaml`, que está na tabela acima) e 4 arquivos de `squads/deep-research/templates/` | Não informada no material; os métodos de nome e de marca citam Igor Pinterich e Ana Couto |
| `squads/translate`, `.claude/skills/new-etl`, `.claude/skills/print-to-code`, `.claude/skills/workflow-copy`, `.claude/skills/comfy-gen`, `.claude/skills/img-*`, `.claude/skills/vid-*`, `.claude/skills/wan-video` | Não informada no material |

Os agentes que levam nome de autores, copywriters e pesquisadores reais são personas inspiradas nos métodos deles. Parte dos perfis
foi montada a partir do estudo de livros, cursos, vídeos e seminários; os textos dessas obras não acompanham o repositório, e as frases dos
agentes são paráfrases ou falas curtas atribuídas ao autor. Nomes e métodos pertencem às respectivas pessoas e empresas,
e citá-los não indica vínculo, patrocínio ou endosso. Marcas e logotipos que um extrator de design encontrar continuam sendo dos titulares.

Os 47 frameworks de anúncios do `media-buyer-squad` e do `megabrain-ads` são sínteses dos métodos de Jeremy Haynes, Brian Moncada,
Alex Hormozi, Brandon Carter e Jordan Stupar, escritas a partir do estudo de aulas e materiais deles. A licença MIT declarada nesses
squads cobre o texto e os programas, não os métodos nem os nomes.

## Textos das licenças

### AgriciDaniel/claude-ads

```text
MIT License

Copyright (c) 2026 Daniel Agrici (AgriciDaniel)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### nextlevelbuilder/ui-ux-pro-max-skill

```text
MIT License

Copyright (c) 2024 Next Level Builder

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### Leonxlnx/taste-skill

```text
MIT License

Copyright (c) 2026 Leonxlnx

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### OneRedOak/claude-code-workflows

```text
MIT License

Copyright (c) 2025 Patrick Ellis

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### SynkraAI/aiox-core

```text
MIT License

Copyright (c) 2025 BMad Code, LLC (BMad Method - original work)
Copyright (c) 2025 SynkraAI Inc. (AIOX Framework - derivative work)

This project was originally derived from the BMad Method
(https://github.com/bmad-code-org/BMAD-METHOD), created by Brian Madison.
Synkra AIOX is NOT affiliated with, endorsed by, or sanctioned by the
BMad Method or BMad Code, LLC.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

TRADEMARK NOTICE:
BMad, BMad Method, and BMad Core are trademarks of BMad Code, LLC.
These trademarks are NOT licensed under the MIT License. See the BMad Method
TRADEMARK.md (https://github.com/bmad-code-org/BMAD-METHOD/blob/main/TRADEMARK.md)
for detailed guidelines on trademark usage.
```

### Apache License 2.0 (`design.md`, `stitch-skills`, `frontend-design` e a parte adaptada em `pdf-design`)

```text
                                 Apache License
                           Version 2.0, January 2004
                        http://www.apache.org/licenses/

   TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION

   1. Definitions.

      "License" shall mean the terms and conditions for use, reproduction,
      and distribution as defined by Sections 1 through 9 of this document.

      "Licensor" shall mean the copyright owner or entity authorized by
      the copyright owner that is granting the License.

      "Legal Entity" shall mean the union of the acting entity and all
      other entities that control, are controlled by, or are under common
      control with that entity. For the purposes of this definition,
      "control" means (i) the power, direct or indirect, to cause the
      direction or management of such entity, whether by contract or
      otherwise, or (ii) ownership of fifty percent (50%) or more of the
      outstanding shares, or (iii) beneficial ownership of such entity.

      "You" (or "Your") shall mean an individual or Legal Entity
      exercising permissions granted by this License.

      "Source" form shall mean the preferred form for making modifications,
      including but not limited to software source code, documentation
      source, and configuration files.

      "Object" form shall mean any form resulting from mechanical
      transformation or translation of a Source form, including but
      not limited to compiled object code, generated documentation,
      and conversions to other media types.

      "Work" shall mean the work of authorship, whether in Source or
      Object form, made available under the License, as indicated by a
      copyright notice that is included in or attached to the work
      (an example is provided in the Appendix below).

      "Derivative Works" shall mean any work, whether in Source or Object
      form, that is based on (or derived from) the Work and for which the
      editorial revisions, annotations, elaborations, or other modifications
      represent, as a whole, an original work of authorship. For the purposes
      of this License, Derivative Works shall not include works that remain
      separable from, or merely link (or bind by name) to the interfaces of,
      the Work and Derivative Works thereof.

      "Contribution" shall mean any work of authorship, including
      the original version of the Work and any modifications or additions
      to that Work or Derivative Works thereof, that is intentionally
      submitted to the Licensor for inclusion in the Work by the copyright owner
      or by an individual or Legal Entity authorized to submit on behalf of
      the copyright owner. For the purposes of this definition, "submitted"
      means any form of electronic, verbal, or written communication sent
      to the Licensor or its representatives, including but not limited to
      communication on electronic mailing lists, source code control systems,
      and issue tracking systems that are managed by, or on behalf of, the
      Licensor for the purpose of discussing and improving the Work, but
      excluding communication that is conspicuously marked or otherwise
      designated in writing by the copyright owner as "Not a Contribution."

      "Contributor" shall mean Licensor and any individual or Legal Entity
      on behalf of whom a Contribution has been received by Licensor and
      subsequently incorporated within the Work.

   2. Grant of Copyright License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      copyright license to reproduce, prepare Derivative Works of,
      publicly display, publicly perform, sublicense, and distribute the
      Work and such Derivative Works in Source or Object form.

   3. Grant of Patent License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      (except as stated in this section) patent license to make, have made,
      use, offer to sell, sell, import, and otherwise transfer the Work,
      where such license applies only to those patent claims licensable
      by such Contributor that are necessarily infringed by their
      Contribution(s) alone or by combination of their Contribution(s)
      with the Work to which such Contribution(s) was submitted. If You
      institute patent litigation against any entity (including a
      cross-claim or counterclaim in a lawsuit) alleging that the Work
      or a Contribution incorporated within the Work constitutes direct
      or contributory patent infringement, then any patent licenses
      granted to You under this License for that Work shall terminate
      as of the date such litigation is filed.

   4. Redistribution. You may reproduce and distribute copies of the
      Work or Derivative Works thereof in any medium, with or without
      modifications, and in Source or Object form, provided that You
      meet the following conditions:

      (a) You must give any other recipients of the Work or
          Derivative Works a copy of this License; and

      (b) You must cause any modified files to carry prominent notices
          stating that You changed the files; and

      (c) You must retain, in the Source form of any Derivative Works
          that You distribute, all copyright, patent, trademark, and
          attribution notices from the Source form of the Work,
          excluding those notices that do not pertain to any part of
          the Derivative Works; and

      (d) If the Work includes a "NOTICE" text file as part of its
          distribution, then any Derivative Works that You distribute must
          include a readable copy of the attribution notices contained
          within such NOTICE file, excluding those notices that do not
          pertain to any part of the Derivative Works, in at least one
          of the following places: within a NOTICE text file distributed
          as part of the Derivative Works; within the Source form or
          documentation, if provided along with the Derivative Works; or,
          within a display generated by the Derivative Works, if and
          wherever such third-party notices normally appear. The contents
          of the NOTICE file are for informational purposes only and
          do not modify the License. You may add Your own attribution
          notices within Derivative Works that You distribute, alongside
          or as an addendum to the NOTICE text from the Work, provided
          that such additional attribution notices cannot be construed
          as modifying the License.

      You may add Your own copyright statement to Your modifications and
      may provide additional or different license terms and conditions
      for use, reproduction, or distribution of Your modifications, or
      for any such Derivative Works as a whole, provided Your use,
      reproduction, and distribution of the Work otherwise complies with
      the conditions stated in this License.

   5. Submission of Contributions. Unless You explicitly state otherwise,
      any Contribution intentionally submitted for inclusion in the Work
      by You to the Licensor shall be under the terms and conditions of
      this License, without any additional terms or conditions.
      Notwithstanding the above, nothing herein shall supersede or modify
      the terms of any separate license agreement you may have executed
      with Licensor regarding such Contributions.

   6. Trademarks. This License does not grant permission to use the trade
      names, trademarks, service marks, or product names of the Licensor,
      except as required for reasonable and customary use in describing the
      origin of the Work and reproducing the content of the NOTICE file.

   7. Disclaimer of Warranty. Unless required by applicable law or
      agreed to in writing, Licensor provides the Work (and each
      Contributor provides its Contributions) on an "AS IS" BASIS,
      WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or
      implied, including, without limitation, any warranties or conditions
      of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A
      PARTICULAR PURPOSE. You are solely responsible for determining the
      appropriateness of using or redistributing the Work and assume any
      risks associated with Your exercise of permissions under this License.

   8. Limitation of Liability. In no event and under no legal theory,
      whether in tort (including negligence), contract, or otherwise,
      unless required by applicable law (such as deliberate and grossly
      negligent acts) or agreed to in writing, shall any Contributor be
      liable to You for damages, including any direct, indirect, special,
      incidental, or consequential damages of any character arising as a
      result of this License or out of the use or inability to use the
      Work (including but not limited to damages for loss of goodwill,
      work stoppage, computer failure or malfunction, or any and all
      other commercial damages or losses), even if such Contributor
      has been advised of the possibility of such damages.

   9. Accepting Warranty or Additional Liability. While redistributing
      the Work or Derivative Works thereof, You may choose to offer,
      and charge a fee for, acceptance of support, warranty, indemnity,
      or other liability obligations and/or rights consistent with this
      License. However, in accepting such obligations, You may act only
      on Your own behalf and on Your sole responsibility, not on behalf
      of any other Contributor, and only if You agree to indemnify,
      defend, and hold each Contributor harmless for any liability
      incurred by, or claims asserted against, such Contributor by reason
      of your accepting any such warranty or additional liability.

   END OF TERMS AND CONDITIONS

   APPENDIX: How to apply the Apache License to your work.

      To apply the Apache License to your work, attach the following
      boilerplate notice, with the fields enclosed by brackets "[]"
      replaced with your own identifying information. (Don't include
      the brackets!)  The text should be enclosed in the appropriate
      comment syntax for the file format. We also recommend that a
      file or class name and description of purpose be included on the
      same "printed page" as the copyright notice for easier
      identification within third-party archives.

   Copyright [yyyy] [name of copyright owner]

   Licensed under the Apache License, Version 2.0 (the "License");
   you may not use this file except in compliance with the License.
   You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
```

### Demais itens sob MIT

Projetos que declaram a licença MIT sem publicar o arquivo, ou creditados por arquivo. O texto padrão vale para todos.

```text
MIT License

Copyright (c) 2026 AIOX Squads (SynkraAI/aiox-squads)
Copyright (c) rohunvora (rohunvora/x-research-skill)
Copyright (c) Thiago Finch, BILHON e SynkraAI (media-buyer-squad e megabrain-ads)
Copyright (c) 2026 Mathias Chu (mathiaschu/meta-ads-analyzer)
Copyright (c) 2025-2026 Adspirer (amekala/ads-mcp)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
