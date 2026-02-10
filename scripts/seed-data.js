const contentful = require('contentful-management');
require('dotenv').config();

const SPACE_ID = process.env.VITE_CONTENTFUL_SPACE_ID;
const MANAGEMENT_TOKEN = process.env.CONTENTFUL_MANAGEMENT_TOKEN; // Needs to be added to .env
const ENVIRONMENT = 'master';

if (!SPACE_ID || !MANAGEMENT_TOKEN) {
    console.error('Please provide VITE_CONTENTFUL_SPACE_ID and CONTENTFUL_MANAGEMENT_TOKEN in .env file');
    process.exit(1);
}

const client = contentful.createClient({
    accessToken: MANAGEMENT_TOKEN,
});

// --- DATA ---

const amazonProducts = [
    // HOT - Brasil
    {
        id: "amz-br-1",
        title: "Echo Dot 5ª Geração - Alexa com Som Premium",
        images: [
            "https://images.unsplash.com/photo-1543512214-318c7553f230?w=400",
            "https://images.unsplash.com/photo-1518444065439-e933c06ce9cd?w=400",
            "https://images.unsplash.com/photo-1558089687-f282ffcbc126?w=400",
        ],
        originalPrice: "R$ 449,00",
        discountPrice: "R$ 299,00",
        discount: "-33%",
        link: "#",
        store: "amazon",
        category: "hot",
        region: "brasil",
        description: "O Echo Dot 5ª geração oferece som premium com graves mais profundos e agudos mais nítidos. Com a Alexa, você pode tocar músicas, fazer perguntas, ouvir notícias e muito mais.",
    },
    {
        id: "amz-br-2",
        title: "Kindle Paperwhite 11ª Geração",
        images: [
            "https://images.unsplash.com/photo-1592496001020-d31bd830651f?w=400",
            "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400",
            "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400",
        ],
        originalPrice: "R$ 649,00",
        discountPrice: "R$ 449,00",
        discount: "-31%",
        link: "#",
        store: "amazon",
        category: "hot",
        region: "brasil",
        description: "O Kindle Paperwhite mais avançado até agora. Tela de 6,8 polegadas antirreflexo, bateria que dura semanas e resistente à água.",
    },
    // MODA - Brasil
    {
        id: "amz-br-3",
        title: "Tênis Nike Revolution 6",
        images: [
            "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
            "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=400",
        ],
        originalPrice: "R$ 399,00",
        discountPrice: "R$ 249,00",
        discount: "-38%",
        link: "#",
        store: "amazon",
        category: "moda",
        region: "brasil",
        description: "Tênis Nike Revolution 6 para corrida. Conforto e estilo para o seu dia a dia.",
    },
    // CUIDADOS - Brasil
    {
        id: "amz-br-4",
        title: "Kit Organizador de Maquiagem Acrílico",
        images: [
            "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400",
            "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400",
        ],
        originalPrice: "R$ 129,00",
        discountPrice: "R$ 79,90",
        discount: "-38%",
        link: "#",
        store: "amazon",
        category: "cuidados",
        region: "brasil",
        description: "Organizador de maquiagem em acrílico transparente com múltiplos compartimentos.",
    },
    // CASA - Brasil
    {
        id: "amz-br-5",
        title: "Air Fryer Digital 4.5L",
        images: [
            "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400",
            "https://images.unsplash.com/photo-1585515320310-259814833e62?w=400",
        ],
        originalPrice: "R$ 499,00",
        discountPrice: "R$ 299,00",
        discount: "-40%",
        link: "#",
        store: "amazon",
        category: "casa",
        region: "brasil",
        description: "Fritadeira elétrica digital com painel touch. Prepare alimentos crocantes com até 80% menos gordura.",
    },
    // ELETRONICOS - Brasil
    {
        id: "amz-br-6",
        title: "Fone Bluetooth JBL Tune 520BT",
        images: [
            "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
            "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400",
        ],
        originalPrice: "R$ 299,00",
        discountPrice: "R$ 199,00",
        discount: "-33%",
        link: "#",
        store: "amazon",
        category: "eletronicos",
        region: "brasil",
        description: "Fone de ouvido Bluetooth JBL com som Pure Bass. Bateria de até 57 horas.",
    },
    // PETS - Brasil
    {
        id: "amz-br-7",
        title: "Cama Pet Redonda Pelúcia",
        images: [
            "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400",
            "https://images.unsplash.com/photo-1560807707-8cc77767d783?w=400",
        ],
        originalPrice: "R$ 189,00",
        discountPrice: "R$ 119,00",
        discount: "-37%",
        link: "#",
        store: "amazon",
        category: "pets",
        region: "brasil",
        description: "Cama redonda super macia para cães e gatos. Pelúcia de alta qualidade.",
    },
    // HOT - Espanha
    {
        id: "amz-es-1",
        title: "Apple AirPods Pro 2ª Generación",
        images: [
            "https://images.unsplash.com/photo-1603351154351-5e2d0600bb77?w=400",
            "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=400",
        ],
        originalPrice: "€ 279,00",
        discountPrice: "€ 229,00",
        discount: "-18%",
        link: "#",
        store: "amazon",
        category: "hot",
        region: "espanha",
        description: "AirPods Pro con cancelación activa de ruido y audio espacial personalizado.",
    },
    {
        id: "amz-es-2",
        title: "Samsung Galaxy Watch 6",
        images: [
            "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
            "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400",
        ],
        originalPrice: "€ 349,00",
        discountPrice: "€ 269,00",
        discount: "-23%",
        link: "#",
        store: "amazon",
        category: "hot",
        region: "espanha",
        description: "Smartwatch con monitorización de salud avanzada y GPS integrado.",
    },
    // MODA - Espanha
    {
        id: "amz-es-3",
        title: "Bolso Bandolera Cuero Premium",
        images: [
            "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400",
            "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400",
        ],
        originalPrice: "€ 89,00",
        discountPrice: "€ 59,00",
        discount: "-34%",
        link: "#",
        store: "amazon",
        category: "moda",
        region: "espanha",
        description: "Bolso bandolera de cuero genuino con múltiples compartimentos.",
    },
    // CASA - Espanha
    {
        id: "amz-es-4",
        title: "Robot Aspirador Xiaomi",
        images: [
            "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400",
            "https://images.unsplash.com/photo-1567416661576-659cd4ba1890?w=400",
        ],
        originalPrice: "€ 399,00",
        discountPrice: "€ 279,00",
        discount: "-30%",
        link: "#",
        store: "amazon",
        category: "casa",
        region: "espanha",
        description: "Robot aspirador con navegación láser y control por app.",
    },
    // HOT - EUA
    {
        id: "amz-us-1",
        title: "Apple MacBook Air M2",
        images: [
            "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400",
            "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=400",
        ],
        originalPrice: "$ 1,199.00",
        discountPrice: "$ 999.00",
        discount: "-17%",
        link: "#",
        store: "amazon",
        category: "hot",
        region: "eua",
        description: "MacBook Air with M2 chip. Incredibly thin, fast, and with all-day battery life.",
    },
    {
        id: "amz-us-2",
        title: "Sony WH-1000XM5 Headphones",
        images: [
            "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
            "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400",
        ],
        originalPrice: "$ 399.00",
        discountPrice: "$ 328.00",
        discount: "-18%",
        link: "#",
        store: "amazon",
        category: "hot",
        region: "eua",
        description: "Industry-leading noise canceling headphones with exceptional sound quality.",
    },
    // ELETRONICOS - EUA
    {
        id: "amz-us-3",
        title: "DJI Mini 3 Pro Drone",
        images: [
            "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=400",
            "https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=400",
        ],
        originalPrice: "$ 759.00",
        discountPrice: "$ 659.00",
        discount: "-13%",
        link: "#",
        store: "amazon",
        category: "eletronicos",
        region: "eua",
        description: "Lightweight drone with 4K/60fps video and obstacle sensing.",
    },
    // PETS - EUA
    {
        id: "amz-us-4",
        title: "Automatic Pet Feeder Smart",
        images: [
            "https://images.unsplash.com/photo-1601758124510-52d02ddb7cbd?w=400",
            "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400",
        ],
        originalPrice: "$ 89.00",
        discountPrice: "$ 69.00",
        discount: "-22%",
        link: "#",
        store: "amazon",
        category: "pets",
        region: "eua",
        description: "WiFi-enabled automatic pet feeder with portion control and scheduling.",
    },
];

const sheinProducts = [
    // HOT
    {
        id: "shein-1",
        title: "Vestido Midi Floral - Coleção Verão",
        images: [
            "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400",
            "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400",
            "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400",
        ],
        originalPrice: "R$ 189,00",
        discountPrice: "R$ 79,90",
        discount: "-58%",
        link: "#",
        store: "shein",
        region: "brasil",
        category: "hot",
        description: "Vestido midi com estampa floral delicada. Perfeito para ocasiões especiais ou looks do dia a dia.",
    },
    {
        id: "shein-2",
        title: "Blazer Oversized Elegante",
        images: [
            "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400",
            "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400",
        ],
        originalPrice: "R$ 249,00",
        discountPrice: "R$ 119,00",
        discount: "-52%",
        link: "#",
        store: "shein",
        region: "brasil",
        category: "hot",
        description: "Blazer oversized em tecido premium. Ideal para compor looks profissionais ou casuais.",
    },
    // MODA
    {
        id: "shein-3",
        title: "Conjunto Cropped + Saia Plissada",
        images: [
            "https://images.unsplash.com/photo-1583496661160-fb5886a0ebb3?w=400",
            "https://images.unsplash.com/photo-1551803091-e20673f15770?w=400",
        ],
        originalPrice: "R$ 159,00",
        discountPrice: "R$ 69,90",
        discount: "-56%",
        link: "#",
        store: "shein",
        region: "brasil",
        category: "moda",
        description: "Conjunto feminino com cropped e saia plissada. Tendência da estação!",
    },
    {
        id: "shein-4",
        title: "Calça Wide Leg Cintura Alta",
        images: [
            "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400",
            "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400",
        ],
        originalPrice: "R$ 179,00",
        discountPrice: "R$ 89,90",
        discount: "-50%",
        link: "#",
        store: "shein",
        region: "brasil",
        category: "moda",
        description: "Calça pantalona de cintura alta. Confortável e super estilosa.",
    },
    {
        id: "shein-5",
        title: "Blusa Off-Shoulder Romântica",
        images: [
            "https://images.unsplash.com/photo-1551803091-e20673f15770?w=400",
            "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=400",
        ],
        originalPrice: "R$ 119,00",
        discountPrice: "R$ 49,90",
        discount: "-58%",
        link: "#",
        store: "shein",
        region: "brasil",
        category: "moda",
        description: "Blusa ombro a ombro com detalhes delicados. Perfeita para o verão!",
    },
    // CUIDADOS
    {
        id: "shein-6",
        title: "Kit Pincéis de Maquiagem 12 Peças",
        images: [
            "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400",
            "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400",
        ],
        originalPrice: "R$ 89,00",
        discountPrice: "R$ 39,90",
        discount: "-55%",
        link: "#",
        store: "shein",
        region: "brasil",
        category: "cuidados",
        description: "Kit completo de pincéis profissionais para maquiagem. Cerdas ultra macias.",
    },
    {
        id: "shein-7",
        title: "Nécessaire Organizadora de Viagem",
        images: [
            "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400",
            "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400",
        ],
        originalPrice: "R$ 69,00",
        discountPrice: "R$ 29,90",
        discount: "-57%",
        link: "#",
        store: "shein",
        region: "brasil",
        category: "cuidados",
        description: "Nécessaire com divisórias para organizar seus produtos de beleza em viagens.",
    },
    // CASA
    {
        id: "shein-8",
        title: "Jogo de Almofadas Decorativas 4 Peças",
        images: [
            "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400",
            "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400",
        ],
        originalPrice: "R$ 149,00",
        discountPrice: "R$ 79,90",
        discount: "-46%",
        link: "#",
        store: "shein",
        region: "brasil",
        category: "casa",
        description: "Kit com 4 capas de almofada decorativas em tons neutros. Transforme sua sala!",
    },
    {
        id: "shein-9",
        title: "Luminária LED Mesa Touch",
        images: [
            "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400",
            "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=400",
        ],
        originalPrice: "R$ 129,00",
        discountPrice: "R$ 59,90",
        discount: "-54%",
        link: "#",
        store: "shein",
        region: "brasil",
        category: "casa",
        description: "Luminária LED com controle touch e múltiplos níveis de intensidade.",
    },
    // ELETRONICOS
    {
        id: "shein-10",
        title: "Ring Light LED 26cm com Tripé",
        images: [
            "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=400",
            "https://images.unsplash.com/photo-1598618443855-232ee0f819f6?w=400",
        ],
        originalPrice: "R$ 159,00",
        discountPrice: "R$ 69,90",
        discount: "-56%",
        link: "#",
        store: "shein",
        region: "brasil",
        category: "eletronicos",
        description: "Ring light profissional com tripé ajustável. Ideal para fotos e vídeos.",
    },
    {
        id: "shein-11",
        title: "Fone de Ouvido Bluetooth Colorido",
        images: [
            "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
            "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400",
        ],
        originalPrice: "R$ 99,00",
        discountPrice: "R$ 49,90",
        discount: "-50%",
        link: "#",
        store: "shein",
        region: "brasil",
        category: "eletronicos",
        description: "Fone over-ear Bluetooth com design moderno em várias cores.",
    },
    // PETS
    {
        id: "shein-12",
        title: "Roupinha Pet Inverno",
        images: [
            "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400",
            "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400",
        ],
        originalPrice: "R$ 79,00",
        discountPrice: "R$ 34,90",
        discount: "-56%",
        link: "#",
        store: "shein",
        region: "brasil",
        category: "pets",
        description: "Roupinha quentinha para cães pequenos e médios. Vários modelos disponíveis.",
    },
    {
        id: "shein-13",
        title: "Coleira LED Segurança Noturna",
        images: [
            "https://images.unsplash.com/photo-1560807707-8cc77767d783?w=400",
            "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400",
        ],
        originalPrice: "R$ 49,00",
        discountPrice: "R$ 24,90",
        discount: "-49%",
        link: "#",
        store: "shein",
        region: "brasil",
        category: "pets",
        description: "Coleira com LED recarregável para passeios noturnos seguros.",
    },
    // More HOT items
    {
        id: "shein-14",
        title: "Bolsa Crossbody Corrente Dourada",
        images: [
            "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400",
            "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400",
        ],
        originalPrice: "R$ 139,00",
        discountPrice: "R$ 49,90",
        discount: "-64%",
        link: "#",
        store: "shein",
        region: "brasil",
        category: "hot",
        description: "Bolsa transversal com alça de corrente dourada. Elegante e versátil.",
    },
    {
        id: "shein-15",
        title: "Brincos Argola Dourada Kit 6 Pares",
        images: [
            "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400",
            "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=400",
        ],
        originalPrice: "R$ 79,00",
        discountPrice: "R$ 29,90",
        discount: "-62%",
        link: "#",
        store: "shein",
        region: "brasil",
        category: "hot",
        description: "Kit com 6 pares de brincos argola em tamanhos variados.",
    },
    {
        id: "shein-16",
        title: "Sandália Rasteirinha Tiras Finas",
        images: [
            "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400",
            "https://images.unsplash.com/photo-1562273138-f46be4ebdf33?w=400",
        ],
        originalPrice: "R$ 149,00",
        discountPrice: "R$ 59,90",
        discount: "-60%",
        link: "#",
        store: "shein",
        region: "brasil",
        category: "hot",
        description: "Sandália rasteira com tiras finas elegantes. Conforto e estilo.",
    },
];

const products = [...amazonProducts, ...sheinProducts];

const blogPosts = [
    {
        id: "tendencias-moda-2025",
        title: "10 Tendências de Moda que Vão Bombar em 2025",
        excerpt: "Descubra as peças que não podem faltar no seu guarda-roupa neste ano. Das cores vibrantes aos cortes clássicos reinventados!",
        content: `# 10 Tendências de Moda que Vão Bombar em 2025\n\nO ano de 2025 chegou cheio de novidades no mundo da moda! Se você quer estar sempre antenada nas últimas tendências, esse post é pra você. Separei as 10 principais apostas que vão dominar as vitrines e os looks das fashionistas.\n\n## 1. Cores Vibrantes\nO coral, rosa e tons de laranja continuam em alta! A dica é investir em peças-chave nessas cores.\n\n## 2. Cortes Clássicos Reinventados\nO blazer oversized ganhou nova vida com detalhes modernos e tecidos diferenciados.\n\n## 3. Sustentabilidade em Alta\nMarcas eco-friendly estão dominando o mercado. Optar por peças sustentáveis é tendência!\n\n## 4. Acessórios Statement\nBrincos grandes, colares chamativos e bolsas com design único são essenciais.\n\n## 5. Mix de Texturas\nCombinar couro com tricô, seda com jeans... Vale tudo!\n\n## 6. Tons Terrosos\nMarrom, bege e verde musgo continuam fortes para looks sofisticados.\n\n## 7. Transparência Estratégica\nTecidos transparentes em detalhes sutis dão charme extra.\n\n## 8. Athleisure Refinado\nRoupas esportivas com acabamento premium para usar em qualquer ocasião.\n\n## 9. Estampas Geométricas\nPadrões abstratos e geométricos dominam as estampas da temporada.\n\n## 10. Minimalismo com Personalidade\nMenos é mais, mas com toques de personalidade únicos!\n\n---\n\nE aí, qual tendência você vai adotar primeiro? Me conta nos comentários! 💕`,
        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600",
        category: "Moda",
        date: "2025-01-25T00:00:00Z",
        readTime: "5 min",
    },
    {
        id: "economizar-compras-online",
        title: "Como Economizar nas Compras Online: Dicas de Ouro",
        excerpt: "Aprenda a encontrar os melhores cupons, usar cashback e nunca mais pagar o preço cheio nas suas compras favoritas!",
        content: `# Como Economizar nas Compras Online: Dicas de Ouro\n\nQuem não ama uma boa promoção? Hoje vou compartilhar minhas dicas secretas para economizar MUITO nas compras online!\n\n## 1. Use Cupons de Desconto\nAntes de finalizar qualquer compra, sempre pesquise por cupons! Aqui no Achadinhos da Tha eu sempre posto os melhores códigos.\n\n## 2. Cashback é Seu Amigo\nCadastre-se em programas de cashback. Você recebe parte do dinheiro de volta em cada compra!\n\n## 3. Compare Preços\nUse comparadores de preço para garantir que está pagando o menor valor.\n\n## 4. Espere Datas Promocionais\nBlack Friday, Prime Day, 11.11... Marque no calendário!\n\n## 5. Abandone o Carrinho\nMuitas lojas enviam cupons quando você deixa produtos no carrinho.\n\n## 6. Newsletter das Lojas\nAssine newsletters para receber ofertas exclusivas por email.\n\n## 7. Frete Grátis\nJunte compras para atingir o valor mínimo de frete grátis.\n\n## 8. Primeira Compra\nLojas costumam dar desconto na primeira compra. Aproveite!\n\n---\n\nCom essas dicas, você vai economizar muito! Me conta qual dica você mais gostou! 💰`,
        image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600",
        category: "Dicas",
        date: "2025-01-22T00:00:00Z",
        readTime: "7 min",
    },
    {
        id: "skincare-coreana-guia",
        title: "Skincare Coreana: Guia Completo para Iniciantes",
        excerpt: "Entenda a rotina de 10 passos que conquistou o mundo e descubra produtos acessíveis para começar hoje mesmo!",
        content: `# Skincare Coreana: Guia Completo para Iniciantes\n\nA rotina de skincare coreana conquistou o mundo, e com razão! Vou te ensinar os 10 passos essenciais.\n\n## Os 10 Passos da Skincare Coreana\n\n### 1. Demaquilante Oleoso\nRemove maquiagem e protetor solar à base de óleo.\n\n### 2. Limpador à Base de Água\nLimpa impurezas restantes.\n\n### 3. Esfoliante (2x por semana)\nRemove células mortas e renova a pele.\n\n### 4. Tônico\nEquilibra o pH da pele.\n\n### 5. Essência\nHidrata e prepara a pele para os próximos passos.\n\n### 6. Sérum\nTratamento concentrado para problemas específicos.\n\n### 7. Máscara Facial\nHidratação intensa (2-3x por semana).\n\n### 8. Creme para os Olhos\nÁrea delicada precisa de cuidado especial.\n\n### 9. Hidratante\nSela toda a rotina.\n\n### 10. Protetor Solar\nESSENCIAL! Nunca pule esse passo.\n\n---\n\nComece devagar e vá adicionando produtos. Sua pele vai agradecer! ✨`,
        image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600",
        category: "Beleza",
        date: "2025-01-18T00:00:00Z",
        readTime: "8 min",
    },
    {
        id: "organizacao-casa-amazon",
        title: "Organização de Casa: Itens da Amazon que Mudaram Minha Vida",
        excerpt: "Produtos práticos e baratos que transformaram minha rotina. Do closet à cozinha, tudo mais organizado!",
        content: `# Organização de Casa: Itens da Amazon que Mudaram Minha Vida\n\nSe você é como eu e ama uma casa organizada, vai amar essas indicações!\n\n## Closet Organizado\n\n### Cabides de Veludo\nOcupam menos espaço e as roupas não escorregam!\n\n### Organizadores de Gaveta\nDividem as gavetas em compartimentos práticos.\n\n### Caixas Transparentes\nPerfeitas para guardar sapatos e ver o que tem dentro.\n\n## Cozinha Funcional\n\n### Potes Herméticos\nMantêm os alimentos frescos por mais tempo.\n\n### Organizador de Temperos\nTodos os temperos em um só lugar!\n\n### Suporte para Tampas\nNunca mais tampas perdidas pelo armário.\n\n## Banheiro Zen\n\n### Organizador de Maquiagem\nCom divisórias para cada produto.\n\n### Porta-Escova Elétrica\nHigiênico e prático.\n\n### Cestos de Organização\nPara toalhas e produtos de higiene.\n\n---\n\nTodos esses itens você encontra na Amazon! Links nos comentários! 🏠`,
        image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600",
        category: "Casa",
        date: "2025-01-15T00:00:00Z",
        readTime: "6 min",
    },
];

// --- UTILS ---

const parsePrice = (priceStr) => {
    if (!priceStr) return null;
    const clean = priceStr.replace(/[^0-9,.]/g, '');
    if (clean.includes(',')) {
        return parseFloat(clean.replace('.', '').replace(',', '.'));
    }
    return parseFloat(clean);
};

// --- MAIN ---

async function run() {
    try {
        const space = await client.getSpace(SPACE_ID);
        const environment = await space.getEnvironment(ENVIRONMENT);

        console.log('Connected to Contentful Environment:', ENVIRONMENT);

        // Process Products
        for (const product of products) {
            console.log(`Processing product: ${product.title}`);

            let assetId = null;
            if (product.images.length > 0) {
                const imageUrl = product.images[0];
                try {
                    const asset = await environment.createAsset({
                        fields: {
                            title: { 'en-US': product.title + ' Image' },
                            file: {
                                'en-US': {
                                    contentType: 'image/jpeg',
                                    fileName: 'image.jpg',
                                    upload: imageUrl
                                }
                            }
                        }
                    });
                    const processedAsset = await asset.processForAllLocales();
                    const publishedAsset = await processedAsset.publish();
                    assetId = publishedAsset.sys.id;
                } catch (e) {
                    console.error('Failed to upload image:', imageUrl, e.message);
                }
            }

            await environment.createEntry('product', {
                fields: {
                    title: { 'en-US': product.title },
                    description: { 'en-US': product.description },
                    price: { 'en-US': parsePrice(product.originalPrice) },
                    promoPrice: { 'en-US': parsePrice(product.discountPrice) },
                    affiliateLink: { 'en-US': product.link },
                    categoryTag: { 'en-US': product.category },
                    store: { 'en-US': product.store },
                    region: { 'en-US': product.region },
                    image: assetId ? { 'en-US': { sys: { type: 'Link', linkType: 'Asset', id: assetId } } } : undefined
                }
            });
            console.log(`Created product entry: ${product.title}`);
        }

        // Process Blog Posts
        for (const post of blogPosts) {
            console.log(`Processing post: ${post.title}`);

            let assetId = null;
            if (post.image) {
                try {
                    const asset = await environment.createAsset({
                        fields: {
                            title: { 'en-US': post.title + ' Cover' },
                            file: {
                                'en-US': {
                                    contentType: 'image/jpeg',
                                    fileName: 'cover.jpg',
                                    upload: post.image
                                }
                            }
                        }
                    });
                    const processedAsset = await asset.processForAllLocales();
                    const publishedAsset = await processedAsset.publish();
                    assetId = publishedAsset.sys.id;
                } catch (e) {
                    console.error('Failed to upload image:', post.image, e.message);
                }
            }

            const richTextContent = {
                nodeType: 'document',
                data: {},
                content: [
                    {
                        nodeType: 'paragraph',
                        data: {},
                        content: [
                            {
                                nodeType: 'text',
                                value: post.content, // Using raw markdown/text for now
                                marks: [],
                                data: {}
                            }
                        ]
                    }
                ]
            };

            await environment.createEntry('blogPost', {
                fields: {
                    title: { 'en-US': post.title },
                    slug: { 'en-US': post.id },
                    content: { 'en-US': richTextContent },
                    date: { 'en-US': post.date },
                    categoryTag: { 'en-US': post.category },
                    readingTime: { 'en-US': post.readTime },
                    image: assetId ? { 'en-US': { sys: { type: 'Link', linkType: 'Asset', id: assetId } } } : undefined
                }
            });
            console.log(`Created blog post entry: ${post.title}`);
        }

        console.log('Seeding completed!');

    } catch (error) {
        console.error('Error seeding data:', error);
    }
}

run();
