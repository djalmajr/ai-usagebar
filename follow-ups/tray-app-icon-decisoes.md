# Ícone do app no tray

> Atualização posterior: a regressão de fallback agy e o cabeçalho sem e-mail foram corrigidos, instalados em1.49.0 e publicados nos mesmos PRs. Estado atual em `gemini-agy-regression-decisoes.md` (A75c4524, UI6afb529, instalação4f9d73f). Os registros abaixo preservam as rodadas anteriores.

## Contexto

O usuário autorizou adicionar a opção Ícone do app para exibir o medidor do
About na barra de menus, preservando favoritos. Pediu também restaurar o
ícone de Start at Login conforme o sistema (Apple/macOS, Windows/Windows,
login genérico nos demais). Publicação de PR continua exigindo autorização.

## Arquivos e detalhes

- `src/tray/menu_bar.rs`: novo modo `AppIcon`, persistido como `icon`, escolhido
  independentemente das métricas favoritas existentes.
- `src/tray/host_macos.rs` e `macos/menu-bar-icon.svg`: desenhar o mesmo glyph
  `mdi/gauge` do About como imagem template de 18pt, usando o decoder SVG existente.
- `nix/package.nix`: incluir o SVG na fonte de builds Darwin.
- Settings, modelo e tipos do popover: oferecer App Icon e preservar o modo no payload.
- Catálogos e arquivos gerados: texto localizado nas quatro línguas existentes.
- `Chrome.tsx`: restaurar a seleção do ícone de login por plataforma.
- Documentação, DESIGN e changelog: registrar o modo e seu uso.

## Tarefas

- [x] Implementar modo e imagem nativa sem alterar favoritos.
- [x] Restaurar Start at Login por sistema.
- [x] Adicionar seletor localizado e contratos de normalização.
- [x] Exercitar persistência, escolha com métricas e desenho SVG nativo.
- [x] Validar navegador em ambos os temas, typecheck, lint e testes relevantes.
- [x] Compilar, instalar e selecionar Ícone do app localmente para demonstração.
- [x] Atualizar a contribuição de UI preparada; pedir OK antes de push/PR.

## Verificação

O modo `icon` deve sobreviver à leitura de config, envio pelo host e leitura do
payload. Deve escolher a imagem do app mesmo com métricas favoritas e voltar
aos modos anteriores sem mudar as estrelas. O SVG nativo deve ter o mesmo path
do About e ser decodificado pelo AppKit. A seleção no navegador deve emitir
`set-menu-bar-look` com `icon`. Start at Login deve mostrar o ícone do sistema.

## Decisão

- **Decisão:** adicionar uma opção explícita; reutilizar o SVG de medidor do About
  e o carregador SVG nativo existente.
- **Por quê:** o ícone estático anterior era apenas fallback sem métricas;
  retirar estrelas para vê-lo alteraria a configuração do usuário.
- **Alternativas:** substituir Chart/Logos ampliaria a mudança de comportamento;
  trocar somente o fallback não tornaria o novo ícone selecionável.
- **Reverter:** baixo; remover o novo modo. Configurações desconhecidas já caem em Chart.
- **Onde:** seletor de apresentação da barra de menus no macOS.
- **Status:** implementado e aplicado localmente; publicação pendente de OK no chat.


## Resultado e evidências

- UI independente: `feat/tray-app-icon`, commit `51f9ddf`, baseado no upstream `fdb9bcb`; 29 arquivos, +434/-21. O diff final mantém os ícones de Start at Login já existentes no upstream.
- Integração local com a quota: `review/antigravity-and-popover`, commit `5f2041e`. Quota independente preservada em `fix/antigravity-live-quota`, `858ca4f`.
- PASS: 30 testes de menu bar; suites completas independentes 2925 passed/0 failed/22 ignored; integradas 2927 passed/0 failed/23 ignored. Ignorados são opt-in explícitos.
- PASS: Clippy all-targets com warnings negados, rustfmt, changelog-check, cargo machete, suites desktop/plugin/Mint/empacotamento, TypeScript, i18n e bundle de produção. Empacotamento Python: 4 testes.
- PASS: fluxo real Chromium em Classic e Native macOS, claro/escuro, seleção mouse/teclado, comando icon, retorno Chart e estrelas idênticas byte a byte; foco visível e sem overflow em 320/420px. Glyph de login comparado ao Apple/Windows/login conforme plataforma.
- PASS: AppKit decodificou o SVG exato, marcou template e renderizou 18pt a 2x com transparência. Mesmo path do gauge do About. Cinco mutações discriminantes detectadas; fonte restaurada.
- PASS: release integrado concluído em 2m50s. Instalado `/Applications/AI Usage.app`, assinatura ad hoc verificada; hashes dos três executáveis iguais ao pacote; JS/CSS exatos revisados e SVG incorporados; licenças presentes no bundle.
- PASS: config alterada sob o mesmo flock do produto, somente `[tray].menu_bar_style` de `bars` para `icon`; igualdade estrutural comprovou preservação de todos os outros valores. Preferências favoritas preservadas.
- PASS: uma instância instalada em execução (PID 35148), LaunchAgent aponta ao app. Verificação MCP do executável instalado: Gemini 31% semanal e 4% sessão usados, resets corretos e Argon presente. Esses valores são do instante da validação.
- ENV: sandbox impede consulta de processos e leitura de quota local; as verificações correspondentes passaram fora do sandbox. Controle CUA nativo indisponível; a consulta CGWindow retornou somente as janelas ocultas do app, sem a janela do status item. Não foi alegada inspeção visual automatizada do tray instalado.
- NOT RUN: host Windows e Nix build. Aparência Windows foi revisada no Chromium; fileset Darwin foi revisado estaticamente.

Recibo: `/private/tmp/ai-usagebar-app-icon-install-s8tb6x34/installation-receipt.json`.
Backup anterior: `/private/tmp/ai-usagebar-app-icon-install-s8tb6x34/previous`.
Manifesto: `/private/tmp/ai-usagebar-app-icon-install-manifest.json`.
Recibo não secreto do modo anterior: `/private/tmp/ai-usagebar-app-icon-mode.json`.
Logs e capturas: `/private/tmp/ai-usagebar-app-icon-*` e `/private/tmp/ai-usagebar-app-icon-review/`.

As descrições dos dois PRs estão preparadas em `follow-ups/`. Nenhum push, upload de captura ou PR foi feito; pedir autorização ao Djalma antes da publicação.

Limpeza: servidor e aba de teste encerrados; scratch do navegador e os dois bundles duplicados de staging removidos. Recibos, capturas, fontes e backup anterior preservados.

## Publicação autorizada — 2026-11-07

Usuário: "pode enviar e abrir os PRs." Upstream avançou para 1.49.0 (`59573ff`); ambas as branches foram rebaseadas antes da primeira publicação. O range-diff comprovou alteração somente de contexto/posição do changelog, preservando o patch de produção.

- Antigravity: `bcbedec`, https://github.com/akitaonrails/ai-usagebar/pull/597 — 2966 testes passaram, 0 falhas, 24 opt-in ignorados; teste real do relatório repetido separadamente e passou.
- UI: `4e13965`, https://github.com/akitaonrails/ai-usagebar/pull/598 — 2965 testes passaram, 0 falhas, 23 opt-in ignorados.
- Clippy all-targets, rustfmt, changelog e suítes frontend/empacotamento passaram nas branches finais. TypeScript/bundle e cargo machete passaram na UI.
- Capturas antes/depois regeneradas com produção upstream 1.49.0 e UI aprovada, fixture fictícia: favorito 3 estilos x 2 temas; seletor macOS 2 estilos x 2 temas. Composições inspecionadas visualmente.
- Evidência pública no fork: `review/tray-app-icon-screenshots`, commit `9441c2c62f6165493d39dfb31e606a90fa93851c`, somente README, licença e 3 PNGs. Imagens vinculadas ao corpo do PR UI pelo SHA imutável.
- Push atômico das duas branches de produto e da evidência concluído. Conector GitHub retornou 403 na escrita upstream; `gh pr create --body-file` autenticado abriu os dois PRs com sucesso.
- Leitura posterior confirmou abertos, fora de draft, base main, heads exatos e mergeable=true. CI #597 in_progress (run 42409107099); #598 queued (run 42409124733) no instante da verificação. Nenhum merge ou auto-merge solicitado/executado.

Logs finais: `/private/tmp/ai-usagebar-pr-{ui,antigravity}-*`. Servidor de screenshots e navegador isolado encerrados. App local instalado anteriormente não foi alterado nesta etapa de publicação.
