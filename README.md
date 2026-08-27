# Viela Gastronômica — Cardápio Digital (Vitrine)

Site demo de vitrine digital para pitch. Construído a partir de export do Google Stitch, com dados reais confirmados via pesquisa (`prompt_design_stitch.md`). Não é um site de delivery: não existe carrinho, sacola, cupom ou cálculo de frete — cada card tem um botão **"Peça pelo WhatsApp"** que abre uma conversa já com o nome do prato preenchido.

## Cardápio Demonstrativo

Todos os produtos e preços estão marcados com `exemplo: true` em `js/produtos-data.js`, e o site mostra um aviso fixo no topo: "CARDÁPIO DEMONSTRATIVO". Os NOMES e descrições de **Antipasti**, **Primi & Secondi** e **Dolci** vieram do export do Stitch (telas `menu_antipasti`, `menu_primi_secondi`, `menu_dolci`, desktop + suas versões mobile) — não são confirmação de que esses pratos existem no cardápio real da Viela. A ficha de pesquisa confirma apenas a **estrutura** do menu ("bio confirma menu em três etapas, drinks"), não os pratos específicos.

A categoria **Drinks** não veio desenhada em nenhuma tela do export — o Stitch só produziu telas para "Menu em 3 Etapas" (Antipasti/Primi & Secondi/Dolci) e a home. Os 4 itens de Drinks (Aperol Spritz, Negroni della Viela, Limoncello Spritz, Taça de Vinho da Casa) foram adicionados aqui, sem foto, no mesmo padrão visual, só para cobrir a seção que a ficha confirma que existe.

## Dados reais confirmados

- Endereço: R. 136-D, 91 - St. Sul, Goiânia - GO, 74093-290
- Telefone/WhatsApp: (62) 3541-3263
- Instagram: [@vielagastronomica](https://instagram.com/vielagastronomica) — 103,6 mil seguidores (segundo maior perfil do lote)
- Nota Google: 4,5★, 2,2 mil avaliações
- Faixa de preço observada: R$ 80–160
- Tipo de cozinha: italiana / autoral, menu em três etapas (entrada, principal, sobremesa)

**Não confirmado — de propósito ausente do site:** horário de funcionamento. A ficha de pesquisa não traz nenhum horário confirmado para a Viela (diferente do projeto irmão Boteco Posto 15, que tinha "todos os dias, a partir das 11h" confirmado). Por isso o site **não exibe nenhum horário nem badge de "aberto agora"** — mostrar isso seria inventar um dado. Se o cliente confirmar o horário, ele pode ser adicionado ao header/rodapé.

## O que o export do Stitch precisou de ajuste

- **Sem seção de Drinks no export**: como descrito acima, a ficha confirma que existe uma seção "Drinks" no cardápio real, mas nenhuma tela do Stitch a desenhou. Os 4 itens foram criados aqui do zero, claramente marcados como exemplo.
- **Preços divergentes entre desktop e mobile para o mesmo prato**: o export gerou valores diferentes para os mesmos pratos em telas diferentes — ex. Risotto ai Funghi = R$ 98 na tela desktop (`menu_primi_secondi`) vs. R$ 85 na tela mobile (`primi_secondi_mobile`); Tagliatelle al Tartufo = R$ 110 vs. R$ 92; Tiramisu Classico = R$ 38 (desktop, em reais) vs. **€ 12** (mobile, em euros!); Cannoli Siciliani = R$ 28 vs. € 11; itens de Antipasti no mobile vieram inteiramente em euros (€ 10–18) enquanto o desktop veio em reais. A tela **desktop** foi usada como fonte única de texto/preço para eliminar essa divergência — o site final não mistura valores das duas telas em nenhum produto.
- **Imagem quebrada no export**: a tela desktop de Dolci (`menu_dolci/screen.png`) renderiza a foto do Cannoli Siciliani como um retângulo de texto ("Dolci / Cannoli Siciliani 24pt / Crisp shell...") em vez da foto do prato — parece uma falha de carregamento do hotlink de IA no momento da captura. A versão mobile (`dolci_mobile/screen.png`) do mesmo item renderiza corretamente como foto real, então a imagem usada no site final para o Cannoli veio da tela mobile.
- **Itens de Antipasti sem foto no desktop**: a tela desktop de Antipasti não tem fotos por item (só uma foto de capa da seção); a tela mobile tem fotos individuais para os 2 primeiros itens (Arancini di Ragù, Burrata con Pesto), que renderizam corretamente — essas duas imagens (hotlinks `lh3.googleusercontent.com/aida-public`, geradas por IA pelo próprio Stitch) foram reaproveitadas no site. Carpaccio di Manzo e Bruschetta Classica ficaram sem foto (`imagem: null`) porque não existe imagem utilizável para eles em nenhuma das duas telas.
- **Primi & Secondi sem foto por item**: nem desktop nem mobile desenharam foto individual por prato nessa seção (só uma foto de capa). A foto de capa do desktop (um risoto visto de cima) bate com a descrição do "Risotto ai Funghi", então foi usada só nesse item; os outros 3 pratos da seção ficaram sem foto.
- **Ícone de sacola de compras no header mobile**: as três telas mobile (`in_cio_mobile`, `antipasti_mobile`, `primi_secondi_mobile`, `dolci_mobile`) traziam um ícone `shopping_bag` (sacola) no canto superior direito do header — removido, junto com qualquer outro resquício de carrinho/e-commerce, para manter o padrão de vitrine sem checkout.
- **Idioma misto**: várias telas do export vieram com `<html lang="en">` e textos em inglês (hero, seção "Primi & Secondi", rodapé "Reservations / Contact Us / Privacy Policy", copyright), mesmo a ficha pedindo explicitamente português do Brasil. Todo o texto visível no site final foi traduzido/reescrito em PT-BR.
- **Badge de avaliação em vez de horário fabricado**: o header original usava um chip de status (ex.: horário ou "aberto agora"). Substituído por um chip com dado confirmado pela pesquisa — nota do Google (4,5★, 2,2 mil avaliações) — em vez de inventar horário de funcionamento.
- **Links mortos no rodapé e na navegação**: "Reservations", "Contact Us", "Privacy Policy" e afins eram `href="#"` sem função. O rodapé final tem WhatsApp real (`wa.me/556235413263`), Instagram real (`instagram.com/vielagastronomica`) e endereço como link funcional para o Google Maps.
- **Botão "Peça pelo WhatsApp" sem link**: os cards de prato do export não tinham nenhuma função de pedido real. Ligados a `pedirPeloWhatsapp(produtoId)` em `js/main.js`, que abre `wa.me` com o nome do prato já preenchido na mensagem.
- **Barra inferior mobile**: a versão original trazia "Reservations / Location / Contact" como itens de app. Simplificada para "Menu / Pedir (WhatsApp) / Instagram", coerente com uma vitrine estática sem conta de usuário.

## Rodando localmente

```bash
npm install
npm run dev
```

Sobe o Tailwind em modo watch + live-server na porta **4114**.

Para gerar o CSS de produção sem subir servidor:

```bash
npm run build:css
```

## Teste ao vivo — confirmado

O site foi testado rodando (`npm run build:css` + servidor estático local na porta 4114) com o navegador:

- `window.PRODUTOS` carrega via `<script src="js/produtos-data.js">` real no `index.html`, seguido de `js/main.js` — 15 produtos em 4 categorias renderizados dinamicamente em `#menu-container`. Nenhum dado é hardcoded no HTML.
- Sem console errors em nenhuma das duas resoluções testadas.
- **Desktop (1440×900)**: nav superior em `display: flex`, barra inferior mobile em `display: none`, header com 560px de altura conforme o design, `document.documentElement.scrollWidth === clientWidth` (sem scroll horizontal), zero links `href="#"`, links de WhatsApp/Instagram/endereço do rodapé resolvendo para as URLs corretas.
- **Mobile (375×812, viewport exato pedido)**: `scrollWidth === clientWidth === 375` (sem scroll horizontal), nav superior oculta e barra inferior visível, botão flutuante de WhatsApp visível e inteiramente dentro do viewport (acessível ao toque), as 6 imagens de prato hotlinkadas carregando com sucesso (`complete: true`, `naturalWidth > 0`).
- Geração do link de pedido verificada: clicar em "Peça pelo WhatsApp" no card do Carpaccio di Manzo, por exemplo, monta `https://wa.me/556235413263?text=Olá! Vim pelo site da Viela Gastronômica e gostaria de saber mais sobre: Carpaccio di Manzo`.
- Nenhuma menção a carrinho/sacola/cupom/frete no texto da página; nenhum badge de "aberto agora" ou horário fabricado.

## Pendências que dependem do cliente

- Confirmar se os pratos do cardápio (Arancini di Ragù, Burrata con Pesto, Risotto ai Funghi, Lasagna de Cordeiro, Tiramisu Classico, etc.) refletem o cardápio real da Viela ou se são só placeholders de formato — nenhum foi confirmado com o cliente, vieram do export do Stitch.
- Confirmar horário de funcionamento (ausente da pesquisa e do site).
- Confirmar se (62) 3541-3263 é de fato o número usado para WhatsApp/pedidos (a ficha lista como "Telefone/WhatsApp", mas vale confirmar antes de qualquer uso real com o cliente).
- Fotos reais dos pratos e do ambiente — todas as imagens atuais são geradas por IA pelo próprio Stitch (hotlinks `lh3.googleusercontent.com/aida-public`), mantidas como vieram no export; não são fotos da Viela.

## Auditoria de bugs — 2026-08-26

Auditoria independente e adversarial de uma sessão anterior (que não construiu o site), revalidando cada afirmação deste README lendo o código real em vez de confiar nele. Todos os 13 itens do checklist de auditoria foram conferidos:

- `window.PRODUTOS`/`window.CATEGORIAS` confirmados como única fonte de dados, carregando de fato via `<script src="js/produtos-data.js">` no `index.html` publicado (confirmado por requisição de rede real ao rodar o servidor, não só leitura do arquivo).
- Sem carrinho/sacola/cupom/frete/checkout em qualquer lugar do código (grep vazio fora dos comentários que explicam a ausência proposital).
- Sem divergência de conteúdo entre viewports — página única e responsiva, mesmo `window.PRODUTOS` usado em qualquer largura, sem HTML duplicado.
- `<meta name="robots" content="noindex, nofollow">` confirmado no `<head>`.
- Nenhuma promessa fabricada encontrada (sem horário, sem "aberto agora", sem desconto/frete inventado).
- Todos os 15 produtos confirmados com `exemplo: true`; banner "CARDÁPIO DEMONSTRATIVO" fixo confirmado no topo.
- `npm install` rodado do zero (com `node_modules` removido antes) — instalação limpa. `npm run build:css` gerado do zero — `dist/output.css` real do Tailwind (custom properties `--tw-*`, 19KB minificado), não um stub.
- Zero `href="#"` no HTML (grep vazio).
- Botão flutuante do WhatsApp em 375×812 medido com `getBoundingClientRect()` + `elementFromPoint()` no centro: elemento no ponto é o próprio ícone dentro do botão, sem sobreposição com a barra inferior (gap de ~4px entre eles) — clicável de verdade.
- As 7 imagens usadas no site (hero + 6 pratos) baixadas e inspecionadas visualmente uma a uma: todas são fotos de comida/ambiente geradas por IA, sem UI de app, ícone de carrinho ou texto de interface queimado na imagem. Confirmado visualmente que `menu_dolci/screen.png` (export desktop) realmente renderiza o Cannoli Siciliani como um cartão de texto quebrado, e que a imagem usada no site (vinda da tela mobile) é uma foto real e carrega com sucesso.
- Busca testada digitando de verdade (evento `input` disparado): filtra por nome/descrição, mostra estado "nenhum item encontrado" e restaura os 15 itens ao limpar. Chips de categoria testados com clique real: alternam classe ativa e navegam para a âncora (`window.location.hash` muda). Botões "Peça pelo WhatsApp"/Instagram testados via override de `window.open`: URLs geradas conferem exatamente com o exemplo do README.
- Servidor local (`npm run build:css` + `live-server` na porta 4114) testado ao vivo: sem erros de console, todas as requisições de rede (HTML/CSS/JS) retornando 200, sem scroll horizontal em 1440px nem em 375px.

**Nenhum bug foi encontrado no código do site** — todas as afirmações da seção "Teste ao vivo — confirmado" acima se sustentaram sob teste independente.

**Um problema foi encontrado e corrigido fora do código**: o zip de entrega anterior (`viela-gastronomica-site-pronto.zip`) estava incluindo a pasta `stitch-export/` inteira (código bruto do export do Stitch + screenshots de várias centenas de KB cada, incluindo a captura com a imagem quebrada do Cannoli), quando deveria conter só os arquivos do site pronto. O zip foi regenerado excluindo `node_modules` e `stitch-export`.

Nota sobre o screenshot visual do desktop: o painel de navegador não estava compondo frames nesta sessão (mesma limitação relatada na sessão anterior), então a confirmação visual usou leitura de DOM/geometria via JavaScript (dimensões, `display`, `scrollWidth`/`clientWidth`, contagem de imagens carregadas) em vez de captura de tela — e inspeção visual direta de cada imagem de produto baixada individualmente, o que funcionou normalmente.
