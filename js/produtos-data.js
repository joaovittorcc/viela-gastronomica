/**
 * CARDÁPIO - Viela Gastronômica
 *
 * FORMATO DE CADA PRODUTO:
 * {
 *   id, categoria (antipasti|primi-secondi|dolci|drinks), nome, descricao, preco,
 *   imagem: "https://..." ou null,
 *   destaque: false,
 *   exemplo: true          // true = item de demonstração
 * }
 *
 * IMPORTANTE: Todos os itens abaixo são EXEMPLOS (exemplo: true). Os NOMES e
 * descrições de Antipasti, Primi & Secondi e Dolci vieram do export do Google
 * Stitch (telas menu_antipasti, menu_primi_secondi, menu_dolci) — não são
 * confirmação de que esses pratos existem no cardápio real da Viela. A ficha
 * de pesquisa (prompt_design_stitch.md) confirma apenas a ESTRUTURA do menu
 * (Menu em Três Etapas + Drinks), não os pratos específicos.
 *
 * A categoria "Drinks" NÃO veio desenhada no export do Stitch (só existia a
 * seção "Menu em 3 Etapas" — Antipasti/Primi & Secondi/Dolci — sem nenhuma
 * tela de Drinks). Os 4 itens abaixo foram adicionados aqui, no mesmo padrão
 * visual e sem foto, só para cobrir a seção que a ficha confirma que existe
 * ("bio confirma menu em três etapas, drinks").
 *
 * PREÇOS: o export gerou valores DIFERENTES para os mesmos pratos em telas
 * diferentes (ex.: Risotto ai Funghi = R$ 98 no desktop vs R$ 85 no mobile;
 * Tiramisu Classico = R$ 38 no desktop vs € 12 no mobile). A tela desktop foi
 * usada como fonte única de preço/texto para evitar essa divergência — nenhum
 * valor abaixo é um preço real da Viela.
 *
 * IMAGENS: os hotlinks lh3.googleusercontent.com/aida-public são os mesmos
 * gerados pelo próprio Stitch (imagens de IA), mantidos como vieram. Onde o
 * export não desenhou foto para o item (ou a imagem renderizava quebrada —
 * caso do Cannoli na tela desktop, que veio como um retângulo de texto no
 * lugar da foto), o campo "imagem" ficou null ou foi puxado da versão mobile
 * do mesmo prato, que renderizava corretamente.
 */

window.CATEGORIAS = {
    'antipasti': { titulo: 'Antipasti', icone: 'tapas', descricao: 'O início da jornada — entradas delicadas para despertar o paladar.' },
    'primi-secondi': { titulo: 'Primi & Secondi', icone: 'restaurant', descricao: 'O coração do menu — massas artesanais e pratos principais autorais.' },
    'dolci': { titulo: 'Dolci', icone: 'cake', descricao: 'O desfecho doce e memorável da experiência.' },
    'drinks': { titulo: 'Drinks', icone: 'local_bar', descricao: 'Coquetéis para acompanhar o clima intimista da Viela.' }
};

window.PRODUTOS = [
    // ANTIPASTI
    {
        id: 'arancini-di-ragu',
        categoria: 'antipasti',
        nome: 'Arancini di Ragù',
        descricao: 'Bolinhos de risoto crocantes e dourados, recheados com o clássico ragù de carne da casa, finalizados com um toque de parmigiano reggiano envelhecido.',
        preco: 48.00,
        imagem: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBbOW8WoX_G-xghXCqJSGjfnc19ZcBV7WvPpPBp_cWdlfa05i-Hb3mfdLAsdS6IgmJQUxcYXjIYxSY98bP_Bcb7Ex_DRtegU1KSGDXSATABtO8gVKtOOpASG354N9sdD8Rkjh_sen4rnrO2l7t6atETSLd1lR7VlcOJdMJUXag44oXddp31t9Q80oOgMVALQ2rNZ6gI9Ybma8fHg0Yd1LnneQHLKqR3d7W5xQrjHdkv7ghplw6vzDI7',
        destaque: true,
        exemplo: true
    },
    {
        id: 'burrata-con-pesto',
        categoria: 'antipasti',
        nome: 'Burrata con Pesto',
        descricao: 'Burrata fresca e cremosa acompanhada de pesto de manjericão artesanal, tomates cereja confitados e pão rústico de fermentação natural.',
        preco: 65.00,
        imagem: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCmkVA9qMQMWBapeb2okqGrGriVhcD0pnWMxXhyC6FpwKhDNVKBbeKNwVXeVoEnLI3S7yVFj4fmTlctO3oagyzyWI5js6uGXA6A1xhoMYks_eS4ItuAtusLz8rmaKxIum9W6mHvzPdHkHeXXLIQEOo7quU7I19YboL-TAQDKnjojlc6ZDVJdGnsNav4p2wNLvNLlrawcNUhuILln7xqqyRjLe2xFb5GDW2YHURXIkB6AUWRp7BwzBvh',
        destaque: false,
        exemplo: true
    },
    {
        id: 'carpaccio-di-manzo',
        categoria: 'antipasti',
        nome: 'Carpaccio di Manzo',
        descricao: 'Lâminas finíssimas de filé mignon, azeite trufado, lascas generosas de grana padano, alcaparras e rúcula selvagem fresca.',
        preco: 54.00,
        imagem: null,
        destaque: false,
        exemplo: true
    },
    {
        id: 'bruschetta-classica',
        categoria: 'antipasti',
        nome: 'Bruschetta Classica',
        descricao: 'Pão italiano tostado com alho, coberto com concassé de tomates maduros, manjericão fresco e azeite de oliva extra virgem.',
        preco: 38.00,
        imagem: null,
        destaque: false,
        exemplo: true
    },

    // PRIMI & SECONDI
    {
        id: 'risotto-ai-funghi',
        categoria: 'primi-secondi',
        nome: 'Risotto ai Funghi',
        descricao: 'Arroz arbóreo cozido lentamente em caldo encorpado, com seleção sazonal de cogumelos silvestres, finalizado com azeite trufado e parmigiano-reggiano envelhecido.',
        preco: 98.00,
        imagem: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCTLW9rL5VA2dwG5kAaC5t1oSHInf1ZM9GID5_-KZihl2MYD0HWUJrk1iyTN5NlSxyaQhem1jXEkfeSuoD5H_y4jqv0GiPXMR05sBjQn0gkwzeOBnoG_YiZEPSX9q5-SnHbN2rHBTxDT38HCaO0UXmVgZI94_WuKWLVFLNyRqbNPkrKJ907PIxL_zVfL2ridtGJGfm11hBRq-iqXMFcaE0Y5N_R74PLa4Lz44HNixw_pwcnQ02SioSF',
        destaque: true,
        exemplo: true
    },
    {
        id: 'lasagna-de-cordeiro',
        categoria: 'primi-secondi',
        nome: 'Lasagna de Cordeiro',
        descricao: 'Camadas de massa fresca artesanal intercaladas com ragù de cordeiro cozido lentamente, béchamel cremoso e toques de hortelã fresca, gratinada em crosta dourada.',
        preco: 115.00,
        imagem: null,
        destaque: false,
        exemplo: true
    },
    {
        id: 'file-com-crosta-de-ervas',
        categoria: 'primi-secondi',
        nome: 'Filé com Crosta de Ervas',
        descricao: 'Filé mignon nobre com crosta de ervas frescas artesanais e sal grosso, servido ao ponto com redução de vinho Amarone e gratinado rústico de batatas.',
        preco: 142.00,
        imagem: null,
        destaque: false,
        exemplo: true
    },
    {
        id: 'tagliatelle-al-tartufo',
        categoria: 'primi-secondi',
        nome: 'Tagliatelle al Tartufo',
        descricao: 'Fitas longas de massa fresca ao ovo, envolvidas em molho cremoso aveludado, com lascas de trufa negra e um toque de alho assado.',
        preco: 110.00,
        imagem: null,
        destaque: false,
        exemplo: true
    },

    // DOLCI
    {
        id: 'tiramisu-classico',
        categoria: 'dolci',
        nome: 'Tiramisu Classico',
        descricao: 'Savoiardi embebidos em espresso, creme de mascarpone e generosa cobertura de cacau. Um clássico veneziano atemporal.',
        preco: 38.00,
        imagem: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAriATECIlNwARcxj541qvpFdCWTbQ_qzf4MZjeqZqf4Rv4AXB7jUrqkAC_KF26KckP-QSqtPFXGk4341IUJ-OTGURyRWNnnfPI0Hjhuhr3MUQi-1Zadk6c6aVNdWCOqZXSBaPEnjh9tJlpPpyv5Dn4CFjZ6xuH0ethzAMDIttssGQ3aDJC1WqyVyroJib34VSAirBNMneePqWE1A9LaHN4NSS3KXfv-G0Jv27-dxeUoN-AraCp2xnE',
        destaque: true,
        exemplo: true
    },
    {
        id: 'panna-cotta',
        categoria: 'dolci',
        nome: 'Panna Cotta',
        descricao: 'Creme sedoso de baunilha com vibrante compota de frutas vermelhas silvestres.',
        preco: 32.00,
        imagem: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD8uIeAHLilUoR7NEGKQy6aRMg6BQLm3JKy7erg8gSoxQPMvGzGTaWbOXmmlm-x2-S50bkObwVc2JocVoFlQGcKV0xS4mASuSzHkNtEVpS7MHgIgMKgUiRwvQZZjQ4SXb0KT8c85xBwjB8EwzanXh2m-heYpG1Ssca5NSE_EBoCISH8cbQYQAfUwYJsEuZOZbmLr30JYZDU9DiuRUVDoL-agNTblACTHjHkQme-CYnxy1LF9Kq3H0zO',
        destaque: false,
        exemplo: true
    },
    {
        id: 'cannoli-siciliani',
        categoria: 'dolci',
        nome: 'Cannoli Siciliani',
        descricao: 'Massa crocante recheada com ricota doce de leite de ovelha, pistaches triturados e gotas de chocolate meio amargo.',
        preco: 28.00,
        imagem: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAP6yqxD-KrMcvlCYarQY975WpwQ2QlKWgW4r1fP-Av5w7O8WKtF37mAQ8mFA6SgEmVppAmnlPE6qXEGUcINxpNDTrUx_sel45lcpIMP0WsnFBaFf-7mtOQjvVmvj2xEcTMo1cW1KKK-d4CBkTWDcm-c1AeqWHiTQ3bvEy9C_Nnmw4ycNsiN9nxOV8HWZq6tlaCCM76LdkPuHleQPsKuLW9JoXvmDbfv-qgE0S61AxTFzEalXiBcqpW',
        destaque: false,
        exemplo: true
    },

    // DRINKS (seção não desenhada no export — itens estruturais adicionados aqui)
    {
        id: 'aperol-spritz',
        categoria: 'drinks',
        nome: 'Aperol Spritz',
        descricao: 'O clássico aperitivo italiano: Aperol, espumante e um toque de água com gás, servido com laranja.',
        preco: 32.00,
        imagem: null,
        destaque: true,
        exemplo: true
    },
    {
        id: 'negroni-della-viela',
        categoria: 'drinks',
        nome: 'Negroni della Viela',
        descricao: 'Gin, vermute rosso e Campari em partes iguais — o coquetel italiano por excelência, na versão da casa.',
        preco: 34.00,
        imagem: null,
        destaque: false,
        exemplo: true
    },
    {
        id: 'limoncello-spritz',
        categoria: 'drinks',
        nome: 'Limoncello Spritz',
        descricao: 'Limoncello artesanal, espumante gelado e uma pitada de hortelã fresca.',
        preco: 30.00,
        imagem: null,
        destaque: false,
        exemplo: true
    },
    {
        id: 'taca-de-vinho-da-casa',
        categoria: 'drinks',
        nome: 'Taça de Vinho da Casa',
        descricao: 'Seleção de rótulos italianos por taça, indicada pela equipe de sala para harmonizar com o menu do dia.',
        preco: 28.00,
        imagem: null,
        destaque: false,
        exemplo: true
    }
];
