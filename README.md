# Apresentação Aon Re × Albatroz

Apresentação interativa em HTML para os times Albatroz e Aon — proposta de plataforma multi-seguradora para Financial Lines.

## Estrutura

- `index.html` — deck principal (15 slides, navegação por setas / PgUp / PgDn)
- `styles.css` — sistema visual minimalista premium
- `deck-stage.js` — web component que controla navegação, escala, thumbnails e impressão
- `assets/` — logos Albatroz e Aon
- `portal/` — protótipo do FL Portal embedado no slide 7 (autopilot dispara automaticamente)

## Navegação

| Ação | Tecla |
|------|-------|
| Próximo slide | `→` / `PgDn` / `Space` |
| Slide anterior | `←` / `PgUp` |
| Primeiro slide | `Home` |
| Último slide | `End` |
| Voltar ao slide 1 | `R` |
| Ir direto ao slide N | número (`1`..`9`) |

## Hospedagem (GitHub Pages)

Este projeto é estático — basta servir os arquivos. Após o push para GitHub:

1. Acesse **Settings → Pages** no repositório
2. Em **Source**, selecione `Deploy from a branch`
3. Branch: `main` · Pasta: `/ (root)`
4. Salvar — a URL pública aparece após ~1 minuto: `https://<usuário>.github.io/<repo>/`

## Stack

- HTML, CSS, vanilla JS para o deck
- React 18 + Babel standalone (CDN) para o portal embedado
- Tudo client-side, sem build step
