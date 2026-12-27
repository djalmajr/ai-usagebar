# Gemini: regressão quando a quota vem do agy

## Sintoma e reprodução

O app instalado mantém exatamente os hashes do build local 1.48.3 corrigido; uma instância do bundle está em execução. O relatório MCP retornou Gemini semanal 0%, sessão 19% e perdeu Argon. O teste live falhou porque a fonte real mudou de Local para Agy. A consulta oficial `agy -p /quota` retornou cerca de 36% semanal e 22% sessão, com Argon e reset semanal original. O primeiro conserto só autorizava quota Local verificada, logo voltava à status line incorreta quando o RPC local não respondia.

A credencial oficial do agy tem `id_token_email`; seu hash normalizado corresponde à sessão. Nenhum valor de token ou endereço foi impresso. Usar esse vínculo permite aceitar Agy sem misturar a conta global com outras sessões. Preservar a identidade de cache pelo fingerprint do token e revalidar a conta após a consulta.

O título atual inclui o e-mail mascarado porque o relatório identifica a conta no display_name; o Dashboard usa esse título integral quando o grupo tem uma conta. A identificação deve permanecer na gestão/seleção de contas, enquanto o cabeçalho segue o nome do catálogo em Classic e Native.

## Tarefas

- [x] Regressão para Agy verificado, conta divergente/ausente e troca de conta durante a consulta.
- [x] Reutilizar o coletor e a cadência/cache existentes com vínculo explícito de conta.
- [x] Validar o consumidor real contra /quota e executar contraprovas.
- [x] Uniformizar cabeçalho/tooltip em uma e várias contas; preservar seletor e ids.
- [x] Validar navegador claro/escuro, contratos, Clippy, typecheck e testes.
- [x] Compilar, aplicar localmente e verificar o executável instalado.
- [x] Atualizar os mesmos PRs #597/#598, dentro da autorização de envio já dada pelo usuário; sem merge ou force-push.


## Revisão e reforço do cache

A revisão independente encontrou um bloqueador: a primeira versão rejeitava mudança de conta depois de persistir o payload, permitindo servir a quota rejeitada quando o login anterior voltasse. Encontrou também disputa entre conta RPC A e agy B, que sobrescreviam o mesmo cache e repetiam a CLI em cada refresh.

Ambos foram corrigidos em `75c4524`: binding validado em fetch_remote sob o lock antes de Live/cache write; erro específico sem fallback; cache de CLI separado em `agy/<fingerprint>`. A regressão de troca exige que o payload rejeitado não exista, restaura a credencial e exige nova consulta58 em vez de37. O teste de duas fontes/duas rodadas exige8/37 e só1 execuçãoCLI. Ambos falharam antes da correção, nos logs cache-poison-red e cache-throttle-red.

Revisor leu blobs imutáveis de75c4524 e fechou os dois achados, sem bloqueador restante; não reexecutou testes por escopo read-only. UI6afb529 sem achado funcional. Probe de foco Chromium automatizado salvo neste diretório, com mutação de stylesheet detectada e baseline restaurado nas6 combinações. Esse probe não integra o CI.

Branch Antigravity: `fix/antigravity-live-quota`75c4524. UI: `feat/tray-app-icon`6afb529. Integração local: `review/gemini-agy-and-header`4f9d73f. Evidência visual local: a34a88b7356be31dcbb870cdf166693bf607cd96, filha do commit já público9441c2c.

Oito mutações finais do backend foram mortas por assertions, sem erros de compilação; bytes originais restaurados. Uma mutação do título e outra do foco também foram detectadas. Suite Antigravity241 passed/0 failed/1 ignored; live final37% semanal/26% sessão, reset semanal original e Argon presentes. Values referem-se ao instante de verificação.

O usuário autorizou envio/abertura dos dois PRs nesta mesma demanda. As atualizações permanecem nas mesmas branches e no escopo solicitado; foi informado no chat que serão atualizados usando essa autorização. Nenhum merge/auto-merge foi autorizado.


## Aplicação e publicação finais

- PASS: integração `4f9d73f` preserva exatamente a fonte Antigravity de75c4524 e a fonte UI de6afb529. Root bundle coincide byte a byte com o renderizado no navegador. Após trocar branches, build.rs havia regenerado o bundle; ele foi reconstruído a partir da integração e a paridade foi confirmada antes do release final.
- PASS: Clippy all-targets -D warnings, rustfmt, cargo machete, changelog-check e git diff --check.
- PASS: `cargo test --all-targets --locked --offline` — 2974 passed,0 failed,24 ignored opt-in. Live do consumidor executado separadamente e aprovado. Contratos desktop/plugin/Mint/macOS packaging também passaram; packaging4 testes.
- PASS: npm test, TypeScript e bundle de produção; revisão de cabeçalhos/foco com1/2 contas nos6 pares de estilo/tema, 320/420px e preservação de estrelas. A remoção da regra de foco do stylesheet causou falha no probe; stylesheet restaurado e baseline6/6 aprovado. Não é gate de CI.
- PASS: oito mutações finais do backend, todas falhas em assertions e nenhuma em compilação. Arquivos restaurados antes do gate final. Revisor independente fechou os2 achados no SHA75c4524 e aprovou UI6afb529, com revisão estática separada das execuções do host.
- PASS: release1.49.0 final em2m12s; pacote assinado ad hoc, licenças e SVG presentes, hashes dos3 executáveis instalados iguais aos do pacote e JS/CSS exatos incorporados.
- PASS: `/Applications/AI Usage.app` instalado/reiniciado, uma instância(PID44297), LaunchAgent apontando ao bundle. MCP do executável instalado: Gemini40% semanal e35% sessão usados, reset semanal2026-11-14T02:07:33Z e Argon presentes. Valores do instante da validação.
- PASS: comparação estrutural do config antes/depois mostrou preservação integral. `menu_bar_style=bars` já era o valor antes desta instalação e foi preservado; nenhuma seleção do usuário foi forçada.
- PASS: push atômico por HTTPS após SSH recusar conexão na porta22; autenticação existente do gh, sem configuração Git global/remota persistente alterada. Mesmas branches de produto e evidência, somente fast-forward, nenhum force-push.
- PASS: PR597 atualizado para75c4524 e PR598 para6afb529; títulos/corpos reescritos para o escopo final. Leitura posterior confirmou abertos, mergeable=true e heads esperados. Evidências visuais públicas em a34a88b7356be31dcbb870cdf166693bf607cd96.
- PENDING: CI remoto enfileirado quando consultado: PR597 run42415355076, PR598 run42415354988. Nenhum merge ou auto-merge executado.
- NOT RUN: captura visual automatizada do tray instalado e host Windows nativo. Evidência da instalação é processo/hash/MCP; a revisão visual é Chromium com o mesmo bundle. SVG foi renderizado pelo AppKit na rodada anterior, sem mudança do asset.

Recibo: `/private/tmp/ai-usagebar-gemini-regression-install-ix3v8le4/installation-receipt.json`.
Backup anterior: `/private/tmp/ai-usagebar-gemini-regression-install-ix3v8le4/previous`.
Manifesto: `/private/tmp/ai-usagebar-gemini-regression-install-manifest.json`.
Logs finais: `/private/tmp/ai-usagebar-gemini-final-*`; mutações `/private/tmp/ai-usagebar-agy-final-mutations.json`; capturas e before/after `/private/tmp/ai-usagebar-gemini-header-review/`.

Limpeza: navegador/servidor de teste encerrados; scratch do navegador, worktree de UI e bundle duplicado de staging removidos. Branches/commits, logs, capturas e backup preservados. Restam somente arquivos follow-ups não rastreados no repositório.
