---
name: "Grupo Santorini Eventos"
description: "Elegância de um caderno editorial tocado pela maré."
colors:
  paper: "#f1e9dd"
  paper-soft: "#f5eee4"
  paper-deep: "#e8ddcf"
  ink: "#01405e"
  ink-deep: "#082f45"
  sea-glass: "#6e96a5"
  sea-light: "#a8c1c5"
  brass: "#b09060"
  coral: "#d9a697"
  night: "#062c42"
  white: "#fffdf8"
  error: "#ffd6cc"
typography:
  display:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "clamp(4rem, 7vw, 6rem)"
    fontWeight: 400
    lineHeight: 0.88
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "clamp(3.4rem, 6vw, 6rem)"
    fontWeight: 400
    lineHeight: 0.88
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "clamp(3rem, 5.4vw, 5.4rem)"
    fontWeight: 400
    lineHeight: 0.88
    letterSpacing: "-0.035em"
  body:
    fontFamily: "Manrope, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.75
    letterSpacing: "normal"
  label:
    fontFamily: "Manrope, Segoe UI, sans-serif"
    fontSize: "0.72rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.14em"
  control-editorial:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "normal"
  form-title:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "1.55rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "normal"
rounded:
  square: "0"
  round: "50%"
spacing:
  page-gutter: "clamp(1.25rem, 4vw, 4.75rem)"
  section-y: "clamp(8rem, 12vw, 12rem)"
  editorial-gap: "clamp(3rem, 8vw, 10rem)"
  button: "1.15rem 1.35rem"
  submit: "1.25rem 1.4rem"
  field: "0.8rem 0"
  choice: "0.75rem"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    typography: "{typography.control-editorial}"
    rounded: "{rounded.square}"
    padding: "{spacing.button}"
  button-primary-hover:
    backgroundColor: "{colors.paper-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.control-editorial}"
    rounded: "{rounded.square}"
    padding: "{spacing.button}"
  button-submit:
    backgroundColor: "{colors.paper-soft}"
    textColor: "{colors.night}"
    typography: "{typography.body}"
    rounded: "{rounded.square}"
    padding: "{spacing.submit}"
    width: "100%"
  button-submit-hover:
    backgroundColor: "transparent"
    textColor: "{colors.paper-soft}"
    typography: "{typography.body}"
    rounded: "{rounded.square}"
    padding: "{spacing.submit}"
    width: "100%"
  navigation-link:
    backgroundColor: "transparent"
    textColor: "{colors.ink-deep}"
    typography: "{typography.label}"
    rounded: "{rounded.square}"
  event-selector:
    backgroundColor: "transparent"
    textColor: "{colors.paper-soft}"
    typography: "{typography.control-editorial}"
    rounded: "{rounded.square}"
    padding: "1.1rem 0"
    width: "100%"
  choice-tile:
    backgroundColor: "transparent"
    textColor: "{colors.paper-soft}"
    typography: "{typography.label}"
    rounded: "{rounded.square}"
    padding: "{spacing.choice}"
    height: "4.5rem"
  choice-tile-selected:
    backgroundColor: "{colors.paper-soft}"
    textColor: "{colors.night}"
    typography: "{typography.label}"
    rounded: "{rounded.square}"
    padding: "{spacing.choice}"
    height: "4.5rem"
  text-field:
    backgroundColor: "transparent"
    textColor: "{colors.paper-soft}"
    typography: "{typography.body}"
    rounded: "{rounded.square}"
    padding: "{spacing.field}"
    width: "100%"
  media-caption:
    backgroundColor: "rgba(1, 64, 94, 0.82)"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    rounded: "{rounded.square}"
    padding: "0.6rem 0.75rem"
  media-plane:
    backgroundColor: "{colors.paper-deep}"
    rounded: "{rounded.square}"
    width: "100%"
  tide-divider:
    textColor: "{colors.ink}"
    height: "5.75rem"
    width: "100%"
  brand-seal:
    textColor: "{colors.brass}"
    size: "clamp(5rem, 7vw, 7.25rem)"
---

# Design System: Grupo Santorini Eventos

## Overview

**Creative North Star: "Caderno de Marés"**

O sistema traduz a elegância de um caderno editorial tocado pela maré. Papel de algodão quente, azul-marinho, fotografia sea-glass, hairlines de latão e serif editorial compõem um mundo calmo, romântico, praiano e sofisticado, sem recorrer a clichês náuticos. A densidade é baixa e contemplativa: fotografia real cria o encanto; tipografia, papel e linhas finas organizam a leitura.

A composição aprovada, **Horizonte Contínuo**, conduz a landing page por uma sequência deliberada: encanto inicial, dois espaços, possibilidades, fragmentos e orçamento. O primeiro viewport pertence ao primeiro quadro da animação; um dock de papel curvo recebe headline e CTA, a linha de maré cruza a dobra, e “Dois espaços, duas propostas.” já entra no campo visual. A identidade permanece editorial mesmo quando passa do papel diurno ao campo noturno do formulário.

Este registro carboniza a implementação **Caderno de Marés**, grounded form 1 of 7, composição **Horizonte Contínuo**, seed `44de60a7`. A revisão final Impeccable classificou a superfície como **SHIP**.

**Key Characteristics:**

- Fotografia real e luminosa domina antes que a copy explique.
- Papel quente e azul-marinho alternam planos contínuos, nunca cartões genéricos.
- Cormorant Garamond dá voz editorial; Manrope mantém navegação e dados precisos.
- Uma única linha de maré conecta revelação, progresso, fotografia e passagem ao formulário.
- Hairlines, controles quadrados e acentos raros de latão/coral preservam contenção.

**The One Tide Rule.** A linha de maré é o único sistema decorativo global; ela organiza transições e progresso, sem competir com a fotografia.

## Colors

A paleta é salgada e material: papéis quentes sustentam a leitura, azuis marinhos dão autoridade, e cores costeiras aparecem como memória da fotografia.

### Primary

- **Azul-marinho Santorini** (`ink`): voz principal da marca, usada em títulos, CTA, linhas de maré, links e estados escuros sobre papel.
- **Tinta profunda** (`ink-deep`): texto corrido e estados de maior contraste; também aprofunda hover do WhatsApp flutuante.

### Secondary

- **Vidro-do-mar** (`sea-glass`): campo de segurança para fotografia, botânicos discretos e atmosfera costeira.
- **Bruma costeira** (`sea-light`): marca botânica muito diluída sobre a seção noturna; nunca substitui o papel como fundo editorial.

### Tertiary

- **Latão de areia** (`brass`): selo, sublinhados e microdetalhes de prestígio. Deve permanecer fino e raro.
- **Coral de pôr do sol** (`coral`): foco de teclado e caret; é um sinal funcional, não uma cor de grandes superfícies.
- **Coral de alerta** (`error`): texto e regra inferior de erros sobre o fundo noturno.

### Neutral

- **Papel de algodão** (`paper`): fundo editorial dominante e dock curvo do hero.
- **Papel luminoso** (`paper-soft`): texto sobre marinho, seleção de opções e botão final do formulário.
- **Papel profundo** (`paper-deep`): trilhos, fallback de imagens e contraste discreto entre superfícies.
- **Noite marinha** (`night`): seções de experiências e orçamento; faz a transição de dia para noite sem trocar de identidade.
- **Branco salino** (`white`): texto de alto contraste e legendas sobre fotografia.

**The Paper-and-Ink Rule.** Papel quente e azul-marinho sustentam a maior parte de cada tela; vidro-do-mar, latão e coral aparecem como acentos raros e funcionais.

**The No-Gradient Rule.** Campos de cor são planos. Variação vem da fibra do papel, da fotografia e da transparência controlada, nunca de gradientes.

## Typography

**Display Font:** Cormorant Garamond (com Georgia e serif como fallbacks)  
**Body Font:** Manrope (com Segoe UI e sans-serif como fallbacks)

**Character:** A serif de alto contraste comunica romance, tradição e leveza; a sans geométrica mantém rótulos, navegação e informações operacionais sóbrios. Itálico é um gesto pontual de voz — usado no “momento” do hero e na passagem entre os dois espaços — não um estilo de corpo.

### Hierarchy

- **Display** (400, fluido, line-height 0.88): hero em grande escala, com limite de cerca de 8–8,5 caracteres por linha. No desktop usa o token `display`; no telefone ajusta-se para `clamp(3.45rem, 16vw, 4.6rem)`.
- **Headline** (400, fluido, line-height 0.88): títulos principais de seção com o token `headline`; em telas estreitas usa `clamp(3rem, 14vw, 4.25rem)`.
- **Title** (400, fluido, line-height 0.88): títulos dos espaços e demais chamadas editoriais com o token `title`.
- **Form Title** (400, 1.55rem, line-height 1): legends e labels que abrem grupos do formulário.
- **Body** (400, 1rem, line-height 1.75): explicação e apoio, normalmente limitada a 35–42ch; notas pequenas podem chegar a 58ch.
- **Control Editorial** (400, 1.25rem, line-height 1): CTA principal e legendas que precisam de calor editorial sem virar headline.
- **Label** (600, 0.58–0.75rem, tracking 0.08–0.42em): navegação, microlegendas, datas, rotas e captions; geralmente em caixa alta.

**The Editorial Contrast Rule.** Cormorant Garamond fala em títulos e momentos; Manrope organiza navegação, dados e ação. Não troque seus papéis.

## Layout

O sistema usa planos assimétricos de página inteira e um gutter responsivo (`page-gutter`). Seções de conteúdo chegam a 88–90rem, mas fotografia e fundos escuros podem sangrar até as bordas. Espaços amplos são intencionais: os intervalos editoriais usam `editorial-gap`, e as grandes seções usam `section-y`.

Na abertura, o hero tem no mínimo `max(640px, 82svh)`. A animação cobre todo o plano desde o primeiro quadro, sem fotografia duplicada por baixo; o dock curvo nasce da borda esquerda, mede no máximo 34rem/42vw e não pode parecer um card. O título e o CTA ocupam o dock enquanto o fim do hero deixa a seção seguinte entrar no fold. A linha de maré percorre toda a largura e resolve a passagem entre os planos.

Nos dois espaços, grids com proporções desiguais alternam texto e imagem: primeiro um bloco de copy menor junto a uma imagem maior; depois a composição se inverte. Experiências divide lista e fotografia; a galeria usa um trilho horizontal com quadros alternados verticalmente; orçamento divide introdução/resumo sticky e formulário. Esta sequência pertence à landing page atual e deve ser preservada ao mantê-la: encanto → dois espaços → possibilidades → fragmentos → orçamento.

### Responsive behavior

- **Até 1050px:** navegação e assinatura compactam; o dock de papel fica mais largo; grids permanecem em duas colunas.
- **Até 800px:** o menu vira um painel editorial de tela inteira; grids passam a uma coluna; a segunda história mantém copy antes da imagem; a galeria vira scroll horizontal com snap; o resumo sticky do orçamento some; o hero passa a 100svh e amplia deliberadamente a mesma foto (`background-size: 180% auto`) para eliminar qualquer chrome da fonte.
- **Até 560px:** o gutter fixa em 1.2rem; tipografia e selo reduzem; pares de campos empilham; opções passam de três para duas colunas; o WhatsApp flutuante vira um controle quadrado de 3.2rem com rótulo visualmente oculto.
- **Largura mínima:** 320px. Nunca introduza overflow horizontal fora do trilho de galeria previsto.

**The Horizon Rule.** Fotografia e papel formam planos contínuos e assimétricos; o dock do hero é um recorte arquitetônico, nunca um cartão flutuante.

## Elevation & Depth

O sistema é plano por padrão e não usa sombras em controles, menus, seletores ou painéis. Profundidade vem da fotografia, do contraste papel/imagem, do recorte curvo, de sobreposição e da fibra discreta. A única sombra ambiental é a queda quase imperceptível do papel do hero sobre a fotografia (`drop-shadow(16px 10px 25px rgba(7, 47, 69, 0.08))`); ela descreve material, não elevação de UI.

### Shadow Vocabulary

- **Paper overlap:** sombra difusa e de baixa opacidade exclusiva do recorte de papel do hero; não reutilizar em cards ou botões.

**The Flat-by-Default Rule.** Controles e superfícies permanecem planos; profundidade vem de fotografia, textura, recorte e sobreposição.

## Shapes

Controles, campos e planos fotográficos têm cantos retos (`square`). Divisórias são hairlines de 1px; a rota de maré mede 1.2px e ícones lineares ficam entre 1.1px e 1.45px. O foco usa contorno coral de 2px com offset de 4px. O selo circular e o ponto de progresso são as únicas formas redondas recorrentes.

A curva pertence ao dock de papel e à linha de maré, ambas desenhadas em SVG responsivo. Ramos botânicos lineares podem aparecer nas margens, com baixa opacidade e contagem legível de folhas. Setas, ondas, selo e botânicos são SVGs autorais inline, sempre finos; ornamento não deve ser substituído por biblioteca de ícones preenchidos, emojis ou símbolos náuticos literais.

**The Square Control Rule.** Botões, campos, seletores e planos de imagem usam cantos retos; círculos ficam reservados ao selo e aos pontos de progresso.

## Components

### Navigation

- **Style:** header fixo e transparente sobre o hero; após 36px de scroll, torna-se papel quase opaco e reduz a altura de 5.7rem para 4.5rem.
- **Typography:** links Manrope pequenos, semibold, espaçados e em caixa alta; wordmark combina micro-label Manrope e nome em Cormorant.
- **States:** links desenham uma hairline da direita para a esquerda em hover/foco; o CTA mantém sublinhado e desloca a seta 0.4rem.
- **Mobile:** a 800px, um botão de 2.75rem abre menu de tela inteira em papel texturizado; as duas linhas do ícone formam um X e o body deixa de rolar.

### Buttons and Text Links

- **Primary:** retângulo marinho com texto salino, Cormorant 1.25rem, padding `button` e largura mínima de 17.5rem. Em hover/foco, inverte para papel luminoso e tinta marinha.
- **Submit:** retângulo de largura total em papel luminoso sobre noite marinha, padding `submit`, borda de 1px; em hover/foco fica transparente com texto claro.
- **Inline links:** não viram pills; usam texto Manrope pequeno, caixa alta, tracking amplo, hairline inferior e seta linear.
- **Floating WhatsApp:** marinho, quadrado, com borda clara translúcida; fica oculto no hero e durante a seção de orçamento para não duplicar a ação.

### Experience Selector

Lista editorial sobre o campo noturno. Cada opção ocupa toda a largura, usa Cormorant fluido e separadores claros translúcidos. Hover, foco e seleção deslocam o texto 0.8rem, clareiam a cor e revelam a seta; `aria-pressed` carrega o estado sem depender apenas do visual.

### Photography and Media Planes

- **Opening media:** cada rota usa somente sua animação fornecida; o primeiro quadro permanece parado durante a mensagem inicial e substitui a antiga fotografia sobreposta.
- **Editorial planes:** imagens são flush, sem radius ou shadow, com `object-fit: cover`; os recortes preservam pessoas, arquitetura, flores e horizonte. Captions usam placa marinha translúcida, quadrada, com label em caixa alta.
- **Gallery:** retratos com proporção 0.72, saturação discretamente contida em repouso e ampliação máxima de 1.018 no hover. O rail aceita arraste direto por mouse/caneta, gesto no mobile, teclado e a régua de posição; o snap é suspenso enquanto o ponteiro arrasta.
- **Provenance:** cada raster de shipping deve manter origem ou prompt em metadata embutida e sidecar correspondente. `public/images/ASSETS.md` é o inventário humano e deve ser atualizado junto com qualquer inclusão ou troca.

### Inputs and Choices

- **Fields:** fundo transparente, cantos retos e apenas regra inferior clara; labels/legends em Cormorant 1.55rem. Foco clareia a regra, erro a torna coral e exibe mensagem textual vinculada por `aria-describedby`.
- **Choice tiles:** grid de hairlines, três colunas no desktop e duas em telefones; seleção inverte para papel luminoso sobre noite marinha. O radio nativo permanece semanticamente disponível.
- **Checkbox:** quadrado de 1.15rem, borda fina e preenchimento central; foco visível coral no controle customizado.
- **Behavior:** o formulário valida celebração, convidados, data, horário, espaço e nome, move o foco para o primeiro erro e mantém um resumo em `aria-live="polite"` no desktop.
- **Handoff:** a ação final monta uma mensagem predefinida e abre o WhatsApp público `5598988856889` em nova aba. Os dados não são salvos, o site não consulta agenda e a ação não confirma disponibilidade ou reserva.

### Tide Route, Seal and Botanical Marks

A rota é um SVG responsivo contínuo com ticks e labels; seu traço acompanha `--page-progress` e reaparece como divisor. O selo circular combina dois textos e duas ondas em hairline de latão. Botânicos são marginais, finos e de baixa opacidade. Todos são decorativos (`aria-hidden`) e nunca substituem conteúdo ou affordance.

### Motion and Accessibility

O movimento usa easing de maré `cubic-bezier(0.16, 1, 0.3, 1)`: a frase inicial ocupa os primeiros 13% do percurso do hero e desaparece conforme a rolagem, sem temporizador; só então a mídia começa sua transformação. Reveals de scroll duram 920ms, a troca de fotografia 850ms e microtransições 220–350ms. A mídia conclui a transformação entre 76% e 78% do percurso; o restante mantém a composição final fixa para leitura antes da próxima seção. Parallax e deslocamento do rail usam atualização linear de 120ms e devem permanecer lentos e pequenos. A introdução pode reaparecer ao retornar ao topo, mas nunca bloqueia conteúdo depois do seu capítulo.

Com `prefers-reduced-motion: reduce`, smooth scroll é removido, animações/transições caem para 0.01ms e parallax/rail perdem transform. Preserve skip link, landmarks, hierarquia de headings, alt text autoral, labels completos, `aria-expanded`, `aria-controls`, `aria-pressed`, `aria-invalid`, mensagens de erro e foco coral visível. Conteúdo não pode depender de motion, cor ou SVG decorativo para fazer sentido.

**The Tide Motion Rule.** Movimento é lento, direcional e ligado à passagem da maré; não espalhe loops, bounces ou ornamentos animados pela interface.

**The Honest Handoff Rule.** O formulário apenas compõe uma mensagem e abre o WhatsApp `5598988856889`; nunca descreva isso como envio, salvamento, disponibilidade ou reserva confirmada.

### Sistema de espaços gêmeos

- **Porta de entrada (`/`):** composição dividida entre horizonte e jardim, com uma folha de papel central e dois alvos inteiros, legíveis e tocáveis. Em telas estreitas, os espaços se empilham sem perder seus nomes ou chamadas.
- **Santorini (`/santorini`):** mantém azul-marinho, espuma, latão e o filme de maré controlado pelo scroll.
- **Quintal (`/quintal`):** herda estrutura, tipografia e ritmo do grupo, trocando a tinta por verde-folha (`#304b34`) e a noite por verde profundo (`#1c3324`). Sua abertura usa exclusivamente o vídeo de folhas fornecido pelo cliente; o primeiro quadro da animação assume o papel de imagem inicial, sem fotografia sobreposta.
- **Travessia:** o primeiro item da navegação de cada espaço leva ao irmão (“Ir para o mar” / “Ir para o quintal”), sem esconder o restante da navegação.
- **Movimento do Quintal:** `leaves-to-paper.mp4` ocupa a mesma função narrativa da maré: o scroll conduz uma camada descendente de folhas sobre a fotografia até ela se transformar em papel. A reprodução deve ser interpolada continuamente, aceitar retorno ao rolar para cima e preservar o último frame sob a superfície final de papel.

## Do's and Don'ts

### Do:

- **Do** deixe a fotografia real provar atmosfera e escala antes de adicionar explicação.
- **Do** preserve o primeiro quadro e o enquadramento das animações como abertura, sem adicionar uma fotografia concorrente por baixo.
- **Do** mantenha papel quente, campos planos, textura de fibra discreta, hairlines de 1px e grandes áreas de respiro.
- **Do** use a linha de maré como único sistema decorativo global e mantenha selo/botânicos subordinados.
- **Do** preserve a sequência da landing page: encanto → dois espaços → possibilidades → fragmentos → orçamento.
- **Do** mantenha o formulário honesto, acessível por teclado e explícito sobre abrir o WhatsApp sem salvar ou confirmar reserva.
- **Do** registre origem, data de observação ou prompt de todo novo raster em metadata, sidecar e `public/images/ASSETS.md`.

### Don't:

- **Don't** introduza gradientes, glassmorphism, sombras de UI, pills, radius genérico ou grids de cards arredondados.
- **Don't** transforme a composição em template centralizado de casamento de luxo ou em coleção de blocos simétricos.
- **Don't** use âncoras, timões, conchas, barcos, bússolas ou outros clichês náuticos como decoração recorrente.
- **Don't** substitua fotografia real por ilhas stock genéricas, nem recoloque interface social, moldura de dispositivo ou browser.
- **Don't** invente logo, preços, capacidades, endereço, depoimentos, parceiros, prêmios ou disponibilidade.
- **Don't** faça coral ou latão dominar uma tela; a raridade desses acentos é parte do refinamento.
- **Don't** dependa de movimento, hover ou cor isolada para comunicar conteúdo, estado ou erro.
