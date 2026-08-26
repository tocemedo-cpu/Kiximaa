# Sistema de Identidade Digital KIXIMA.NET

Este projecto aplica a identidade KIXIMA a partir de uma única fonte global: `app/identity.css`. Todas as páginas, componentes e áreas das personas herdam a mesma paleta, tipografia, geometria e comportamento visual através de `app/layout.tsx`.

## Fundamentos obrigatórios

- **Título e campanhas:** Sora.
- **Interface e texto corrido:** Inter.
- **Paleta:** preto `#111111`, vermelho `#B8202E`, ocre `#D99A05`, marfim `#F7F3EA` e areia `#E8DDCF`.
- **Motivo gráfico:** geometria modular inspirada no Samakaka e no losango concêntrico do monograma.
- **Tom:** africano, rigoroso, próximo, tecnológico e seguro.
- **Assinatura:** “A fonte dos seus negócios.”

## Aplicação por persona

O atributo `data-persona` identifica a área sem criar uma nova marca:

```tsx
<main data-persona="buyer">...</main>
<main data-persona="supplier">...</main>
<main data-persona="company-admin">...</main>
<main data-persona="finance">...</main>
<main data-persona="system-admin">...</main>
```

As personas podem mudar o acento semântico por meio de `--role-accent` e `--role-support`, mas nunca devem redefinir as cores institucionais, as fontes ou a forma do logótipo.

## Regras para novas páginas

1. Criar a página dentro de `app/`; `RootLayout` aplica automaticamente a identidade.
2. Usar as variáveis definidas em `identity.css`; não introduzir valores institucionais isolados no componente.
3. Usar Sora em títulos, navegação e chamadas à acção; Inter em formulários, tabelas e texto funcional.
4. Manter botões primários vermelhos, destaques ocres e fundos institucionais marfim/branco/preto.
5. Preservar contraste, foco visível, navegação por teclado e estados de sucesso, aviso e erro.
6. Não esticar, rodar, redesenhar ou recolorir o monograma fora das versões fornecidas em `public/`.
7. Usar imagens africanas contemporâneas e dignas, relacionadas com o sector apresentado, sem estereótipos.

## Componentes e estados

- `.button--primary`: acção principal.
- `.button--outline`: acção secundária.
- `.button--light`, `.button--dark`, `.button--gold`: variações aprovadas.
- `.persona-accent`, `.persona-accent-bg`, `.persona-accent-border`: utilitários semânticos por persona.
- `--status-success`, `--status-warning`, `--status-danger`: estados operacionais.

Este sistema deve ser o ponto de partida para o portal corporativo, login, dashboards, marketplace, processos de compra, fornecedores, financeiro e administração.
