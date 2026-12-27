# Favoritos e identidade do app

> Atualização posterior: a regressão de fallback agy e o cabeçalho sem e-mail foram corrigidos, instalados em1.49.0 e publicados nos mesmos PRs. Estado atual em `gemini-agy-regression-decisoes.md` (A75c4524, UI6afb529, instalação4f9d73f). Os registros abaixo preservam as rodadas anteriores.

> Registro histórico: a troca do ícone de Start at Login pelo gauge foi revertida por pedido do usuário. A implementação final e instalação são documentadas em `tray-app-icon-decisoes.md`; branch UI atual `feat/tray-app-icon` (`51f9ddf`), integração `5f2041e`. Os números e branches abaixo descrevem a primeira aplicação, já substituída.

## Contexto

O usuário pediu favorito azul, alinhado ao tema, e a troca do logo Apple pelo
SVG de dashboard do About. O único logo Apple do popover está na opção Start
at Login. A publicação de PR exige uma nova autorização após os ajustes.

## Arquivos e detalhes

- `ProviderDetail.tsx` e `index.css`: usar o estado acessível `aria-pressed`
  para aplicar `--accent` ao favorito; a classe de conta ativa não governa
  mais a aparência do favorito.
- `Chrome.tsx`: reutilizar `mdi/gauge` do About no menu Start at Login do macOS.
- `DESIGN.md`: registrar apenas as duas indicações visuais explícitas.
- `CHANGELOG.md`: entrada dos ajustes em Unreleased.

## Tarefas

- [x] Identificar o motivo da estrela amarela e a referência do ícone.
- [x] Implementar usando o token e o SVG existentes.
- [x] Executar testes e typecheck do popover.
- [x] Renderizar claro/escuro e medir cor, foco e dimensões nos estilos suportados.
- [x] Preparar contribuições de quota e UI separadas, sem publicar.
- [ ] Pedir autorização antes de push/PR.

## Verificação

Favorito deve ter a mesma cor computada de `--accent`, inclusive em hover e
foco de teclado, em Classic e Native (macOS/Windows). Ícone do menu macOS deve
ter o mesmo path SVG do About. Conferir layout em largura estreita e normal.

## Decisão

- **Decisão:** separar as contribuições de quota e UI para revisão; reutilizar
  `aria-pressed`, `--accent` e `mdi/gauge`.
- **Por quê:** a estrela estava herdando a aparência amarela de conta ativa;
  nenhum novo token, ícone ou estado é necessário.
- **Alternativas:** mudar a classe de conta ativa inteira ampliaria o escopo;
  desenhar outro ícone duplicaria a referência fornecida.
- **Reverter:** baixo; os ajustes são locais aos três arquivos de UI.
- **Onde:** popover compartilhado.
- **Status:** em curso, sem publicação autorizada.


## Verificação executada

- PASS: `npm test`, `npx tsc --noEmit -p .` e build de produção do popover.
- PASS: navegador Chromium isolado com dados fictícios; 3 estilos x 2 temas. Favorito em `--accent` em repouso, hover e foco; foco com outline de 2px; controle 24px e glifo 16px; alternância de favorito funcional; sem overflow em 320px e 420px.
- PASS: mesmo path SVG no menu Start at Login e no About para macOS; screenshots revisadas visualmente.
- PASS: igualdade computada entre fundo do ícone About e estrela favorita em cada uma das 6 combinações.
- PASS: branch UI `9c6556e`: 2924 testes Rust, zero falhas, 22 ignorados opt-in. Clippy all-targets sem avisos, rustfmt, changelog-check e contratos GNOME/KDE/Omarchy/popover/Mint/empacotamento macOS passaram.
- PASS: branch integrada `13dd015`: 2926 testes Rust, zero falhas, 23 ignorados opt-in, Clippy sem avisos.
- NOT RUN: host Windows nativo. A aparência Windows foi verificada apenas em Chromium.

A primeira tentativa de medir geometria ocorreu durante a animação de troca de tela. A verificação definitiva espera a tela estabilizar antes de medir; não foi preciso alterar geometria no produto.

## Por que o About aparece com outro azul

O About usa `--accent`, resolvido pela paleta de cada estilo. No Native Windows escuro o fallback é `#60cdff`; no Native macOS é `#0d6fff`; Classic usa `#007aff` no claro e `#0a84ff` no escuro. As estrelas favoritas agora acompanham o mesmo token do About e dos controles de seleção. A variação entre estilos é intencional; a validação confirma consistência dentro de cada estilo e tema.

## PRs preparados

1. Quota: `fix/antigravity-live-quota`, commit `858ca4f`.
2. UI: `fix/popover-favorite-brand`, commit `9c6556e`, independente do primeiro.
3. Build local com ambos: `review/antigravity-and-popover`, commit `13dd015`.

As três branches são locais. Descrições revisáveis em `follow-ups/pr-antigravity-local-quota.md` e `follow-ups/pr-popover-favorites-brand.md`. Nenhum push ou PR executado. O registro e os scripts/capturas de inspeção não integram os commits públicos preparados.


## Aplicação local

PASS: build de release integrado `13dd015` concluído em 4m39s. O pacote foi assinado ad hoc e instalado com backup; uma instância nova foi iniciada (PID 47307). Os três executáveis instalados têm os mesmos hashes do pacote. O binário do tray contém os bytes exatos do JS e CSS revisados no navegador.

A verificação pelo executável instalado confirmou quota Antigravity preservada: 26% semanal e 39% na sessão usados, com Argon e reset semanal correto. Não foi alegada inspeção visual nativa automatizada; a revisão visual foi no navegador isolado, usando o mesmo bundle incorporado ao app.

Backup anterior à aplicação visual: `/private/tmp/ai-usagebar-antigravity-install-_l2kusha/previous`; recibo em `/private/tmp/ai-usagebar-antigravity-install-_l2kusha/installation-receipt.json`.

Servidor e aba de teste encerrados. Removidos os arquivos temporários do navegador no repositório e o pacote de staging duplicado; capturas, scripts, logs e backup preservados para revisão/rollback. Os artefatos Cargo permanecem para a publicação prevista.

Pendente somente autorização explícita para enviar as branches e abrir os dois PRs, como solicitado pelo usuário.
