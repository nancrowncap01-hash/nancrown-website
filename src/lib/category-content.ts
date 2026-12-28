// 9 个「帽型分类落地页」(/custom/[category])的四语言文案数据源
// 目标:让海外 B2B 客户(品牌方/零售商/礼品公司/球队)搜"custom XX manufacturer/factory/wholesale"时能找到对应帽型的落地页
//
// 🔴 事实红线:只许用公司事实记录里老板确认过的数据(阶梯价按 2026-10-09,织唛包含按 2026-10-11,付款按 2026-10-03):
//   - 起订 50 顶/色/款,同款可混色凑价格档;阶梯价(标准款 EXW 广州):50–99 $7.0–7.7 / 100–299 $4.3–5.7 / 300–499 $3.6–4.3 / 500+ $2.9–3.6
//   - 样品 7–15 天、普通款 $50/个不含运费、复杂款另报(同款大货满 1000 顶退);付款按整单总量分档:≤200 全款生产前,201–500 50/50,>500 30/70(尾款发货前;发货前先发大货照片);大货样品确认并收到约定款项后 25–30 天 + 物流时间;可报 DDP
//   - 能做的帽型和工艺以那份文件为准;没有任何认证,不许写;不许写 in-house / under one roof / 不外发
//
// 命名/大小写约定(参照 messages/*.json 已有译法 + 老板任务里给的示例):
//   - name 字段(面包屑/其它帽型链接用的短名):照抄 messages/*.json 里 Contact.productOptions 已有的译法,保证和全站术语一致
//   - h1/描述性标题:英文 Title Case;西/法语句首大写、其余小写(更地道,不是机翻腔);德语按语法只大写名词
//   - metaTitle 与可见 h1 分开维护;pageMetadata 统一添加品牌后缀并同步社交卡片。

import type { Locale } from "@/i18n/routing";
import truckerBuyingContent from "@/lib/trucker-buying-content.json";

// 分类页 slug(和 sample-data.ts 里 categories 数组的 9 个值一一对应)
export type CategorySlug =
  | "baseball-caps"
  | "trucker-hats"
  | "bucket-hats"
  | "visors"
  | "camp-caps"
  | "running-caps"
  | "cadet-caps"
  | "outdoor-caps"
  | "winter-hats"
  | "dad-hats"
  | "snapback-hats"
  | "5-panel-caps"
  | "golf-caps"
  | "embroidered-caps"
  | "patch-hats"
  | "private-label-hats";

export const categorySlugs: CategorySlug[] = [
  "baseball-caps",
  "trucker-hats",
  "bucket-hats",
  "visors",
  "camp-caps",
  "running-caps",
  "cadet-caps",
  "outdoor-caps",
  "winter-hats",
  "dad-hats",
  "snapback-hats",
  "5-panel-caps",
  "golf-caps",
  "embroidered-caps",
  "patch-hats",
  "private-label-hats",
];

export interface CategoryFaqItem {
  q: string;
  a: string;
}

export interface CategoryLocaleContent {
  // 短名:面包屑 / "其它帽型"链接 / 分类产品区标题里用
  name: string;
  // 可见页面 H1;搜索标题另用 metaTitle
  h1: string;
  // Search title is separate from the visible heading so both remain readable.
  metaTitle: string;
  // meta 描述(≤155 字符左右)
  metaDescription: string;
  // 开头介绍,固定两小段(winter-hats 0930 补强成三段,见下面的联合类型)
  intro: [string, string] | [string, string, string];
  // 定制选项 4~6 条(winter-hats 0930 补强到 7 条)
  customOptions: string[];
  // FAQ 与可见问答和 JSON-LD 共用数据,允许分类按采购需要补充
  faq: CategoryFaqItem[];
}

export interface CategoryDefinition {
  slug: CategorySlug;
  // 对应 sample-data.ts 里 Product.category 的值,用来筛选该分类下的产品
  categoryValue: string;
  // 有值就按这个列表(顺序)显示产品;没有就照旧按 categoryValue 筛(0927 新增的 7 个细分页用这个字段)
  productSlugs?: string[];
  content: Record<Locale, CategoryLocaleContent>;
}

// 分类页上和具体产品无关的通用界面文案(四语言各一份),尽量复用 messages/*.json 里已经出现过的同义译法,
// 保持和全站其它按钮/标题用词一致(不从 messages 里 import,是因为本任务不允许改 messages/*.json;这里手写一份同义文本)
interface CategoryUiStrings {
  home: string;
  custom: string;
  requestQuote: string;
  customOptionsHeading: string;
  collectionHeading: (name: string) => string;
  viewAllProducts: string;
  otherStylesHeading: string;
  faqHeading: string;
  faqSubtitle: string;
  // 底部 CTA 大标题(和按钮文字 requestQuote 区分开,避免标题和按钮重复同一句话)
  ctaHeading: string;
  // /custom 总览页新增的"我们做的帽型"区块标题,链到分类页
  browseByStyleHeading: string;
  // /custom 总览页第二块"装饰工艺/贴牌"区块标题(0927 新增,链到 embroidered-caps/patch-hats/private-label-hats)
  decorationHeading: string;
}

export const categoryUi: Record<Locale, CategoryUiStrings> = {
  en: {
    home: "Home",
    custom: "Custom Orders",
    requestQuote: "Request a Quote",
    customOptionsHeading: "Customization Options",
    collectionHeading: (name) => `Our ${name} Collection`,
    viewAllProducts: "View All Products",
    otherStylesHeading: "Explore Other Hat Styles",
    faqHeading: "Frequently Asked Questions",
    faqSubtitle: "Common questions from brands and wholesale buyers",
    ctaHeading: "Ready to Start Your Custom Order?",
    browseByStyleHeading: "Browse by Hat Style",
    decorationHeading: "Decoration & Private Label",
  },
  es: {
    home: "Inicio",
    custom: "Pedidos Personalizados",
    requestQuote: "Solicitar Cotización",
    customOptionsHeading: "Opciones de Personalización",
    collectionHeading: (name) => `Nuestra Colección de ${name}`,
    viewAllProducts: "Ver Todos los Productos",
    otherStylesHeading: "Explora Otros Estilos de Gorras",
    faqHeading: "Preguntas Frecuentes",
    faqSubtitle: "Dudas habituales de marcas y compradores mayoristas",
    ctaHeading: "¿Listo para Iniciar tu Pedido Personalizado?",
    browseByStyleHeading: "Explora por Estilo de Gorra",
    decorationHeading: "Decoración y marca propia",
  },
  fr: {
    home: "Accueil",
    custom: "Commandes Sur Mesure",
    requestQuote: "Demander un Devis",
    customOptionsHeading: "Options de Personnalisation",
    collectionHeading: (name) => `Notre Collection de ${name}`,
    viewAllProducts: "Voir Tous les Produits",
    otherStylesHeading: "Découvrez Nos Autres Styles",
    faqHeading: "Questions Fréquentes",
    faqSubtitle: "Questions courantes des marques et acheteurs grossistes",
    ctaHeading: "Prêt à Lancer Votre Commande Personnalisée ?",
    browseByStyleHeading: "Parcourir par Style de Casquette",
    decorationHeading: "Décoration et marque propre",
  },
  de: {
    home: "Startseite",
    custom: "Sonderanfertigungen",
    requestQuote: "Angebot Anfordern",
    customOptionsHeading: "Optionen zur Individualisierung",
    collectionHeading: (name) => `Unsere ${name}-Kollektion`,
    viewAllProducts: "Alle Produkte Ansehen",
    otherStylesHeading: "Entdecken Sie Weitere Cap-Stile",
    faqHeading: "Häufig Gestellte Fragen",
    faqSubtitle: "Häufige Fragen von Marken und Großhandelskunden",
    ctaHeading: "Bereit für Ihre Individuelle Bestellung?",
    browseByStyleHeading: "Nach Cap-Stil Durchsuchen",
    decorationHeading: "Veredelung & Private Label",
  },
};

export const categoryDefinitions: CategoryDefinition[] = [
  // ────────────────────────────────────────────────────────────
  // 1. Baseball Caps
  // ────────────────────────────────────────────────────────────
  {
    slug: "baseball-caps",
    categoryValue: "Baseball Caps",
    content: {
      en: {
        name: "Baseball Caps",
        h1: "Custom Baseball Caps Manufacturer",
        metaTitle: "Custom Baseball Caps Manufacturer",
        metaDescription:
          "Custom baseball caps with embroidered logos, washed cotton or denim options. Factory in China. MOQ 50 per style, colour and size.",
        intro: [
          "NanCrown manufactures custom baseball caps for brands, streetwear labels, teams and promotional buyers who need a factory partner, not just a supplier. Our 6-panel builds range from soft, unstructured washed-cotton caps to raw-edge appliqué and denim styles with distressed finishes, so you can match a cap silhouette to your collection instead of picking from a generic blank.",
          "Every cap is built to carry your own branding: embroidered wordmarks, appliqué letters, woven labels or patches, in the fabric and colourway you choose. As a factory-direct manufacturer offering OEM/ODM, we work from your logo and reference images, confirm the build with a pre-production sample, and keep the minimum order at 50 pieces per colour so smaller brands can order alongside larger wholesale buyers.",
        ],
        customOptions: [
          "Fabric: washed cotton twill, garment-washed cotton, wool-blend felt or washed denim.",
          "Crown & brim: structured or unstructured 6-panel crowns, curved or near-flat brims.",
          "Decoration: flat or appliqué embroidery, screen printing, woven labels and patches.",
          "Hardware: antique brass or silver metal sliders, eyelets and studs in your finish of choice.",
          "Closure: adjustable webbing strap or metal slider, sized to fit most head sizes.",
        ],
        faq: [
          {
            q: "What is the minimum order for custom baseball caps?",
            a: "Our MOQ is 50 pieces per colour, so you can start with a manageable first order and scale up once you've tested the style with your customers.",
          },
          {
            q: "Can you put our logo on the cap?",
            a: "Yes — we apply embroidery, screen printing, woven labels or patches to your artwork, and can match the cap fabric and colours to your brand.",
          },
          {
            q: "Can I choose the crown style and closure?",
            a: "Yes. We build both structured and unstructured 6-panel crowns with curved or near-flat brims, closed with an adjustable webbing strap or metal slider depending on the style.",
          },
        ],
      },
      es: {
        name: "Gorras de Béisbol",
        h1: "Fabricante de gorras de béisbol personalizadas",
        metaTitle: "Fabricante de gorras de béisbol a medida",
        metaDescription:
          "Gorras de béisbol personalizadas con logos bordados y opciones de algodón lavado o denim. Fábrica en China. Mínimo 50 por modelo, color y talla.",
        intro: [
          "En NanCrown fabricamos gorras de béisbol personalizadas para marcas, sellos urbanos, equipos y compradores de artículos promocionales que buscan un socio de fábrica, no solo un proveedor. Nuestros modelos de 6 paneles van desde gorras suaves y sin estructura en algodón lavado hasta modelos de denim con apliques de borde crudo y acabados envejecidos, para que elijas una silueta acorde a tu colección en vez de partir de una gorra genérica.",
          "Cada gorra está pensada para llevar tu propia marca: logotipos bordados, letras aplicadas, etiquetas tejidas o parches, en el tejido y color que elijas. Como fabricante directo con servicio OEM/ODM, trabajamos a partir de tu logo e imágenes de referencia, confirmamos el modelo con una muestra de preproducción y mantenemos el pedido mínimo en 50 piezas por color, para que marcas pequeñas puedan pedir junto a compradores mayoristas más grandes.",
        ],
        customOptions: [
          "Tejido: sarga de algodón lavado, algodón lavado a prenda, fieltro mezcla de lana o denim lavado.",
          "Copa y visera: copas de 6 paneles estructuradas o sin estructura, viseras curvas o casi planas.",
          "Personalización: bordado plano o de aplique, serigrafía, etiquetas tejidas y parches.",
          "Herrería: hebillas metálicas en acabado bronce antiguo o plateado, ojetes y tachuelas a elegir.",
          "Cierre: correa de cincha ajustable o hebilla metálica, en talla única para la mayoría de cabezas.",
        ],
        faq: [
          {
            q: "¿Cuál es el pedido mínimo para gorras de béisbol personalizadas?",
            a: "Nuestro pedido mínimo es de 50 piezas por color, así puedes empezar con un primer pedido manejable y crecer una vez que hayas probado el modelo con tus clientes.",
          },
          {
            q: "¿Pueden poner nuestro logo en la gorra?",
            a: "Sí — aplicamos bordado, serigrafía, etiquetas tejidas o parches con tu diseño, y podemos ajustar el tejido y los colores de la gorra a tu marca.",
          },
          {
            q: "¿Puedo elegir el estilo de copa y el cierre?",
            a: "Sí. Fabricamos copas de 6 paneles estructuradas y sin estructura, con visera curva o casi plana, cerradas con correa de cincha ajustable o hebilla metálica según el modelo.",
          },
        ],
      },
      fr: {
        name: "Casquettes de Baseball",
        h1: "Fabricant de casquettes de baseball personnalisées",
        metaTitle: "Casquettes de baseball personnalisées",
        metaDescription:
          "Casquettes de baseball sur mesure : logos brodés, coton lavé ou denim. Fabricant en Chine. Dès 50 pièces par modèle, couleur et taille.",
        intro: [
          "NanCrown fabrique des casquettes de baseball personnalisées pour les marques, les labels streetwear, les équipes et les acheteurs de goodies qui cherchent un partenaire de fabrication, pas seulement un fournisseur. Nos modèles à 6 panneaux vont de la casquette souple et non structurée en coton délavé aux modèles en denim avec appliqués à bord brut et finitions vieillies, pour choisir une silhouette adaptée à votre collection plutôt qu'un modèle générique.",
          "Chaque casquette est conçue pour porter votre propre marque : logo brodé, lettres appliquées, étiquettes tissées ou patchs, dans le tissu et le coloris de votre choix. En tant que fabricant direct proposant l'OEM/ODM, nous travaillons à partir de votre logo et de vos visuels de référence, validons le modèle avec un échantillon de pré-production, et maintenons la commande minimale à 50 pièces par couleur pour que les petites marques puissent commander aux côtés des acheteurs grossistes.",
        ],
        customOptions: [
          "Tissu : sergé de coton délavé, coton délavé façon vêtement, feutre mélangé laine ou denim délavé.",
          "Calotte et visière : calottes 6 panneaux structurées ou non structurées, visières courbées ou quasi plates.",
          "Personnalisation : broderie plate ou appliquée, sérigraphie, étiquettes tissées et patchs.",
          "Quincaillerie : boucles métalliques finition laiton vieilli ou argenté, œillets et clous au choix.",
          "Fermeture : sangle réglable ou boucle métallique, taille unique adaptée à la plupart des tours de tête.",
        ],
        faq: [
          {
            q: "Quelle est la commande minimale pour des casquettes de baseball personnalisées ?",
            a: "Notre commande minimale est de 50 pièces par couleur, pour démarrer avec une première commande raisonnable et augmenter les volumes une fois le modèle testé auprès de vos clients.",
          },
          {
            q: "Pouvez-vous mettre notre logo sur la casquette ?",
            a: "Oui — nous appliquons broderie, sérigraphie, étiquettes tissées ou patchs à partir de votre visuel, et pouvons adapter le tissu et les coloris de la casquette à votre marque.",
          },
          {
            q: "Puis-je choisir le style de calotte et la fermeture ?",
            a: "Oui. Nous fabriquons des calottes 6 panneaux structurées et non structurées, avec visière courbée ou quasi plate, fermées par une sangle réglable ou une boucle métallique selon le modèle.",
          },
        ],
      },
      de: {
        name: "Baseballkappen",
        h1: "Hersteller für individuelle Baseballkappen",
        metaTitle: "Individuelle Baseballcaps vom Hersteller",
        metaDescription:
          "Baseballcaps mit gesticktem Logo, gewaschener Baumwolle oder Denim. Hersteller in China. Ab 50 Stück je Modell, Farbe und Größe.",
        intro: [
          "NanCrown fertigt individuelle Baseballkappen für Marken, Streetwear-Labels, Teams und Werbeartikel-Einkäufer, die einen Fabrikpartner suchen und keinen reinen Zwischenhändler. Unsere 6-Panel-Modelle reichen von weichen, unstrukturierten Kappen aus gewaschener Baumwolle bis zu Denim-Modellen mit Rohkanten-Applikationen und Used-Optik — so wählen Sie eine Silhouette passend zu Ihrer Kollektion statt eines Standardmodells.",
          "Jede Kappe ist für Ihr eigenes Branding ausgelegt: gestickte Schriftzüge, applizierte Buchstaben, gewebte Etiketten oder Aufnäher, in Stoff und Farbe Ihrer Wahl. Als Hersteller mit eigener Fabrik und OEM/ODM-Service arbeiten wir mit Ihrer Logodatei und Referenzbildern, bestätigen das Modell mit einem Vorproduktionsmuster und halten die Mindestbestellmenge bei 50 Stück pro Farbe — so können auch kleinere Marken neben großen Großhandelskunden bestellen.",
        ],
        customOptions: [
          "Material: gewaschener Baumwolltwill, garment-washed Baumwolle, Wollfilz-Mix oder gewaschener Denim.",
          "Kopfteil & Schirm: strukturierte oder unstrukturierte 6-Panel-Kappen, gebogener oder nahezu flacher Schirm.",
          "Veredelung: flache oder applizierte Stickerei, Siebdruck, gewebte Etiketten und Aufnäher.",
          "Beschläge: Metallschnallen in Altmessing oder Silber, Ösen und Nieten nach Wahl.",
          "Verschluss: verstellbarer Gurtband-Verschluss oder Metallschnalle, One Size für die meisten Kopfgrößen.",
        ],
        faq: [
          {
            q: "Wie hoch ist die Mindestbestellmenge für individuelle Baseballkappen?",
            a: "Unsere Mindestbestellmenge liegt bei 50 Stück pro Farbe — so starten Sie mit einer überschaubaren ersten Bestellung und bauen die Menge aus, sobald sich das Modell bei Ihren Kunden bewährt hat.",
          },
          {
            q: "Können Sie unser Logo auf die Kappe bringen?",
            a: "Ja — wir setzen Ihr Design per Stickerei, Siebdruck, gewebtem Etikett oder Aufnäher um und passen Stoff und Farben der Kappe an Ihre Marke an.",
          },
          {
            q: "Kann ich Kopfform und Verschluss wählen?",
            a: "Ja. Wir fertigen strukturierte und unstrukturierte 6-Panel-Kappen mit gebogenem oder nahezu flachem Schirm, je nach Modell mit verstellbarem Gurtband-Verschluss oder Metallschnalle.",
          },
        ],
      },
    },
  },

  // ────────────────────────────────────────────────────────────
  // 2. Trucker Hats
  // ────────────────────────────────────────────────────────────
  {
    slug: "trucker-hats",
    categoryValue: "Trucker Hats",
    content: {
      en: {
        name: "Trucker Hats",
        h1: "Custom Trucker Hats Manufacturer",
        metaTitle: "Custom Trucker Hats Manufacturer",
        metaDescription:
          "Custom trucker hats: front panels, mesh, logo placement and RFQ checklists for 300 or 5,000 pieces. MOQ 50 per style, colour and size; EXW quote.",
        intro: [
          "Trucker hats are the easiest style for a brand to wear every day — a structured front panel for your logo and an open hex-mesh back that keeps the build light. NanCrown makes trucker hats for streetwear labels, event merch and team stores that want a cap people actually reach for, not a giveaway that sits in a drawer.",
          "The front panel is where your artwork lives: embroidery or screen print on a structured shell, with the mesh back and snapback closure colour-matched to your palette. We work from your logo file, confirm the build with a pre-production sample, and produce from our own factory in Guangzhou with a minimum order of 50 pieces per colour — OEM and ODM orders both welcome.",
        ],
        customOptions: [
          "Fabric: structured woven or foam front panels with a breathable hex-mesh back.",
          "Closure: colour-matched plastic snapback, adjustable to fit most head sizes.",
          "Decoration: embroidered or screen-printed logos on the front panel, plus woven labels or patches.",
          "Brim: curved brim with multi-row topstitch detailing.",
          "Custom colourways across the front panel, mesh back and snapback to match your brand.",
        ],
        faq: [
          {
            q: "What is the minimum order for custom trucker hats?",
            a: "MOQ is 50 pieces per style, per colour and per size. Same-style colours may be combined for a quantity tier, but each colour/size must meet the minimum. Different styles are quoted separately; trucker prices depend on the specification.",
          },
          {
            q: "Can you embroider or print our logo on the front panel?",
            a: "Yes — the structured front panel is built for embroidery or screen printing, and we can also add woven labels or patches.",
          },
          {
            q: "What makes a trucker hat different from a baseball cap?",
            a: "A trucker hat pairs a structured front panel with a breathable hex-mesh back and a snapback closure, while a baseball cap is usually one fabric all the way round with a strap or slider.",
          },
          ...truckerBuyingContent.en.faq,
        ],
      },
      es: {
        name: "Gorras Trucker",
        h1: "Fabricante de gorras trucker personalizadas",
        metaTitle: "Fabricante de gorras trucker a medida",
        metaDescription:
          "Gorras trucker: panel frontal, malla, logo y listas para cotizar 300 o 5.000 piezas. Mínimo 50 por modelo, color y talla. Cotización EXW.",
        intro: [
          "Las gorras trucker son el estilo que una marca puede llevar todos los días: un panel frontal estructurado para tu logo y una parte trasera de malla hexagonal abierta que mantiene la gorra ligera. En NanCrown fabricamos gorras trucker para marcas urbanas, merchandising de eventos y equipos deportivos que buscan una gorra que la gente realmente use, no un regalo que termine en un cajón.",
          "El panel frontal es donde va tu diseño: bordado o serigrafía sobre una estructura firme, con la malla trasera y el cierre snapback a juego con tu paleta de colores. Trabajamos a partir de tu logo, confirmamos el modelo con una muestra de preproducción y fabricamos en nuestra propia fábrica en Guangzhou, con un pedido mínimo de 50 piezas por color — aceptamos pedidos OEM y ODM.",
        ],
        customOptions: [
          "Tejido: panel frontal estructurado o de espuma con malla hexagonal transpirable en la parte trasera.",
          "Cierre: snapback de plástico a juego con el color, ajustable a la mayoría de tallas.",
          "Personalización: bordado o serigrafía en el panel frontal, además de etiquetas tejidas o parches.",
          "Visera curva con pespunte de varias líneas.",
          "Combinaciones de color a medida en el panel frontal, la malla trasera y el snapback.",
        ],
        faq: [
          {
            q: "¿Cuál es el pedido mínimo para gorras trucker personalizadas?",
            a: "El mínimo es 50 piezas por modelo, color y talla. Los colores del mismo modelo pueden sumarse para un tramo, pero cada color/talla debe cumplir el mínimo. Los modelos diferentes se cotizan aparte; el precio trucker depende de sus especificaciones.",
          },
          {
            q: "¿Pueden bordar o imprimir nuestro logo en el panel frontal?",
            a: "Sí — el panel frontal estructurado está pensado para bordado o serigrafía, y también podemos añadir etiquetas tejidas o parches.",
          },
          {
            q: "¿Qué diferencia una gorra trucker de una gorra de béisbol?",
            a: "La gorra trucker combina un panel frontal estructurado con una malla trasera transpirable y cierre snapback, mientras que la gorra de béisbol suele ser de una sola tela con correa ajustable o hebilla metálica.",
          },
          ...truckerBuyingContent.es.faq,
        ],
      },
      fr: {
        name: "Casquettes Trucker",
        h1: "Fabricant de casquettes trucker personnalisées",
        metaTitle: "Casquettes trucker personnalisées",
        metaDescription:
          "Casquettes trucker : panneau avant, maille, logo et listes pour devis de 300 ou 5 000 pièces. Dès 50 par modèle, couleur et taille. Devis EXW.",
        intro: [
          "La casquette trucker est le modèle qu'une marque peut porter au quotidien : un panneau avant structuré prêt pour votre logo et un dos en maille hexagonale ajourée qui garde la casquette légère. NanCrown fabrique des casquettes trucker pour les marques streetwear, le merchandising événementiel et les équipes sportives qui veulent une casquette que l'on porte vraiment, pas un goodie oublié dans un tiroir.",
          "Le panneau avant accueille votre visuel : broderie ou sérigraphie sur une structure rigide, avec le dos en maille et le bouton-pression assortis à votre palette. Nous travaillons à partir de votre logo, validons le modèle avec un échantillon de pré-production et fabriquons dans notre propre usine à Guangzhou, avec une commande minimale de 50 pièces par couleur — commandes OEM et ODM bienvenues.",
        ],
        customOptions: [
          "Tissu : panneau avant structuré ou en mousse, dos en maille hexagonale respirante.",
          "Fermeture : bouton-pression plastique assorti à la couleur, ajustable à la plupart des tours de tête.",
          "Personnalisation : broderie ou sérigraphie sur le panneau avant, étiquettes tissées ou patchs en option.",
          "Visière courbée avec surpiqûres sur plusieurs rangs.",
          "Coloris personnalisés sur le panneau avant, le dos en maille et le bouton-pression.",
        ],
        faq: [
          {
            q: "Quelle est la commande minimale pour des casquettes trucker personnalisées ?",
            a: "Minimum 50 pièces par modèle, couleur et taille. Les couleurs d’un même modèle peuvent se cumuler pour un palier, mais chaque couleur/taille doit respecter le minimum. Les modèles différents sont chiffrés séparément ; le prix trucker dépend des spécifications.",
          },
          {
            q: "Pouvez-vous broder ou imprimer notre logo sur le panneau avant ?",
            a: "Oui — le panneau avant structuré est conçu pour la broderie ou la sérigraphie, et nous pouvons aussi ajouter des étiquettes tissées ou des patchs.",
          },
          {
            q: "Quelle est la différence entre une casquette trucker et une casquette de baseball ?",
            a: "La casquette trucker associe un panneau avant structuré à un dos en maille respirante et une fermeture bouton-pression, alors que la casquette de baseball est généralement dans un seul tissu avec une sangle réglable ou une boucle métallique.",
          },
          ...truckerBuyingContent.fr.faq,
        ],
      },
      de: {
        name: "Trucker-Kappen",
        h1: "Hersteller für individuelle Trucker-Kappen",
        metaTitle: "Individuelle Truckercaps vom Hersteller",
        metaDescription:
          "Truckercaps: Front, Mesh, Logo und Checklisten für Anfragen über 300 oder 5.000 Stück. Ab 50 je Modell, Farbe und Größe. Angebot ab Werk.",
        intro: [
          "Die Trucker-Kappe ist der Stil, den eine Marke jeden Tag tragen kann — ein stabiles Vorderteil für Ihr Logo und ein luftiger Netzrücken aus Hex-Mesh, der die Kappe leicht hält. Der gebogene Schirm mit mehrreihiger Steppnaht rundet die Silhouette ab, ohne vom Logo auf der Vorderseite abzulenken. NanCrown fertigt Trucker-Kappen für Streetwear-Marken, Event-Merchandise und Sportteams, die eine Kappe wollen, die wirklich getragen wird — kein Werbegeschenk, das in der Schublade landet.",
          "Das Vorderteil trägt Ihr Design: Stickerei oder Siebdruck auf stabilem Material, mit farblich abgestimmtem Mesh-Rücken und Snapback-Verschluss. Wir arbeiten mit Ihrer Logo-Datei, bestätigen das Modell mit einem Vorproduktionsmuster und fertigen in unserer eigenen Fabrik in Guangzhou — Mindestbestellmenge 50 Stück pro Farbe, OEM- und ODM-Aufträge willkommen.",
        ],
        customOptions: [
          "Material: strukturiertes Gewebe oder Schaumstoff-Vorderteil mit atmungsaktivem Hex-Mesh-Rücken.",
          "Verschluss: farblich abgestimmter Kunststoff-Snapback, verstellbar für die meisten Kopfgrößen.",
          "Veredelung: Stickerei oder Siebdruck auf dem Vorderteil, dazu gewebte Etiketten oder Aufnäher.",
          "Gebogener Schirm mit mehrreihiger Steppnaht.",
          "Individuelle Farbkombinationen für Vorderteil, Mesh-Rücken und Snapback.",
        ],
        faq: [
          {
            q: "Wie hoch ist die Mindestbestellmenge für individuelle Trucker-Kappen?",
            a: "Mindestens 50 Stück pro Modell, Farbe und Größe. Farben desselben Modells können für eine Mengenstufe kombiniert werden, jede Farbe/Größe muss das Minimum erfüllen. Verschiedene Modelle werden separat kalkuliert; Trucker-Preise richten sich nach der Spezifikation.",
          },
          {
            q: "Können Sie unser Logo auf das Vorderteil sticken oder drucken?",
            a: "Ja — das stabile Vorderteil ist für Stickerei oder Siebdruck ausgelegt, zusätzlich können wir gewebte Etiketten oder Aufnäher anbringen.",
          },
          {
            q: "Was unterscheidet eine Trucker-Kappe von einer Baseballkappe?",
            a: "Die Trucker-Kappe kombiniert ein stabiles Vorderteil mit einem atmungsaktiven Mesh-Rücken und Snapback-Verschluss, während die Baseballkappe meist durchgehend aus einem Material mit verstellbarem Riemen oder Metallschnalle besteht.",
          },
          ...truckerBuyingContent.de.faq,
        ],
      },
    },
  },

  // ────────────────────────────────────────────────────────────
  // 3. Bucket Hats
  // ────────────────────────────────────────────────────────────
  {
    slug: "bucket-hats",
    categoryValue: "Bucket Hats",
    content: {
      en: {
        name: "Bucket Hats",
        h1: "Custom Bucket Hats Manufacturer",
        metaTitle: "Custom Bucket Hats Manufacturer",
        metaDescription: "Custom bucket hats in denim, contrast-brim, gathered-crown and earflap styles. Confirm your logo on a sample. MOQ 50 per style, colour and size.",
        intro: [
          "Custom bucket hats for streetwear, festival merchandise and seasonal retail: compare denim, contrast-brim, gathered-crown and earflap builds before choosing your colours and branding.",
          "Confirm embroidery, print or patch placement on the actual material and seams; suitable areas vary by construction. Approve the inside label, fit and finish on a physical sample. MOQ is 50 pieces per style, colour and size."
        ],
        customOptions: [
          "Fabric: confirm cotton twill, washed denim, polyester, wool-blend or fleece swatches.",
          "Shape: specify crown depth, brim width and soft or firm hand.",
          "Details: choose frayed edges, contrast stitching, gathers or earflaps for the selected build.",
          "Chin cord: adjustable, removable or no cord; approve attachments on the sample.",
          "Branding: submit logo dimensions, seam clearance and inside-label specification."
        ],
        faq: [
          {
            "q": "What is the minimum order for custom bucket hats?",
            "a": "50 pieces per style, colour and size. A 50-piece first order uses one style, one colour and one size; send any split for confirmation."
          },
          {
            "q": "Can you add embroidery and our own inside label?",
            "a": "Yes. Check logo dimensions and placement against seams, gathers and material, then approve embroidery and label on the sample. Confirm label specification and price for the chosen bucket hat."
          },
          {
            "q": "What should we send for 3,000 festival bucket hats?",
            "a": "Send event date, destination, quantity split, construction, fit, logo, label and packaging. Request order-specific production and shipping quotes; quantity alone establishes neither price nor arrival date."
          }
        ],
      },
      es: {
        name: "Sombreros de Pescador",
        h1: "Fabricante de sombreros de pescador personalizados",
        metaTitle: "Sombreros de pescador personalizados",
        metaDescription: "Sombreros de pescador: denim, ala en contraste, copa fruncida y orejeras. Revisa el logo en una muestra. Mínimo 50 por modelo, color y talla.",
        intro: [
          "Gorros de pescador personalizados para streetwear, merchandising de festivales y colecciones de temporada: compara denim, alas en contraste, copas fruncidas y orejeras antes de elegir colores y marca.",
          "Confirma bordado, estampado o parche sobre el tejido y las costuras reales; las zonas adecuadas varían por construcción. Aprueba etiqueta interior, ajuste y acabado en una muestra física. Mínimo 50 piezas por modelo, color y talla."
        ],
        customOptions: [
          "Tejido: confirma muestras de sarga de algodón, denim lavado, poliéster, mezcla de lana o polar.",
          "Forma: indica profundidad de copa, anchura del ala y tacto suave o firme.",
          "Detalles: elige bordes deshilachados, pespuntes en contraste, frunces u orejeras según el modelo.",
          "Barboquejo: ajustable, desmontable o sin cordón; aprueba las fijaciones en la muestra.",
          "Marca: envía medidas del logo, distancia a costuras y especificación de etiqueta interior."
        ],
        faq: [
          {
            "q": "¿Cuál es el pedido mínimo de gorros personalizados?",
            "a": "50 piezas por modelo, color y talla. Un primer pedido de 50 usa un solo modelo, color y talla; envía cualquier reparto para confirmarlo."
          },
          {
            "q": "¿Podéis añadir bordado y nuestra etiqueta interior?",
            "a": "Sí. Comprueba medidas y posición respecto a costuras, frunces y tejido; aprueba bordado y etiqueta en la muestra. Confirma especificación y precio de etiqueta para el gorro elegido."
          },
          {
            "q": "¿Qué enviar para 3.000 gorros de festival?",
            "a": "Fecha, destino, cantidades, construcción, ajuste, logo, etiqueta y embalaje. Pide presupuesto de producción y transporte por pedido; la cantidad no determina precio ni llegada."
          }
        ],
      },
      fr: {
        name: "Bobs",
        h1: "Fabricant de bobs personnalisés",
        metaTitle: "Bobs personnalisés : fabricant en Chine",
        metaDescription: "Bobs sur mesure : denim, bord contrastant, calotte froncée ou oreillettes. Validez le logo sur un échantillon. Dès 50 par modèle, couleur et taille.",
        intro: [
          "Bobs personnalisés pour streetwear, merchandising de festival et collections saisonnières : comparez denim, bords contrastés, calottes froncées et oreillettes avant les couleurs et le marquage.",
          "Validez broderie, impression ou écusson sur le tissu et les coutures réels ; les zones adaptées varient selon la construction. Approuvez étiquette intérieure, porté et finition sur un échantillon physique. Minimum 50 pièces par modèle, couleur et taille."
        ],
        customOptions: [
          "Tissu : validez sergé de coton, denim délavé, polyester, mélange de laine ou polaire sur échantillon.",
          "Forme : précisez profondeur de calotte, largeur du bord et toucher souple ou ferme.",
          "Détails : choisissez effilochage, coutures contrastées, fronces ou oreillettes selon le modèle.",
          "Jugulaire : réglable, amovible ou sans cordon ; validez les fixations sur échantillon.",
          "Marquage : envoyez dimensions du logo, distances aux coutures et spécification de l’étiquette intérieure."
        ],
        faq: [
          {
            "q": "Quel est le minimum pour des bobs personnalisés ?",
            "a": "50 pièces par modèle, couleur et taille. Une première commande de 50 utilise un seul modèle, une couleur et une taille ; faites confirmer toute répartition."
          },
          {
            "q": "Pouvez-vous ajouter broderie et étiquette intérieure à notre marque?",
            "a": "Oui. Vérifiez dimensions et position par rapport aux coutures, fronces et tissu ; validez broderie et étiquette sur échantillon. Confirmez spécification et prix de l’étiquette pour le bob choisi."
          },
          {
            "q": "Que fournir pour 3 000 bobs de festival ?",
            "a": "Date, destination, quantités, construction, porté, logo, étiquette et emballage. Demandez un devis de production et transport propre à la commande ; la quantité seule ne fixe ni prix ni arrivée."
          }
        ],
      },
      de: {
        name: "Fischerhüte",
        h1: "Hersteller für individuelle Fischerhüte",
        metaTitle: "Individuelle Fischerhüte vom Hersteller",
        metaDescription: "Fischerhüte aus Denim, mit Kontrastkrempe, geraffter Krone oder Ohrenklappen. Logo am Muster prüfen. Ab 50 je Modell, Farbe und Größe.",
        intro: [
          "Individuelle Fischerhüte für Streetwear, Festival-Merch und Saisonkollektionen: Denim, Kontrastkrempen, geraffte Kopfteile und Ohrenklappen vor Farben und Branding vergleichen.",
          "Stick, Druck oder Patch auf tatsächlichem Material und Nähten bestätigen; geeignete Flächen unterscheiden sich je Konstruktion. Innenetikett, Passform und Verarbeitung am physischen Muster freigeben. Mindestmenge 50 Stück je Modell, Farbe und Größe."
        ],
        customOptions: [
          "Stoff: Baumwolltwill, gewaschenen Denim, Polyester, Wollmischungen oder Fleece bemustern.",
          "Form: Kopfteiltiefe, Krempenbreite und weichen oder festen Griff festlegen.",
          "Details: Fransen, Kontrastnähte, Raffungen oder Ohrenklappen passend zum Modell wählen.",
          "Kinnriemen: verstellbar, abnehmbar oder ohne Kordel; Befestigungen am Muster bestätigen.",
          "Branding: Logomaße, Nahtabstände und Spezifikation des Innenetiketts senden."
        ],
        faq: [
          {
            "q": "Wie hoch ist die Mindestmenge für individuelle Fischerhüte?",
            "a": "50 Stück je Modell, Farbe und Größe. Ein Erstauftrag mit 50 Stück umfasst ein Modell, eine Farbe und eine Größe; Aufteilungen bestätigen lassen."
          },
          {
            "q": "Können Sie Stick und unser Innenetikett ergänzen?",
            "a": "Ja. Logomaße und Position zu Nähten, Raffungen und Stoff prüfen; Stick und Etikett am Muster freigeben. Etikettspezifikation und Preis für den gewählten Hut bestätigen."
          },
          {
            "q": "Was benötigen Sie für 3.000 Festival-Fischerhüte?",
            "a": "Datum, Zielort, Mengen, Konstruktion, Passform, Logo, Etikett und Verpackung. Produktion und Versand je Auftrag anbieten lassen; die Menge allein bestimmt weder Preis noch Ankunft."
          }
        ],
      },
    },
  },

  // ────────────────────────────────────────────────────────────
  // 4. Visors
  // ────────────────────────────────────────────────────────────
  {
    slug: "visors",
    categoryValue: "Visors",
    content: {
      en: {
        name: "Visors",
        h1: "Custom Visors Manufacturer",
        metaTitle: "Custom Visors Manufacturer",
        metaDescription:
          "Custom visors for tennis, pickleball, golf and running. Open-crown styles with embroidered or printed logos. MOQ 50 per style, colour and size.",
        intro: [
          "A visor keeps the shade of a cap without the crown, which is exactly why golf, tennis, running and event-merch buyers ask for them: cooler on the head, and the whole front band is open real estate for a logo. NanCrown builds visors in mesh knit and stretch woven fabrics, from a simple open-crown band to a sport style with a side slot that holds a pair of sunglasses.",
          "Because there's no crown to compete with your artwork, the front band and brim take embroidery or print cleanly, and we can colour-match the mesh interior and rear closure to your palette. We work from your logo file, confirm the build with a pre-production sample, and produce factory-direct in Guangzhou with a 50-piece-per-colour minimum — OEM/ODM orders welcome.",
          "Tennis and pickleball brands, clubs and coaches order visors for the same reasons runners do: a visor stays cool through a long match and leaves room for a ponytail. Most start with one style in one or two colours, from 50 pieces per colour, and an order of around 200 visors fits our normal schedule: a pre-production sample in 7–15 days, then bulk production in 25–30 days after pre-production sample approval and receipt of the agreed payment, plus shipping time. Visors are quoted per design, based on fabric, closure and logo.",
        ],
        customOptions: [
          "Fabric: mesh knit, or a stretch woven blend of recycled polyester and elastane.",
          "Construction: open-crown band with a curved, self-fabric covered brim.",
          "Closure: hook-and-loop rear strap, or a dual elastic loop adjuster.",
          "Function: side slot sized to hold a pair of sunglasses, available on select styles.",
          "Decoration: embroidery or screen printing on the front band, matched to a black or colour mesh interior.",
        ],
        faq: [
          {
            q: "What is the minimum order for custom visors?",
            a: "Our MOQ is 50 pieces per colour, so you can order a small first batch for a club, event or retail test before committing to more.",
          },
          {
            q: "Can our logo go on the front band?",
            a: "Yes — with no crown in the way, the front band is a clean, wide surface for embroidery or screen printing.",
          },
          {
            q: "Why choose a visor instead of a full cap?",
            a: "A visor's open crown keeps the head cooler than a full cap, and the closure — hook-and-loop or a dual elastic loop — adjusts easily, which is why they're popular for golf, tennis and running.",
          },
          {
            q: "Do you make visors for tennis and pickleball brands?",
            a: "Yes. Our open-crown visors in mesh knit or stretch woven fabric suit tennis and pickleball: they stay cool on court, and the front band takes your embroidered or printed logo. Club and brand orders start at 50 pieces per colour.",
          },
          {
            q: "How long does an order of about 200 visors take?",
            a: "A pre-production sample takes 7–15 days. Bulk production takes 25–30 days after pre-production sample approval and receipt of the agreed payment, plus shipping time.",
          },
          {
            q: "How much does a custom visor cost?",
            a: "Visors are quoted per design, based on fabric, closure and logo. Send your logo and quantity and we will reply with a price, usually within 1–2 business days. For reference, our standard embroidered cap is US$4.3–5.7 each at 100–299 pieces, ex-works Guangzhou.",
          },
        ],
      },
      es: {
        name: "Viseras",
        h1: "Fabricante de viseras personalizadas",
        metaTitle: "Fabricante de viseras personalizadas",
        metaDescription:
          "Viseras personalizadas para tenis, pickleball, golf y running. Copa abierta con logos bordados o impresos. Mínimo 50 por modelo, color y talla.",
        intro: [
          "Una visera da la sombra de una gorra sin la copa, por eso la piden tanto en golf, tenis, running como en merchandising de eventos: la cabeza va más fresca y toda la banda frontal queda libre para un logo. En NanCrown fabricamos viseras en malla o tejido elástico, desde una banda simple de copa abierta hasta un modelo deportivo con una ranura lateral para sujetar unas gafas de sol.",
          "Al no haber copa que compita con tu diseño, la banda frontal y la visera admiten bordado o estampado con buen acabado, y podemos ajustar el color de la malla interior y el cierre trasero a tu paleta. Trabajamos a partir de tu logo, confirmamos el modelo con una muestra de preproducción y fabricamos en nuestra propia fábrica de Guangzhou, con un pedido mínimo de 50 piezas por color — aceptamos OEM/ODM.",
          "Las marcas, clubs y entrenadores de tenis y pickleball piden viseras por lo mismo que los corredores: la visera se mantiene fresca durante un partido largo y deja sitio para una coleta. La mayoría empieza con un modelo en uno o dos colores, desde 50 piezas por color, y un pedido de unas 200 viseras entra en nuestro plazo normal: muestra de preproducción en 7–15 días y producción en 25–30 días después de aprobar la muestra de preproducción y recibir el pago acordado, más el tiempo de envío. Las viseras se presupuestan por diseño, según el tejido, el cierre y el logo.",
        ],
        customOptions: [
          "Tejido: malla, o mezcla elástica de poliéster reciclado y elastano.",
          "Construcción: banda de copa abierta con visera curva forrada en el mismo tejido.",
          "Cierre: tira trasera de velcro, o regulador de doble lazo elástico.",
          "Función: ranura lateral para sujetar unas gafas de sol, disponible en modelos seleccionados.",
          "Personalización: bordado o serigrafía en la banda frontal, a juego con la malla interior en negro o en color.",
        ],
        faq: [
          {
            q: "¿Cuál es el pedido mínimo para viseras personalizadas?",
            a: "Nuestro pedido mínimo es de 50 piezas por color, así puedes pedir un primer lote pequeño para un club, un evento o probar en tienda antes de comprometerte con más.",
          },
          {
            q: "¿Puede ir nuestro logo en la banda frontal?",
            a: "Sí — al no haber copa de por medio, la banda frontal es una superficie amplia y limpia, ideal para bordado o serigrafía.",
          },
          {
            q: "¿Por qué elegir una visera en vez de una gorra completa?",
            a: "La copa abierta de la visera mantiene la cabeza más fresca que una gorra completa, y el cierre — velcro o doble lazo elástico — se ajusta con facilidad, por eso son populares en golf, tenis y running.",
          },
          {
            q: "¿Hacéis viseras para marcas de tenis y pickleball?",
            a: "Sí. Nuestras viseras de copa abierta en malla o tejido elástico van muy bien para tenis y pickleball: se mantienen frescas en la pista y la banda frontal admite tu logo bordado o estampado. Los pedidos de clubs y marcas empiezan en 50 piezas por color.",
          },
          {
            q: "¿Cuánto tarda un pedido de unas 200 viseras?",
            a: "La muestra de preproducción tarda 7–15 días. La producción tarda 25–30 días después de aprobar la muestra de preproducción y recibir el pago acordado, más el tiempo de envío.",
          },
          {
            q: "¿Cuánto cuesta una visera personalizada?",
            a: "Las viseras se presupuestan por diseño, según el tejido, el cierre y el logo. Envíanos tu logo y la cantidad y te respondemos con un precio, normalmente en 1–2 días laborables. Como referencia, nuestra gorra bordada estándar cuesta 4,3–5,7 USD por unidad en 100–299 piezas, en fábrica Guangzhou.",
          },
        ],
      },
      fr: {
        name: "Visières",
        h1: "Fabricant de visières personnalisées",
        metaTitle: "Visières personnalisées : fabricant",
        metaDescription:
          "Visières sur mesure pour tennis, pickleball, golf et running. Modèles ouverts avec logo brodé ou imprimé. Dès 50 par modèle, couleur et taille.",
        intro: [
          "Une visière apporte l'ombre d'une casquette sans la calotte, c'est pourquoi le golf, le tennis, le running et le merchandising événementiel en redemandent : la tête reste plus fraîche, et toute la bande avant devient un espace libre pour un logo. NanCrown fabrique des visières en maille ou en tissu stretch, du modèle simple à calotte ouverte au modèle sport avec une fente latérale pour glisser des lunettes de soleil.",
          "Sans calotte pour concurrencer votre visuel, la bande avant et la visière accueillent broderie ou impression avec un rendu net, et nous pouvons assortir la maille intérieure et la fermeture arrière à votre palette. Nous travaillons à partir de votre logo, validons le modèle avec un échantillon de pré-production, et fabriquons en direct depuis notre usine de Guangzhou, commande minimale de 50 pièces par couleur — OEM/ODM bienvenus.",
          "Les marques, clubs et coachs de tennis et de pickleball commandent des visières pour les mêmes raisons que les coureurs : une visière reste fraîche pendant un long match et laisse de la place pour une queue de cheval. La plupart commencent avec un modèle en une ou deux couleurs, dès 50 pièces par couleur, et une commande d'environ 200 visières entre dans notre planning habituel : échantillon de pré-production en 7 à 15 jours, puis production en 25 à 30 jours après validation de cet échantillon et réception du paiement convenu, auxquels s'ajoute le transport. Les visières sont chiffrées par design, selon le tissu, la fermeture et le logo.",
        ],
        customOptions: [
          "Tissu : maille, ou mélange stretch de polyester recyclé et d'élasthanne.",
          "Construction : bande à calotte ouverte avec visière courbée recouverte du même tissu.",
          "Fermeture : sangle arrière auto-agrippante, ou régulateur à double boucle élastique.",
          "Fonction : fente latérale pour glisser des lunettes de soleil, disponible sur certains modèles.",
          "Personnalisation : broderie ou sérigraphie sur la bande avant, assortie à une maille intérieure noire ou en couleur.",
        ],
        faq: [
          {
            q: "Quelle est la commande minimale pour des visières personnalisées ?",
            a: "Notre commande minimale est de 50 pièces par couleur, pour commander un petit premier lot pour un club, un événement ou un test en boutique avant d'aller plus loin.",
          },
          {
            q: "Notre logo peut-il figurer sur la bande avant ?",
            a: "Oui — sans calotte pour gêner, la bande avant offre une surface large et nette, idéale pour la broderie ou la sérigraphie.",
          },
          {
            q: "Pourquoi choisir une visière plutôt qu'une casquette complète ?",
            a: "La calotte ouverte de la visière garde la tête plus fraîche qu'une casquette complète, et la fermeture — auto-agrippante ou double boucle élastique — s'ajuste facilement, ce qui en fait un choix populaire au golf, au tennis et en running.",
          },
          {
            q: "Faites-vous des visières pour les marques de tennis et de pickleball ?",
            a: "Oui. Nos visières à calotte ouverte en maille ou en tissu stretch conviennent au tennis et au pickleball : elles restent fraîches sur le court, et la bande avant accueille votre logo brodé ou imprimé. Les commandes de clubs et de marques commencent à 50 pièces par couleur.",
          },
          {
            q: "Combien de temps prend une commande d'environ 200 visières ?",
            a: "L'échantillon de pré-production prend 7 à 15 jours. La production prend 25 à 30 jours après validation de cet échantillon et réception du paiement convenu, auxquels s'ajoute le transport.",
          },
          {
            q: "Combien coûte une visière personnalisée ?",
            a: "Les visières sont chiffrées par design, selon le tissu, la fermeture et le logo. Envoyez-nous votre logo et la quantité, nous répondons avec un prix, en général sous 1 à 2 jours ouvrés. À titre indicatif, notre casquette brodée standard coûte 4,3–5,7 USD pièce de 100 à 299 pièces, départ usine Guangzhou.",
          },
        ],
      },
      de: {
        name: "Schirmmützen",
        h1: "Hersteller für individuelle Schirmmützen",
        metaTitle: "Individuelle Visiere vom Hersteller",
        metaDescription:
          "Visiere für Tennis, Pickleball, Golf und Laufen. Offene Modelle mit gesticktem oder gedrucktem Logo. Ab 50 je Modell, Farbe und Größe.",
        intro: [
          "Eine Schirmmütze spendet Schatten wie eine Kappe, aber ohne geschlossenes Kopfteil — deshalb greifen Golf, Tennis, Laufsport und Event-Merchandise gerne darauf zurück: der Kopf bleibt kühler, und das gesamte Stirnband ist freie Fläche für ein Logo. Der Verschluss — Klettband oder eine doppelte Gummischlaufe — passt sich unterwegs schnell an unterschiedliche Kopfgrößen an. NanCrown fertigt Schirmmützen aus Mesh oder Stretch-Gewebe, vom einfachen offenen Band bis zum Sportmodell mit seitlichem Schlitz für eine Sonnenbrille.",
          "Da kein Kopfteil mit Ihrem Design konkurriert, nehmen Stirnband und Schirm Stickerei oder Druck sauber auf, und wir stimmen Mesh-Innenfutter und rückwärtigen Verschluss auf Ihre Farbpalette ab. Wir arbeiten mit Ihrer Logodatei, bestätigen das Modell mit einem Vorproduktionsmuster und fertigen direkt in unserer eigenen Fabrik in Guangzhou — Mindestbestellmenge 50 Stück pro Farbe, OEM/ODM-Aufträge willkommen.",
          "Tennis- und Pickleball-Marken, Vereine und Trainer bestellen Schirmmützen aus denselben Gründen wie Läufer: Eine Schirmmütze bleibt auch im langen Match kühl und lässt Platz für einen Pferdeschwanz. Die meisten starten mit einem Modell in ein oder zwei Farben, ab 50 Stück pro Farbe, und ein Auftrag über etwa 200 Schirmmützen passt in unseren normalen Ablauf: Vorproduktionsmuster in 7–15 Tagen, danach Produktion in 25–30 Tagen nach Freigabe des Vorproduktionsmusters und Eingang der vereinbarten Zahlung, zuzüglich Versandzeit. Schirmmützen werden pro Design kalkuliert, je nach Stoff, Verschluss und Logo.",
        ],
        customOptions: [
          "Material: Mesh, oder Stretch-Mix aus recyceltem Polyester und Elasthan.",
          "Konstruktion: offenes Stirnband mit gebogenem, stoffbezogenem Schirm.",
          "Verschluss: rückwärtiger Klettverschluss, oder Regler mit doppelter Gummischlaufe.",
          "Funktion: seitlicher Schlitz für eine Sonnenbrille, bei ausgewählten Modellen verfügbar.",
          "Veredelung: Stickerei oder Siebdruck auf dem Stirnband, abgestimmt auf schwarzes oder farbiges Mesh-Innenfutter.",
        ],
        faq: [
          {
            q: "Wie hoch ist die Mindestbestellmenge für individuelle Schirmmützen?",
            a: "Unsere Mindestbestellmenge liegt bei 50 Stück pro Farbe — genug für eine kleine erste Charge für einen Verein, ein Event oder einen Verkaufstest, bevor Sie mehr bestellen.",
          },
          {
            q: "Kann unser Logo auf das Stirnband?",
            a: "Ja — ohne Kopfteil im Weg ist das Stirnband eine breite, saubere Fläche für Stickerei oder Siebdruck.",
          },
          {
            q: "Warum eine Schirmmütze statt einer vollen Kappe wählen?",
            a: "Das offene Kopfteil der Schirmmütze hält den Kopf kühler als eine volle Kappe, und der Verschluss — Klett oder doppelte Gummischlaufe — lässt sich leicht anpassen, weshalb sie bei Golf, Tennis und Laufsport beliebt ist.",
          },
          {
            q: "Fertigen Sie Schirmmützen für Tennis- und Pickleball-Marken?",
            a: "Ja. Unsere Schirmmützen mit offenem Kopfteil aus Mesh oder Stretch-Gewebe passen gut zu Tennis und Pickleball: Sie bleiben auf dem Platz kühl, und das Stirnband trägt Ihr gesticktes oder gedrucktes Logo. Aufträge von Vereinen und Marken starten bei 50 Stück pro Farbe.",
          },
          {
            q: "Wie lange dauert ein Auftrag über etwa 200 Schirmmützen?",
            a: "Ein Vorproduktionsmuster dauert 7–15 Tage. Die Produktion dauert 25–30 Tage nach Freigabe des Vorproduktionsmusters und Eingang der vereinbarten Zahlung, zuzüglich Versandzeit.",
          },
          {
            q: "Was kostet eine individuelle Schirmmütze?",
            a: "Schirmmützen werden pro Design kalkuliert, je nach Stoff, Verschluss und Logo. Schicken Sie uns Logo und Menge, wir antworten mit einem Preis, meist innerhalb von 1–2 Werktagen. Als Richtwert: Unsere bestickte Standardcap kostet 4,3–5,7 USD pro Stück bei 100–299 Stück, ab Werk Guangzhou.",
          },
        ],
      },
    },
  },

  // ────────────────────────────────────────────────────────────
  // 5. Camp Caps
  // ────────────────────────────────────────────────────────────
  {
    slug: "camp-caps",
    categoryValue: "Camp Caps",
    content: {
      en: {
        name: "Camp Caps",
        h1: "Custom Camp Caps Manufacturer",
        metaTitle: "Custom Camp Caps Manufacturer",
        metaDescription: "Custom camp caps: compare pocket, curved-brim and earflap styles. Confirm fit and branding on a sample. MOQ 50 per style, colour and size.",
        intro: [
          "For a lifestyle range or branded merchandise, begin with the crown shape, brim and intended fit. Camp caps in this catalogue include different constructions; choose the reference closest to your design before specifying changes.",
          "J0029 is the pocket-front example, while M0055 and M0050 offer other builds. Send your colours and logo artwork, and confirm the material, decoration and fit on a pre-production sample."
        ],
        customOptions: [
          "Crown and brim: J0029 low crown and flat brim; M0055 soft crown and curved brim.",
          "Pocket option: J0029 front flap pocket; confirm size and logo clearance.",
          "Closure: J0029 webbing strap or M0055 elastic cord, according to the reference.",
          "Additional details: M0050 ear flaps and chin strap, subject to sample confirmation.",
          "Branding: artwork size, placement and technique agreed for the chosen reference."
        ],
        faq: [
          {
            "q": "What is the minimum order?",
            "a": "MOQ is 50 pieces per style, colour and size. Send the quantity breakdown and selected construction for a quote under our existing pricing policy."
          },
          {
            "q": "Does every camp cap have a pocket?",
            "a": "No. J0029 has a front flap pocket; M0055 uses a seamless embroidered front. Pocket placement and decoration must be confirmed for the selected sample."
          },
          {
            "q": "Are technical performance claims verified here?",
            "a": "No. These catalogue descriptions are not test reports. Waterproofing, UPF, breathability and wet-storage suitability require agreed specifications and supporting evidence."
          }
        ],
      },
      es: {
        name: "Gorras Camp",
        h1: "Fabricante de gorras camp personalizadas",
        metaTitle: "Fabricante de gorras camp personalizadas",
        metaDescription: "Gorras camp con bolsillo, visera curva u orejeras. Confirma el ajuste y el logo en una muestra. Mínimo 50 por modelo, color y talla.",
        intro: [
          "Para una colección lifestyle o artículos de marca, empieza por la copa, la visera y el ajuste previsto. El catálogo incluye gorras camp de distintas construcciones; elige la referencia más cercana antes de pedir cambios.",
          "J0029 es la referencia con bolsillo frontal; M0055 y M0050 ofrecen otras construcciones. Envía colores y archivo del logo, y confirma tejido, decoración y ajuste en una muestra de preproducción."
        ],
        customOptions: [
          "Copa y visera: J0029 de copa baja y visera plana; M0055 de copa suave y visera curva.",
          "Bolsillo opcional: solapa frontal de J0029; confirmar medidas y espacio para el logo.",
          "Cierre: cincha de J0029 o cordón elástico de M0055, según referencia.",
          "Otros detalles: orejeras y correa de barbilla de M0050, sujetos a confirmar en muestra.",
          "Marca: medidas, posición y técnica acordadas para la referencia elegida."
        ],
        faq: [
          {
            "q": "¿Cuál es el pedido mínimo?",
            "a": "El mínimo es de 50 piezas por modelo, color y talla. Envía el desglose y la construcción elegida para cotizar según nuestra política de precios existente."
          },
          {
            "q": "¿Todas las gorras camp llevan bolsillo?",
            "a": "No. J0029 lleva bolsillo frontal con solapa; M0055 tiene frontal sin costura con bordado. Confirma posición y decoración del bolsillo en la muestra elegida."
          },
          {
            "q": "¿Se verifican aquí las prestaciones técnicas?",
            "a": "No. Las descripciones del catálogo no son informes de ensayo. La impermeabilidad, UPF, transpirabilidad y aptitud para guardado húmedo requieren especificaciones acordadas y pruebas."
          }
        ],
      },
      fr: {
        name: "Casquettes Camp",
        h1: "Fabricant de casquettes camp personnalisées",
        metaTitle: "Casquettes camp personnalisées",
        metaDescription: "Casquettes camp : poche, visière courbe ou oreillettes. Validez la coupe et le logo sur un échantillon. Dès 50 par modèle, couleur et taille.",
        intro: [
          "Pour une collection lifestyle ou des articles de marque, commencez par la calotte, la visière et le porté souhaité. Le catalogue comprend plusieurs constructions camp ; choisissez la référence la plus proche avant de préciser les modifications.",
          "J0029 est l’exemple à poche avant ; M0055 et M0050 proposent d’autres constructions. Envoyez couleurs et fichier logo, puis validez tissu, décoration et ajustement sur un échantillon de préproduction."
        ],
        customOptions: [
          "Calotte et visière : J0029 basse et plate ; M0055 souple et courbe.",
          "Poche optionnelle : rabat avant de J0029 ; dimensions et espace du logo à confirmer.",
          "Fermeture : sangle de J0029 ou cordon élastique de M0055, selon la référence.",
          "Autres détails : oreillettes et jugulaire de M0050, à valider sur échantillon.",
          "Marquage : dimensions, placement et technique convenus pour la référence retenue."
        ],
        faq: [
          {
            "q": "Quelle est la commande minimale ?",
            "a": "Le minimum est de 50 pièces par modèle, couleur et taille. Envoyez la répartition et la construction retenue pour un devis selon notre politique tarifaire existante."
          },
          {
            "q": "Toutes les casquettes camp ont-elles une poche ?",
            "a": "Non. J0029 possède une poche avant à rabat ; M0055, un panneau avant sans couture brodé. Validez position et décoration de la poche sur l’échantillon choisi."
          },
          {
            "q": "Les performances techniques sont-elles vérifiées ici ?",
            "a": "Non. Les descriptions du catalogue ne sont pas des rapports d’essai. Étanchéité, UPF, respirabilité et aptitude au rangement humide nécessitent des spécifications convenues et des preuves."
          }
        ],
      },
      de: {
        name: "Camp-Kappen",
        h1: "Hersteller für individuelle Camp-Kappen",
        metaTitle: "Individuelle Camp-Caps vom Hersteller",
        metaDescription: "Camp-Caps mit Tasche, gebogenem Schirm oder Ohrenklappen. Passform und Logo am Muster prüfen. Ab 50 Stück je Modell, Farbe und Größe.",
        intro: [
          "Für Lifestyle-Kollektionen oder Markenartikel beginnen Sie mit Kopfteil, Schirm und gewünschter Passform. Der Katalog enthält unterschiedliche Camp-Konstruktionen; wählen Sie vor Änderungswünschen die passende Referenz.",
          "J0029 ist das Beispiel mit Fronttasche; M0055 und M0050 bieten andere Konstruktionen. Senden Sie Farben und Logodatei und bestätigen Sie Material, Veredelung und Passform am Vorproduktionsmuster."
        ],
        customOptions: [
          "Kopfteil und Schirm: J0029 niedrig und flach; M0055 weich mit gebogenem Schirm.",
          "Taschenoption: vordere Klappentasche von J0029; Maße und Logofreiraum bestätigen.",
          "Verschluss: Gurtband von J0029 oder elastische Kordel von M0055, je nach Referenz.",
          "Weitere Details: Ohrenklappen und Kinnriemen von M0050, am Muster zu bestätigen.",
          "Veredelung: Maße, Position und Technik für die gewählte Referenz vereinbaren."
        ],
        faq: [
          {
            "q": "Wie hoch ist die Mindestbestellmenge?",
            "a": "Die Mindestmenge beträgt 50 Stück je Modell, Farbe und Größe. Mengenaufteilung und Konstruktion für ein Angebot nach unserer bestehenden Preispolitik senden."
          },
          {
            "q": "Hat jede Camp-Kappe eine Tasche?",
            "a": "Nein. J0029 hat eine vordere Klappentasche; M0055 eine nahtlose bestickte Front. Position und Veredelung der Tasche am gewählten Muster bestätigen."
          },
          {
            "q": "Sind technische Leistungen hier nachgewiesen?",
            "a": "Nein. Katalogbeschreibungen sind keine Prüfberichte. Wasserdichtheit, UPF, Atmungsaktivität und Eignung zur Nasslagerung erfordern vereinbarte Spezifikationen und Nachweise."
          }
        ],
      },
    },
  },

  // ────────────────────────────────────────────────────────────
  // 6. Running Caps
  // ────────────────────────────────────────────────────────────
  {
    slug: "running-caps",
    categoryValue: "Running Caps",
    content: {
      en: {
        name: "Running Caps",
        h1: "Custom Running Caps for Teams and Wholesale Orders",
        metaTitle: "Custom Running Cap Manufacturer | Laser-Cut & Mesh Caps",
        metaDescription: "Compare laser-perforated and mesh running caps for club and wholesale orders. Check the M0053 design, logo position and fit before sampling.",
        intro: [
          "NanCrown is a manufacturer of custom running hats and caps for wholesale orders, from club kit to activewear collections. We make personalised running caps in stretch woven polyester and quick-dry nylon, from a soft roll-brim style to 5-panel sport caps with a longer brim and side mesh windows that hold a pair of sunglasses.",
          "Performance details are built in to your spec: laser-cut ventilation holes, mesh panels, reflective prints and trim, and an elastic cord adjuster. Your team crest, race logo or brand mark goes on in embroidery, screen print or a reflective heat-transfer print. We confirm the build on a pre-production sample in 7–15 days and produce factory-direct in Guangzhou from 50 pieces per style, colour and size.",
        ],
        customOptions: [
          "Fabric: lightweight stretch woven polyester, or quick-dry nylon woven.",
          "Construction: soft running cap, or a 5-panel sport cap with a longer brim.",
          "Ventilation: laser-cut perforation holes or side mesh panels.",
          "Visibility: reflective prints and reflective trim.",
          "Closure: elastic cord rear adjuster with a toggle.",
          "Logo: embroidery, screen printing or reflective heat-transfer prints.",
        ],
        faq: [
          {
            q: "Which running cap can we use as a reference for laser perforation?",
            a: "M0053 is a catalogue reference. Its AI-generated illustration shows the proposed vent layout, not a production sample or a performance test. Mark the desired vent area and team logo on your artwork for review.",
          },
          {
            q: "What is the minimum order for custom running caps?",
            a: "Our MOQ is 50 pieces per style, colour and size, which suits a club kit run, a race-day order or a first activewear drop.",
          },
          {
            q: "Can you add laser-cut vents and reflective logos?",
            a: "Yes. Laser-cut ventilation holes, mesh panels and reflective prints or trim can all be added to your running cap design.",
          },
          {
            q: "Do you make 5-panel running caps?",
            a: "Yes. We build lightweight 5-panel sport caps in quick-dry nylon with a longer brim, alongside softer roll-brim running caps.",
          },
          {
            q: "What should our club send for a quote on 200 running caps?",
            a: "Send quantities by style, colour and size, whether the caps are for training or race day, your logo file with size and placement, preferred decoration, delivery country and target date. Technical fabrics, ventilation and reflective details are quoted for the selected build; standard cotton-cap price tiers are not a running-cap quote. We confirm the specification, sample, production schedule and shipping costs before you approve the order.",
          },
          {
            q: "Can I order personalised running hats wholesale?",
            a: "Yes. We can add your team crest, race logo or brand mark with embroidery, screen printing or reflective heat-transfer printing. The minimum is 50 pieces per style, colour and size.",
          },
        ],
      },
      es: {
        name: "Gorras Running",
        h1: "Fabricante de gorras de running personalizadas",
        metaTitle: "Fabricante de gorras de running a medida",
        metaDescription: "Gorras de running: tejidos de secado rápido, ventilación láser, logos reflectantes y opciones de 5 paneles. Mínimo 50 por modelo, color y talla.",
        intro: [
          "Una gorra de running tiene que desaparecer en la cabeza: tejido ligero, una visera que no pelee con el viento y un cierre que no se mueva en toda una carrera o un bloque de entrenamiento. En NanCrown fabricamos gorras de running en poliéster elástico y nailon de secado rápido, desde un modelo suave de visera flexible hasta gorras deportivas de 5 paneles con visera más larga y ventanas laterales de malla que sujetan unas gafas de sol.",
          "Los detalles técnicos se hacen a tu medida: perforaciones láser de ventilación, paneles de malla, estampados y ribetes reflectantes, y un cordón elástico de ajuste. El escudo del equipo, el logo de la carrera o tu marca van bordados, serigrafiados o en transfer reflectante. Confirmamos la construcción en una muestra de preproducción en 7–15 días y fabricamos directamente en Guangzhou desde 50 piezas por color.",
        ],
        customOptions: [
          "Tejido: poliéster elástico ligero o nailon de secado rápido.",
          "Construcción: gorra de running suave, o gorra deportiva de 5 paneles con visera más larga.",
          "Ventilación: perforaciones láser o paneles laterales de malla.",
          "Visibilidad: estampados y ribetes reflectantes.",
          "Cierre: cordón elástico trasero con tope.",
          "Logo: bordado, serigrafía o transfer reflectante.",
        ],
        faq: [
          {
            q: "¿Cuál es el pedido mínimo de gorras de running personalizadas?",
            a: "Nuestro mínimo es de 50 piezas por color, ideal para la equipación de un club, un pedido para una carrera o un primer lanzamiento de ropa deportiva.",
          },
          {
            q: "¿Podéis añadir perforaciones láser y logos reflectantes?",
            a: "Sí. Podemos añadir a tu gorra perforaciones láser de ventilación, paneles de malla y estampados o ribetes reflectantes.",
          },
          {
            q: "¿Hacéis gorras de running de 5 paneles?",
            a: "Sí. Fabricamos gorras deportivas ligeras de 5 paneles en nailon de secado rápido con visera más larga, además de gorras de running suaves de visera flexible.",
          },
          {
            q: "¿Qué debe enviar nuestro club para cotizar 200 gorras de running?",
            a: "Envía las cantidades por modelo, color y talla, si son para entrenamientos o carreras, el archivo del logo con medidas y ubicación, la técnica de decoración, el país de entrega y la fecha objetivo. Los tejidos técnicos, la ventilación y los detalles reflectantes se cotizan según la construcción elegida; los precios de gorras estándar de algodón no son una cotización de running. Confirmamos las especificaciones, la muestra, el calendario de producción y el coste de envío antes de que apruebes el pedido.",
          },
        ],
      },
      fr: {
        name: "Casquettes de Running",
        h1: "Fabricant de casquettes de running personnalisées",
        metaTitle: "Casquettes de running personnalisées",
        metaDescription: "Casquettes de running : séchage rapide, aérations laser, logos réfléchissants et modèles 5 panneaux. Dès 50 par modèle, couleur et taille.",
        intro: [
          "Une casquette de running doit se faire oublier : tissu léger, visière qui ne lutte pas contre le vent et fermeture qui ne bouge pas de toute une course ou d'un bloc d'entraînement. NanCrown fabrique des casquettes de running en polyester tissé extensible et en nylon séchage rapide, du modèle souple à visière qui se roule aux casquettes de sport 5 panneaux à visière plus longue, avec fenêtres latérales en filet pour tenir une paire de lunettes de soleil.",
          "Les détails techniques se font selon votre cahier des charges : micro-perforations laser d'aération, panneaux en filet, impressions et liserés réfléchissants, et cordon élastique de serrage. Le blason du club, le logo de la course ou votre marque sont brodés, sérigraphiés ou posés en transfert réfléchissant. Nous validons la construction sur un échantillon de pré-production en 7 à 15 jours et produisons en direct usine à Guangzhou dès 50 pièces par couleur.",
        ],
        customOptions: [
          "Tissu : polyester tissé extensible et léger, ou nylon tissé séchage rapide.",
          "Construction : casquette de running souple, ou casquette de sport 5 panneaux à visière plus longue.",
          "Aération : micro-perforations laser ou panneaux latéraux en filet.",
          "Visibilité : impressions et liserés réfléchissants.",
          "Fermeture : cordon élastique arrière avec stoppeur.",
          "Logo : broderie, sérigraphie ou transfert réfléchissant.",
        ],
        faq: [
          {
            q: "Quel est le minimum de commande pour des casquettes de running personnalisées ?",
            a: "Notre minimum est de 50 pièces par couleur, idéal pour l'équipement d'un club, une commande pour une course ou un premier drop de vêtements de sport.",
          },
          {
            q: "Pouvez-vous ajouter des perforations laser et des logos réfléchissants ?",
            a: "Oui. Micro-perforations laser, panneaux en filet et impressions ou liserés réfléchissants peuvent tous être ajoutés à votre casquette.",
          },
          {
            q: "Faites-vous des casquettes de running 5 panneaux ?",
            a: "Oui. Nous fabriquons des casquettes de sport 5 panneaux légères en nylon séchage rapide à visière plus longue, en plus des casquettes de running souples.",
          },
          {
            q: "Que doit envoyer notre club pour un devis de 200 casquettes de running ?",
            a: "Envoyez les quantités par modèle, couleur et taille, l’usage prévu (entraînement ou course), le fichier du logo avec ses dimensions et son emplacement, le marquage souhaité, le pays de livraison et la date visée. Les tissus techniques, l’aération et les détails réfléchissants sont chiffrés selon le modèle choisi ; les tarifs des casquettes standard en coton ne constituent pas un devis de running. Nous confirmons les spécifications, l’échantillon, le calendrier de production et les frais de transport avant votre validation de la commande.",
          },
        ],
      },
      de: {
        name: "Running-Kappen",
        h1: "Hersteller für individuelle Running-Kappen",
        metaTitle: "Individuelle Laufcaps vom Hersteller",
        metaDescription: "Laufcaps mit schnelltrocknenden Stoffen, Laserbelüftung und reflektierenden Logos. Auch mit 5 Panels. Ab 50 je Modell, Farbe und Größe.",
        intro: [
          "Eine Running Cap soll man beim Laufen vergessen: leichter Stoff, ein Schirm, der nicht gegen den Wind arbeitet, und ein Verschluss, der über ein ganzes Rennen oder einen Trainingsblock hält. NanCrown fertigt Running Caps aus elastischem Polyester-Webstoff und schnell trocknendem Nylon, vom weichen Modell mit rollbarem Schirm bis zu 5-Panel-Sport-Caps mit längerem Schirm und seitlichen Netzfenstern, die eine Sonnenbrille halten.",
          "Funktionsdetails fertigen wir nach Ihren Vorgaben: Laser-Lüftungslöcher, Netzeinsätze, reflektierende Drucke und Paspeln sowie eine Gummikordel zur Weitenregulierung. Vereinswappen, Rennlogo oder Markenzeichen werden gestickt, im Siebdruck oder als reflektierender Transfer aufgebracht. Den Aufbau bestätigen wir an einem Vorproduktionsmuster in 7–15 Tagen und produzieren direkt ab Fabrik in Guangzhou ab 50 Stück pro Farbe.",
        ],
        customOptions: [
          "Stoff: leichter, elastischer Polyester-Webstoff oder schnell trocknendes Nylon.",
          "Aufbau: weiche Running Cap oder 5-Panel-Sport-Cap mit längerem Schirm.",
          "Belüftung: Laser-Lüftungslöcher oder seitliche Netzeinsätze.",
          "Sichtbarkeit: reflektierende Drucke und Paspeln.",
          "Verschluss: Gummikordel hinten mit Stopper.",
          "Logo: Stickerei, Siebdruck oder reflektierender Transfer.",
        ],
        faq: [
          {
            q: "Wie hoch ist die Mindestmenge für individuelle Running Caps?",
            a: "Unsere Mindestmenge liegt bei 50 Stück pro Farbe, passend für eine Vereinsausstattung, eine Bestellung zum Renntag oder den ersten Activewear-Drop.",
          },
          {
            q: "Können Sie Laser-Lüftungslöcher und reflektierende Logos einbauen?",
            a: "Ja. Laser-Lüftungslöcher, Netzeinsätze sowie reflektierende Drucke oder Paspeln lassen sich in Ihr Design einbauen.",
          },
          {
            q: "Fertigen Sie 5-Panel Running Caps?",
            a: "Ja. Neben weichen Running Caps mit rollbarem Schirm fertigen wir leichte 5-Panel-Sport-Caps aus schnell trocknendem Nylon mit längerem Schirm.",
          },
          {
            q: "Was benötigt unser Verein für ein Angebot über 200 Running Caps?",
            a: "Senden Sie die Mengen je Modell, Farbe und Größe, den Einsatz beim Training oder Rennen, Ihre Logodatei mit Größe und Position, die gewünschte Veredelung sowie Lieferland und Wunschtermin. Funktionsstoffe, Belüftung und reflektierende Details werden für den gewählten Aufbau kalkuliert; Preisstaffeln für Standard-Baumwollkappen sind kein Angebot für Running Caps. Vor Ihrer Auftragsfreigabe bestätigen wir Spezifikation, Muster, Produktionsplan und Versandkosten.",
          },
        ],
      },
    },
  },

  // ────────────────────────────────────────────────────────────
  // 7. Cadet Caps
  // ────────────────────────────────────────────────────────────
  {
    slug: "cadet-caps",
    categoryValue: "Cadet Caps",
    content: {
      en: {
        name: "Cadet Caps",
        h1: "Custom Cadet Caps Manufacturer",
        metaTitle: "Custom Cadet Caps Manufacturer",
        metaDescription:
          "Custom cadet caps with a flat-top military silhouette, washed denim or cotton and appliqué lettering. MOQ 50 per style, colour and size.",
        intro: [
          "The cadet cap's flat top and straight wall read military-inspired without trying too hard, which makes it a favourite for streetwear drops and heritage-leaning brands that want something other than a rounded crown. NanCrown builds cadet caps in washed denim and cotton, with a distressed brim that shows the fabric's texture rather than a clean factory edge.",
          "Raw-edge appliqué lettering with outline embroidery is the signature decoration on our base build, and it's a placeholder for your own wordmark or logo — swap the artwork and keep the construction. We work from your design files, confirm the fit and finish with a pre-production sample, and manufacture factory-direct in Guangzhou with a 50-piece-per-colour minimum — OEM/ODM welcome.",
        ],
        customOptions: [
          "Fabric: washed denim or garment-washed cotton, for a broken-in, worn look.",
          "Construction: flat military-style crown with a straight cap wall.",
          "Decoration: raw-edge appliqué lettering with outline embroidery on the front panel.",
          "Finish: distressed brim edge that shows the fabric's warp threads.",
          "Closure: adjustable strap sized to fit most head sizes.",
        ],
        faq: [
          {
            q: "What is the minimum order for custom cadet caps?",
            a: "Our MOQ is 50 pieces per colour, a practical size for a streetwear drop or a first run of a heritage-styled cap.",
          },
          {
            q: "Can you replace the lettering with our own logo?",
            a: "Yes — the appliqué lettering on our base build is a placeholder. We rebuild it with your wordmark or logo, using the same raw-edge appliqué and outline embroidery technique.",
          },
          {
            q: "What gives the cadet cap its worn-in look?",
            a: "The washed denim or cotton fabric and a distressed brim edge that shows the warp threads underneath — both part of the base construction, not an added print effect.",
          },
        ],
      },
      es: {
        name: "Gorras Cadete",
        h1: "Fabricante de gorras cadete personalizadas",
        metaTitle: "Fabricante de gorras cadete personalizadas",
        metaDescription:
          "Gorras cadete de copa plana: denim lavado o algodón y letras aplicadas. Personaliza el diseño. Mínimo 50 piezas por modelo, color y talla.",
        intro: [
          "La copa plana y la pared recta de la gorra cadete tienen un aire militar sin resultar forzado, por eso es una favorita en colecciones urbanas y marcas de estilo clásico que buscan algo distinto a la copa redondeada. En NanCrown fabricamos gorras cadete en denim y algodón lavado, con una visera envejecida que muestra la textura del tejido en vez de un borde de fábrica limpio.",
          "Las letras de aplique de borde crudo con bordado de contorno son la decoración característica de nuestro modelo base, y funcionan como referencia para tu propio logo o texto — cambiamos el diseño y mantenemos la construcción. Trabajamos a partir de tus archivos de diseño, confirmamos el ajuste y el acabado con una muestra de preproducción y fabricamos en nuestra propia fábrica de Guangzhou, con un mínimo de 50 piezas por color — aceptamos OEM/ODM.",
        ],
        customOptions: [
          "Tejido: denim lavado o algodón lavado a prenda, para un aspecto desgastado y auténtico.",
          "Construcción: copa plana estilo militar con pared recta.",
          "Personalización: letras de aplique de borde crudo con bordado de contorno en el panel frontal.",
          "Acabado: borde de visera envejecido que deja ver los hilos de la trama del tejido.",
          "Cierre: correa ajustable en talla única para la mayoría de cabezas.",
        ],
        faq: [
          {
            q: "¿Cuál es el pedido mínimo para gorras cadete personalizadas?",
            a: "Nuestro pedido mínimo es de 50 piezas por color, un tamaño práctico para una colección urbana o una primera producción de estilo clásico.",
          },
          {
            q: "¿Pueden cambiar las letras por nuestro propio logo?",
            a: "Sí — las letras de aplique del modelo base son una referencia. Las rehacemos con tu texto o logo, usando la misma técnica de aplique de borde crudo y bordado de contorno.",
          },
          {
            q: "¿Qué le da a la gorra cadete ese aspecto desgastado?",
            a: "El tejido de denim o algodón lavado y el borde de la visera envejecido, que deja ver los hilos de la trama — ambos forman parte de la construcción base, no son un efecto de estampado añadido.",
          },
        ],
      },
      fr: {
        name: "Casquettes Cadet",
        h1: "Fabricant de casquettes cadet personnalisées",
        metaTitle: "Casquettes cadet personnalisées",
        metaDescription:
          "Casquettes cadet à calotte plate : denim lavé ou coton, avec lettres en appliqué. Personnalisez votre modèle. Dès 50 par modèle, couleur et taille.",
        intro: [
          "La calotte plate et la paroi droite de la casquette cadet évoquent le style militaire sans forcer le trait, ce qui en fait une favorite des collections streetwear et des marques au style intemporel qui cherchent autre chose qu'une calotte arrondie. NanCrown fabrique des casquettes cadet en denim et coton délavés, avec une visière vieillie qui laisse voir la texture du tissu plutôt qu'un bord d'usine trop net.",
          "Le lettrage appliqué à bord brut avec broderie de contour est la décoration signature de notre modèle de base, à utiliser comme repère pour votre propre texte ou logo — on change le visuel, on garde la construction. Nous travaillons à partir de vos fichiers de design, validons l'ajustement et la finition avec un échantillon de pré-production, et fabriquons en direct depuis notre usine de Guangzhou, commande minimale de 50 pièces par couleur — OEM/ODM bienvenus.",
        ],
        customOptions: [
          "Tissu : denim délavé ou coton délavé façon vêtement, pour un rendu porté et authentique.",
          "Construction : calotte plate façon militaire avec paroi droite.",
          "Personnalisation : lettrage appliqué à bord brut avec broderie de contour sur le panneau avant.",
          "Finition : bord de visière vieilli qui laisse apparaître les fils de trame du tissu.",
          "Fermeture : sangle réglable, taille unique adaptée à la plupart des tours de tête.",
        ],
        faq: [
          {
            q: "Quelle est la commande minimale pour des casquettes cadet personnalisées ?",
            a: "Notre commande minimale est de 50 pièces par couleur, une quantité pratique pour une collection streetwear ou une première production de style intemporel.",
          },
          {
            q: "Pouvez-vous remplacer le lettrage par notre propre logo ?",
            a: "Oui — le lettrage appliqué du modèle de base sert de repère. Nous le refaisons avec votre texte ou logo, avec la même technique d'appliqué à bord brut et de broderie de contour.",
          },
          {
            q: "Qu'est-ce qui donne à la casquette cadet son aspect porté ?",
            a: "Le tissu en denim ou coton délavé et le bord de visière vieilli qui laisse apparaître les fils de trame — les deux font partie de la construction de base, ce n'est pas un effet d'impression ajouté.",
          },
        ],
      },
      de: {
        name: "Cadet-Kappen",
        h1: "Hersteller für individuelle Cadet-Kappen",
        metaTitle: "Individuelle Cadet-Caps vom Hersteller",
        metaDescription:
          "Cadet-Caps mit flacher Krone, gewaschenem Denim oder Baumwolle und applizierten Buchstaben. Ab 50 Stück je Modell, Farbe und Größe.",
        intro: [
          "Das flache Kopfteil und die gerade Seitenwand der Cadet-Kappe wirken militärisch inspiriert, ohne aufgesetzt zu sein — deshalb ist sie bei Streetwear-Drops und traditionsbewussten Marken beliebt, die etwas anderes als ein gerundetes Kopfteil suchen. NanCrown fertigt Cadet-Kappen aus gewaschenem Denim und Baumwolle, mit einem ausgewaschenen Schirmrand, der die Struktur des Stoffs statt einer glatten Fabrikkante zeigt.",
          "Applizierte Buchstaben mit Rohkante und Umriss-Stickerei sind die charakteristische Veredelung unseres Grundmodells und dienen als Platzhalter für Ihren eigenen Schriftzug oder Ihr Logo — das Design wird getauscht, die Konstruktion bleibt gleich. Wir arbeiten mit Ihren Designdateien, bestätigen Passform und Verarbeitung mit einem Vorproduktionsmuster und fertigen direkt in unserer eigenen Fabrik in Guangzhou — Mindestbestellmenge 50 Stück pro Farbe, OEM/ODM willkommen.",
        ],
        customOptions: [
          "Material: gewaschener Denim oder garment-washed Baumwolle, für einen getragenen, authentischen Look.",
          "Konstruktion: flaches, militärisch inspiriertes Kopfteil mit gerader Seitenwand.",
          "Veredelung: applizierte Buchstaben mit Rohkante und Umriss-Stickerei auf dem Vorderpanel.",
          "Finish: ausgewaschener Schirmrand, der die Kettfäden des Stoffs sichtbar macht.",
          "Verschluss: verstellbarer Riemen, One Size für die meisten Kopfgrößen.",
        ],
        faq: [
          {
            q: "Wie hoch ist die Mindestbestellmenge für individuelle Cadet-Kappen?",
            a: "Unsere Mindestbestellmenge liegt bei 50 Stück pro Farbe — eine praktische Größe für einen Streetwear-Drop oder eine erste Charge im traditionellen Stil.",
          },
          {
            q: "Können Sie die Buchstaben durch unser eigenes Logo ersetzen?",
            a: "Ja — die applizierten Buchstaben im Grundmodell dienen als Platzhalter. Wir setzen sie mit Ihrem Schriftzug oder Logo neu um, mit derselben Rohkanten-Applikation und Umriss-Stickerei.",
          },
          {
            q: "Was verleiht der Cadet-Kappe ihren getragenen Look?",
            a: "Der gewaschene Denim- oder Baumwollstoff und der ausgewaschene Schirmrand, der die Kettfäden zeigt — beides Teil der Grundkonstruktion, kein nachträglicher Druckeffekt.",
          },
        ],
      },
    },
  },

  // ────────────────────────────────────────────────────────────
  // 8. Outdoor Caps
  // ────────────────────────────────────────────────────────────
  {
    slug: "outdoor-caps",
    categoryValue: "Outdoor Caps",
    content: {
      en: {
        name: "Outdoor Caps",
        h1: "Custom Outdoor Caps Manufacturer",
        metaTitle: "Custom Outdoor Caps Manufacturer",
        metaDescription: "Custom outdoor caps with neck-shade options. Confirm fit, shade attachments and material requirements. MOQ 50 per style, colour and size.",
        intro: [
          "For an outdoor-branded range, define where the cap will be worn and which construction details are needed. Agree on fit, brim coverage, material and decoration before treating a catalogue style as a finished specification.",
          "PJ0005 provides one starting point with a removable neck shade and side perforations. These are details of this reference, not standard features of the whole category. Confirm any requested changes and performance requirements through the sample and agreed evidence."
        ],
        customOptions: [
          "Crown: PJ0005 soft-top five-panel jet construction.",
          "Shade option: PJ0005 detachable neck shade with three hook-and-loop attachment points.",
          "Side detail: PJ0005 graduated laser perforations.",
          "Closure: PJ0005 rear drawcord with barrel adjuster.",
          "Material and branding: PJ0005 catalogue woven reference; confirm swatch, logo position and any required evidence."
        ],
        faq: [
          {
            "q": "What is the minimum order?",
            "a": "MOQ is 50 pieces per style, colour and size. Send the quantity breakdown and selected construction for a quote under our existing pricing policy."
          },
          {
            "q": "Does every outdoor cap include a detachable shade?",
            "a": "No. The three-point hook-and-loop neck shade belongs to PJ0005. Confirm shade dimensions and attachments on your selected sample."
          },
          {
            "q": "Are technical performance claims verified here?",
            "a": "No. These catalogue descriptions are not test reports. Waterproofing, UPF, breathability and wet-storage suitability require agreed specifications and supporting evidence."
          }
        ],
      },
      es: {
        name: "Gorras Outdoor",
        h1: "Fabricante de gorras outdoor personalizadas",
        metaTitle: "Fabricante de gorras outdoor a medida",
        metaDescription: "Gorras outdoor con opciones de protector de nuca. Confirma ajuste, fijaciones y requisitos del tejido. Mínimo 50 por modelo, color y talla.",
        intro: [
          "Para una colección outdoor, define dónde se usará la gorra y qué detalles necesitas. Acuerda ajuste, cobertura de visera, tejido y decoración antes de convertir una referencia del catálogo en una especificación final.",
          "PJ0005 ofrece un punto de partida con protector de cuello desmontable y perforaciones laterales. Son detalles de esta referencia, no características estándar de toda la categoría. Confirma cambios y requisitos de prestaciones mediante la muestra y las pruebas acordadas."
        ],
        customOptions: [
          "Copa: construcción jet suave de cinco paneles de PJ0005.",
          "Protector opcional: protector de cuello desmontable de PJ0005 con tres fijaciones autoadherentes.",
          "Detalle lateral: perforaciones láser progresivas de PJ0005.",
          "Cierre: cordón trasero de PJ0005 con regulador de tope.",
          "Tejido y marca: referencia tejida del catálogo PJ0005; confirmar muestra de tejido, posición del logo y pruebas necesarias."
        ],
        faq: [
          {
            "q": "¿Cuál es el pedido mínimo?",
            "a": "El mínimo es de 50 piezas por modelo, color y talla. Envía el desglose y la construcción elegida para cotizar según nuestra política de precios existente."
          },
          {
            "q": "¿Todas las gorras outdoor llevan protector desmontable?",
            "a": "No. El protector con tres puntos de fijación autoadherente pertenece a PJ0005. Confirma medidas y fijaciones en la muestra elegida."
          },
          {
            "q": "¿Se verifican aquí las prestaciones técnicas?",
            "a": "No. Las descripciones del catálogo no son informes de ensayo. La impermeabilidad, UPF, transpirabilidad y aptitud para guardado húmedo requieren especificaciones acordadas y pruebas."
          }
        ],
      },
      fr: {
        name: "Casquettes Outdoor",
        h1: "Fabricant de casquettes outdoor personnalisées",
        metaTitle: "Casquettes outdoor personnalisées",
        metaDescription: "Casquettes outdoor avec options de protège-nuque. Précisez coupe, fixations et exigences de tissu. Dès 50 pièces par modèle, couleur et taille.",
        intro: [
          "Pour une collection outdoor, définissez le lieu d’utilisation et les détails nécessaires. Convenez du porté, de la couverture de visière, du tissu et de la décoration avant de transformer une référence du catalogue en spécification finale.",
          "PJ0005 constitue un point de départ avec protège-nuque amovible et perforations latérales. Ces détails appartiennent à cette référence, pas à toute la catégorie. Validez modifications et exigences de performances par l’échantillon et les preuves convenues."
        ],
        customOptions: [
          "Calotte : construction jet souple à cinq panneaux de PJ0005.",
          "Option : protège-nuque amovible de PJ0005 à trois fixations auto-agrippantes.",
          "Détail latéral : perforations laser dégressives de PJ0005.",
          "Fermeture : cordon arrière avec stoppeur de PJ0005.",
          "Tissu et marquage : référence tissée du catalogue PJ0005 ; échantillon de tissu, placement du logo et preuves requises à confirmer."
        ],
        faq: [
          {
            "q": "Quelle est la commande minimale ?",
            "a": "Le minimum est de 50 pièces par modèle, couleur et taille. Envoyez la répartition et la construction retenue pour un devis selon notre politique tarifaire existante."
          },
          {
            "q": "Toutes les casquettes outdoor ont-elles un protège-nuque amovible ?",
            "a": "Non. Le protège-nuque à trois fixations auto-agrippantes appartient à PJ0005. Validez dimensions et fixations sur l’échantillon choisi."
          },
          {
            "q": "Les performances techniques sont-elles vérifiées ici ?",
            "a": "Non. Les descriptions du catalogue ne sont pas des rapports d’essai. Étanchéité, UPF, respirabilité et aptitude au rangement humide nécessitent des spécifications convenues et des preuves."
          }
        ],
      },
      de: {
        name: "Outdoor-Kappen",
        h1: "Hersteller für individuelle Outdoor-Kappen",
        metaTitle: "Individuelle Outdoor-Caps vom Hersteller",
        metaDescription: "Outdoor-Caps mit Nackenschutz nach Wunsch. Passform, Befestigung und Stoffanforderungen abstimmen. Ab 50 Stück je Modell, Farbe und Größe.",
        intro: [
          "Für eine Outdoor-Kollektion legen Sie Einsatzort und benötigte Konstruktionsdetails fest. Passform, Schirmabdeckung, Material und Veredelung abstimmen, bevor eine Katalogreferenz zur endgültigen Spezifikation wird.",
          "PJ0005 bietet einen Ausgangspunkt mit abnehmbarem Nackenschutz und seitlicher Perforation. Diese Details gehören zu dieser Referenz, nicht zur gesamten Kategorie. Änderungen und Leistungsanforderungen anhand des Musters und vereinbarter Nachweise bestätigen."
        ],
        customOptions: [
          "Kopfteil: weiche 5-Panel-Jet-Konstruktion von PJ0005.",
          "Option: abnehmbarer Nackenschutz von PJ0005 mit drei Klett-Befestigungspunkten.",
          "Seitendetail: abgestufte Laserperforation von PJ0005.",
          "Verschluss: rückwärtiger Kordelzug mit Stopper von PJ0005.",
          "Material und Logo: gewebte Katalogreferenz PJ0005; Stoffmuster, Logoposition und erforderliche Nachweise bestätigen."
        ],
        faq: [
          {
            "q": "Wie hoch ist die Mindestbestellmenge?",
            "a": "Die Mindestmenge beträgt 50 Stück je Modell, Farbe und Größe. Mengenaufteilung und Konstruktion für ein Angebot nach unserer bestehenden Preispolitik senden."
          },
          {
            "q": "Hat jede Outdoor-Kappe einen abnehmbaren Nackenschutz?",
            "a": "Nein. Der Nackenschutz mit drei Klett-Befestigungspunkten gehört zu PJ0005. Maße und Befestigungen am gewählten Muster bestätigen."
          },
          {
            "q": "Sind technische Leistungen hier nachgewiesen?",
            "a": "Nein. Katalogbeschreibungen sind keine Prüfberichte. Wasserdichtheit, UPF, Atmungsaktivität und Eignung zur Nasslagerung erfordern vereinbarte Spezifikationen und Nachweise."
          }
        ],
      },
    },
  },

  // ────────────────────────────────────────────────────────────
  // 9. Winter Hats
  // ────────────────────────────────────────────────────────────
  {
    slug: "winter-hats",
    categoryValue: "Winter Hats",
    content: {
      en: {
        name: "Winter Hats",
        h1: "Custom Winter Hats Manufacturer",
        metaTitle: "Custom Winter Hats Manufacturer",
        metaDescription:
          "Custom winter hats: corduroy, faux fur and fleece earflap styles, plus knitted beanies. Embroidery or patches. MOQ 50 per style, colour and size.",
        intro: [
          "Winter headwear is where NanCrown builds the most texture into a cap: wide-wale corduroy with a quilted sherpa lining, a baseball crown ringed in long-pile faux fur, or a reversible shell that flips from crinkle nylon to fleece depending on the weather. All three styles carry earflaps — some fold up or down, others wrap the back of the head in one piece.",
          "Every winter style is built to take your own branding, whether that's a script embroidered across the front panel or a small mark that sits quietly on a reversible shell. Note that any fur trim we use is faux fur only — no animal fur. We work from your logo and colour references, confirm the build with a pre-production sample, and manufacture factory-direct in Guangzhou with a minimum of 50 pieces per colour — OEM/ODM welcome.",
          "We also supply knitted winter hats: plain or cuffed beanies and knitted earflap hats, with or without a pom-pom and braided ties, branded with a woven label, patch or embroidery. For hats that need to be in shops by December, work backwards from your required arrival date: allow 7–15 days for the pre-production sample, then 25–30 days for bulk production after pre-production sample approval and receipt of the agreed payment. Shipping time is additional and must be confirmed for your destination and chosen method, whether air or sea freight.",
        ],
        customOptions: [
          "Fabric: wide-wale cotton corduroy with sherpa lining, or a reversible crinkle nylon and fleece shell.",
          "Trim: long-pile faux fur around the crown — faux fur only, no animal fur is used.",
          "Earflaps: fold-up or fold-down flaps, or a one-piece wraparound earflap ear to ear.",
          "Lining: quilted insulating lining for warmth.",
          "Decoration: embroidery or a woven patch on the front panel or crown, plus custom colourways.",
          "Knitted hats: plain or cuffed beanies and knitted earflap hats, with or without a pom-pom and braided ties.",
          "Branding on knitted hats: woven label, patch or embroidery.",
        ],
        faq: [
          {
            q: "What is the minimum order for custom winter hats?",
            a: "Our MOQ is 50 pieces per colour, a practical size to test a winter style ahead of the cold-weather season.",
          },
          {
            q: "Is the fur trim real fur?",
            a: "No — any fur trim on our winter hats is faux fur only. We don't use animal fur on any product.",
          },
          {
            q: "What earflap styles do you offer?",
            a: "Two constructions: flaps that fold up for town or down for cold on a corduroy or faux-fur style, and a one-piece earflap that wraps ear to ear on our reversible trooper-style hat.",
          },
          {
            q: "Do you offer knitted beanies and earflap hats?",
            a: "Yes. Alongside our fabric earflap caps we supply knitted beanies and knitted earflap hats, with or without a pom-pom and braided ties. Send a reference photo and we will confirm the yarn, colours and branding.",
          },
          {
            q: "How much do custom winter hats cost?",
            a: "Winter hats are quoted per design, because the fabric, lining, trim and branding change the price. A sample of a standard design is US$50, not including shipping; complex designs are quoted separately. The fee is refunded once that design reaches 1,000 pieces in bulk.",
          },
          {
            q: "When should I order winter hats?",
            a: "Work backwards from your required arrival date: allow 7–15 days for the pre-production sample, then 25–30 days for bulk production after pre-production sample approval and receipt of the agreed payment. Shipping time is additional and must be confirmed for your destination and chosen method, whether air or sea freight.",
          },
        ],
      },
      es: {
        name: "Gorros de Invierno",
        h1: "Fabricante de gorros de invierno personalizados",
        metaTitle: "Fabricante de gorros de invierno a medida",
        metaDescription:
          "Gorros de invierno: pana, pelo sintético, polar con orejeras y gorros de punto. Bordados o parches. Mínimo 50 por modelo, color y talla.",
        intro: [
          "Los gorros de invierno son donde NanCrown mete más textura en una gorra: pana de canal ancho con forro sherpa acolchado, una copa de béisbol rodeada de pelo sintético de pelo largo, o un modelo reversible que pasa de nylon crujiente a forro polar según el clima. Los tres modelos llevan orejeras — unas se doblan hacia arriba o abajo, otras envuelven la parte trasera de la cabeza en una sola pieza.",
          "Cada modelo de invierno está pensado para llevar tu propia marca, ya sea un texto bordado en el panel frontal o una marca discreta en un modelo reversible. Ten en cuenta que cualquier ribete de pelo que usamos es pelo sintético únicamente — no usamos pelo de animal. Trabajamos a partir de tu logo y referencias de color, confirmamos el modelo con una muestra de preproducción y fabricamos en nuestra propia fábrica de Guangzhou, con un mínimo de 50 piezas por color — aceptamos OEM/ODM.",
          "También suministramos gorros de punto: gorros lisos o con vuelta y gorros de punto con orejeras, con o sin pompón y cordones trenzados, con tu marca en etiqueta tejida, parche o bordado. Si los gorros tienen que estar en tienda en diciembre, planifica hacia atrás desde la fecha de llegada que necesitas: cuenta con 7–15 días para la muestra de preproducción y después 25–30 días de producción tras aprobar la muestra de preproducción y recibir el pago acordado. El tiempo de transporte se suma aparte y debe confirmarse según el destino y el medio elegido, ya sea aéreo o marítimo.",
        ],
        customOptions: [
          "Tejido: pana de algodón de canal ancho con forro sherpa, o exterior reversible de nylon crujiente y forro polar.",
          "Ribete: pelo sintético de pelo largo alrededor de la copa — solo pelo sintético, no se usa pelo de animal.",
          "Orejeras: solapas que se doblan hacia arriba o abajo, o una orejera de una pieza que envuelve de oreja a oreja.",
          "Forro: forro interior acolchado para dar calidez.",
          "Personalización: bordado o parche tejido en el panel frontal o la copa, además de combinaciones de color a medida.",
          "Gorros de punto: gorros lisos o con vuelta y gorros de punto con orejeras, con o sin pompón y cordones trenzados.",
          "Marca en gorros de punto: etiqueta tejida, parche o bordado.",
        ],
        faq: [
          {
            q: "¿Cuál es el pedido mínimo para gorros de invierno personalizados?",
            a: "Nuestro pedido mínimo es de 50 piezas por color, un tamaño práctico para probar un modelo de invierno antes de la temporada de frío.",
          },
          {
            q: "¿El ribete de pelo es pelo real?",
            a: "No — cualquier ribete de pelo en nuestros gorros de invierno es pelo sintético únicamente. No usamos pelo de animal en ningún producto.",
          },
          {
            q: "¿Qué estilos de orejeras ofrecen?",
            a: "Dos construcciones: solapas que se doblan hacia arriba para la ciudad o hacia abajo para el frío en el modelo de pana o pelo sintético, y una orejera de una pieza que envuelve de oreja a oreja en nuestro gorro reversible estilo trooper.",
          },
          {
            q: "¿Ofrecen gorros de punto y gorros con orejeras?",
            a: "Sí. Además de nuestras gorras de tela con orejeras, suministramos gorros de punto y gorros de punto con orejeras, con o sin pompón y cordones trenzados. Envíanos una foto de referencia y te confirmaremos el hilo, los colores y la marca.",
          },
          {
            q: "¿Cuánto cuestan los gorros de invierno personalizados?",
            a: "Los gorros de invierno se presupuestan por diseño, porque el tejido, el forro, los ribetes y la marca cambian el precio. La muestra de un diseño estándar cuesta 50 US$, sin incluir el envío; los diseños complejos se presupuestan aparte. El importe se reembolsa cuando ese diseño llega a 1.000 piezas en producción.",
          },
          {
            q: "¿Cuándo debo pedir los gorros de invierno?",
            a: "Planifica hacia atrás desde la fecha de llegada que necesitas: cuenta con 7–15 días para la muestra de preproducción y después 25–30 días de producción tras aprobar la muestra de preproducción y recibir el pago acordado. El tiempo de transporte se suma aparte y debe confirmarse según el destino y el medio elegido, ya sea aéreo o marítimo.",
          },
        ],
      },
      fr: {
        name: "Bonnets d'Hiver",
        h1: "Fabricant de bonnets d'hiver personnalisés",
        metaTitle: "Bonnets et chapeaux d’hiver personnalisés",
        metaDescription:
          "Modèles d’hiver en velours côtelé, fausse fourrure ou polaire à oreillettes, et bonnets tricotés. Dès 50 par modèle, couleur et taille.",
        intro: [
          "Le bonnet d'hiver est là où NanCrown apporte le plus de texture à une casquette : velours côtelé à grosses côtes avec doublure sherpa matelassée, calotte de baseball cerclée de fausse fourrure longue, ou modèle réversible qui passe du nylon froissé à la polaire selon le temps. Les trois modèles ont des cache-oreilles — certains se replient vers le haut ou le bas, d'autres enveloppent l'arrière de la tête en une seule pièce.",
          "Chaque modèle d'hiver est conçu pour porter votre propre marque, qu'il s'agisse d'un texte brodé sur le panneau avant ou d'une petite marque discrète sur un modèle réversible. À noter que toute bordure de fourrure que nous utilisons est en fausse fourrure uniquement — aucune fourrure animale. Nous travaillons à partir de votre logo et de vos références de couleur, validons le modèle avec un échantillon de pré-production, et fabriquons en direct depuis notre usine de Guangzhou, commande minimale de 50 pièces par couleur — OEM/ODM bienvenus.",
          "Nous fournissons aussi des bonnets tricotés : bonnets simples ou à revers et bonnets tricotés à cache-oreilles, avec ou sans pompon et cordons tressés, marqués d'une étiquette tissée, d'un patch ou d'une broderie. Pour des bonnets en boutique en décembre, planifiez à rebours à partir de la date d'arrivée souhaitée : prévoyez 7 à 15 jours pour l'échantillon de pré-production, puis 25 à 30 jours de production après validation de cet échantillon et réception du paiement convenu. Le délai de transport s'ajoute et doit être confirmé selon la destination et le mode choisi, aérien ou maritime.",
        ],
        customOptions: [
          "Tissu : velours côtelé en coton à grosses côtes avec doublure sherpa, ou extérieur réversible nylon froissé et polaire.",
          "Bordure : fausse fourrure longue autour de la calotte — fausse fourrure uniquement, aucune fourrure animale.",
          "Cache-oreilles : rabats repliables vers le haut ou le bas, ou cache-oreilles en une pièce enveloppant d'une oreille à l'autre.",
          "Doublure : doublure matelassée isolante pour la chaleur.",
          "Personnalisation : broderie ou patch tissé sur le panneau avant ou la calotte, plus des coloris personnalisés.",
          "Bonnets tricotés : bonnets simples ou à revers et bonnets tricotés à cache-oreilles, avec ou sans pompon et cordons tressés.",
          "Marquage des bonnets tricotés : étiquette tissée, patch ou broderie.",
        ],
        faq: [
          {
            q: "Quelle est la commande minimale pour des bonnets d'hiver personnalisés ?",
            a: "Notre commande minimale est de 50 pièces par couleur, une quantité pratique pour tester un modèle d'hiver avant la saison froide.",
          },
          {
            q: "La bordure de fourrure est-elle en fourrure véritable ?",
            a: "Non — toute bordure de fourrure sur nos bonnets d'hiver est en fausse fourrure uniquement. Nous n'utilisons de fourrure animale sur aucun produit.",
          },
          {
            q: "Quels styles de cache-oreilles proposez-vous ?",
            a: "Deux constructions : des rabats repliables vers le haut en ville ou vers le bas contre le froid sur nos modèles en velours côtelé ou fausse fourrure, et un cache-oreilles en une pièce qui enveloppe d'une oreille à l'autre sur notre bonnet réversible façon trooper.",
          },
          {
            q: "Proposez-vous des bonnets tricotés et des bonnets à cache-oreilles ?",
            a: "Oui. En plus de nos casquettes à cache-oreilles en tissu, nous fournissons des bonnets tricotés et des bonnets tricotés à cache-oreilles, avec ou sans pompon et cordons tressés. Envoyez-nous une photo de référence et nous vous confirmerons le fil, les couleurs et le marquage.",
          },
          {
            q: "Combien coûtent des bonnets d'hiver personnalisés ?",
            a: "Les bonnets d'hiver sont chiffrés modèle par modèle, car le tissu, la doublure, les finitions et le marquage font varier le prix. L'échantillon d'un modèle standard coûte 50 US$, hors frais d'envoi ; les modèles complexes sont chiffrés à part. L'échantillon est remboursé dès que ce modèle atteint 1 000 pièces en production.",
          },
          {
            q: "Quand faut-il commander des bonnets d'hiver ?",
            a: "Planifiez à rebours à partir de la date d'arrivée souhaitée : prévoyez 7 à 15 jours pour l'échantillon de pré-production, puis 25 à 30 jours de production après validation de cet échantillon et réception du paiement convenu. Le délai de transport s'ajoute et doit être confirmé selon la destination et le mode choisi, aérien ou maritime.",
          },
        ],
      },
      de: {
        name: "Wintermützen",
        h1: "Hersteller für individuelle Wintermützen",
        metaTitle: "Individuelle Wintermützen vom Hersteller",
        metaDescription:
          "Wintermützen aus Cord, Kunstfell oder Fleece mit Ohrenklappen sowie Strickmützen. Stickerei oder Patches. Ab 50 je Modell, Farbe und Größe.",
        intro: [
          "Bei Wintermützen steckt NanCrown die meiste Textur in eine Kappe: breitgerippter Cord mit gestepptem Sherpa-Futter, ein Baseball-Kopfteil umrandet von langem Kunstfell, oder eine wendbare Variante, die je nach Wetter von knisterndem Nylon auf Fleece wechselt. Alle drei Modelle haben Ohrenklappen — manche lassen sich hoch- oder herunterklappen, andere umschließen den Hinterkopf in einem Stück.",
          "Jedes Wintermodell ist für Ihr eigenes Branding ausgelegt, ob als Schriftzug quer über das Vorderpanel gestickt oder als kleines, dezentes Zeichen auf einer wendbaren Variante. Jeglicher Fellbesatz, den wir verwenden, ist ausschließlich Kunstfell — kein Tierfell. Wir arbeiten mit Ihrer Logodatei und Ihren Farbvorgaben, bestätigen das Modell mit einem Vorproduktionsmuster und fertigen direkt in unserer eigenen Fabrik in Guangzhou — Mindestbestellmenge 50 Stück pro Farbe, OEM/ODM willkommen.",
          "Außerdem liefern wir Strickmützen: glatte Beanies oder Beanies mit Umschlag sowie gestrickte Mützen mit Ohrenklappen, mit oder ohne Bommel und geflochtene Bänder, gebrandet mit Webetikett, Patch oder Stickerei. Sollen die Mützen im Dezember im Laden sein, planen Sie vom gewünschten Ankunftstermin aus rückwärts: Rechnen Sie mit 7–15 Tagen für das Vorproduktionsmuster und danach 25–30 Tagen für die Produktion ab Freigabe des Vorproduktionsmusters und Eingang der vereinbarten Zahlung. Die Transportzeit kommt hinzu und muss je nach Zielort und gewählter Versandart, ob Luft- oder Seefracht, bestätigt werden.",
        ],
        customOptions: [
          "Material: breitgerippter Baumwollcord mit Sherpa-Futter, oder wendbares Obermaterial aus knisterndem Nylon und Fleece.",
          "Besatz: langes Kunstfell rund ums Kopfteil — ausschließlich Kunstfell, kein Tierfell.",
          "Ohrenklappen: hoch- oder herunterklappbare Klappen, oder eine einteilige Ohrenklappe von Ohr zu Ohr.",
          "Futter: gestepptes, isolierendes Innenfutter für Wärme.",
          "Veredelung: Stickerei oder gewebter Patch auf Vorderpanel oder Kopfteil, plus individuelle Farbkombinationen.",
          "Strickmützen: glatte Beanies oder Beanies mit Umschlag sowie gestrickte Mützen mit Ohrenklappen, mit oder ohne Bommel und geflochtene Bänder.",
          "Branding auf Strickmützen: Webetikett, Patch oder Stickerei.",
        ],
        faq: [
          {
            q: "Wie hoch ist die Mindestbestellmenge für individuelle Wintermützen?",
            a: "Unsere Mindestbestellmenge liegt bei 50 Stück pro Farbe — eine praktische Größe, um ein Wintermodell vor der kalten Saison zu testen.",
          },
          {
            q: "Ist der Fellbesatz echtes Fell?",
            a: "Nein — jeglicher Fellbesatz an unseren Wintermützen ist ausschließlich Kunstfell. Wir verwenden bei keinem Produkt Tierfell.",
          },
          {
            q: "Welche Ohrenklappen-Stile bieten Sie an?",
            a: "Zwei Varianten: hoch- oder herunterklappbare Klappen auf unserem Cord- oder Kunstfell-Modell, und eine einteilige Ohrenklappe, die auf unserer wendbaren Trooper-Mütze von Ohr zu Ohr reicht.",
          },
          {
            q: "Bieten Sie auch Strickmützen und Mützen mit Ohrenklappen an?",
            a: "Ja. Neben unseren Stoff-Caps mit Ohrenklappen liefern wir Strickmützen und gestrickte Mützen mit Ohrenklappen, mit oder ohne Bommel und geflochtene Bänder. Schicken Sie uns ein Referenzfoto, dann bestätigen wir Garn, Farben und Branding.",
          },
          {
            q: "Was kosten individuelle Wintermützen?",
            a: "Wintermützen kalkulieren wir pro Design, weil Material, Futter, Besatz und Branding den Preis verändern. Ein Muster für ein Standarddesign kostet 50 US$, zuzüglich Versand; aufwendige Designs kalkulieren wir separat. Der Betrag wird erstattet, sobald dieses Design 1.000 Stück in der Produktion erreicht.",
          },
          {
            q: "Wann sollte ich Wintermützen bestellen?",
            a: "Planen Sie vom gewünschten Ankunftstermin aus rückwärts: Rechnen Sie mit 7–15 Tagen für das Vorproduktionsmuster und danach 25–30 Tagen für die Produktion ab Freigabe des Vorproduktionsmusters und Eingang der vereinbarten Zahlung. Die Transportzeit kommt hinzu und muss je nach Zielort und gewählter Versandart, ob Luft- oder Seefracht, bestätigt werden.",
          },
        ],
      },
    },
  },

  // ────────────────────────────────────────────────────────────
  // 10. Dad Hats
  // ────────────────────────────────────────────────────────────
  {
    slug: "dad-hats",
    categoryValue: "",
    productSlugs: [
      "contrast-piping-outline-letter-cap",
      "chenille-letter-tile-cap",
      "two-tone-washed-dad-cap",
      "double-piping-washed-cap",
      "serif-wordmark-washed-cap",
      "gradient-bleached-denim-cap",
      "outline-letter-vintage-washed-cap",
      "raw-edge-letter-washed-cap",
      "studded-brim-pigment-cap",
      "ripped-piercing-denim-cap",
    ],
    content: {
      en: {
        name: "Dad Hats",
        h1: "Custom Dad Hats Manufacturer",
        metaTitle: "Custom Dad Hats Manufacturer",
        metaDescription: "Custom dad hats: soft 6-panel crowns, washed cotton or denim and embroidered logos. MOQ 50 per style, colour and size. Samples in 7–15 days.",
        intro: [
          "A dad hat lives or dies on its shape: an unstructured six-panel crown that sits low and soft, a curved brim, and a fabric that already looks broken in. NanCrown builds dad hats in garment-washed cotton twill, pigment-dyed cotton and washed denim, with finishes from a clean tonal wash to worn brim edges, gradient bleach and piping around the crown.",
          "Your logo goes on as satin-stitch, outline or 3D puff embroidery, raw-edge appliqué or a small patch, and the strap closes with an antique brass or silver slider in your finish. We confirm fit and wash on a pre-production sample in 7–15 days, then produce factory-direct in Guangzhou from 50 pieces per colour, with bulk ready 25–30 days after sample approval and receipt of the agreed payment.",
          "Most dad hat orders we see are a brand's first cap: one washed style in two or three colours, 50 to 100 pieces per colour, with a small embroidered logo on the front and a woven label. Before sampling we ask one question that changes the result: do you want a light wash that just softens the cotton, or a heavy wash with visible fading? Colours for small runs come from in-stock fabric colour cards, and we send photos if the bulk dye lot differs from your sample.",
        ],
        customOptions: [
          "Crown: unstructured 6-panel, low or mid profile, with a curved or near-flat brim.",
          "Fabric: garment-washed cotton twill, pigment-dyed cotton or washed denim.",
          "Finish: tonal wash, worn brim edges, gradient bleach, piping or a contrast brim.",
          "Logo: satin-stitch, outline or 3D puff embroidery, raw-edge appliqué or a small patch.",
          "Closure: self-fabric strap with an antique brass or silver metal slider.",
        ],
        faq: [
          {
            q: "What is the minimum order for custom dad hats?",
            a: "50 pieces per colour, per style. Colours can be mixed within one style to reach the 100-piece price tier.",
          },
          {
            q: "How much does a custom dad hat cost?",
            a: "A standard 6-panel cotton cap with a flat embroidered logo is $7.0–7.7 per cap at 50–99 pieces and $2.9–3.6 at 500+, ex-works Guangzhou. Garment washing and special finishes are quoted per design.",
          },
          {
            q: "Can you match a vintage washed look?",
            a: "Send us a reference photo and we will develop the wash, colour and brim wear on a pre-production sample for you to approve before bulk production.",
          },
          {
            q: "How much do washed dad hats cost at 100 pieces?",
            a: "Our standard cotton cap with one flat embroidered logo and one woven label is US$4.3–5.7 per cap at 100–299 pieces, ex-works Guangzhou. A garment wash is quoted on top per design, and we confirm the exact price after seeing your logo and wash reference.",
          },
          {
            q: "How much is a dad hat sample, and how long does it take?",
            a: "A standard sample is US$50, not including shipping, and takes 7–15 days; washed samples are usually at the longer end. The sample fee is refunded when you order 1,000 pieces or more of that style.",
          },
          {
            q: "Can you match my brand colour exactly?",
            a: "For small runs we pick the closest shade from in-stock fabric colour cards, and custom dyeing depends on quantity. Washing changes the shade, so you approve the colour on the washed sample, and we tell you with photos if the bulk dye lot differs.",
          },
        ],
      },
      es: {
        name: "Dad Caps",
        h1: "Fabricante de dad caps personalizadas",
        metaTitle: "Fabricante de gorras dad personalizadas",
        metaDescription: "Gorras dad de 6 paneles, sin estructura, en algodón lavado o denim con logos bordados. Mínimo 50 por modelo, color y talla. Muestras en 7–15 días.",
        intro: [
          "Una dad cap depende de su forma: una copa de seis paneles sin estructura que queda baja y suave, una visera curva y un tejido que ya parece usado. En NanCrown fabricamos dad caps en sarga de algodón lavada, algodón teñido en pigmento y denim lavado, con acabados que van de un lavado tono sobre tono a bordes de visera gastados, degradados con lejía y vivos alrededor de la copa.",
          "Tu logo puede ir en bordado de satén, de contorno o 3D (puff), en aplicación de bordes crudos o en un parche pequeño, y la tira se cierra con una hebilla de latón envejecido o plateada. Confirmamos el ajuste y el lavado en una muestra de preproducción en 7–15 días y fabricamos directamente en Guangzhou desde 50 piezas por color, con la producción lista 25–30 días después de aprobar la muestra y recibir el pago acordado.",
          "La mayoría de los pedidos de dad caps que recibimos son la primera gorra de una marca: un modelo lavado en dos o tres colores, de 50 a 100 piezas por color, con un logo bordado pequeño al frente y una etiqueta tejida. Antes de hacer la muestra preguntamos algo que cambia el resultado: ¿quieres un lavado suave, que solo ablanda el algodón, o un lavado fuerte con desgaste visible? En tiradas pequeñas los colores se eligen de las cartas de color de tejido en stock, y te enviamos fotos si el lote de tinte de la producción difiere de tu muestra.",
        ],
        customOptions: [
          "Copa: 6 paneles sin estructura, perfil bajo o medio, con visera curva o casi plana.",
          "Tejido: sarga de algodón lavada, algodón teñido en pigmento o denim lavado.",
          "Acabado: lavado tono sobre tono, bordes gastados, degradado con lejía, vivos o visera en contraste.",
          "Logo: bordado de satén, de contorno o 3D (puff), aplicación de bordes crudos o parche pequeño.",
          "Cierre: tira del mismo tejido con hebilla metálica de latón envejecido o plateada.",
        ],
        faq: [
          {
            q: "¿Cuál es el pedido mínimo de dad caps personalizadas?",
            a: "50 piezas por color y por modelo. Puedes combinar colores dentro de un modelo para llegar al tramo de precio de 100 piezas.",
          },
          {
            q: "¿Cuánto cuesta una dad cap personalizada?",
            a: "Una gorra estándar de 6 paneles en algodón con logo bordado plano cuesta 7,0–7,7 USD por unidad en 50–99 piezas y 2,9–3,6 USD desde 500, en fábrica Guangzhou. El lavado de prenda y los acabados especiales se cotizan según el diseño.",
          },
          {
            q: "¿Podéis conseguir un aspecto vintage lavado?",
            a: "Envíanos una foto de referencia y desarrollaremos el lavado, el color y el desgaste de la visera en una muestra de preproducción para que la apruebes antes de producir.",
          },
          {
            q: "¿Cuánto cuestan las dad caps lavadas en 100 piezas?",
            a: "Nuestra gorra estándar de algodón con un logo bordado plano y una etiqueta tejida cuesta 4,3–5,7 USD por unidad en 100–299 piezas, en fábrica Guangzhou. El lavado en prenda se cotiza aparte según el diseño, y confirmamos el precio exacto cuando vemos tu logo y tu referencia de lavado.",
          },
          {
            q: "¿Cuánto cuesta una muestra de dad cap y cuánto tarda?",
            a: "Una muestra estándar cuesta 50 USD, sin incluir el envío, y tarda 7–15 días; las muestras lavadas suelen estar en la parte larga del plazo. El importe de la muestra se devuelve cuando pides 1.000 piezas o más de ese modelo.",
          },
          {
            q: "¿Podéis igualar exactamente el color de mi marca?",
            a: "En tiradas pequeñas elegimos el tono más cercano de las cartas de color de tejido en stock, y el teñido a medida depende de la cantidad. El lavado cambia el tono, así que apruebas el color sobre la muestra ya lavada, y te avisamos con fotos si el lote de tinte de la producción difiere.",
          },
        ],
      },
      fr: {
        name: "Dad Caps",
        h1: "Fabricant de dad caps personnalisées",
        metaTitle: "Casquettes dad personnalisées",
        metaDescription: "Casquettes dad souples à 6 panneaux, en coton lavé ou denim, avec logos brodés. Dès 50 par modèle, couleur et taille. Échantillons en 7–15 jours.",
        intro: [
          "Une dad cap tient tout à sa forme : une calotte six panneaux non structurée, basse et souple, une visière courbe et un tissu qui a déjà l'air porté. NanCrown fabrique des dad caps en sergé de coton délavé, en coton teint pigment et en denim délavé, avec des finitions allant du délavage ton sur ton aux bords de visière usés, en passant par le dégradé à la javel et le passepoil autour de la calotte.",
          "Votre logo peut être brodé au point lancé, en contour ou en 3D (puff), appliqué en bords bruts ou posé en petit écusson, et la sangle se ferme par une boucle en laiton vieilli ou argentée. Nous validons la tenue et le délavage sur un échantillon de pré-production en 7 à 15 jours, puis nous produisons en direct usine à Guangzhou dès 50 pièces par couleur, avec une série prête 25 à 30 jours après validation de l'échantillon et réception du paiement convenu.",
          "La plupart des commandes de dad caps que nous recevons sont la première casquette d'une marque : un modèle délavé en deux ou trois couleurs, 50 à 100 pièces par couleur, avec un petit logo brodé devant et une étiquette tissée. Avant l'échantillon, nous posons une question qui change le résultat : voulez-vous un délavage léger, qui assouplit simplement le coton, ou un délavage marqué avec une décoloration visible ? Pour les petites séries, les couleurs se choisissent sur les nuanciers de tissus en stock, et nous envoyons des photos si le bain de teinture de la production diffère de votre échantillon.",
        ],
        customOptions: [
          "Calotte : 6 panneaux non structurée, profil bas ou moyen, visière courbe ou presque plate.",
          "Tissu : sergé de coton délavé, coton teint pigment ou denim délavé.",
          "Finition : délavage ton sur ton, bords usés, dégradé à la javel, passepoil ou visière contrastée.",
          "Logo : broderie au point lancé, en contour ou 3D (puff), appliqué bords bruts ou petit écusson.",
          "Fermeture : sangle en tissu avec boucle métallique en laiton vieilli ou argentée.",
        ],
        faq: [
          {
            q: "Quel est le minimum de commande pour des dad caps personnalisées ?",
            a: "50 pièces par couleur et par modèle. Vous pouvez mélanger les couleurs d'un modèle pour atteindre le palier de prix de 100 pièces.",
          },
          {
            q: "Combien coûte une dad cap personnalisée ?",
            a: "Une casquette standard 6 panneaux en coton avec un logo brodé à plat coûte 7,0–7,7 USD pièce pour 50–99 pièces et 2,9–3,6 USD dès 500, départ usine Guangzhou. Le délavage et les finitions spéciales sont chiffrés selon le design.",
          },
          {
            q: "Pouvez-vous reproduire un aspect vintage délavé ?",
            a: "Envoyez-nous une photo de référence : nous développons le délavage, la couleur et l'usure de la visière sur un échantillon de pré-production à valider avant la série.",
          },
          {
            q: "Combien coûtent des dad caps délavées pour 100 pièces ?",
            a: "Notre casquette coton standard avec un logo brodé à plat et une étiquette tissée coûte 4,3–5,7 USD pièce pour 100–299 pièces, départ usine Guangzhou. Le délavage se chiffre en plus selon le design, et nous confirmons le prix exact après avoir vu votre logo et votre référence de délavage.",
          },
          {
            q: "Combien coûte un échantillon de dad cap, et en combien de temps ?",
            a: "Un échantillon standard coûte 50 USD, hors transport, et prend 7 à 15 jours ; les échantillons délavés sont en général dans le haut de la fourchette. Le montant est remboursé dès 1 000 pièces commandées de ce modèle.",
          },
          {
            q: "Pouvez-vous reproduire exactement la couleur de ma marque ?",
            a: "Pour les petites séries, nous prenons la nuance la plus proche sur les nuanciers de tissus en stock, et la teinture sur mesure dépend de la quantité. Le délavage modifie la nuance : vous validez donc la couleur sur l'échantillon délavé, et nous vous prévenons en photos si le bain de teinture de la production diffère.",
          },
        ],
      },
      de: {
        name: "Dad Caps",
        h1: "Hersteller für individuelle Dad Caps",
        metaTitle: "Individuelle Dad-Caps vom Hersteller",
        metaDescription: "Dad-Caps mit weicher 6-Panel-Krone, gewaschener Baumwolle oder Denim und gesticktem Logo. Ab 50 je Modell, Farbe und Größe. Muster in 7–15 Tagen.",
        intro: [
          "Bei einer Dad Cap kommt es auf die Form an: eine unstrukturierte Sechs-Panel-Krone, die tief und weich sitzt, ein gebogener Schirm und ein Stoff, der schon getragen wirkt. NanCrown fertigt Dad Caps aus garment-gewaschenem Baumwoll-Twill, pigmentgefärbter Baumwolle und gewaschenem Denim, mit Finishes von der Ton-in-Ton-Waschung über abgenutzte Schirmkanten und Bleichverläufe bis zu Paspeln rund um die Krone.",
          "Ihr Logo kommt als Satinstich-, Kontur- oder 3D-Puff-Stickerei, als Applikation mit offenen Kanten oder als kleiner Patch aufs Cap, und das Band schließt mit einer Schnalle in Altmessing oder Silber. Passform und Waschung bestätigen wir an einem Vorproduktionsmuster in 7–15 Tagen und produzieren dann direkt ab Fabrik in Guangzhou ab 50 Stück pro Farbe, mit fertiger Serie 25–30 Tage nach Musterfreigabe und Eingang der vereinbarten Zahlung.",
          "Die meisten Dad-Cap-Aufträge, die wir sehen, sind die erste Cap einer Marke: ein gewaschenes Modell in zwei oder drei Farben, 50 bis 100 Stück pro Farbe, mit kleinem gesticktem Logo vorne und einem Webetikett. Vor dem Muster stellen wir eine Frage, die das Ergebnis verändert: Möchten Sie eine leichte Waschung, die die Baumwolle nur weicher macht, oder eine starke Waschung mit sichtbarem Ausbleichen? Bei kleinen Auflagen kommen die Farben von Farbkarten lagernder Stoffe, und wir schicken Fotos, falls die Färbepartie der Serie von Ihrem Muster abweicht.",
        ],
        customOptions: [
          "Krone: unstrukturiertes 6-Panel, niedriges oder mittleres Profil, gebogener oder fast flacher Schirm.",
          "Stoff: garment-gewaschener Baumwoll-Twill, pigmentgefärbte Baumwolle oder gewaschener Denim.",
          "Finish: Ton-in-Ton-Waschung, abgenutzte Kanten, Bleichverlauf, Paspel oder Kontrastschirm.",
          "Logo: Satinstich-, Kontur- oder 3D-Puff-Stickerei, Applikation mit offenen Kanten oder kleiner Patch.",
          "Verschluss: Stoffband mit Metallschnalle in Altmessing oder Silber.",
        ],
        faq: [
          {
            q: "Wie hoch ist die Mindestmenge für individuelle Dad Caps?",
            a: "50 Stück pro Farbe und Modell. Farben innerhalb eines Modells lassen sich kombinieren, um die 100-Stück-Preisstufe zu erreichen.",
          },
          {
            q: "Was kostet eine individuelle Dad Cap?",
            a: "Eine Standard-6-Panel-Cap aus Baumwolle mit flach gesticktem Logo kostet 7,0–7,7 USD pro Stück bei 50–99 Stück und 2,9–3,6 USD ab 500, ab Werk Guangzhou. Garment-Waschung und Sonderfinishes kalkulieren wir je Design.",
          },
          {
            q: "Können Sie einen gewaschenen Vintage-Look treffen?",
            a: "Schicken Sie uns ein Referenzfoto: Wir entwickeln Waschung, Farbe und Schirmabnutzung an einem Vorproduktionsmuster, das Sie vor der Serie freigeben.",
          },
          {
            q: "Was kosten gewaschene Dad Caps bei 100 Stück?",
            a: "Unsere Standard-Baumwollcap mit einem flach gestickten Logo und einem Webetikett kostet 4,3–5,7 USD pro Stück bei 100–299 Stück, ab Werk Guangzhou. Die Garment-Waschung wird je Design zusätzlich kalkuliert, und wir bestätigen den genauen Preis, sobald wir Ihr Logo und Ihre Wasch-Referenz gesehen haben.",
          },
          {
            q: "Was kostet ein Dad-Cap-Muster, und wie lange dauert es?",
            a: "Ein Standardmuster kostet 50 USD ohne Versand und dauert 7–15 Tage; gewaschene Muster liegen meist am oberen Ende. Die Mustergebühr wird erstattet, wenn Sie 1.000 Stück oder mehr dieses Modells bestellen.",
          },
          {
            q: "Können Sie meine Markenfarbe exakt treffen?",
            a: "Bei kleinen Auflagen wählen wir den nächstliegenden Ton von Farbkarten lagernder Stoffe; eine Sonderfärbung hängt von der Menge ab. Die Waschung verändert den Farbton, deshalb geben Sie die Farbe am gewaschenen Muster frei, und wir informieren Sie mit Fotos, falls die Färbepartie der Serie abweicht.",
          },
        ],
      },
    },
  },

  // ────────────────────────────────────────────────────────────
  // 11. Snapback Hats
  // ────────────────────────────────────────────────────────────
  {
    slug: "snapback-hats",
    categoryValue: "",
    productSlugs: [
      "souvenir-patch-snapback",
      "tire-stripe-mesh-trucker",
    ],
    content: {
      en: {
        name: "Snapback Hats",
        h1: "Custom Snapback Hats Manufacturer",
        metaTitle: "Custom Snapback Hats Manufacturer",
        metaDescription: "Custom snapback hats with structured crowns, flat or curved brims, 3D puff embroidery or patches. MOQ 50 per style, colour and size.",
        intro: [
          "Snapbacks are built to hold their shape: a structured front, a flat or lightly curved brim and an adjustable plastic snap at the back. NanCrown makes snapbacks as 5-panel and 6-panel caps and as mesh-back truckers, with multi-row brim topstitching and snaps colour-matched to the cap.",
          "The front panel is where your brand does the talking: 3D puff or flat embroidery, woven, leather or PVC patches, printed artwork, or a souvenir-style patch with a rope across the brim. After artwork and material confirmation, we prepare a pre-production sample in 7–15 days. We produce factory-direct in Guangzhou from 50 pieces per style, colour and size, with bulk production taking about 25–30 days after sample approval and receipt of the agreed payment.",
        ],
        customOptions: [
          "Construction: structured 5-panel or 6-panel crown, or a trucker build with a mesh back.",
          "Brim: flat or lightly curved, with multi-row topstitching.",
          "Closure: plastic snapback, colour-matched to the cap.",
          "Front: 3D puff or flat embroidery, woven, leather or PVC patches, or printed artwork.",
          "Trim: a rope across the brim, or embroidery on the brim and side panels.",
        ],
        faq: [
          {
            q: "What is the minimum order for custom snapbacks?",
            a: "50 pieces per style, colour and size.",
          },
          {
            q: "Can you do 3D puff embroidery on a snapback?",
            a: "Yes. Raised 3D puff embroidery works well on a structured snapback front, and flat embroidery and patches are available too.",
          },
          {
            q: "How long does a custom snapback order take?",
            a: "A sample takes about 7–15 days after artwork and material are confirmed. Bulk production takes about 25–30 days after sample approval and receipt of the agreed payment, plus shipping time.",
          },
          {
            q: "How much do custom snapbacks cost at 100–300 pieces?",
            a: "We quote by the exact cap style, fabric, artwork size and decoration positions; shipping is quoted separately. The Pricing table covers only a standard 6-panel cotton-twill cap with one flat-embroidered front logo and one woven label. It is not a category-wide price or a 3D-puff quote.",
          },
          {
            q: "What size should the logo on the back be?",
            a: "For a small logo on the back, about 3 cm wide reads better than 2.5 cm. For the front, send your artwork and we will suggest a size that fits the panel.",
          },
          {
            q: "How much is a snapback sample?",
            a: "A standard sample is US$50 plus shipping. Complex samples need a separate check and quote. A sample takes about 7–15 days after artwork and material are confirmed. The sample fee is refunded when you order at least 1,000 pieces of the same design.",
          },
        ],
      },
      es: {
        name: "Gorras Snapback",
        h1: "Fabricante de gorras snapback personalizadas",
        metaTitle: "Fabricante de gorras snapback a medida",
        metaDescription: "Gorras snapback de copa estructurada, visera plana o curva y bordado 3D o parches. Cierre ajustable. Mínimo 50 por modelo, color y talla.",
        intro: [
          "Las snapbacks están hechas para mantener la forma: frontal estructurado, visera plana o ligeramente curva y un broche de plástico ajustable detrás. En NanCrown fabricamos snapbacks de 5 y 6 paneles y truckers con malla trasera, con pespuntes en varias filas en la visera y broches del mismo color que la gorra.",
          "El frontal es donde habla tu marca: bordado 3D (puff) o plano, parches tejidos, de cuero o de PVC, estampados o un parche tipo souvenir con cordón sobre la visera. Tras confirmar el diseño y el material, preparamos una muestra de preproducción en unos 7–15 días. Fabricamos directamente en Guangzhou desde 50 piezas por modelo, color y talla. La producción tarda unos 25–30 días después de aprobar la muestra y recibir el pago acordado.",
        ],
        customOptions: [
          "Construcción: copa estructurada de 5 o 6 paneles, o trucker con malla trasera.",
          "Visera: plana o ligeramente curva, con pespuntes en varias filas.",
          "Cierre: broche de plástico (snapback) del mismo color que la gorra.",
          "Frontal: bordado 3D (puff) o plano, parches tejidos, de cuero o PVC, o estampado.",
          "Detalles: cordón sobre la visera, o bordados en la visera y los laterales.",
        ],
        faq: [
          {
            q: "¿Cuál es el pedido mínimo de snapbacks personalizadas?",
            a: "50 piezas por modelo, color y talla.",
          },
          {
            q: "¿Hacéis bordado 3D (puff) en snapbacks?",
            a: "Sí. El bordado 3D en relieve queda muy bien en un frontal estructurado, y también ofrecemos bordado plano y parches.",
          },
          {
            q: "¿Cuánto tarda un pedido de snapbacks personalizadas?",
            a: "La muestra tarda unos 7–15 días después de confirmar el diseño y el material. La producción tarda unos 25–30 días después de aprobar la muestra y recibir el pago acordado, más el envío.",
          },
          {
            q: "¿Cuánto cuestan las snapbacks personalizadas en 100–300 piezas?",
            a: "El precio se calcula según el modelo de gorra, el tejido, el tamaño del diseño y las posiciones de decoración; el envío se presupuesta aparte. La tabla de precios solo corresponde a una gorra estándar de 6 paneles de sarga de algodón, con un logo bordado plano en el frontal y una etiqueta tejida. No es un precio para toda la categoría ni para bordado 3D (puff).",
          },
          {
            q: "¿Qué tamaño debe tener el logo de detrás?",
            a: "Para un logo pequeño detrás, unos 3 cm de ancho se leen mejor que 2,5 cm. Para el frente, envíanos tu diseño y te proponemos un tamaño que encaje en el panel.",
          },
          {
            q: "¿Cuánto cuesta una muestra de snapback?",
            a: "Una muestra estándar cuesta 50 USD más el envío. Las muestras complejas requieren revisión y presupuesto aparte. La muestra tarda unos 7–15 días después de confirmar el diseño y el material. El coste de la muestra se devuelve al pedir al menos 1.000 piezas del mismo diseño.",
          },
        ],
      },
      fr: {
        name: "Casquettes Snapback",
        h1: "Fabricant de casquettes snapback personnalisées",
        metaTitle: "Casquettes snapback personnalisées",
        metaDescription: "Casquettes snapback structurées, à visière plate ou courbe, avec broderie 3D ou écussons. Fermeture réglable. Dès 50 par modèle, couleur et taille.",
        intro: [
          "Les snapbacks sont faites pour garder leur forme : un devant structuré, une visière plate ou légèrement courbe et une fermeture à pression réglable à l'arrière. NanCrown fabrique des snapbacks 5 et 6 panneaux ainsi que des truckers à dos en filet, avec des surpiqûres multiples sur la visière et des pressions assorties à la casquette.",
          "Le devant, c'est là que votre marque s'exprime : broderie 3D (puff) ou à plat, écussons tissés, en cuir ou en PVC, impression, ou écusson façon souvenir avec une cordelette sur la visière. Après confirmation du visuel et de la matière, nous préparons un échantillon de pré-production en 7 à 15 jours. Nous produisons à Guangzhou dès 50 pièces par modèle, couleur et taille. La série prend environ 25 à 30 jours après validation de l'échantillon et réception du paiement convenu.",
        ],
        customOptions: [
          "Construction : calotte structurée 5 ou 6 panneaux, ou trucker à dos en filet.",
          "Visière : plate ou légèrement courbe, avec surpiqûres multiples.",
          "Fermeture : pression plastique (snapback) assortie à la casquette.",
          "Devant : broderie 3D (puff) ou à plat, écussons tissés, cuir ou PVC, ou impression.",
          "Détails : cordelette sur la visière, ou broderies sur la visière et les côtés.",
        ],
        faq: [
          {
            q: "Quel est le minimum de commande pour des snapbacks personnalisées ?",
            a: "50 pièces par modèle, couleur et taille.",
          },
          {
            q: "Faites-vous de la broderie 3D (puff) sur une snapback ?",
            a: "Oui. La broderie 3D en relief rend très bien sur un devant de snapback structuré, et la broderie à plat et les écussons sont aussi possibles.",
          },
          {
            q: "Combien de temps prend une commande de snapbacks personnalisées ?",
            a: "L'échantillon prend environ 7 à 15 jours après confirmation du visuel et de la matière. La production prend environ 25 à 30 jours après validation de l'échantillon et réception du paiement convenu, plus le transport.",
          },
          {
            q: "Combien coûtent les snapbacks personnalisées pour 100 à 300 pièces ?",
            a: "Le prix dépend du modèle exact, du tissu, de la taille du motif et des emplacements de décoration ; le transport est chiffré séparément. Le tableau des prix concerne uniquement une casquette standard à 6 panneaux en sergé de coton, avec un logo brodé à plat devant et une étiquette tissée. Il ne s'applique pas à toute la catégorie ni à la broderie 3D (puff).",
          },
          {
            q: "Quelle taille pour le logo à l'arrière ?",
            a: "Pour un petit logo à l'arrière, environ 3 cm de large se lit mieux que 2,5 cm. Pour le devant, envoyez votre visuel et nous vous proposons une taille adaptée au panneau.",
          },
          {
            q: "Combien coûte un échantillon de snapback ?",
            a: "Un échantillon standard coûte 50 USD, transport en plus. Les échantillons complexes demandent une vérification et un devis séparés. L'échantillon prend environ 7 à 15 jours après confirmation du visuel et de la matière. Le coût de l'échantillon est remboursé à partir de 1 000 pièces commandées du même design.",
          },
        ],
      },
      de: {
        name: "Snapback Caps",
        h1: "Hersteller für individuelle Snapback Caps",
        metaTitle: "Individuelle Snapbacks vom Hersteller",
        metaDescription: "Snapbacks mit strukturierter Krone, flachem oder gebogenem Schirm, 3D-Stickerei oder Patches. Ab 50 Stück je Modell, Farbe und Größe.",
        intro: [
          "Snapbacks sind dafür gemacht, ihre Form zu halten: eine strukturierte Front, ein flacher oder leicht gebogener Schirm und ein verstellbarer Kunststoff-Druckverschluss hinten. NanCrown fertigt Snapbacks als 5- und 6-Panel-Caps und als Trucker mit Netzrücken, mit mehrreihiger Schirmsteppung und farblich passendem Verschluss.",
          "Auf der Front spricht Ihre Marke: 3D-Puff- oder Flachstickerei, gewebte, Leder- oder PVC-Patches, Druck oder ein Souvenir-Patch mit Kordel über dem Schirm. Nach Bestätigung von Motiv und Material erstellen wir in etwa 7–15 Tagen ein Vorproduktionsmuster. Wir produzieren direkt ab Fabrik in Guangzhou ab 50 Stück je Modell, Farbe und Größe. Die Serienproduktion dauert etwa 25–30 Tage nach Musterfreigabe und Eingang der vereinbarten Zahlung.",
        ],
        customOptions: [
          "Aufbau: strukturierte 5- oder 6-Panel-Krone oder Trucker mit Netzrücken.",
          "Schirm: flach oder leicht gebogen, mit mehrreihiger Steppung.",
          "Verschluss: Kunststoff-Snapback in Capfarbe.",
          "Front: 3D-Puff- oder Flachstickerei, gewebte, Leder- oder PVC-Patches oder Druck.",
          "Details: Kordel über dem Schirm oder Stickerei auf Schirm und Seitenteilen.",
        ],
        faq: [
          {
            q: "Wie hoch ist die Mindestmenge für individuelle Snapbacks?",
            a: "50 Stück je Modell, Farbe und Größe.",
          },
          {
            q: "Machen Sie 3D-Puff-Stickerei auf Snapbacks?",
            a: "Ja. Erhabene 3D-Puff-Stickerei wirkt auf einer strukturierten Snapback-Front besonders gut, Flachstickerei und Patches sind ebenfalls möglich.",
          },
          {
            q: "Wie lange dauert eine Snapback-Bestellung?",
            a: "Das Muster dauert etwa 7–15 Tage nach Bestätigung von Motiv und Material. Die Serienproduktion dauert etwa 25–30 Tage nach Musterfreigabe und Eingang der vereinbarten Zahlung, zuzüglich Transport.",
          },
          {
            q: "Was kosten individuelle Snapbacks bei 100–300 Stück?",
            a: "Der Preis richtet sich nach Cap-Modell, Stoff, Motivgröße und Veredelungspositionen; der Versand wird separat kalkuliert. Die Preistabelle gilt nur für eine Standardcap mit 6 Panels aus Baumwoll-Twill, einem flach gestickten Frontlogo und einem Webetikett. Sie ist weder ein Preis für die gesamte Kategorie noch für 3D-Puff-Stickerei.",
          },
          {
            q: "Wie groß sollte das Logo hinten sein?",
            a: "Ein kleines Logo hinten liest sich mit etwa 3 cm Breite besser als mit 2,5 cm. Für vorne schicken Sie uns Ihr Motiv, und wir schlagen eine Größe vor, die zum Panel passt.",
          },
          {
            q: "Was kostet ein Snapback-Muster?",
            a: "Ein Standardmuster kostet 50 US-Dollar zuzüglich Versand. Komplexe Muster müssen separat geprüft und kalkuliert werden. Das Muster dauert etwa 7–15 Tage nach Bestätigung von Motiv und Material. Die Musterkosten werden bei einer Bestellung von mindestens 1.000 Stück desselben Designs erstattet.",
          },
        ],
      },
    },
  },

  // ────────────────────────────────────────────────────────────
  // 12. 5-Panel Caps
  // ────────────────────────────────────────────────────────────
  {
    slug: "5-panel-caps",
    categoryValue: "",
    productSlugs: [
      "tonal-embroidery-ripstop-camp-cap",
      "crinkle-5-panel-running-cap",
      "mesh-top-trail-running-cap",
      "earflap-surf-camp-cap",
      "utility-pocket-camp-cap",
      "souvenir-patch-snapback",
      "sunglass-slot-long-brim-sport-cap",
    ],
    content: {
      en: {
        name: "5-Panel Caps",
        h1: "Custom 5-Panel Caps Manufacturer",
        metaTitle: "Custom 5-Panel Caps Manufacturer",
        metaDescription: "Custom 5-panel caps in camp, snapback and sport styles. Choose fabric, embroidery or patches. MOQ 50 per style, colour and size.",
        intro: [
          "A 5-panel cap has one wide front panel with no centre seam, which makes it a favourite for logos, patches and clean graphics. NanCrown builds 5-panel caps as low camp caps with a flat brim, as structured snapbacks, and as lightweight sport caps in quick-dry nylon with side mesh and a long brim.",
          "Choose the fabric, brim and closure, and we build around your branding: flat or 3D puff embroidery, woven or leather patches, printing, or details such as a front flap pocket. We confirm the build on a pre-production sample in 7–15 days and produce factory-direct in Guangzhou from 50 pieces per colour, with bulk ready 25–30 days after pre-production sample approval and receipt of the agreed payment, plus shipping time.",
          "For outdoor brands, the nylon camp cap is the usual starting point: a low 5-panel crown, a flat or short curved brim, and a webbing strap with a buckle or an elastic cord at the back. We also work with functional fabrics, including cooling, UPF sun-protective and water-repellent fabrics, with a quick-dry sweatband inside. On water-repellent caps the back panels can be laser-perforated for airflow.",
        ],
        customOptions: [
          "Style: low-profile camp cap, structured snapback or lightweight sport cap.",
          "Fabric: cotton twill, nylon or quick-dry woven performance fabric.",
          "Brim: flat, curved, or long for extra shade.",
          "Closure: webbing strap, snapback, or elastic cord with a toggle.",
          "Details: flap pocket, side mesh windows, metal eyelets or reflective trim.",
        ],
        faq: [
          {
            q: "What is the minimum order for custom 5-panel caps?",
            a: "50 pieces per colour, per style. Colours can be mixed within one style to reach the 100-piece price tier.",
          },
          {
            q: "Can you make 5-panel caps in nylon for outdoor or running brands?",
            a: "Yes. We build lightweight 5-panel sport caps in quick-dry nylon, with options such as side mesh, a long brim and reflective details.",
          },
          {
            q: "What decoration works best on a 5-panel cap?",
            a: "The seamless front panel suits patches, flat or 3D puff embroidery and printed logos, because the artwork is not split by a centre seam.",
          },
          {
            q: "What is the MOQ and price for nylon camp caps?",
            a: "50 pieces per colour, per style. As a guide, our standard cotton cap is US$4.3–5.7 per cap at 100–299 pieces, ex-works Guangzhou; at 50–100 pieces of one style, quick-dry and breathable performance fabrics add about US$0.5–1 per cap compared with the standard cotton twill cap. These are separate quantity references, not a final 5-panel quote. We confirm the exact price from your construction, fabric and logo.",
          },
          {
            q: "What is the difference between a 5-panel and a 6-panel cap?",
            a: "A typical 6-panel cap has a centre-front seam; the 5-panel styles shown here use a single front panel. Avoiding that seam can help logo placement, but the crown is still curved. Panel count does not determine crown depth or stiffness. Confirm the actual pattern, logo size and placement on a pre-production sample.",
          },
          {
            q: "Can you use recycled or organic fabrics?",
            a: "Yes. We have colour cards for organic cotton in about 140 gsm and 200 gsm, and for recycled polyester (RPET). Tell us what you need and we will send photos of the available colours.",
          },
        ],
      },
      es: {
        name: "Gorras de 5 Paneles",
        h1: "Fabricante de gorras de 5 paneles personalizadas",
        metaTitle: "Fabricante de gorras de 5 paneles a medida",
        metaDescription: "Gorras de 5 paneles personalizadas: camp, snapback y deportivas. Elige tejido, bordado o parches. Mínimo 50 por modelo, color y talla.",
        intro: [
          "Una gorra de 5 paneles tiene un frontal ancho sin costura central, por eso es la favorita para logos, parches y gráficos limpios. En NanCrown fabricamos gorras de 5 paneles como camp caps de perfil bajo con visera plana, como snapbacks estructuradas y como gorras deportivas ligeras en nailon de secado rápido con malla lateral y visera larga.",
          "Elige tejido, visera y cierre, y construimos la gorra alrededor de tu marca: bordado plano o 3D (puff), parches tejidos o de cuero, estampados o detalles como un bolsillo con solapa en el frontal. Confirmamos la construcción en una muestra de preproducción en 7–15 días y fabricamos en Guangzhou desde 50 piezas por color, con la producción lista 25–30 días después de aprobar la muestra de preproducción y recibir el pago acordado, más el tiempo de envío.",
          "Para las marcas outdoor, la camp cap de nailon es el punto de partida habitual: copa baja de 5 paneles, visera plana o corta y curva, y cinta con hebilla o cordón elástico detrás. También trabajamos con tejidos funcionales: efecto frío, protección solar UPF y repelentes al agua, con una banda interior de secado rápido. En las gorras repelentes al agua, los paneles traseros pueden llevar perforaciones láser para ventilar.",
        ],
        customOptions: [
          "Estilo: camp cap de perfil bajo, snapback estructurada o gorra deportiva ligera.",
          "Tejido: sarga de algodón, nailon o tejido técnico de secado rápido.",
          "Visera: plana, curva o larga para dar más sombra.",
          "Cierre: cinta con hebilla, snapback o cordón elástico con tope.",
          "Detalles: bolsillo con solapa, ventanas laterales de malla, ojales metálicos o ribetes reflectantes.",
        ],
        faq: [
          {
            q: "¿Cuál es el pedido mínimo de gorras de 5 paneles?",
            a: "50 piezas por color y por modelo. Puedes combinar colores dentro de un modelo para llegar al tramo de precio de 100 piezas.",
          },
          {
            q: "¿Hacéis gorras de 5 paneles en nailon para marcas outdoor o de running?",
            a: "Sí. Fabricamos gorras deportivas ligeras de 5 paneles en nailon de secado rápido, con opciones como malla lateral, visera larga y detalles reflectantes.",
          },
          {
            q: "¿Qué decoración funciona mejor en una gorra de 5 paneles?",
            a: "El frontal sin costura central es ideal para parches, bordado plano o 3D y logos estampados, porque el diseño no queda partido por una costura.",
          },
          {
            q: "¿Cuál es el pedido mínimo y el precio de las camp caps de nailon?",
            a: "50 piezas por color y por modelo. Como referencia, nuestra gorra estándar de algodón cuesta 4,3–5,7 USD por unidad en 100–299 piezas, en fábrica Guangzhou; para 50–100 piezas de un mismo modelo, los tejidos técnicos de secado rápido y transpirables suman unos 0,5–1 USD por gorra frente a la gorra estándar de sarga de algodón. Son referencias de cantidades distintas, no un precio final de cinco paneles. Confirmamos el precio según la construcción, el tejido y el logo.",
          },
          {
            q: "¿Qué diferencia hay entre una gorra de 5 paneles y una de 6?",
            a: "Una gorra típica de 6 paneles lleva costura central frontal; los modelos de 5 paneles mostrados aquí usan un frontal de una pieza. Evitar esa costura puede facilitar la colocación del logo, pero la copa sigue siendo curva. El número de paneles no determina profundidad ni rigidez. Confirma el patrón, tamaño y posición del logo en una muestra de preproducción.",
          },
          {
            q: "¿Podéis usar tejidos reciclados u orgánicos?",
            a: "Sí. Tenemos cartas de color de algodón orgánico de unos 140 g/m² y 200 g/m², y de poliéster reciclado (RPET). Dinos qué necesitas y te enviamos fotos de los colores disponibles.",
          },
        ],
      },
      fr: {
        name: "Casquettes 5 Panneaux",
        h1: "Fabricant de casquettes 5 panneaux personnalisées",
        metaTitle: "Casquettes 5 panneaux personnalisées",
        metaDescription: "Casquettes 5 panneaux sur mesure : camp, snapback et sport. Choisissez tissu, broderie ou écussons. Dès 50 par modèle, couleur et taille.",
        intro: [
          "Une casquette 5 panneaux a un large panneau avant sans couture centrale, ce qui en fait la favorite pour les logos, les écussons et les graphismes nets. NanCrown fabrique des casquettes 5 panneaux en camp cap à profil bas et visière plate, en snapback structurée et en casquette de sport légère en nylon séchage rapide avec filet latéral et longue visière.",
          "Choisissez le tissu, la visière et la fermeture, et nous construisons la casquette autour de votre marque : broderie à plat ou 3D (puff), écussons tissés ou en cuir, impression, ou détails comme une poche à rabat sur le devant. Nous validons la construction sur un échantillon de pré-production en 7 à 15 jours et produisons à Guangzhou dès 50 pièces par couleur, avec une série prête 25 à 30 jours après validation de l’échantillon de pré-production et réception du paiement convenu, hors transport.",
          "Pour les marques outdoor, la camp cap en nylon est le point de départ habituel : une calotte basse à 5 panneaux, une visière plate ou courte et incurvée, et une sangle à boucle ou un cordon élastique à l'arrière. Nous travaillons aussi des tissus fonctionnels : effet frais, protection solaire UPF et déperlants, avec un bandeau intérieur à séchage rapide. Sur les casquettes déperlantes, les panneaux arrière peuvent être perforés au laser pour l'aération.",
        ],
        customOptions: [
          "Style : camp cap à profil bas, snapback structurée ou casquette de sport légère.",
          "Tissu : sergé de coton, nylon ou tissu technique séchage rapide.",
          "Visière : plate, courbe ou longue pour plus d'ombre.",
          "Fermeture : sangle, snapback ou cordon élastique avec stoppeur.",
          "Détails : poche à rabat, fenêtres latérales en filet, œillets métalliques ou liseré réfléchissant.",
        ],
        faq: [
          {
            q: "Quel est le minimum de commande pour des casquettes 5 panneaux ?",
            a: "50 pièces par couleur et par modèle. Vous pouvez mélanger les couleurs d'un modèle pour atteindre le palier de prix de 100 pièces.",
          },
          {
            q: "Faites-vous des 5 panneaux en nylon pour les marques outdoor ou running ?",
            a: "Oui. Nous fabriquons des casquettes de sport 5 panneaux légères en nylon séchage rapide, avec en option filet latéral, longue visière et détails réfléchissants.",
          },
          {
            q: "Quelle décoration convient le mieux à une casquette 5 panneaux ?",
            a: "Le panneau avant sans couture centrale se prête aux écussons, à la broderie à plat ou 3D et aux logos imprimés, car le visuel n'est pas coupé par une couture.",
          },
          {
            q: "Quel minimum et quel prix pour des camp caps en nylon ?",
            a: "50 pièces par couleur et par modèle. À titre indicatif, notre casquette coton standard coûte 4,3–5,7 USD pièce pour 100–299 pièces, départ usine Guangzhou ; pour 50 à 100 pièces d’un même modèle, les tissus techniques à séchage rapide et respirants ajoutent environ 0,5 à 1 USD par casquette par rapport à la casquette standard en sergé de coton. Ces références correspondent à des quantités différentes, pas à un devis final cinq panneaux. Le prix est confirmé selon la construction, le tissu et le logo.",
          },
          {
            q: "Quelle différence entre une casquette 5 panneaux et une 6 panneaux ?",
            a: "Une casquette classique à 6 panneaux a une couture centrale devant ; les modèles à 5 panneaux présentés ici ont un devant d’une pièce. Éviter cette couture peut faciliter le placement du logo, mais la calotte reste courbe. Le nombre de panneaux ne détermine ni profondeur ni rigidité. Validez le patron, les dimensions et la position du logo sur un échantillon de pré-production.",
          },
          {
            q: "Pouvez-vous utiliser des tissus recyclés ou biologiques ?",
            a: "Oui. Nous avons des nuanciers de coton biologique en 140 g/m² et 200 g/m² environ, et de polyester recyclé (RPET). Dites-nous ce qu'il vous faut et nous vous envoyons des photos des coloris disponibles.",
          },
        ],
      },
      de: {
        name: "5-Panel Caps",
        h1: "Hersteller für individuelle 5-Panel Caps",
        metaTitle: "Individuelle 5-Panel-Caps vom Hersteller",
        metaDescription: "5-Panel-Caps als Camp-, Snapback- oder Sportmodell. Stoff, Stickerei oder Patches wählen. Ab 50 Stück je Modell, Farbe und Größe.",
        intro: [
          "Eine 5-Panel Cap hat ein breites Frontteil ohne Mittelnaht und ist deshalb erste Wahl für Logos, Patches und klare Grafiken. NanCrown fertigt 5-Panel Caps als flache Camp Caps mit geradem Schirm, als strukturierte Snapbacks und als leichte Sport-Caps aus schnell trocknendem Nylon mit Seitennetz und langem Schirm.",
          "Wählen Sie Stoff, Schirm und Verschluss, und wir bauen die Cap um Ihre Marke herum: Flach- oder 3D-Puff-Stickerei, gewebte oder Leder-Patches, Druck oder Details wie eine Pattentasche vorne. Den Aufbau bestätigen wir an einem Vorproduktionsmuster in 7–15 Tagen und produzieren in Guangzhou ab 50 Stück pro Farbe, mit fertiger Serie 25–30 Tage nach Freigabe des Vorproduktionsmusters und Eingang der vereinbarten Zahlung, zuzüglich Versandzeit.",
          "Für Outdoormarken ist die Camp Cap aus Nylon der übliche Einstieg: ein flaches 5-Panel-Kopfteil, ein flacher oder kurzer gebogener Schirm und hinten ein Gurtband mit Schnalle oder eine elastische Kordel. Wir arbeiten auch mit Funktionsstoffen: kühlend, mit UPF-Sonnenschutz und wasserabweisend, innen mit schnell trocknendem Schweißband. Bei wasserabweisenden Caps lassen sich die hinteren Panels zur Belüftung laserperforieren.",
        ],
        customOptions: [
          "Style: flache Camp Cap, strukturierte Snapback oder leichte Sport-Cap.",
          "Stoff: Baumwoll-Twill, Nylon oder schnell trocknender Funktionsstoff.",
          "Schirm: flach, gebogen oder lang für mehr Schatten.",
          "Verschluss: Gurtband, Snapback oder Gummikordel mit Stopper.",
          "Details: Pattentasche, seitliche Netzfenster, Metallösen oder reflektierende Paspel.",
        ],
        faq: [
          {
            q: "Wie hoch ist die Mindestmenge für individuelle 5-Panel Caps?",
            a: "50 Stück pro Farbe und Modell. Farben innerhalb eines Modells lassen sich kombinieren, um die 100-Stück-Preisstufe zu erreichen.",
          },
          {
            q: "Fertigen Sie 5-Panel Caps aus Nylon für Outdoor- oder Laufmarken?",
            a: "Ja. Wir fertigen leichte 5-Panel-Sport-Caps aus schnell trocknendem Nylon, optional mit Seitennetz, langem Schirm und reflektierenden Details.",
          },
          {
            q: "Welche Veredelung passt am besten zu einer 5-Panel Cap?",
            a: "Das Frontteil ohne Mittelnaht eignet sich für Patches, Flach- oder 3D-Stickerei und gedruckte Logos, weil das Motiv nicht von einer Naht geteilt wird.",
          },
          {
            q: "Wie hoch sind Mindestmenge und Preis für Camp Caps aus Nylon?",
            a: "50 Stück pro Farbe und Modell. Als Richtwert: Unsere Standard-Baumwollcap kostet 4,3–5,7 USD pro Stück bei 100–299 Stück, ab Werk Guangzhou; bei 50–100 Stück eines Modells kosten schnell trocknende, atmungsaktive Funktionsstoffe etwa 0,5–1 USD mehr pro Cap als die Standardcap aus Baumwoll-Twill. Dies sind Referenzen für unterschiedliche Mengen, kein endgültiges Angebot für 5-Panel-Caps. Den Preis bestätigen wir anhand von Konstruktion, Stoff und Logo.",
          },
          {
            q: "Was ist der Unterschied zwischen einer 5-Panel- und einer 6-Panel-Cap?",
            a: "Eine typische 6-Panel-Cap hat eine Mittelnaht vorne; die hier gezeigten 5-Panel-Modelle haben ein einteiliges Vorderteil. Ohne Mittelnaht lässt sich ein Logo leichter platzieren, die Krone bleibt jedoch gewölbt. Die Panelzahl bestimmt weder Tiefe noch Steifigkeit. Schnitt, Logogröße und Position am Vorproduktionsmuster bestätigen.",
          },
          {
            q: "Können Sie recycelte oder Bio-Stoffe verwenden?",
            a: "Ja. Wir haben Farbkarten für Bio-Baumwolle in etwa 140 g/m² und 200 g/m² sowie für recyceltes Polyester (RPET). Sagen Sie uns, was Sie brauchen, und wir schicken Fotos der verfügbaren Farben.",
          },
        ],
      },
    },
  },

  // ────────────────────────────────────────────────────────────
  // 13. Golf Caps
  // ────────────────────────────────────────────────────────────
  {
    slug: "golf-caps",
    categoryValue: "",
    productSlugs: [
      "laser-perforated-running-cap",
      "sunglass-slot-long-brim-sport-cap",
      "lightweight-running-cap",
      "stretch-woven-visor",
      "sunglass-slot-sport-visor",
    ],
    content: {
      en: {
        name: "Golf Caps",
        h1: "Custom Golf Caps & Visors Manufacturer",
        metaTitle: "Custom Golf Caps & Visors Manufacturer",
        metaDescription: "Custom golf caps and visors with lightweight fabrics, flat or 3D embroidery, reflective or printed logos. MOQ 50 per style, colour and size.",
        intro: [
          "A golf cap has to look sharp on the course and stay comfortable through a long round in the sun: light fabric, a secure fit and a clean logo. NanCrown makes golf caps and visors for golf brands, clubs and events, in quick-dry nylon and stretch woven performance fabrics, with structured or soft crowns and curved brims.",
          "Branding can be flat or 3D puff embroidery or printed and reflective logos, and laser-cut ventilation holes can be added to the crown. Visors come with an open crown, a wide band and a hook-and-loop or elastic closure. We confirm the build on a pre-production sample in 7–15 days and produce from 50 pieces per colour, with bulk ready 25–30 days after pre-production sample approval and receipt of the agreed payment, plus shipping time.",
        ],
        customOptions: [
          "Style: 6-panel or 5-panel golf cap, or an open-crown visor.",
          "Fabric: quick-dry nylon, stretch woven polyester or cotton twill.",
          "Logo: flat or 3D puff embroidery, printed or reflective logos.",
          "Ventilation: laser-cut holes or mesh panels.",
          "Closure: strap with a metal slider, hook-and-loop or elastic cord.",
        ],
        faq: [
          {
            q: "What is the minimum order for custom golf caps?",
            a: "50 pieces per colour, per style, which suits a club run, an event order or a first brand drop.",
          },
          {
            q: "Do you make golf visors too?",
            a: "Yes. We make open-crown visors with a wide band, a curved brim and a hook-and-loop or elastic closure, ready for your logo.",
          },
          {
            q: "Can you quote DDP delivery to Japan, Korea or the US?",
            a: "Yes. We quote ex-works Guangzhou and can get you a DDP quote through our forwarders, so duties and delivery are covered to your door.",
          },
        ],
      },
      es: {
        name: "Gorras de Golf",
        h1: "Fabricante de gorras y viseras de golf personalizadas",
        metaTitle: "Gorras y viseras de golf personalizadas",
        metaDescription: "Gorras y viseras de golf con tejidos ligeros, bordado plano o 3D y logos reflectantes o impresos. Mínimo 50 por modelo, color y talla.",
        intro: [
          "Una gorra de golf tiene que verse impecable en el campo y ser cómoda durante una larga vuelta al sol: tejido ligero, buen ajuste y un logo limpio. En NanCrown fabricamos gorras y viseras de golf para marcas, clubes y eventos, en nailon de secado rápido y tejidos técnicos elásticos, con copa estructurada o suave y visera curva.",
          "El logo puede ir bordado en plano o en 3D (puff), estampado o reflectante, y podemos añadir perforaciones láser de ventilación en la copa. Las viseras llevan la copa abierta, una banda ancha y cierre de velcro o elástico. Confirmamos la construcción en una muestra de preproducción en 7–15 días y fabricamos desde 50 piezas por color, con la producción lista 25–30 días después de aprobar la muestra de preproducción y recibir el pago acordado, más el tiempo de envío.",
        ],
        customOptions: [
          "Estilo: gorra de golf de 6 o 5 paneles, o visera de copa abierta.",
          "Tejido: nailon de secado rápido, poliéster elástico o sarga de algodón.",
          "Logo: bordado plano o 3D (puff), logos estampados o reflectantes.",
          "Ventilación: perforaciones láser o paneles de malla.",
          "Cierre: cinta con hebilla metálica, velcro o cordón elástico.",
        ],
        faq: [
          {
            q: "¿Cuál es el pedido mínimo de gorras de golf personalizadas?",
            a: "50 piezas por color y por modelo, ideal para un club, un evento o el primer lanzamiento de una marca.",
          },
          {
            q: "¿También hacéis viseras de golf?",
            a: "Sí. Fabricamos viseras de copa abierta con banda ancha, visera curva y cierre de velcro o elástico, listas para tu logo.",
          },
          {
            q: "¿Podéis cotizar entrega DDP a Japón, Corea o Estados Unidos?",
            a: "Sí. Cotizamos en fábrica Guangzhou y podemos conseguirte una cotización DDP a través de nuestros transitarios, con impuestos y entrega incluidos hasta tu puerta.",
          },
        ],
      },
      fr: {
        name: "Casquettes de Golf",
        h1: "Fabricant de casquettes et visières de golf personnalisées",
        metaTitle: "Casquettes et visières de golf sur mesure",
        metaDescription: "Casquettes et visières de golf : tissus légers, broderie plate ou 3D, logos réfléchissants ou imprimés. Dès 50 par modèle, couleur et taille.",
        intro: [
          "Une casquette de golf doit avoir de l'allure sur le parcours et rester confortable pendant un long parcours au soleil : tissu léger, bon maintien et logo net. NanCrown fabrique des casquettes et visières de golf pour les marques, les clubs et les événements, en nylon séchage rapide et en tissus techniques extensibles, avec calotte structurée ou souple et visière courbe.",
          "Le logo peut être brodé à plat ou en 3D (puff), imprimé ou réfléchissant, et des micro-perforations laser d'aération peuvent être ajoutées sur la calotte. Les visières ont une calotte ouverte, un large bandeau et une fermeture auto-agrippante ou élastique. Nous validons la construction sur un échantillon de pré-production en 7 à 15 jours et produisons dès 50 pièces par couleur, avec une série prête 25 à 30 jours après validation de l'échantillon de pré-production et réception du paiement convenu, auxquels s'ajoute le transport.",
        ],
        customOptions: [
          "Style : casquette de golf 6 ou 5 panneaux, ou visière à calotte ouverte.",
          "Tissu : nylon séchage rapide, polyester extensible ou sergé de coton.",
          "Logo : broderie à plat ou 3D (puff), logos imprimés ou réfléchissants.",
          "Aération : micro-perforations laser ou panneaux en filet.",
          "Fermeture : sangle avec boucle métallique, auto-agrippant ou cordon élastique.",
        ],
        faq: [
          {
            q: "Quel est le minimum de commande pour des casquettes de golf personnalisées ?",
            a: "50 pièces par couleur et par modèle, idéal pour un club, un événement ou le premier drop d'une marque.",
          },
          {
            q: "Faites-vous aussi des visières de golf ?",
            a: "Oui. Nous fabriquons des visières à calotte ouverte avec un large bandeau, une visière courbe et une fermeture auto-agrippante ou élastique, prêtes pour votre logo.",
          },
          {
            q: "Pouvez-vous chiffrer une livraison DDP vers le Japon, la Corée ou les États-Unis ?",
            a: "Oui. Nous chiffrons départ usine Guangzhou et pouvons obtenir un devis DDP auprès de nos transitaires, droits et livraison compris jusqu'à votre porte.",
          },
        ],
      },
      de: {
        name: "Golf Caps",
        h1: "Hersteller für individuelle Golf Caps und Visors",
        metaTitle: "Individuelle Golfcaps & Visiere",
        metaDescription: "Golfcaps und Visiere mit leichten Stoffen, flacher oder 3D-Stickerei, reflektierenden oder gedruckten Logos. Ab 50 je Modell, Farbe und Größe.",
        intro: [
          "Eine Golf Cap soll auf dem Platz gut aussehen und eine lange Runde in der Sonne bequem bleiben: leichter Stoff, sicherer Sitz und ein sauberes Logo. NanCrown fertigt Golf Caps und Visors für Golfmarken, Clubs und Events, aus schnell trocknendem Nylon und elastischen Funktionsstoffen, mit strukturierter oder weicher Krone und gebogenem Schirm.",
          "Das Logo kann flach oder als 3D-Puff gestickt, gedruckt oder reflektierend sein, und Laser-Lüftungslöcher lassen sich in die Krone einarbeiten. Visors haben eine offene Krone, ein breites Band und einen Klett- oder Gummizugverschluss. Den Aufbau bestätigen wir an einem Vorproduktionsmuster in 7–15 Tagen und produzieren ab 50 Stück pro Farbe, mit fertiger Serie 25–30 Tage nach Freigabe des Vorproduktionsmusters und Eingang der vereinbarten Zahlung, zuzüglich Versandzeit.",
        ],
        customOptions: [
          "Style: 6- oder 5-Panel Golf Cap oder Visor mit offener Krone.",
          "Stoff: schnell trocknendes Nylon, elastisches Polyester oder Baumwoll-Twill.",
          "Logo: Flach- oder 3D-Puff-Stickerei, gedruckte oder reflektierende Logos.",
          "Belüftung: Laser-Lüftungslöcher oder Netzeinsätze.",
          "Verschluss: Band mit Metallschnalle, Klettverschluss oder Gummikordel.",
        ],
        faq: [
          {
            q: "Wie hoch ist die Mindestmenge für individuelle Golf Caps?",
            a: "50 Stück pro Farbe und Modell, passend für einen Club, ein Event oder den ersten Drop einer Marke.",
          },
          {
            q: "Fertigen Sie auch Golf-Visors?",
            a: "Ja. Wir fertigen Visors mit offener Krone, breitem Band, gebogenem Schirm und Klett- oder Gummizugverschluss, bereit für Ihr Logo.",
          },
          {
            q: "Können Sie eine DDP-Lieferung nach Japan, Korea oder in die USA anbieten?",
            a: "Ja. Wir kalkulieren ab Werk Guangzhou und besorgen über unsere Spediteure ein DDP-Angebot, bei dem Zoll und Zustellung bis zu Ihrer Tür enthalten sind.",
          },
        ],
      },
    },
  },

  // ────────────────────────────────────────────────────────────
  // 14. Embroidered Caps
  // ────────────────────────────────────────────────────────────
  {
    slug: "embroidered-caps",
    categoryValue: "",
    productSlugs: [
      "tonal-embroidery-ripstop-camp-cap",
      "chenille-letter-tile-cap",
      "side-script-embroidered-cap",
      "contrast-piping-outline-letter-cap",
      "vertical-logo-ball-cap",
      "stripe-over-brim-soft-cap",
      "chain-stitch-pillbox-cap",
      "serif-wordmark-washed-cap",
      "outline-letter-vintage-washed-cap",
      "two-tone-raw-edge-applique-cap",
      "frayed-edge-denim-bucket-hat",
      "faux-fur-trim-earflap-cap",
    ],
    content: {
      en: {
        name: "Embroidered Caps",
        h1: "Custom Embroidered Caps for Brand Logos",
        metaTitle: "Custom Embroidered Caps | Flat Stitch or 3D Puff?",
        metaDescription: "Compare flat embroidery and raised 3D puff for custom caps. Check stroke width, thread colours and logo placement on a sample before bulk production.",
        intro: [
          "Embroidery is the most common way to put a brand on a cap, and the stitch style changes the whole look. NanCrown caps can be embroidered in raised 3D puff for bold streetwear logos, flat satin-stitch for clean wordmarks, open outline embroidery that lets the fabric show through, chain-stitch for a textured vintage feel, and appliqué for large letters.",
          "We digitise your artwork, make a pre-production sample with it in 7–15 days after artwork and material are confirmed, and adjust thread colours and density with you before bulk. Logos can go on the front, sides, back and brim of any of our cap styles, from 50 pieces per style, colour and size. Bulk production usually takes 25–30 days after pre-production sample approval and receipt of the agreed payment. Shipping time is additional.",
          "3D puff embroidery has one technical limit worth knowing before you design: the thinnest part of the logo should be at least 2 mm wide, apart from the pointed ends of strokes. Thinner lines are stitched flat, or we suggest enlarging or simplifying the logo. A common build is a large raised wordmark with a small flat line of text under it. Gradients and very fine detail do not stitch well, so for those we recommend a heat-transfer print instead.",
        ],
        customOptions: [
          "3D puff embroidery: raised lettering and logos on structured fronts.",
          "Flat embroidery: satin-stitch wordmarks and detailed logos.",
          "Outline and chain-stitch embroidery for a lighter, vintage look.",
          "Appliqué: raw-edge fabric letters stitched down with an outline.",
          "Positions: front, sides, back and brim, in your thread colours.",
        ],
        faq: [
          {
            q: "Does flat embroidery require a flat cap?",
            a: "No. Flat embroidery describes the stitching, not the shape of the cap. B0048 uses flat embroidery on the side of a soft baseball cap. Send a photo of the cap shape along with your logo.",
          },
          {
            q: "Can you do 3D puff embroidery with a small order?",
            a: "Yes. 3D puff embroidery is available from our 50-piece-per-style, colour and size minimum and is quoted per design, depending on size and stitch count.",
          },
          {
            q: "What file do you need for embroidery?",
            a: "A vector file (AI, PDF or SVG) is best, but a clear high-resolution PNG also works. We digitise it and show you the result on the sample.",
          },
          {
            q: "Is embroidery included in the price?",
            a: "The Pricing table includes one flat-embroidered front logo and one woven label on a standard 6-panel cotton-twill cap only. Other cap styles, fabrics, logo sizes or positions need a design-specific quote; shipping is separate. 3D puff is not included in that standard reference.",
          },
          {
            q: "How much do 3D puff embroidered caps cost at 100 pieces?",
            a: "We quote 3D puff by the exact cap style, fabric, artwork size and decoration positions; shipping is quoted separately. The Pricing table covers only a standard 6-panel cotton-twill cap with one flat-embroidered front logo and one woven label, so it is not a 3D-puff quote.",
          },
          {
            q: "How small can 3D puff embroidery go?",
            a: "For 3D puff embroidery, the narrowest part of a raised stroke should be at least 2 mm wide at finished size, except at pointed stroke tips. Whether your logo is long enough to raise depends on the artwork, so send it and we will tell you honestly whether to stitch it raised, flat, or part of each.",
          },
          {
            q: "Will the embroidery colour match my label and print exactly?",
            a: "It will be close, not identical. Embroidery thread, woven labels and prints are three different processes with their own colour systems, so the same yellow cannot be matched perfectly across them. We match the thread as closely as possible, and print colours are best chosen from the Pantone C guide. Embroidery position can also vary by about 2 mm from cap to cap.",
          },
        ],
      },
      es: {
        name: "Gorras Bordadas",
        h1: "Gorras bordadas personalizadas: bordado 3D, plano y de cadeneta",
        metaTitle: "Gorras bordadas: plano, 3D y cadeneta",
        metaDescription: "Gorras personalizadas con bordado plano, 3D, de contorno o cadeneta. Mínimo 50 por modelo, color y talla. Muestras en 7–15 días.",
        intro: [
          "El bordado es la forma más habitual de poner una marca en una gorra, y el tipo de puntada cambia todo el aspecto. Las gorras de NanCrown se pueden bordar en 3D (puff) en relieve para logos streetwear contundentes, en satén plano para logotipos limpios, en contorno abierto que deja ver el tejido, en cadeneta para un toque vintage con textura, y en aplicación para letras grandes.",
          "Digitalizamos tu diseño, hacemos con él una muestra bordada de preproducción en 7–15 días tras confirmar el diseño y el material, y ajustamos contigo los colores del hilo y la densidad antes de producir. Los logos pueden ir en el frontal, los laterales, la parte trasera y la visera de cualquiera de nuestros modelos, desde 50 piezas por modelo, color y talla. La producción tarda unos 25–30 días después de aprobar la muestra y recibir el pago acordado, más el envío.",
          "El bordado 3D (puff) tiene un límite técnico que conviene conocer antes de diseñar: la parte más fina del logo debe medir al menos 2 mm de ancho, salvo las puntas de los trazos. Las líneas más finas se bordan en plano, o proponemos agrandar o simplificar el logo. Una combinación habitual es una palabra grande en relieve con una línea pequeña de texto en plano debajo. Los degradados y los detalles muy finos no se bordan bien; para esos casos recomendamos un estampado por transferencia térmica.",
        ],
        customOptions: [
          "Bordado 3D (puff): letras y logos en relieve sobre frontales estructurados.",
          "Bordado plano: logotipos en satén y logos con detalle.",
          "Bordado de contorno y de cadeneta para un aspecto más ligero y vintage.",
          "Aplicación: letras de tela con bordes crudos cosidas con un contorno.",
          "Posiciones: frontal, laterales, trasera y visera, en tus colores de hilo.",
        ],
        faq: [
          {
            q: "¿Hacéis bordado 3D (puff) en pedidos pequeños?",
            a: "Sí. El bordado 3D está disponible desde nuestro mínimo de 50 piezas por modelo, color y talla y se cotiza según el diseño, en función del tamaño y del número de puntadas.",
          },
          {
            q: "¿Qué archivo necesitáis para bordar?",
            a: "Lo ideal es un archivo vectorial (AI, PDF o SVG), aunque un PNG nítido en alta resolución también sirve. Lo digitalizamos y te mostramos el resultado en la muestra.",
          },
          {
            q: "¿El bordado está incluido en el precio?",
            a: "La tabla de precios solo incluye un logo bordado plano en el frontal y una etiqueta tejida en una gorra estándar de 6 paneles de sarga de algodón. Otros modelos, tejidos, tamaños de diseño o posiciones requieren un presupuesto según el diseño; el envío se presupuesta aparte. El bordado 3D (puff) no está incluido en esa referencia estándar.",
          },
          {
            q: "¿Cuánto cuestan las gorras con bordado 3D en 100 piezas?",
            a: "El precio del bordado 3D se calcula según el modelo de gorra, el tejido, el tamaño del diseño y las posiciones de decoración; el envío se presupuesta aparte. La tabla de precios solo corresponde a una gorra estándar de 6 paneles de sarga de algodón, con un logo bordado plano en el frontal y una etiqueta tejida; no es un precio para bordado 3D.",
          },
          {
            q: "¿Qué tamaño mínimo admite el bordado 3D (puff)?",
            a: "La parte más fina del diseño debe medir al menos 2 mm de ancho, salvo las puntas de los trazos. Que tu logo sea lo bastante largo para hacerlo en relieve depende del dibujo: envíanoslo y te diremos con sinceridad si conviene bordarlo en relieve, en plano o una parte de cada forma.",
          },
          {
            q: "¿El color del bordado será exactamente igual al de mi etiqueta y mi estampado?",
            a: "Será parecido, no idéntico. El hilo de bordar, las etiquetas tejidas y los estampados son tres procesos distintos con sus propias cartas de color, así que el mismo amarillo no se puede igualar del todo entre ellos. Igualamos el hilo lo más posible, y los colores de estampado conviene elegirlos de la guía Pantone C. La posición del bordado también puede variar unos 2 mm de una gorra a otra.",
          },
        ],
      },
      fr: {
        name: "Casquettes Brodées",
        h1: "Casquettes brodées personnalisées : broderie 3D, à plat et au point de chaînette",
        metaTitle: "Casquettes brodées : plat, 3D, chaînette",
        metaDescription: "Casquettes sur mesure avec broderie plate, 3D, en contour ou chaînette. Dès 50 par modèle, couleur et taille. Échantillons en 7–15 jours.",
        intro: [
          "La broderie est la façon la plus courante de mettre une marque sur une casquette, et le type de point change tout. Les casquettes NanCrown peuvent être brodées en 3D (puff) en relief pour des logos streetwear affirmés, au point lancé à plat pour des logotypes nets, en contour ouvert qui laisse voir le tissu, au point de chaînette pour un rendu vintage texturé, et en appliqué pour les grandes lettres.",
          "Nous numérisons votre visuel, réalisons avec lui un échantillon de pré-production brodé en 7 à 15 jours après confirmation du visuel et de la matière, et ajustons avec vous les couleurs de fil et la densité avant la série. Les logos peuvent être placés devant, sur les côtés, à l'arrière et sur la visière de tous nos modèles, dès 50 pièces par modèle, couleur et taille. La production prend environ 25 à 30 jours après validation de l'échantillon et réception du paiement convenu, plus le transport.",
          "La broderie 3D (puff) a une limite technique à connaître avant de dessiner : la partie la plus fine du logo doit faire au moins 2 mm de large, hormis les pointes des traits. Les lignes plus fines sont brodées à plat, ou nous proposons d'agrandir ou de simplifier le logo. Une combinaison courante est un grand mot en relief avec une petite ligne de texte à plat en dessous. Les dégradés et les détails très fins se brodent mal : dans ce cas, nous conseillons plutôt un transfert à chaud.",
        ],
        customOptions: [
          "Broderie 3D (puff) : lettres et logos en relief sur les devants structurés.",
          "Broderie à plat : logotypes au point lancé et logos détaillés.",
          "Broderie en contour et au point de chaînette pour un rendu plus léger et vintage.",
          "Appliqué : lettres en tissu à bords bruts cousues avec un contour.",
          "Emplacements : devant, côtés, arrière et visière, dans vos couleurs de fil.",
        ],
        faq: [
          {
            q: "Faites-vous de la broderie 3D (puff) en petite quantité ?",
            a: "Oui. La broderie 3D est possible dès notre minimum de 50 pièces par modèle, couleur et taille et se chiffre selon le design, en fonction de la taille et du nombre de points.",
          },
          {
            q: "De quel fichier avez-vous besoin pour la broderie ?",
            a: "Un fichier vectoriel (AI, PDF ou SVG) est idéal, mais un PNG net en haute résolution convient aussi. Nous le numérisons et vous montrons le rendu sur l'échantillon.",
          },
          {
            q: "La broderie est-elle comprise dans le prix ?",
            a: "Le tableau des prix comprend uniquement un logo brodé à plat devant et une étiquette tissée sur une casquette standard à 6 panneaux en sergé de coton. Les autres modèles, tissus, tailles de motif ou emplacements demandent un devis selon le design ; le transport est en plus. La broderie 3D (puff) n'est pas comprise dans cette référence standard.",
          },
          {
            q: "Combien coûtent des casquettes en broderie 3D pour 100 pièces ?",
            a: "Le prix de la broderie 3D dépend du modèle exact, du tissu, de la taille du motif et des emplacements de décoration ; le transport est chiffré séparément. Le tableau des prix concerne uniquement une casquette standard à 6 panneaux en sergé de coton, avec un logo brodé à plat devant et une étiquette tissée ; ce n'est pas un devis pour la broderie 3D.",
          },
          {
            q: "Jusqu'à quelle finesse peut aller la broderie 3D (puff) ?",
            a: "La partie la plus fine du motif doit faire au moins 2 mm de large, hormis les pointes des traits. Savoir si votre logo est assez long pour être mis en relief dépend du dessin : envoyez-le et nous vous dirons honnêtement s'il vaut mieux le broder en relief, à plat, ou un peu des deux.",
          },
          {
            q: "La couleur de la broderie sera-t-elle exactement celle de mon étiquette et de mon impression ?",
            a: "Elle sera proche, pas identique. Le fil à broder, les étiquettes tissées et l'impression sont trois procédés différents, chacun avec son propre nuancier : le même jaune ne peut pas être parfaitement identique de l'un à l'autre. Nous rapprochons le fil au plus près, et les couleurs d'impression se choisissent de préférence dans le nuancier Pantone C. La position de la broderie peut aussi varier d'environ 2 mm d'une casquette à l'autre.",
          },
        ],
      },
      de: {
        name: "Bestickte Caps",
        h1: "Individuell bestickte Caps: 3D-Puff-, Flach- und Kettstich",
        metaTitle: "Bestickte Caps: Flach-, 3D- und Kettenstich",
        metaDescription: "Caps mit Flach-, 3D-, Kontur- oder Kettenstichstickerei. Ab 50 Stück je Modell, Farbe und Größe. Muster in 7–15 Tagen.",
        intro: [
          "Stickerei ist der häufigste Weg, eine Marke auf eine Cap zu bringen, und die Stichart verändert den ganzen Look. NanCrown-Caps können mit erhabener 3D-Puff-Stickerei für kräftige Streetwear-Logos, flachem Satinstich für klare Schriftzüge, offener Konturstickerei, durch die der Stoff sichtbar bleibt, Kettstich für einen strukturierten Vintage-Look und Applikationen für große Buchstaben bestickt werden.",
          "Wir digitalisieren Ihr Motiv, erstellen damit in 7–15 Tagen nach Bestätigung von Motiv und Material ein besticktes Vorproduktionsmuster und stimmen Garnfarben und Stichdichte vor der Serie mit Ihnen ab. Logos sind vorne, seitlich, hinten und auf dem Schirm all unserer Cap-Modelle möglich, ab 50 Stück je Modell, Farbe und Größe. Die Serienproduktion dauert etwa 25–30 Tage nach Musterfreigabe und Eingang der vereinbarten Zahlung, zuzüglich Transport.",
          "3D-Puff-Stickerei hat eine technische Grenze, die Sie vor dem Entwurf kennen sollten: Die dünnste Stelle des Logos sollte mindestens 2 mm breit sein, ausgenommen die spitzen Enden von Strichen. Dünnere Linien werden flach gestickt, oder wir schlagen vor, das Logo zu vergrößern oder zu vereinfachen. Üblich ist ein großer erhabener Schriftzug mit einer kleinen flach gestickten Textzeile darunter. Farbverläufe und sehr feine Details lassen sich schlecht sticken; dafür empfehlen wir einen Transferdruck.",
        ],
        customOptions: [
          "3D-Puff-Stickerei: erhabene Schriftzüge und Logos auf strukturierten Fronten.",
          "Flachstickerei: Schriftzüge im Satinstich und detailreiche Logos.",
          "Kontur- und Kettstich-Stickerei für einen leichteren Vintage-Look.",
          "Applikation: Stoffbuchstaben mit offenen Kanten, mit Kontur aufgenäht.",
          "Positionen: vorne, seitlich, hinten und auf dem Schirm, in Ihren Garnfarben.",
        ],
        faq: [
          {
            q: "Machen Sie 3D-Puff-Stickerei auch bei kleinen Mengen?",
            a: "Ja. 3D-Puff-Stickerei ist ab unserer Mindestmenge von 50 Stück je Modell, Farbe und Größe möglich und wird je Design nach Größe und Stichzahl kalkuliert.",
          },
          {
            q: "Welche Datei brauchen Sie für die Stickerei?",
            a: "Am besten eine Vektordatei (AI, PDF oder SVG), aber ein scharfes, hochauflösendes PNG funktioniert auch. Wir digitalisieren es und zeigen Ihnen das Ergebnis am Muster.",
          },
          {
            q: "Ist die Stickerei im Preis enthalten?",
            a: "Die Preistabelle umfasst nur ein flach gesticktes Frontlogo und ein Webetikett auf einer Standardcap mit 6 Panels aus Baumwoll-Twill. Für andere Modelle, Stoffe, Motivgrößen oder Positionen erstellen wir ein designbezogenes Angebot; der Versand kommt separat hinzu. 3D-Puff-Stickerei ist in diesem Standardrichtwert nicht enthalten.",
          },
          {
            q: "Was kosten Caps mit 3D-Puff-Stickerei bei 100 Stück?",
            a: "Der Preis für 3D-Puff richtet sich nach Cap-Modell, Stoff, Motivgröße und Veredelungspositionen; der Versand wird separat kalkuliert. Die Preistabelle gilt nur für eine Standardcap mit 6 Panels aus Baumwoll-Twill, einem flach gestickten Frontlogo und einem Webetikett; sie ist kein Preis für 3D-Puff-Stickerei.",
          },
          {
            q: "Wie fein kann 3D-Puff-Stickerei sein?",
            a: "Die dünnste Stelle des Motivs sollte mindestens 2 mm breit sein, ausgenommen spitze Strichenden. Ob Ihr Logo lang genug für eine erhabene Stickerei ist, hängt vom Motiv ab: Schicken Sie es uns, und wir sagen Ihnen ehrlich, ob wir es erhaben, flach oder gemischt sticken würden.",
          },
          {
            q: "Passt die Stickfarbe genau zu meinem Etikett und meinem Druck?",
            a: "Sie wird sehr ähnlich sein, aber nicht identisch. Stickgarn, Webetiketten und Druck sind drei verschiedene Verfahren mit eigenen Farbsystemen, dasselbe Gelb lässt sich zwischen ihnen nicht exakt treffen. Wir gleichen das Garn so nah wie möglich an, und Druckfarben wählen Sie am besten aus dem Pantone-C-Fächer. Die Stickposition kann außerdem von Cap zu Cap um etwa 2 mm abweichen.",
          },
        ],
      },
    },
  },

  // ────────────────────────────────────────────────────────────
  // 15. Patch Hats
  // ────────────────────────────────────────────────────────────
  {
    slug: "patch-hats",
    categoryValue: "",
    productSlugs: [
      "souvenir-patch-snapback",
      "stripe-over-brim-soft-cap",
      "felt-initials-wool-cap",
      "two-tone-raw-edge-applique-cap",
      "washed-denim-cadet-cap",
      "frayed-seam-washed-denim-cap",
    ],
    content: {
      en: {
        name: "Patch Hats",
        h1: "Custom Patch Hats: Leather, PVC & Woven Patches",
        metaTitle: "Custom Patch Hats: Leather, PVC & Woven",
        metaDescription: "Custom patch hats with leather, PU, PVC, woven, embroidered or felt patches. Choose caps, truckers or bucket hats. MOQ 50 per style, colour and size.",
        intro: [
          "A patch gives a cap a finished, retail look and keeps fine detail sharp. NanCrown makes patch hats with leather and PU leather patches, rubbery PVC patches, fine-detail woven patches, embroidered patches and felt or fabric appliqué letters.",
          "Patches can be sewn onto trucker hats, baseball and dad caps, snapbacks and bucket hats, in the shape, size and colours of your design. We confirm the patch and its position on a pre-production sample in 7–15 days and produce from 50 pieces per colour, with bulk ready 25–30 days after pre-production sample approval and receipt of the agreed payment, plus shipping time.",
          "A leather patch is the classic choice: your logo debossed into leather or PU leather and sewn onto the front of a trucker, a washed cap or a 5-panel. PU leather can also be embossed with your own pattern, and rubber patches suit water-repellent and outdoor caps. On samples a rubber patch is positioned by hand; for bulk we make a positioning mould so the placement is the same on every cap.",
        ],
        customOptions: [
          "Leather and PU leather patches in your shape and colour.",
          "PVC patches with raised, rubbery detail.",
          "Woven patches for fine lines and small text.",
          "Embroidered patches and felt appliqué for a classic, textured look.",
          "Placement: front, side or back, on caps, truckers and bucket hats.",
        ],
        faq: [
          {
            q: "What is the minimum order for custom patch hats?",
            a: "50 pieces per colour, per style. Patches are quoted per design, depending on type and size.",
          },
          {
            q: "Which patch type should I choose?",
            a: "Leather and PU patches look premium on washed and trucker caps, PVC gives a raised, bold look; durability must be checked on the chosen material and attachment. Woven patches hold fine detail, and embroidered patches give a classic textured look. We can sample more than one option.",
          },
          {
            q: "Can you put a patch on a trucker hat?",
            a: "Yes. A patch on a structured trucker front with a mesh back is a classic combination, and we can match the patch colours to your cap.",
          },
          {
            q: "Can you make leather patch hats at around 100 pieces?",
            a: "Yes. Our minimum is 50 pieces per colour, per style, so 100 pieces can be one colour or two. The patch is debossed with your logo in leather or PU leather, in your shape and size.",
          },
          {
            q: "How much do custom patch hats cost?",
            a: "Our standard cap is US$4.3–5.7 per cap at 100–299 pieces, ex-works Guangzhou. That price includes a flat embroidered logo; a leather, PVC or woven patch is quoted per design, depending on type and size. A standard sample is US$50, not including shipping, and is ready in 7–15 days.",
          },
          {
            q: "Leather or PU leather: which should I choose?",
            a: "Genuine leather ages and darkens with wear. PU leather keeps a more even colour, usually costs less and can be embossed with a custom pattern. Both can be debossed with your logo. Tell us the look you want and we will sample the one that fits.",
          },
        ],
      },
      es: {
        name: "Gorras con Parche",
        h1: "Gorras con parche personalizadas: cuero, PVC y tejidos",
        metaTitle: "Gorras con parches: cuero, PVC y tejido",
        metaDescription: "Gorras y sombreros con parches de cuero, PU, PVC, tejidos, bordados o de fieltro. Elige modelo y logo. Mínimo 50 por modelo, color y talla.",
        intro: [
          "Un parche da a la gorra un acabado de tienda y mantiene nítidos los detalles finos. En NanCrown fabricamos gorras con parches de cuero y de cuero PU, parches de PVC con tacto de goma, parches tejidos de alta definición, parches bordados y letras aplicadas en fieltro o tela.",
          "Los parches se cosen en truckers, gorras de béisbol y dad caps, snapbacks y gorros de pescador, con la forma, el tamaño y los colores de tu diseño. Confirmamos el parche y su posición en una muestra de preproducción en 7–15 días y fabricamos desde 50 piezas por color, con la producción lista 25–30 días después de aprobar la muestra de preproducción y recibir el pago acordado, más el tiempo de envío.",
          "El parche de cuero es la opción clásica: tu logo grabado en bajorrelieve sobre cuero o cuero PU y cosido al frente de una trucker, una gorra lavada o una de 5 paneles. El cuero PU también puede llevar grabado tu propio dibujo, y los parches de goma van bien en gorras repelentes al agua y de exterior. En las muestras el parche de goma se coloca a mano; para la producción hacemos un molde de posición para que quede igual en todas las gorras.",
        ],
        customOptions: [
          "Parches de cuero y de cuero PU con tu forma y color.",
          "Parches de PVC con relieve y tacto de goma.",
          "Parches tejidos para líneas finas y textos pequeños.",
          "Parches bordados y aplicaciones de fieltro para un aspecto clásico con textura.",
          "Posición: frontal, lateral o trasera, en gorras, truckers y gorros de pescador.",
        ],
        faq: [
          {
            q: "¿Cuál es el pedido mínimo de gorras con parche?",
            a: "50 piezas por color y por modelo. Los parches se cotizan según el diseño, en función del tipo y del tamaño.",
          },
          {
            q: "¿Qué tipo de parche me conviene?",
            a: "El cuero y el PU quedan premium en gorras lavadas y truckers, el PVC ofrece relieve y un aspecto llamativo; la resistencia debe comprobarse en el material y la fijación elegidos. Los parches tejidos mantienen el detalle fino y los bordados dan un aspecto clásico con textura. Podemos hacer muestras de más de una opción.",
          },
          {
            q: "¿Podéis poner un parche en una trucker?",
            a: "Sí. Un parche sobre el frontal estructurado de una trucker con malla trasera es una combinación clásica, y podemos igualar los colores del parche con los de la gorra.",
          },
          {
            q: "¿Podéis hacer gorras con parche de cuero en unas 100 piezas?",
            a: "Sí. Nuestro mínimo es de 50 piezas por color y por modelo, así que 100 piezas pueden ser uno o dos colores. El parche lleva tu logo grabado en cuero o cuero PU, con la forma y el tamaño que elijas.",
          },
          {
            q: "¿Cuánto cuestan las gorras con parche personalizadas?",
            a: "Nuestra gorra estándar cuesta 4,3–5,7 USD por unidad en 100–299 piezas, en fábrica Guangzhou. Ese precio incluye un logo bordado plano; el parche de cuero, PVC o tejido se cotiza según el diseño, en función del tipo y del tamaño. Una muestra estándar cuesta 50 USD, sin incluir el envío, y está lista en 7–15 días.",
          },
          {
            q: "¿Cuero o cuero PU: cuál me conviene?",
            a: "El cuero natural envejece y se oscurece con el uso. El cuero PU mantiene un color más uniforme, suele costar menos y puede llevar grabado un dibujo propio. En los dos se puede grabar tu logo. Dinos el aspecto que buscas y hacemos la muestra con el que mejor encaje.",
          },
        ],
      },
      fr: {
        name: "Casquettes à Écusson",
        h1: "Casquettes à écusson personnalisées : cuir, PVC et tissé",
        metaTitle: "Casquettes à écussons : cuir, PVC, tissé",
        metaDescription: "Casquettes, truckers et bobs à écussons en cuir, PU, PVC, tissés, brodés ou en feutre. Dès 50 pièces par modèle, couleur et taille.",
        intro: [
          "Un écusson donne à la casquette une finition boutique et garde les détails fins bien nets. NanCrown fabrique des casquettes avec écussons en cuir et en cuir PU, écussons en PVC au toucher caoutchouc, écussons tissés haute définition, écussons brodés et lettres appliquées en feutre ou en tissu.",
          "Les écussons se cousent sur les truckers, les casquettes baseball et dad caps, les snapbacks et les bobs, à la forme, à la taille et aux couleurs de votre design. Nous validons l'écusson et son emplacement sur un échantillon de pré-production en 7 à 15 jours et produisons dès 50 pièces par couleur, avec une série prête 25 à 30 jours après validation de l’échantillon de pré-production et réception du paiement convenu, hors transport.",
          "L'écusson en cuir est le choix classique : votre logo marqué en creux dans du cuir ou du cuir PU et cousu sur le devant d'une trucker, d'une casquette délavée ou d'une 5 panneaux. Le cuir PU peut aussi être gaufré avec votre propre motif, et les écussons en caoutchouc conviennent aux casquettes déperlantes et outdoor. Sur les échantillons, l'écusson en caoutchouc est positionné à la main ; pour la production, nous fabriquons un gabarit de positionnement pour que l'emplacement soit identique sur chaque casquette.",
        ],
        customOptions: [
          "Écussons en cuir et en cuir PU, à votre forme et à votre couleur.",
          "Écussons en PVC en relief au toucher caoutchouc.",
          "Écussons tissés pour les traits fins et les petits textes.",
          "Écussons brodés et appliqués en feutre pour un rendu classique et texturé.",
          "Emplacement : devant, côté ou arrière, sur casquettes, truckers et bobs.",
        ],
        faq: [
          {
            q: "Quel est le minimum de commande pour des casquettes à écusson ?",
            a: "50 pièces par couleur et par modèle. Les écussons sont chiffrés selon le design, en fonction du type et de la taille.",
          },
          {
            q: "Quel type d'écusson choisir ?",
            a: "Le cuir et le PU font premium sur les casquettes délavées et les truckers, le PVC offre du relief et un rendu affirmé ; la résistance doit être vérifiée sur la matière et la fixation retenues. L'écusson tissé garde les détails fins et l'écusson brodé offre un rendu classique et texturé. Nous pouvons échantillonner plusieurs options.",
          },
          {
            q: "Pouvez-vous poser un écusson sur une trucker ?",
            a: "Oui. Un écusson sur le devant structuré d'une trucker à dos en filet est une combinaison classique, et nous pouvons assortir les couleurs de l'écusson à la casquette.",
          },
          {
            q: "Pouvez-vous faire des casquettes à écusson cuir pour environ 100 pièces ?",
            a: "Oui. Notre minimum est de 50 pièces par couleur et par modèle : 100 pièces peuvent donc se faire en une ou deux couleurs. L'écusson est marqué en creux à votre logo, en cuir ou en cuir PU, à la forme et à la taille de votre choix.",
          },
          {
            q: "Combien coûtent des casquettes à écusson personnalisées ?",
            a: "Notre casquette standard coûte 4,3–5,7 USD pièce pour 100–299 pièces, départ usine Guangzhou. Ce prix comprend un logo brodé à plat ; l'écusson cuir, PVC ou tissé est chiffré selon le design, en fonction du type et de la taille. Un échantillon standard coûte 50 USD, hors transport, et est prêt en 7 à 15 jours.",
          },
          {
            q: "Cuir ou cuir PU : lequel choisir ?",
            a: "Le cuir véritable se patine et fonce avec le temps. Le cuir PU garde une couleur plus régulière, coûte en général moins cher et peut être gaufré avec un motif sur mesure. Les deux peuvent être marqués en creux à votre logo. Dites-nous le rendu recherché et nous ferons l'échantillon avec celui qui convient.",
          },
        ],
      },
      de: {
        name: "Patch Caps",
        h1: "Individuelle Patch Caps: Leder-, PVC- und Web-Patches",
        metaTitle: "Caps mit Patches: Leder, PVC & Webpatches",
        metaDescription: "Caps, Truckercaps und Fischerhüte mit Leder-, PU-, PVC-, Web-, Stick- oder Filzpatches. Ab 50 Stück je Modell, Farbe und Größe.",
        intro: [
          "Ein Patch gibt einer Cap ein fertiges Retail-Finish und hält feine Details scharf. NanCrown fertigt Patch Caps mit Leder- und PU-Leder-Patches, gummiartigen PVC-Patches, detailgenauen Web-Patches, Stick-Patches sowie applizierten Buchstaben aus Filz oder Stoff.",
          "Patches werden auf Trucker Caps, Baseball und Dad Caps, Snapbacks und Fischerhüte genäht, in Form, Größe und Farben Ihres Designs. Patch und Position bestätigen wir an einem Vorproduktionsmuster in 7–15 Tagen und produzieren ab 50 Stück pro Farbe, mit fertiger Serie 25–30 Tage nach Freigabe des Vorproduktionsmusters und Eingang der vereinbarten Zahlung, zuzüglich Versandzeit.",
          "Ein Leder-Patch ist der Klassiker: Ihr Logo wird in Leder oder PU-Leder geprägt und vorne auf eine Trucker-Cap, eine gewaschene Cap oder eine 5-Panel-Cap genäht. PU-Leder lässt sich auch mit Ihrem eigenen Muster prägen, und Gummi-Patches passen zu wasserabweisenden und Outdoor-Caps. Beim Muster wird ein Gummi-Patch von Hand positioniert; für die Serie fertigen wir eine Positionierform, damit er auf jeder Cap an derselben Stelle sitzt.",
        ],
        customOptions: [
          "Leder- und PU-Leder-Patches in Ihrer Form und Farbe.",
          "PVC-Patches mit erhabenen, gummiartigen Details.",
          "Web-Patches für feine Linien und kleine Schriften.",
          "Stick-Patches und Filzapplikationen für einen klassischen, strukturierten Look.",
          "Platzierung: vorne, seitlich oder hinten, auf Caps, Truckern und Fischerhüten.",
        ],
        faq: [
          {
            q: "Wie hoch ist die Mindestmenge für individuelle Patch Caps?",
            a: "50 Stück pro Farbe und Modell. Patches kalkulieren wir je Design nach Art und Größe.",
          },
          {
            q: "Welche Patch-Art soll ich wählen?",
            a: "Leder und PU wirken auf gewaschenen Caps und Truckern hochwertig, PVC wirkt plastisch und auffällig; die Haltbarkeit muss am gewählten Material und der Befestigung geprüft werden. Web-Patches halten feine Details und Stick-Patches geben einen klassischen, strukturierten Look. Wir können mehrere Varianten bemustern.",
          },
          {
            q: "Können Sie einen Patch auf eine Trucker Cap setzen?",
            a: "Ja. Ein Patch auf der strukturierten Front einer Trucker Cap mit Netzrücken ist eine klassische Kombination, und wir stimmen die Patchfarben auf die Cap ab.",
          },
          {
            q: "Können Sie Leder-Patch-Caps bei etwa 100 Stück fertigen?",
            a: "Ja. Unsere Mindestmenge liegt bei 50 Stück pro Farbe und Modell, 100 Stück können also eine oder zwei Farben sein. Der Patch wird mit Ihrem Logo in Leder oder PU-Leder geprägt, in der Form und Größe Ihrer Wahl.",
          },
          {
            q: "Was kosten individuelle Patch Caps?",
            a: "Unsere Standardcap kostet 4,3–5,7 USD pro Stück bei 100–299 Stück, ab Werk Guangzhou. Dieser Preis enthält ein flach gesticktes Logo; ein Leder-, PVC- oder Web-Patch wird je Design nach Art und Größe kalkuliert. Ein Standardmuster kostet 50 USD ohne Versand und ist in 7–15 Tagen fertig.",
          },
          {
            q: "Leder oder PU-Leder: was soll ich wählen?",
            a: "Echtes Leder bekommt mit der Zeit Patina und dunkelt nach. PU-Leder behält eine gleichmäßigere Farbe, kostet meist weniger und lässt sich mit einem eigenen Muster prägen. Beide können mit Ihrem Logo geprägt werden. Sagen Sie uns, welchen Look Sie möchten, und wir bemustern die passende Variante.",
          },
        ],
      },
    },
  },

  // ────────────────────────────────────────────────────────────
  // 16. Private Label Hats
  // ────────────────────────────────────────────────────────────
  {
    slug: "private-label-hats",
    categoryValue: "",
    productSlugs: [
      "souvenir-patch-snapback",
      "two-tone-washed-dad-cap",
      "tire-stripe-mesh-trucker",
      "frayed-edge-denim-bucket-hat",
      "utility-pocket-camp-cap",
      "faux-fur-trim-earflap-cap",
    ],
    content: {
      en: {
        name: "Private Label Hats",
        h1: "Private Label Hats for Your Brand",
        metaTitle: "Private Label Hats & Caps | 50 per Style, Colour and Size",
        metaDescription: "Compare labels, logo placement and sample checks for private label hats made in China. Plan quantities by style, colour and size before you request a quote.",
        intro: [
          "Private label means the finished hat carries only your brand: your logo on the outside and your details on the inside, with no factory marks. NanCrown builds private label caps and hats from your own design or from one of our base styles, in the fabric, colours and decoration you choose.",
          "Inside and out, the branding is yours: woven labels, printed inside taping, custom hardware, hangtags and packaging. We confirm every detail on a pre-production sample in 7–15 days, produce from 50 pieces per style, colour and size, and can quote DDP delivery so you know your landed cost up front.",
        ],
        customOptions: [
          "Outside: embroidery, patches, printing or appliqué in your artwork.",
          "Inside: woven labels, size or care labels and printed inside taping.",
          "Hardware: sliders, buckles and eyelets in your chosen finish.",
          "Packaging: hangtags, polybags and retail packaging.",
          "Styles: baseball and dad caps, snapbacks, truckers, 5-panel caps, bucket hats, visors and winter hats.",
        ],
        faq: [
          {
            q: "Are private label caps individually bagged as standard?",
            a: "No. By default, 25 caps share one poly bag in one inner box. Four inner boxes make one export carton of 100 caps. Individual bags are custom packaging and require separate confirmation.",
          },
          {
            q: "Do you make private label hats with a low MOQ?",
            a: "Yes, from 50 pieces per style, colour and size, with your own labels and packaging on the first order.",
          },
          {
            q: "Will your factory name appear on the hats?",
            a: "No. Private label hats carry only your branding.",
          },
          {
            q: "Can I start from one of your existing styles?",
            a: "Yes. Any cap in our catalogue can be rebuilt in your fabric, colours and branding, which is the fastest way to a first order.",
          },
        ],
      },
      es: {
        name: "Gorras de Marca Propia",
        h1: "Fabricante de gorras de marca propia",
        metaTitle: "Fabricante de gorras con marca propia",
        metaDescription: "Gorras y sombreros con tu logo, etiquetas tejidas, cinta interior, etiquetas colgantes y embalaje. Mínimo 50 por modelo, color y talla.",
        intro: [
          "Marca propia significa que la gorra terminada lleva solo tu marca: tu logo por fuera y tus detalles por dentro, sin marcas de fábrica. En NanCrown fabricamos gorras y gorros de marca propia a partir de tu diseño o de uno de nuestros modelos base, en el tejido, los colores y la decoración que elijas.",
          "Por dentro y por fuera, la marca es tuya: etiquetas tejidas, cinta interior estampada, herrajes personalizados, etiquetas colgantes y embalaje. Confirmamos cada detalle en una muestra de preproducción en 7–15 días, fabricamos desde 50 piezas por modelo, color y talla y podemos cotizar la entrega DDP para que conozcas el coste final desde el principio.",
        ],
        customOptions: [
          "Exterior: bordado, parches, estampado o aplicaciones con tu diseño.",
          "Interior: etiquetas tejidas, etiquetas de talla o cuidado y cinta interior estampada.",
          "Herrajes: hebillas, cierres y ojales en el acabado que elijas.",
          "Embalaje: etiquetas colgantes, bolsas individuales y embalaje para tienda.",
          "Modelos: gorras de béisbol y dad caps, snapbacks, truckers, gorras de 5 paneles, gorros de pescador, viseras y gorros de invierno.",
        ],
        faq: [
          {
            q: "¿Fabricáis gorras de marca propia con pedido mínimo bajo?",
            a: "Sí, desde 50 piezas por modelo, color y talla, con tus propias etiquetas y embalaje desde el primer pedido.",
          },
          {
            q: "¿Aparecerá el nombre de vuestra fábrica en las gorras?",
            a: "No. Las gorras de marca propia llevan solo tu marca.",
          },
          {
            q: "¿Puedo partir de uno de vuestros modelos?",
            a: "Sí. Cualquier gorra de nuestro catálogo puede rehacerse con tu tejido, tus colores y tu marca, y es la forma más rápida de llegar a un primer pedido.",
          },
        ],
      },
      fr: {
        name: "Casquettes en Marque Propre",
        h1: "Fabricant de casquettes en marque propre",
        metaTitle: "Casquettes et chapeaux en marque propre",
        metaDescription: "Casquettes et chapeaux à votre marque : logo, étiquettes tissées, bande intérieure et emballage. Dès 50 pièces par modèle, couleur et taille.",
        intro: [
          "Marque propre signifie que la casquette finie ne porte que votre marque : votre logo à l'extérieur, vos détails à l'intérieur, sans aucune marque d'usine. NanCrown fabrique des casquettes et bonnets en marque propre à partir de votre design ou de l'un de nos modèles de base, dans le tissu, les couleurs et la décoration de votre choix.",
          "Dedans comme dehors, la marque est la vôtre : étiquettes tissées, ganse intérieure imprimée, accessoires personnalisés, étiquettes volantes et emballage. Nous validons chaque détail sur un échantillon de pré-production en 7 à 15 jours, produisons dès 50 pièces par couleur et pouvons chiffrer une livraison DDP pour que vous connaissiez votre coût rendu dès le départ.",
        ],
        customOptions: [
          "Extérieur : broderie, écussons, impression ou appliqué selon votre visuel.",
          "Intérieur : étiquettes tissées, étiquettes de taille ou d'entretien et ganse intérieure imprimée.",
          "Accessoires : boucles, fermetures et œillets dans la finition de votre choix.",
          "Emballage : étiquettes volantes, sachets individuels et emballage boutique.",
          "Modèles : casquettes baseball et dad caps, snapbacks, truckers, 5 panneaux, bobs, visières et bonnets d'hiver.",
        ],
        faq: [
          {
            q: "Fabriquez-vous des casquettes en marque propre avec un petit minimum ?",
            a: "Oui, dès 50 pièces par couleur et par modèle, avec vos propres étiquettes et votre emballage dès la première commande.",
          },
          {
            q: "Le nom de votre usine apparaîtra-t-il sur les casquettes ?",
            a: "Non. Les casquettes en marque propre ne portent que votre marque.",
          },
          {
            q: "Puis-je partir de l'un de vos modèles existants ?",
            a: "Oui. Toute casquette de notre catalogue peut être refaite dans votre tissu, vos couleurs et votre marque, c'est le chemin le plus rapide vers une première commande.",
          },
        ],
      },
      de: {
        name: "Private-Label-Caps",
        h1: "Hersteller für Private-Label-Caps",
        metaTitle: "Caps & Hüte für Ihre Eigenmarke",
        metaDescription: "Caps und Hüte mit Ihrem Logo, Webetiketten, Innenband, Hangtags und Verpackung. Hersteller in China. Ab 50 je Modell, Farbe und Größe.",
        intro: [
          "Private Label heißt: Die fertige Cap trägt nur Ihre Marke, Ihr Logo außen und Ihre Details innen, ohne Herstellerkennzeichen. NanCrown fertigt Private-Label-Caps und -Mützen nach Ihrem eigenen Design oder auf Basis eines unserer Grundmodelle, in Stoff, Farben und Veredelung Ihrer Wahl.",
          "Innen wie außen gehört das Branding Ihnen: gewebte Etiketten, bedrucktes Innenband, individuelle Metallteile, Hängeetiketten und Verpackung. Jedes Detail bestätigen wir an einem Vorproduktionsmuster in 7–15 Tagen, produzieren ab 50 Stück pro Modell, Farbe und Größe und kalkulieren auf Wunsch die DDP-Lieferung, damit Sie Ihre Gesamtkosten von Anfang an kennen.",
        ],
        customOptions: [
          "Außen: Stickerei, Patches, Druck oder Applikation nach Ihrer Vorlage.",
          "Innen: gewebte Etiketten, Größen- oder Pflegeetiketten und bedrucktes Innenband.",
          "Metallteile: Schnallen, Verschlüsse und Ösen im Finish Ihrer Wahl.",
          "Verpackung: Hängeetiketten, Einzelbeutel und Verkaufsverpackung.",
          "Modelle: Baseball und Dad Caps, Snapbacks, Trucker, 5-Panel Caps, Fischerhüte, Visors und Wintermützen.",
        ],
        faq: [
          {
            q: "Fertigen Sie Private-Label-Caps mit kleiner Mindestmenge?",
            a: "Ja, ab 50 Stück pro Modell, Farbe und Größe, mit Ihren eigenen Etiketten und Ihrer Verpackung schon bei der ersten Bestellung.",
          },
          {
            q: "Erscheint Ihr Firmenname auf den Caps?",
            a: "Nein. Private-Label-Caps tragen ausschließlich Ihre Marke.",
          },
          {
            q: "Kann ich mit einem Ihrer bestehenden Modelle starten?",
            a: "Ja. Jede Cap aus unserem Katalog lässt sich in Ihrem Stoff, Ihren Farben und Ihrem Branding neu fertigen, der schnellste Weg zur ersten Bestellung.",
          },
        ],
      },
    },
  },
];

// 按 slug 查具体分类(找不到返回 undefined,页面里据此 notFound())
export function getCategoryDefinition(
  slug: string
): CategoryDefinition | undefined {
  return categoryDefinitions.find((c) => c.slug === slug);
}

// 帽型页 → 身份页(/solutions/<slug>)的小链接(1001 新增)。
// 只给下面列出的 8 个分类配,别的分类不配(页面侧据此判断渲不渲染提示框)。
// 文字一字不改照抄老板给的 copy(只认 <b>,这里没有加粗,原样纯文本)。
export interface CategorySolutionLink {
  href: string;
  label: Record<Locale, string>;
}

export const categorySolutionLinks: Partial<
  Record<CategorySlug, CategorySolutionLink>
> = {
  "running-caps": {
    href: "/solutions/run-clubs",
    label: {
      en: "Ordering for a run club or a race? See how we make club caps →",
      es: "¿Pedido para un club de running o una carrera? Mira cómo hacemos gorras de club →",
      fr: "Une commande pour un club de running ou une course ? Voyez comment nous faisons les casquettes de club →",
      de: "Bestellung für eine Laufgruppe oder einen Lauf? So fertigen wir Vereinscaps →",
    },
  },
  "camp-caps": {
    href: "/solutions/surf-shops",
    label: {
      en: "Selling caps in a surf shop? See our surf caps with chin straps →",
      es: "¿Vendes gorras en una tienda de surf? Mira nuestras gorras de surf con barboquejo →",
      fr: "Vous vendez des casquettes en surf shop ? Voyez nos casquettes de surf à jugulaire →",
      de: "Sie verkaufen Caps im Surfshop? Hier sind unsere Surf-Caps mit Kinnriemen →",
    },
  },
  "bucket-hats": {
    href: "/solutions/festival-merch",
    label: {
      en: "Making merch for a festival or a band? See our merch caps and bucket hats →",
      es: "¿Haces merch para un festival o una banda? Mira nuestras gorras y gorros bucket de merch →",
      fr: "Vous préparez le merch d'un festival ou d'un groupe ? Voyez nos casquettes et bobs merch →",
      de: "Merch für ein Festival oder eine Band? Hier sind unsere Merch-Caps und Bucket Hats →",
    },
  },
  "5-panel-caps": {
    href: "/solutions/festival-merch",
    label: {
      en: "Making merch for a festival or a band? See our merch caps and bucket hats →",
      es: "¿Haces merch para un festival o una banda? Mira nuestras gorras y gorros bucket de merch →",
      fr: "Vous préparez le merch d'un festival ou d'un groupe ? Voyez nos casquettes et bobs merch →",
      de: "Merch für ein Festival oder eine Band? Hier sind unsere Merch-Caps und Bucket Hats →",
    },
  },
  "trucker-hats": {
    href: "/solutions/bulk-orders",
    label: {
      en: "Caps for your staff, an event or a promotion? See prices for larger orders →",
      es: "¿Gorras para tu equipo, un evento o una promoción? Mira los precios para pedidos grandes →",
      fr: "Des casquettes pour votre équipe, un événement ou une promotion ? Voyez les prix pour les grandes commandes →",
      de: "Caps für Ihr Team, ein Event oder eine Werbeaktion? Hier sind die Preise für größere Aufträge →",
    },
  },
  "baseball-caps": {
    href: "/solutions/bulk-orders",
    label: {
      en: "Caps for your staff, an event or a promotion? See prices for larger orders →",
      es: "¿Gorras para tu equipo, un evento o una promoción? Mira los precios para pedidos grandes →",
      fr: "Des casquettes pour votre équipe, un événement ou une promotion ? Voyez les prix pour les grandes commandes →",
      de: "Caps für Ihr Team, ein Event oder eine Werbeaktion? Hier sind die Preise für größere Aufträge →",
    },
  },
  "dad-hats": {
    href: "/solutions/corporate-events",
    label: {
      en: "Caps for your staff, an event or a promotion? See prices for larger orders →",
      es: "¿Gorras para tu equipo, un evento o una promoción? Mira los precios para pedidos grandes →",
      fr: "Des casquettes pour votre équipe, un événement ou une promotion ? Voyez les prix pour les grandes commandes →",
      de: "Caps für Ihr Team, ein Event oder eine Werbeaktion? Hier sind die Preise für größere Aufträge →",
    },
  },
  "golf-caps": {
    href: "/solutions/corporate-events",
    label: {
      en: "Caps for your staff, an event or a promotion? See prices for larger orders →",
      es: "¿Gorras para tu equipo, un evento o una promoción? Mira los precios para pedidos grandes →",
      fr: "Des casquettes pour votre équipe, un événement ou une promotion ? Voyez les prix pour les grandes commandes →",
      de: "Caps für Ihr Team, ein Event oder eine Werbeaktion? Hier sind die Preise für größere Aufträge →",
    },
  },
};

// The primary product categories are the nine definitions without curated
// productSlugs. Resolve by value so adding/reordering a category cannot mislink it.
export function getPrimaryCategory(categoryValue: string) {
  return categoryDefinitions.find((category) =>
    !category.productSlugs && category.categoryValue === categoryValue
  );
}

export function getProductCategorySlugs(product: { slug: string; category: string }): CategorySlug[] {
  return categoryDefinitions.filter((category) => category.productSlugs
    ? category.productSlugs.includes(product.slug)
    : category.categoryValue === product.category
  ).map((category) => category.slug);
}
