# Antigravity: quota semanal zerada

> Atualização posterior: a regressão de fallback agy e o cabeçalho sem e-mail foram corrigidos, instalados em1.49.0 e publicados nos mesmos PRs. Estado atual em `gemini-agy-regression-decisoes.md` (A75c4524, UI6afb529, instalação4f9d73f). Os registros abaixo preservam as rodadas anteriores.

## Contexto

A status line das sessões abertas reporta Gemini semanal em 0%, embora `/quota` e uma leitura nova do servidor local reportem 23% usados. O relatório troca o coletor pela status line quando há sessões abertas. A captura também perde o pool Argon. Base: upstream/main fdb9bcb (v1.48.3). Cinzel indisponível nesta sessão.

## Arquivos e detalhes

- `src/antigravity/fetch.rs`: identidade local normalizada e compatível com a identidade das sessões, sem persistir e-mail.
- `src/antigravity/statusline.rs` e `mod.rs`: compartilhar a identidade normalizada sem alterar os identificadores públicos existentes.
- `src/report.rs`: consultar o coletor local existente também para contas com status line; aceitar quota completa apenas fresca e da mesma conta. Não iniciar outro `agy` nem ler a credencial global nessa consulta.
- `CHANGELOG.md`: regressão corrigida em Unreleased.
- `VALIDATION.md`: contrato de verificação adicionado conforme a regra global de testes; nenhuma funcionalidade adicional.

## Tarefas

- [x] Comparar upstream, dados reais e capturas.
- [x] Reproduzir o semanal zerado em teste do consumidor.
- [x] Corrigir identidade e seleção da fonte.
- [x] Executar regressão, contraprovas de conta/fonte e gates Rust.
- [x] Exercitar o relatório corrigido com as sessões reais.

## Verificação

Teste do relatório: semanal 23%, sessão 28%, Argon preservado e reset correto. Rejeitar quota de outra conta, fonte remota e leitura stale. Confirmar que o teste falha sem a seleção corrigida. Executar `cargo test`, `cargo clippy --all-targets --locked -- -D warnings`, `cargo fmt --all -- --check` e os contratos desktop.

## D1. Preferir quota completa autenticada da mesma conta

- **Decisão:** reaproveitar o coletor existente e casar a identidade normalizada com a conta da status line antes de substituir sua leitura.
- **Por quê:** a status line pode transmitir semanal zerado enquanto o servidor local e `/quota` já conhecem consumo real. O coletor já controla cache, erro e backoff.
- **Alternativas:** apenas atualizar o frontend preservaria o dado incorreto; usar quota global sem identidade misturaria contas; ignorar toda status line perderia contas adicionais.
- **Reverter:** baixo; retirar a reconciliação. O cache local anterior é revalidado automaticamente após a troca de identidade interna.
- **Onde:** coletor Antigravity e relatório compartilhado.
- **Status:** aplicada, verificada e instalada após o OK do usuário.

## Fechamento da rodada

Correção implementada e validada na branch `fix/antigravity-live-quota`, baseada em `fdb9bcb`. Após o usuário autorizar aplicar, o build de release foi compilado, empacotado, assinado ad hoc e instalado em `/Applications/AI Usage.app` como 1.48.3 com a correção local. Nenhum push, PR ou commit foi realizado.

### Resultado

O relatório deixava de consultar o coletor sempre que encontrava uma status line ativa. Agora uma leitura completa, fresca, do servidor local pode substituir a status line somente após verificar a mesma conta. A identidade interna do cache RPC passa a usar o mesmo SHA-256 normalizado das sessões; caches antigos são revalidados automaticamente. O ID público HMAC e as preferências das contas permanecem estáveis. Outras contas, leituras remotas, falhas e leituras stale preservam o dado da própria sessão.

Não houve alteração de frontend, dependências ou contrato JSON público. O único acréscimo fora da correção funcional é `VALIDATION.md`, exigido pela regra global de testes. O custo adicional é uma consulta loopback por conta durante a atualização, aproveitando o cache de 60 segundos; essa consulta não inicia outro CLI nem acessa o login Google salvo.

### Verificação executada

| Verificação | Resultado |
|---|---|
| `cargo test --all-targets --locked --offline` | PASS: 2926 passaram, 0 falharam, 23 ignorados opt-in |
| Antigravity isolado | PASS: 234 passaram, 0 falharam, 1 ignorado opt-in |
| Relatório real da conta após restaurar mutações | PASS: 1 teste; semana 24% usado, sessão 31%, reset semanal 2026-11-14T02:07:33Z, Argon presente |
| Cinco mutações executadas | PASS: todas detectadas; descartar quota completa, retirar conta, retirar origem, retirar freshness e desconectar o consumidor real |
| `cargo clippy --all-targets --locked --offline -- -D warnings` | PASS, sem avisos; evidência reaproveitada após restauração exata das mutações |
| `cargo fmt --all -- --check` e `git diff --check` | PASS |
| `make desktop-test plugin-test mint-test macos-package-test` | PASS: contratos GNOME/KDE/Omarchy/popover, 18 testes Mint e 4 de empacotamento macOS |
| `cargo machete` e `make changelog-check` | PASS |
| Build de release e instalação autorizada | PASS: `cargo build --release --locked --offline --bins`, assinatura ad hoc verificada, hashes dos 3 executáveis instalados idênticos ao pacote |
| Consulta pelo executável instalado via MCP, somente Antigravity | PASS: semanal 25% usado, sessão 36%, reset semanal correto e Argon presente |
| Reinício e login | PASS: uma instância do bundle; LaunchAgent atualizado para o executável instalado |
| Validação visual automatizada do app corrigido | BLOCKED: a ferramenta de inspeção do aplicativo encerra o runtime; não alegada como executada |
| Host Windows e outros provedores live | NOT RUN: não exercitados nesta correção macOS |

Logs em `/private/tmp/ai-usagebar-antigravity-{full-tests,live-test,tests,clippy,frontend-tests}.log`; contraprovas em `ai-usagebar-antigravity-mutations.json` e logs individuais no mesmo diretório. Os 23 ignorados da suíte são explícitos e não foram contabilizados como aprovados. A validação live específica foi executada separadamente.

### Upstream conferido

Upstream em v1.48.3 (`fdb9bcb`). O PR #571 entrou em 2026-11-07 com os dois ajustes do comentário do Akita: título/instrução visíveis no Customize e foco com outline, preservando 29px no cabeçalho Native. Os nove PRs mais recentes do usuário consultados (#571, #526, #524, #509, #505, #506, #507, #508, #510) estão mergeados. Não há alteração no coletor Antigravity nesses merges que resolva este bug.

### Limpeza e pendências

Removido apenas o cache diagnóstico isolado de 425 bytes (um bloco de disco de cerca de 4 KiB). Logs e artefatos de teste locais foram mantidos para revisão e para a compilação/instalação prevista. O Cinzel ficou indisponível por falha de transporte; este arquivo guarda o plano e as decisões para sincronização posterior. Durante a instalação autorizada, o LaunchAgent passou do executável antigo em `~/.local/bin` para o bundle instalado, preservando suas demais opções. O comando de ingestão de status line existente é compatível e permanece funcional.

- [x] Receber OK para compilar e instalar localmente.
- [x] Compilar, instalar, reiniciar e verificar a leitura pelo executável instalado.
- [ ] Validar o card instalado contra Models & Quota.
- [ ] Publicar somente se solicitado.


### Recibo da instalação

Build concluído em 3m19s. O processo antigo (PID 60699) foi identificado pelo caminho completo antes de receber SIGTERM; a instância nova é 37302. O LaunchAgent foi descarregado e carregado novamente para não reaproveitar a identidade anterior do executável.

Backup da versão anterior e do LaunchAgent: `/private/tmp/ai-usagebar-antigravity-install-ytt6hk2u/previous`. Recibo completo: `/private/tmp/ai-usagebar-antigravity-install-ytt6hk2u/installation-receipt.json`. Verificações antes e depois da instalação usam o MCP stdio da própria compilação, com filtro `provider: antigravity`; nenhum outro provedor foi consultado por essas verificações.

A correção merece PR upstream porque muda comportamento do relatório compartilhado, não apenas estado local. Escopo recomendado: identidade de conta, consulta de quota local verificada, regressões e changelog. Título sugerido: `fix(antigravity): refresh live-session cards from verified local quota`. Publicação ainda não autorizada nem executada.
