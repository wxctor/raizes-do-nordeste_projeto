const UNITS = [
  {
    id: 1,
    iconClass: "fi-rr-building",
    name: "Fortaleza Centro",
    address: "Rua Major Facundo, 302 – Centro, Fortaleza – CE",
    phone: "(85) 3333-3333",
    hours: "Seg–Dom: 11h às 22h",
    rating: 4.8,
    closed: false,
    features: ["Delivery", "Salão", "Estacionamento"],
    seasonal: ["Carne de Sol", "Sarapatel", "Suco de Umbu"],
    operationalNote:
      "Limite de 50 pedidos/hora. Pedidos após 21h30 para entrega no dia seguinte.",
  },
  {
    id: 2,
    iconClass: "fi-rr-map-marker",
    name: "Recife Boa Viagem",
    address: "Av. Boa Viagem, 1500 – Boa Viagem, Recife – PE",
    phone: "(81) 4444-4444",
    hours: "Seg–Sáb: 11h às 23h | Dom: 12h às 21h",
    rating: 4.6,
    closed: false,
    features: ["Delivery", "Salão", "Vista para o Mar"],
    seasonal: ["Moqueca de Camarão", "Tapioca Gourmet", "Caldo de Cana"],
    operationalNote: "Delivery disponível até 22h30. Salão fecha 30 min antes.",
  },
  {
    id: 3,
    iconClass: "fi-rr-landmark-alt",
    name: "Salvador Pelourinho",
    address: "Largo do Pelourinho, 45 – Centro Histórico, Salvador – BA",
    phone: "(71) 5555-5555",
    hours: "Ter–Dom: 12h às 22h | Seg: Fechado",
    rating: 4.9,
    closed: true,
    closedReason: "Fechado às segundas-feiras. Abrimos amanhã às 12h!",
    features: ["Salão", "Espaço Cultural"],
    seasonal: ["Vatapá", "Caruru", "Acarajé Gourmet"],
    operationalNote:
      "Sem delivery. Apenas salão. Reservas obrigatórias para grupos acima de 8 pessoas.",
  },
];

const MENU = {
  1: [
    {
      cat: "Entradas",
      catIcon: "fi-rr-salad",
      items: [
        {
          id: 101,
          name: "Baião de Dois Crocante",
          desc: "Bolinho crocante de arroz com feijão verde e charque artesanal",
          price: 22.9,
          available: true,
          seasonal: false,
          popular: true,
          allergens: ["Glúten"],
        },
        {
          id: 102,
          name: "Caldo de Feijão com Torresmo",
          desc: "Caldo cremoso com torresmo artesanal e coentro fresco",
          price: 18.9,
          available: true,
          seasonal: false,
          popular: false,
          allergens: [],
        },
        {
          id: 103,
          name: "Tapioca Recheada",
          desc: "Tapioca com carne de sol desfiada, queijo coalho e manteiga de garrafa",
          price: 26.9,
          available: false,
          seasonal: false,
          popular: false,
          allergens: ["Lactose"],
        },
      ],
    },
    {
      cat: "Pratos Principais",
      catIcon: "fi-rr-meat",
      items: [
        {
          id: 111,
          name: "Carne de Sol na Pedra",
          desc: "Grelhada na pedra sabão com feijão verde, macaxeira frita e manteiga de garrafa",
          price: 68.9,
          available: true,
          seasonal: true,
          popular: true,
          allergens: ["Lactose"],
        },
        {
          id: 112,
          name: "Sarapatel Nordestino",
          desc: "Receita tradicional com fígado, temperos regionais e pimenta da terra",
          price: 52.9,
          available: true,
          seasonal: true,
          popular: false,
          allergens: [],
        },
        {
          id: 113,
          name: "Frango Caipira ao Jerimum",
          desc: "Frango criado solto com molho cremoso de jerimum e leite de coco",
          price: 58.9,
          available: true,
          seasonal: false,
          popular: true,
          allergens: ["Lactose"],
        },
        {
          id: 114,
          name: "Buchada de Bode",
          desc: "Buchada artesanal temperada com ervas da caatinga e pimenta",
          price: 48.9,
          available: false,
          seasonal: false,
          popular: false,
          allergens: [],
        },
        {
          id: 115,
          name: "Peixe na Telha",
          desc: "Peixe do dia assado na telha com legumes da estação",
          price: 72.9,
          available: true,
          seasonal: false,
          popular: false,
          allergens: [],
        },
      ],
    },
    {
      cat: "Acompanhamentos",
      catIcon: "fi-rr-utensils",
      items: [
        {
          id: 121,
          name: "Macaxeira Frita",
          desc: "Macaxeira frita na manteiga de garrafa com ervas frescas",
          price: 16.9,
          available: true,
          seasonal: false,
          popular: true,
          allergens: ["Lactose"],
        },
        {
          id: 122,
          name: "Arroz de Leite com Castanha",
          desc: "Arroz cremoso com leite de coco e castanha de caju torrada",
          price: 14.9,
          available: true,
          seasonal: false,
          popular: false,
          allergens: ["Castanha"],
        },
      ],
    },
    {
      cat: "Sobremesas",
      catIcon: "fi-rr-candy",
      items: [
        {
          id: 131,
          name: "Cartola",
          desc: "Banana frita, queijo coalho grelhado, canela e mel de engenho",
          price: 22.9,
          available: true,
          seasonal: false,
          popular: true,
          allergens: ["Lactose"],
        },
        {
          id: 132,
          name: "Cuscuz com Nata e Mel",
          desc: "Cuscuz nordestino com nata fresca e mel de abelha jandaíra",
          price: 18.9,
          available: true,
          seasonal: false,
          popular: false,
          allergens: ["Lactose"],
        },
        {
          id: 133,
          name: "Sorvete de Tamarindo",
          desc: "Sorvete artesanal de tamarindo com farinha de rapadura",
          price: 16.9,
          available: true,
          seasonal: false,
          popular: false,
          allergens: [],
        },
      ],
    },
    {
      cat: "Bebidas",
      catIcon: "fi-rr-glass-cheers",
      items: [
        {
          id: 141,
          name: "Suco de Umbu",
          desc: "Suco natural de umbu da caatinga — sazonal!",
          price: 12.9,
          available: true,
          seasonal: true,
          popular: true,
          allergens: [],
        },
        {
          id: 142,
          name: "Água de Coco Gelada",
          desc: "Água de coco da região direto na garrafa",
          price: 9.9,
          available: true,
          seasonal: false,
          popular: false,
          allergens: [],
        },
        {
          id: 143,
          name: "Sucos Regionais",
          desc: "Maracujá, acerola, cajá ou graviola — todos naturais",
          price: 11.9,
          available: true,
          seasonal: false,
          popular: false,
          allergens: [],
        },
        {
          id: 144,
          name: "Cerveja Artesanal Nordestina",
          desc: "Cerveja local com toque de mandacaru (maiores de 18 anos)",
          price: 18.9,
          available: true,
          seasonal: false,
          popular: false,
          allergens: ["Glúten"],
        },
      ],
    },
  ],
  2: [
    {
      cat: "Entradas",
      catIcon: "fi-rr-salad",
      items: [
        {
          id: 201,
          name: "Casquinha de Siri",
          desc: "Casquinha de siri gratinada com catupiry e ervas pernambucanas",
          price: 28.9,
          available: true,
          seasonal: false,
          popular: true,
          allergens: ["Lactose", "Crustáceo"],
        },
        {
          id: 202,
          name: "Tapioca Gourmet",
          desc: "Tapioca premium recheada com camarão rosa e queijo brie",
          price: 34.9,
          available: true,
          seasonal: true,
          popular: true,
          allergens: ["Lactose", "Crustáceo"],
        },
        {
          id: 203,
          name: "Caldo de Sururu",
          desc: "Caldo de sururu com cebola roxa e temperos pernambucanos",
          price: 22.9,
          available: false,
          seasonal: false,
          popular: false,
          allergens: ["Molusco"],
        },
      ],
    },
    {
      cat: "Pratos Principais",
      catIcon: "fi-rr-meat",
      items: [
        {
          id: 211,
          name: "Moqueca de Camarão",
          desc: "Moqueca nordestina com leite de coco, azeite de dendê e pimentões coloridos",
          price: 82.9,
          available: true,
          seasonal: true,
          popular: true,
          allergens: ["Crustáceo", "Lactose"],
        },
        {
          id: 212,
          name: "Arrumadinho",
          desc: "Feijão fradinho com farofa, carne de sol, vinagrete fresco e bacon",
          price: 54.9,
          available: true,
          seasonal: false,
          popular: true,
          allergens: [],
        },
        {
          id: 213,
          name: "Caldeirada de Peixe",
          desc: "Caldeirada com peixe fresco do dia, batata, tomate e azeite de dendê",
          price: 74.9,
          available: true,
          seasonal: false,
          popular: false,
          allergens: [],
        },
        {
          id: 214,
          name: "Carne de Sol Recifense",
          desc: "Carne de sol com pirão de milho cremoso e cebola roxa caramelizada",
          price: 64.9,
          available: true,
          seasonal: false,
          popular: false,
          allergens: [],
        },
      ],
    },
    {
      cat: "Sobremesas",
      catIcon: "fi-rr-candy",
      items: [
        {
          id: 221,
          name: "Bolo de Rolo de Goiaba",
          desc: "Bolo de rolo fininho e artesanal — patrimônio cultural pernambucano",
          price: 19.9,
          available: true,
          seasonal: false,
          popular: true,
          allergens: ["Glúten", "Ovo"],
        },
        {
          id: 222,
          name: "Cocada de Corte",
          desc: "Cocada tradicional pernambucana com coco fresco ralado",
          price: 14.9,
          available: true,
          seasonal: false,
          popular: false,
          allergens: [],
        },
      ],
    },
    {
      cat: "Bebidas",
      catIcon: "fi-rr-glass-cheers",
      items: [
        {
          id: 231,
          name: "Caldo de Cana",
          desc: "Caldo de cana gelado com limão — sazonal!",
          price: 10.9,
          available: true,
          seasonal: true,
          popular: true,
          allergens: [],
        },
        {
          id: 232,
          name: "Drinque da Casa",
          desc: "Drinque exclusivo Mocotó — surpresa do barman",
          price: 22.9,
          available: true,
          seasonal: false,
          popular: false,
          allergens: [],
        },
        {
          id: 233,
          name: "Suco de Pitanga",
          desc: "Suco natural de pitanga fresca — sazonal!",
          price: 12.9,
          available: true,
          seasonal: true,
          popular: false,
          allergens: [],
        },
      ],
    },
  ],
  3: [
    {
      cat: "Entradas",
      catIcon: "fi-rr-salad",
      items: [
        {
          id: 301,
          name: "Acarajé Gourmet",
          desc: "Acarajé artesanal de dendê com vatapá, caruru, camarão seco e vinagrete",
          price: 32.9,
          available: true,
          seasonal: true,
          popular: true,
          allergens: ["Crustáceo"],
        },
        {
          id: 302,
          name: "Casquinha de Caranguejo",
          desc: "Caranguejo do mangue gratinado com ervas baianas e azeite de dendê",
          price: 36.9,
          available: true,
          seasonal: false,
          popular: true,
          allergens: ["Crustáceo"],
        },
      ],
    },
    {
      cat: "Pratos Principais",
      catIcon: "fi-rr-meat",
      items: [
        {
          id: 311,
          name: "Vatapá com Arroz de Coco",
          desc: "Vatapá cremoso de azeite de dendê com arroz de coco e camarão seco",
          price: 68.9,
          available: true,
          seasonal: true,
          popular: true,
          allergens: ["Amendoim", "Crustáceo", "Glúten"],
        },
        {
          id: 312,
          name: "Caruru",
          desc: "Caruru tradicional com quiabo, azeite de dendê e camarão seco",
          price: 62.9,
          available: true,
          seasonal: true,
          popular: false,
          allergens: ["Crustáceo"],
        },
        {
          id: 313,
          name: "Moqueca Baiana",
          desc: "Moqueca com peixe da costa, camarão, azeite de dendê e leite de coco",
          price: 88.9,
          available: true,
          seasonal: false,
          popular: true,
          allergens: ["Crustáceo", "Lactose"],
        },
        {
          id: 314,
          name: "Galinha Caipira ao Dendê",
          desc: "Galinha da roça com molho de pimenta baiana e azeite de dendê",
          price: 64.9,
          available: true,
          seasonal: false,
          popular: false,
          allergens: [],
        },
      ],
    },
    {
      cat: "Sobremesas",
      catIcon: "fi-rr-candy",
      items: [
        {
          id: 321,
          name: "Quindim",
          desc: "Quindim artesanal de gema de ovo e coco baiano — receita de 1930",
          price: 16.9,
          available: true,
          seasonal: false,
          popular: true,
          allergens: ["Ovo"],
        },
        {
          id: 322,
          name: "Manjar Baiano",
          desc: "Manjar de coco com calda de ameixa preta",
          price: 18.9,
          available: true,
          seasonal: false,
          popular: false,
          allergens: ["Lactose"],
        },
      ],
    },
    {
      cat: "Bebidas",
      catIcon: "fi-rr-glass-cheers",
      items: [
        {
          id: 331,
          name: "Caipirinha de Cacau",
          desc: "Caipirinha com cacau baiano e frutas tropicais (maiores de 18 anos)",
          price: 24.9,
          available: true,
          seasonal: false,
          popular: true,
          allergens: [],
        },
        {
          id: 332,
          name: "Suco de Cajá-Manga",
          desc: "Suco natural de cajá-manga gelado — sazonal!",
          price: 13.9,
          available: true,
          seasonal: true,
          popular: false,
          allergens: [],
        },
        {
          id: 333,
          name: "Licor de Jenipapo",
          desc: "Licor artesanal baiano de jenipapo — digestivo tradicional (maiores de 18 anos)",
          price: 19.9,
          available: true,
          seasonal: false,
          popular: false,
          allergens: [],
        },
      ],
    },
  ],
};

const PROMOS = [
  {
    id: 1,
    title: "Terça do Nordeste",
    desc: "30% off em pratos principais às terças-feiras",
    discount: 30,
    type: "percent",
    code: "TERCA30",
    icon: "fi-rr-badge-percent",
    units: [1, 2, 3],
  },
  {
    id: 2,
    title: "Combo Família",
    desc: "4 pratos + 4 bebidas + 2 sobremesas com 25% off",
    discount: 25,
    type: "percent",
    code: "FAMILIA25",
    icon: "fi-rr-users",
    units: [1, 2],
  },
  {
    id: 3,
    title: "Happy Hour",
    desc: "Bebidas com 50% de desconto das 17h às 19h",
    discount: 50,
    type: "percent",
    code: "HAPPY50",
    icon: "fi-rr-glass-cheers",
    units: [1, 2, 3],
  },
  {
    id: 4,
    title: "Frete Grátis",
    desc: "Delivery gratuito em pedidos acima de R$ 80",
    discount: 0,
    type: "free_delivery",
    code: "FRETEGRATIS",
    icon: "fi-rr-truck-side",
    units: [1, 2],
  },
];

const TIERS = [
  {
    name: "Semente",
    icon: "fi-rr-leaf",
    min: 0,
    max: 499,
    color: "#8B7355",
    bg: "#f5f0e8",
    perks: ["5% de cashback em pontos", "Acesso ao cardápio digital"],
  },
  {
    name: "Raiz",
    icon: "fi-rr-tree",
    min: 500,
    max: 1499,
    color: "#2D5A2F",
    bg: "#e8f5e9",
    perks: [
      "8% de cashback em pontos",
      "Bebida grátis no aniversário",
      "Acesso antecipado a promoções",
    ],
  },
  {
    name: "Tronco",
    icon: "fi-rr-shield",
    min: 1500,
    max: 2999,
    color: "#C4651A",
    bg: "#fef3e8",
    perks: [
      "12% de cashback em pontos",
      "Entrada grátis por mês",
      "Atendimento prioritário",
      "Convites para eventos especiais",
    ],
  },
  {
    name: "Copa",
    icon: "fi-rr-crown",
    min: 3000,
    max: Infinity,
    color: "#b58900",
    bg: "#fffde7",
    perks: [
      "15% de cashback em pontos",
      "Prato especial mensal grátis",
      "Mesa reservada permanente",
      "Chef's Table exclusivo",
      "Acesso VIP em datas comemorativas",
    ],
  },
];

const STATUS_STEPS = [
  {
    key: "confirmado",
    label: "Pedido Confirmado",
    icon: "fi-rr-check-circle",
    desc: "Seu pedido foi recebido e confirmado",
  },
  {
    key: "preparando",
    label: "Em Preparação na Cozinha",
    icon: "fi-rr-hat-chef",
    desc: "Nosso chef está preparando com carinho",
  },
  {
    key: "pronto",
    label: "Pronto!",
    icon: "fi-rr-bell",
    desc: "Pedido pronto para entrega ou retirada",
  },
  {
    key: "entregando",
    label: "A Caminho",
    icon: "fi-rr-truck-side",
    desc: "Entregador a caminho do seu endereço",
  },
  {
    key: "entregue",
    label: "Entregue!",
    icon: "fi-rr-badge-check",
    desc: "Aproveite! Obrigado pela preferência",
  },
];

// Estado
const state = {
  view: "home",
  user: null,
  selectedUnit: null,
  cart: [],
  orders: [],
  currentOrderId: null,
  lgpdConsented: !!localStorage.getItem("lgpd_consent"),
  appliedPromo: null,
  paymentMethod: "pix",
};

// Utilitários
const $ = (id) => document.getElementById(id);
const fmt = (v) => `R$ ${v.toFixed(2).replace(".", ",")}`;
const getInitials = (name) =>
  name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
const getTier = (pts) =>
  TIERS.find((t) => pts >= t.min && pts <= t.max) || TIERS[0];
const allItems = () =>
  Object.values(MENU).flatMap((cats) => cats.flatMap((c) => c.items));

function toast(msg, type = "ok") {
  const t = $("toast");
  t.textContent = msg;
  t.className = `show ${type}`;
  clearTimeout(t._timer);
  t._timer = setTimeout(() => {
    t.className = "";
  }, 3200);
}

// LGPD
function acceptLGPD() {
  localStorage.setItem("lgpd_consent", "true");
  state.lgpdConsented = true;
  $("lgpd-overlay").classList.add("hidden");
  toast("Preferências de privacidade salvas.");
}

function declineLGPD() {
  $("lgpd-overlay").classList.add("hidden");
  toast("Apenas dados essenciais serão coletados.", "err");
}

// LGPD no cadastro — habilita/desabilita o botão de registro
function onLGPDChange() {
  const checked = $("reg-lgpd").checked;
  const label = $("lgpd-accept-row");
  const btn = $("register-btn");
  const icon = $("register-btn-icon");
  const text = $("register-btn-text");

  label.classList.toggle("accepted", checked);
  btn.disabled = !checked;
  icon.className = `fi ${checked ? "fi-rr-check" : "fi-rr-lock"}`;
  text.textContent = checked
    ? "Criar conta grátis"
    : "Aceite os termos para continuar";
}

// Navegação
function navigate(view) {
  document
    .querySelectorAll(".view")
    .forEach((v) => v.classList.remove("active"));
  document.getElementById(`view-${view}`)?.classList.add("active");
  document
    .querySelectorAll(".nav-item")
    .forEach((n) => n.classList.remove("active"));
  document.getElementById(`nav-${view}`)?.classList.add("active");
  state.view = view;
  window.scrollTo({ top: 0, behavior: "smooth" });
  renderView(view);
}

function renderView(view) {
  const renders = {
    home: renderHome,
    units: renderUnits,
    menu: renderMenu,
    payment: renderPayment,
    status: renderStatus,
    loyalty: renderLoyalty,
    profile: renderProfile,
  };
  renders[view]?.();
}

function handleUserBtn() {
  navigate(state.user ? "profile" : "auth");
}

// Home
function renderHome() {
  $("home-promos").innerHTML = PROMOS.map(
    (p) => `
    <div class="promo-card" onclick="toast('Cupom ${p.code} copiado!')">
      <div class="promo-badge"><i class="fi ${p.icon}"></i></div>
      <div class="promo-info">
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
        <span class="promo-code">${p.code}</span>
      </div>
    </div>`,
  ).join("");

  $("home-units").innerHTML = UNITS.map(
    (u) => `
    <div class="unit-teaser-card" onclick="selectUnit(${u.id})">
      <div class="unit-teaser-icon"><i class="fi ${u.iconClass}"></i></div>
      <div class="unit-teaser-info">
        <h3>${u.name}</h3>
        <p>${u.address.split("–")[0].trim()}</p>
        <div class="unit-rating">
          <i class="fi fi-sr-star"></i>
          <span class="rating-val">${u.rating}</span>
          <span style="font-size:11px;color:var(--c-muted);margin-left:4px">${u.features.join(" · ")}</span>
        </div>
        ${
          u.closed
            ? `<span class="unit-closed-badge">Fechado agora</span>`
            : `<span class="unit-open-badge">Aberto agora</span>`
        }
      </div>
      <i class="fi fi-rr-angle-right" style="color:var(--c-muted);font-size:18px"></i>
    </div>`,
  ).join("");
}

// Mostrar unidades
function renderUnits() {
  $("units-grid").innerHTML = UNITS.map(
    (u) => `
    <div class="unit-card">
      <div class="unit-card-banner">
        <div class="unit-card-icon"><i class="fi ${u.iconClass}"></i></div>
        <div class="unit-card-name">${u.name}</div>
      </div>
      <div class="unit-card-body">
        <div class="stars-row">
          ${'<i class="fi fi-sr-star"></i>'.repeat(Math.floor(u.rating))}
          <span class="rating-val" style="margin-left:4px">${u.rating}</span>
        </div>
        <div class="info-row"><i class="fi fi-rr-map-marker"></i><span>${u.address}</span></div>
        <div class="info-row"><i class="fi fi-rr-phone-call"></i><span>${u.phone}</span></div>
        <div class="info-row"><i class="fi fi-rr-clock"></i><span>${u.hours}</span></div>
        <div class="tags-row">${u.features.map((f) => `<span class="tag">${f}</span>`).join("")}</div>
        ${
          u.seasonal.length
            ? `
          <div class="seasonal-row">
            <div class="sl"><i class="fi fi-rr-leaf"></i> Especialidades Sazonais</div>
            <p>${u.seasonal.join(" · ")}</p>
          </div>`
            : ""
        }
        ${
          u.operationalNote
            ? `
          <div class="unit-op-note">
            <i class="fi fi-rr-triangle-warning"></i>
            <span>${u.operationalNote}</span>
          </div>`
            : ""
        }
        ${
          u.closed
            ? `<div class="unit-closed-banner">
               <i class="fi fi-rr-lock"></i> ${u.closedReason || "Unidade fechada no momento"}
             </div>`
            : `<button class="btn btn-primary btn-block mt-12" onclick="selectUnit(${u.id})">
               Ver Cardápio <i class="fi fi-rr-book-alt"></i>
             </button>`
        }
      </div>
    </div>`,
  ).join("");
}

function selectUnit(id) {
  const unit = UNITS.find((u) => u.id === id);
  if (unit.closed) {
    toast(`${unit.closedReason || "Unidade fechada"}`, "err");
    return;
  }
  state.selectedUnit = unit;
  navigate("menu");
}

// Cardápio
function renderMenu() {
  if (!state.selectedUnit) {
    navigate("units");
    return;
  }
  const u = state.selectedUnit;
  $("menu-unit-name").textContent = u.name;
  $("menu-unit-hours").textContent = u.hours;

  const cats = MENU[u.id];

  $("cat-tabs").innerHTML = cats
    .map(
      (c, i) => `
    <div class="cat-tab${i === 0 ? " active" : ""}" onclick="scrollToCat(${i})">
      <i class="fi ${c.catIcon}"></i> ${c.cat}
    </div>`,
    )
    .join("");

  $("menu-content").innerHTML = cats
    .map(
      (c, i) => `
    <div id="cat-section-${i}" class="menu-section">
      <div class="cat-label"><i class="fi ${c.catIcon}"></i> ${c.cat}</div>
      ${c.items.map((item) => renderMenuItem(item)).join("")}
    </div>`,
    )
    .join("");
}

function renderMenuItem(item) {
  const inCart = state.cart.find((i) => i.id === item.id);
  const qty = inCart ? inCart.qty : 0;
  return `
    <div class="menu-item${!item.available ? " unavailable" : ""}" id="item-${item.id}">
      <div class="item-info">
        <div class="item-name">${item.name}</div>
        <div class="item-desc">${item.desc}</div>
        <div class="item-meta">
          ${item.seasonal ? `<span class="badge badge-seasonal"><i class="fi fi-rr-leaf"></i> Sazonal</span>` : ""}
          ${item.popular ? `<span class="badge badge-popular"><i class="fi fi-rr-flame"></i> Popular</span>` : ""}
          ${!item.available ? `<span class="badge badge-unavailable"><i class="fi fi-rr-lock"></i> Indisponível</span>` : ""}
          ${(item.allergens || []).map((a) => `<span class="badge badge-allergen"><i class="fi fi-rr-triangle-warning"></i> ${a}</span>`).join("")}
        </div>
        <span class="item-price">${fmt(item.price)}</span>
        <div class="item-actions" id="actions-${item.id}">
          ${renderItemActions(item, qty)}
        </div>
      </div>
    </div>`;
}

function renderItemActions(item, qty) {
  if (!item.available)
    return `<button class="add-btn" disabled>Indisponível</button>`;
  if (qty > 0)
    return `
    <div class="qty-ctrl">
      <button class="qty-btn" onclick="changeQty(${item.id}, -1)"><i class="fi fi-rr-minus"></i></button>
      <span class="qty-val">${qty}</span>
      <button class="qty-btn" onclick="changeQty(${item.id}, 1)"><i class="fi fi-rr-plus"></i></button>
    </div>`;
  return `<button class="add-btn" onclick="addToCart(${item.id})">+ Adicionar</button>`;
}

function scrollToCat(i) {
  document
    .querySelectorAll(".cat-tab")
    .forEach((t, j) => t.classList.toggle("active", i === j));
  document
    .getElementById(`cat-section-${i}`)
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
}

// Carrinho
function addToCart(id) {
  const item = allItems().find((i) => i.id === id);
  if (!item || !item.available) {
    toast("Item indisponível", "err");
    return;
  }
  const existing = state.cart.find((i) => i.id === id);
  if (existing) existing.qty++;
  else state.cart.push({ ...item, qty: 1 });
  toast(`${item.name} adicionado!`);
  updateCartUI();
  refreshItemActions(id);
}

function changeQty(id, delta) {
  const existing = state.cart.find((i) => i.id === id);
  if (!existing) return;
  existing.qty = Math.max(0, existing.qty + delta);
  if (existing.qty === 0) state.cart = state.cart.filter((i) => i.id !== id);
  updateCartUI();
  refreshItemActions(id);
}

function refreshItemActions(id) {
  const el = document.getElementById(`actions-${id}`);
  if (!el) return;
  const item = allItems().find((i) => i.id === id);
  const inCart = state.cart.find((i) => i.id === id);
  el.innerHTML = renderItemActions(item, inCart ? inCart.qty : 0);
}

function removeFromCart(id) {
  state.cart = state.cart.filter((i) => i.id !== id);
  updateCartUI();
  refreshItemActions(id);
}

function updateCartUI() {
  const count = state.cart.reduce((s, i) => s + i.qty, 0);
  [$("cart-badge"), $("nav-cart-badge")].forEach((el) => {
    if (!el) return;
    el.textContent = count;
    el.classList.toggle("hidden", count === 0);
  });
  renderCartBody();
}

function renderCartBody() {
  const body = $("cart-body");
  const footer = $("cart-footer");
  if (state.cart.length === 0) {
    body.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon"><i class="fi fi-rr-plate"></i></div>
        <p>Seu carrinho está vazio.</p>
        <p class="cart-empty-sub">Explore nosso cardápio!</p>
      </div>`;
    footer.style.display = "none";
    return;
  }
  footer.style.display = "block";
  const subtotal = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
  const discount =
    state.appliedPromo?.type === "percent"
      ? (subtotal * state.appliedPromo.discount) / 100
      : 0;
  const total = subtotal - discount;

  body.innerHTML = state.cart
    .map(
      (item) => `
    <div class="cart-item">
      <div class="ci-info">
        <div class="ci-name">${item.name}</div>
        <div class="ci-price">${fmt(item.price)} × ${item.qty} = ${fmt(item.price * item.qty)}</div>
        <div class="ci-ctrl">
          <button class="ci-qty-btn" onclick="changeQty(${item.id}, -1)"><i class="fi fi-rr-minus"></i></button>
          <span class="ci-qty">${item.qty}</span>
          <button class="ci-qty-btn" onclick="changeQty(${item.id}, 1)"><i class="fi fi-rr-plus"></i></button>
          <button class="ci-remove" onclick="removeFromCart(${item.id})"><i class="fi fi-rr-trash"></i></button>
        </div>
      </div>
    </div>`,
    )
    .join("");

  $("cart-totals").innerHTML = `
    <div class="total-row"><span>Subtotal</span><span>${fmt(subtotal)}</span></div>
    ${discount > 0 ? `<div class="total-row discount"><span>Desconto (${state.appliedPromo.title})</span><span>-${fmt(discount)}</span></div>` : ""}
    <div class="total-row grand"><span>Total</span><span>${fmt(total)}</span></div>`;

  const promoApplied = $("promo-applied");
  promoApplied.style.display = state.appliedPromo ? "flex" : "none";
  if (state.appliedPromo)
    promoApplied.innerHTML = `<i class="fi fi-rr-check"></i> "${state.appliedPromo.title}" (${state.appliedPromo.code})`;
}

function openCart() {
  $("cart-overlay").classList.add("open");
  $("cart-panel").classList.add("open");
  renderCartBody();
}
function closeCart() {
  $("cart-overlay").classList.remove("open");
  $("cart-panel").classList.remove("open");
}

function applyPromo() {
  const code = $("promo-input").value.trim().toUpperCase();
  applyPromoCode(code, "promo-applied");
}
function applyPromoPayment() {
  const code = $("pay-promo-input").value.trim().toUpperCase();
  applyPromoCode(code, "pay-promo-applied");
  renderPayment();
}

function applyPromoCode(code, displayId) {
  if (!code) {
    toast("Digite um código", "err");
    return;
  }
  const promo = PROMOS.find((p) => p.code === code);
  if (!promo) {
    toast(`Cupom "${code}" inválido`, "err");
    return;
  }
  if (state.selectedUnit && !promo.units.includes(state.selectedUnit.id)) {
    toast("Este cupom não é válido para a unidade selecionada", "err");
    return;
  }
  state.appliedPromo = promo;
  toast(`"${promo.title}" aplicado!`);
  const el = $(displayId);
  if (el) {
    el.style.display = "flex";
    el.innerHTML = `<i class="fi fi-rr-check"></i> ${promo.title} (${promo.code})`;
  }
  renderCartBody();
}

function goToPayment() {
  if (state.cart.length === 0) {
    toast("Carrinho vazio!", "err");
    return;
  }
  if (!state.user) {
    toast("Faça login para continuar", "err");
    closeCart();
    navigate("auth");
    return;
  }
  closeCart();
  navigate("payment");
}

// Pagamento
function renderPayment() {
  if (state.cart.length === 0) {
    navigate("menu");
    return;
  }
  const subtotal = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
  const discount =
    state.appliedPromo?.type === "percent"
      ? (subtotal * state.appliedPromo.discount) / 100
      : 0;
  const pixOff = state.paymentMethod === "pix" ? subtotal * 0.05 : 0;
  const total = Math.max(0, subtotal - discount - pixOff);
  const pts = Math.floor(total);

  $("pay-order-summary").innerHTML = `
    <div class="order-summary-card">
      <div class="order-summary-hdr">${state.selectedUnit?.name || "Unidade"}</div>
      ${state.cart
        .map(
          (item) => `
        <div class="order-summary-item">
          <span>${item.name}</span>
          <span class="osi-qty">x${item.qty}</span>
          <span class="osi-price">${fmt(item.price * item.qty)}</span>
        </div>`,
        )
        .join("")}
    </div>`;

  $("pay-totals").innerHTML = `
    <div class="tp-row"><span>Subtotal</span><span>${fmt(subtotal)}</span></div>
    ${discount > 0 ? `<div class="tp-row" style="color:var(--c-forest)"><span>Desconto promoção</span><span>-${fmt(discount)}</span></div>` : ""}
    ${state.paymentMethod === "pix" ? `<div class="tp-row" style="color:var(--c-forest)"><span>Desconto PIX (5%)</span><span>-${fmt(pixOff)}</span></div>` : ""}
    <div class="tp-row grand"><span>Total a pagar</span><span>${fmt(total)}</span></div>`;

  $("pts-earn-val").textContent = `${pts} pontos`;
  $("pix-detail").style.display =
    state.paymentMethod === "pix" ? "block" : "none";
}

function selectPayment(method) {
  state.paymentMethod = method;
  document
    .querySelectorAll(".pmethod")
    .forEach((el) => el.classList.remove("selected"));
  $(`pm-${method}`)?.classList.add("selected");
  renderPayment();
}

// Pedido
function placeOrder() {
  if (state.cart.length === 0) {
    toast("Carrinho vazio!", "err");
    return;
  }
  if (!state.user) {
    navigate("auth");
    return;
  }

  const subtotal = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
  const discount =
    state.appliedPromo?.type === "percent"
      ? (subtotal * state.appliedPromo.discount) / 100
      : 0;
  const pixOff = state.paymentMethod === "pix" ? subtotal * 0.05 : 0;
  const total = Math.max(0, subtotal - discount - pixOff);
  const pts = Math.floor(total);

  const orderId = `RN${Date.now()}`;
  const order = {
    id: orderId,
    items: [...state.cart],
    total,
    unit: { ...state.selectedUnit },
    paymentMethod: state.paymentMethod,
    promo: state.appliedPromo,
    status: "confirmado",
    statusHistory: [
      { status: "confirmado", label: "Pedido Confirmado", time: new Date() },
    ],
    timestamp: new Date(),
  };

  state.orders.unshift(order);
  state.currentOrderId = orderId;
  state.user.points = (state.user.points || 0) + pts;
  state.user.orders = (state.user.orders || 0) + 1;
  state.cart = [];
  state.appliedPromo = null;

  // Simula progressão do status
  const progression = [
    { status: "preparando", label: "Em Preparação na Cozinha", delay: 7000 },
    { status: "pronto", label: "Pronto para Entrega", delay: 15000 },
    { status: "entregando", label: "A Caminho do seu endereço", delay: 22000 },
    { status: "entregue", label: "Entregue! Bom apetite!", delay: 32000 },
  ];
  progression.forEach(({ status, label, delay }) => {
    setTimeout(() => {
      const o = state.orders.find((o) => o.id === orderId);
      if (!o) return;
      o.status = status;
      o.statusHistory.push({ status, label, time: new Date() });
      if (state.view === "status") renderStatus();
      toast(`Pedido: ${label}`);
    }, delay);
  });

  updateCartUI();
  navigate("status");
  toast(`Pedido confirmado! +${pts} pontos adicionados`);
}

// Status do pedido
function renderStatus() {
  const sc = $("status-content");
  const order =
    state.orders.find((o) => o.id === state.currentOrderId) || state.orders[0];

  if (!order) {
    sc.innerHTML = `
      <div class="auth-guard">
        <div class="auth-guard-icon"><i class="fi fi-rr-box-alt"></i></div>
        <h3>Nenhum pedido ativo</h3>
        <p>Faça um pedido para acompanhar o status aqui em tempo real.</p>
        <button class="btn btn-primary" onclick="navigate('units')">Fazer Pedido</button>
      </div>`;
    return;
  }

  const currentIdx = STATUS_STEPS.findIndex((s) => s.key === order.status);

  sc.innerHTML = `
    <div class="order-id-box">
      <div class="oid-label">Número do Pedido</div>
      <div class="oid-val">#${order.id.slice(-8)}</div>
      <div class="oid-unit">${order.unit?.name} · ${order.paymentMethod.toUpperCase()}</div>
    </div>
    <div class="status-tracker">
      ${STATUS_STEPS.map((step, i) => {
        const isDone = i < currentIdx;
        const isActive = order.status === step.key;
        const timeEntry = order.statusHistory.find(
          (h) => h.status === step.key,
        );
        const timeStr = timeEntry
          ? timeEntry.time.toLocaleTimeString("pt-BR", {
              hour: "2-digit",
              minute: "2-digit",
            })
          : "";
        return `
          <div class="status-step">
            <div class="ss-icon${isActive ? " active" : isDone ? " done" : ""}">
              <i class="fi ${isDone ? "fi-rr-check" : step.icon}"></i>
            </div>
            <div class="ss-info">
              <h4 style="color:${isActive ? "var(--c-earth)" : isDone ? "var(--c-forest)" : "var(--c-muted)"}">${step.label}</h4>
              <p>${step.desc}</p>
            </div>
            ${timeStr ? `<span class="ss-time">${timeStr}</span>` : ""}
          </div>`;
      }).join("")}
    </div>
    <div class="order-items-card">
      <div class="oi-title"><i class="fi fi-rr-receipt"></i> Itens do Pedido</div>
      ${order.items
        .map(
          (i) => `
        <div class="oi-row">
          <span>${i.name} <span style="color:var(--c-muted)">x${i.qty}</span></span>
          <span style="font-weight:600">${fmt(i.price * i.qty)}</span>
        </div>`,
        )
        .join("")}
      <div class="oi-total">
        <span>Total</span>
        <span style="color:var(--c-earth)">${fmt(order.total)}</span>
      </div>
    </div>
    <button class="btn btn-outline btn-block" onclick="navigate('units')">Fazer Novo Pedido</button>
    <button class="btn btn-ghost btn-block mt-8 btn-muted" onclick="navigate('profile')" style="margin-top:8px">
      Ver histórico de pedidos
    </button>`;
}

// Fidelidade
function renderLoyalty() {
  const lc = $("loyalty-content");
  if (!state.user) {
    lc.innerHTML = `
      <div class="auth-guard">
        <div class="auth-guard-icon"><i class="fi fi-rr-star"></i></div>
        <h3>Programa Fidelidade</h3>
        <p>Faça login para acompanhar seus pontos, nível e recompensas exclusivas.</p>
        <button class="btn btn-primary" onclick="navigate('auth')">Entrar / Cadastrar</button>
      </div>
      <div style="padding:0 16px 16px">
        <h3 class="loyalty-section-title" style="margin-top:24px">Nossos Níveis</h3>
        <div class="tiers-grid">${renderTierCards(-1)}</div>
      </div>`;
    return;
  }

  const pts = state.user.points || 0;
  const tier = getTier(pts);
  const tierIdx = TIERS.indexOf(tier);
  const nextTier = TIERS[tierIdx + 1];
  const progress = nextTier
    ? Math.min(100, ((pts - tier.min) / (nextTier.min - tier.min)) * 100)
    : 100;

  const earnRows = [
    { icon: "fi-rr-plate", text: "1 ponto por cada R$ 1,00 gasto em pedidos" },
    { icon: "fi-rr-mobile", text: "50 pontos ao completar o cadastro" },
    { icon: "fi-rr-star", text: "20 pontos por cada avaliação de pedido" },
    {
      icon: "fi-rr-birthday-cake",
      text: "100 pontos extras no seu aniversário",
    },
    { icon: "fi-rr-users", text: "150 pontos por indicação confirmada" },
  ];

  lc.innerHTML = `
    <div class="loyalty-hdr-card" style="background:linear-gradient(135deg,${tier.color},${tier.color}cc)">
      <div class="loyalty-tier-name"><i class="fi ${tier.icon}"></i> Nível ${tier.name}</div>
      <div class="loyalty-pts">${pts.toLocaleString("pt-BR")}</div>
      <div class="loyalty-pts-lbl">Pontos acumulados</div>
      ${
        nextTier
          ? `
        <div class="tier-progress"><div class="tier-progress-bar" style="width:${progress}%"></div></div>
        <div class="tier-progress-labels">
          <span>${pts} pts</span>
          <span>${nextTier.min - pts} pts para <i class="fi ${nextTier.icon}" style="font-size:11px"></i> ${nextTier.name}</span>
        </div>`
          : `<p style="margin-top:12px;font-size:13px;opacity:.9">Você está no nível máximo!</p>`
      }
    </div>

    <h3 class="loyalty-section-title">Seus Benefícios Atuais</h3>
    <div class="how-earn">
      ${tier.perks
        .map(
          (p) => `
        <div class="earn-row">
          <i class="fi fi-rr-check earn-icon" style="color:var(--c-forest)"></i>
          <span>${p}</span>
        </div>`,
        )
        .join("")}
    </div>

    <h3 class="loyalty-section-title">Todos os Níveis</h3>
    <div class="tiers-grid">${renderTierCards(tierIdx)}</div>

    <h3 class="loyalty-section-title">Como ganhar pontos?</h3>
    <div class="how-earn">
      ${earnRows
        .map(
          (e) => `
        <div class="earn-row">
          <i class="fi ${e.icon}"></i>
          <span>${e.text}</span>
        </div>`,
        )
        .join("")}
    </div>`;
}

function renderTierCards(currentIdx) {
  return TIERS.map(
    (t, i) => `
    <div class="tier-card${i === currentIdx ? " current" : ""}" style="${i === currentIdx ? `border-color:${t.color}` : ""}">
      <div class="tier-badge" style="background:${t.bg}">
        <i class="fi ${t.icon}" style="color:${t.color}"></i>
      </div>
      <div class="tier-info">
        <h3 style="color:${t.color}">${t.name}</h3>
        <div class="tier-range">${t.max === Infinity ? `Acima de ${t.min.toLocaleString("pt-BR")} pts` : `${t.min.toLocaleString("pt-BR")} – ${t.max.toLocaleString("pt-BR")} pts`}</div>
        <ul class="tier-perks">
          ${t.perks.map((p) => `<li><i class="fi fi-rr-check"></i> ${p}</li>`).join("")}
        </ul>
        ${i === currentIdx ? `<div class="tier-current-badge" style="color:${t.color}"><i class="fi fi-rr-map-marker"></i> Seu nível atual</div>` : ""}
      </div>
    </div>`,
  ).join("");
}

// Perfil
function renderProfile() {
  const pc = $("profile-content");
  if (!state.user) {
    pc.innerHTML = `
      <div class="auth-guard">
        <div class="auth-guard-icon"><i class="fi fi-rr-user"></i></div>
        <h3>Faça login para acessar seu perfil</h3>
        <p>Gerencie pedidos, pontos de fidelidade e preferências de privacidade.</p>
        <button class="btn btn-primary" onclick="navigate('auth')">Entrar / Cadastrar</button>
      </div>`;
    return;
  }

  const u = state.user;
  const tier = getTier(u.points || 0);

  const settingsItems = [
    {
      icon: "fi-rr-star",
      title: "Programa Fidelidade",
      sub: `${u.points || 0} pontos · Nível ${tier.name}`,
      action: "navigate('loyalty')",
      color: "",
    },
    {
      icon: "fi-rr-map-marker",
      title: "Meus Endereços",
      sub: "Gerencie endereços de entrega",
      action: "toast('Endereços: em breve')",
      color: "",
    },
    {
      icon: "fi-rr-shield",
      title: "Privacidade e LGPD",
      sub: "Seus dados, consentimentos e direitos",
      action: "showPrivacySettings()",
      color: "",
    },
    {
      icon: "fi-rr-bell",
      title: "Notificações",
      sub: "E-mail e push configurados",
      action: "toast('Notificações: em breve')",
      color: "",
    },
    {
      icon: "fi-rr-sign-out-alt",
      title: "Sair da conta",
      sub: "Encerrar sessão atual",
      action: "doLogout()",
      color: "var(--c-error)",
    },
  ];

  pc.innerHTML = `
    <div class="profile-hdr">
      <div class="profile-avatar">${getInitials(u.name)}</div>
      <div class="profile-name">${u.name}</div>
      <div class="profile-email">${u.email}</div>
      <div class="profile-stats">
        <div class="profile-stat"><span class="ps-val">${u.points || 0}</span><span class="ps-label">Pontos</span></div>
        <div class="profile-stat"><span class="ps-val">${u.orders || 0}</span><span class="ps-label">Pedidos</span></div>
        <div class="profile-stat"><span class="ps-val">${tier.name}</span><span class="ps-label">Nível</span></div>
      </div>
    </div>

    <h3 class="profile-section-title">Histórico de Pedidos</h3>
    <div class="orders-list">
      ${
        state.orders.length === 0
          ? `<div class="empty-orders">
             <i class="fi fi-rr-plate" style="font-size:36px;color:var(--c-border);display:block;margin-bottom:8px"></i>
             <p>Nenhum pedido realizado ainda.</p>
             <button class="btn btn-primary btn-sm mt-8" onclick="navigate('units')">Fazer primeiro pedido</button>
           </div>`
          : state.orders
              .map(
                (o) => `
            <div class="order-hist-card">
              <div class="ohc-hdr">
                <span class="ohc-id">#${o.id.slice(-8)}</span>
                <span class="ohc-date">${o.timestamp.toLocaleDateString("pt-BR")}</span>
              </div>
              <div class="ohc-unit">${o.unit?.name || "—"}</div>
              <div class="ohc-items">${o.items.map((i) => `${i.name} x${i.qty}`).join(", ")}</div>
              <div class="ohc-total">${fmt(o.total)}</div>
              <span class="status-pill sp-${o.status}">${o.statusHistory.at(-1)?.label || o.status}</span>
            </div>`,
              )
              .join("")
      }
    </div>

    <h3 class="profile-section-title">Configurações</h3>
    <div class="settings-card">
      ${settingsItems
        .map(
          (s) => `
        <div class="settings-item" onclick="${s.action}">
          <div class="si-icon"><i class="fi ${s.icon}" style="${s.color ? `color:${s.color}` : "color:var(--c-clay)"}"></i></div>
          <div class="si-info">
            <h4 style="${s.color ? `color:${s.color}` : ""}">${s.title}</h4>
            <p>${s.sub}</p>
          </div>
          <div class="si-arrow"><i class="fi fi-rr-angle-right"></i></div>
        </div>`,
        )
        .join("")}
    </div>

    <div class="profile-footer-note">
      <p>Seus dados são protegidos conforme a <strong>LGPD (Lei 13.709/2018)</strong>.</p>
      <p><a href="#" onclick="showPrivacySettings()">Ver Política de Privacidade completa</a></p>
    </div>`;
}

function showPrivacySettings() {
  alert(
    "LGPD — Seus Direitos:\n\n" +
      "Acesso: solicite cópia dos seus dados\n" +
      "Correção: atualize suas informações pelo perfil\n" +
      "Exclusão: envie para privacidade@raizesnordeste.com.br\n" +
      "Portabilidade: solicite exportação dos seus dados\n" +
      "Revogação: cancele consentimentos de marketing a qualquer momento\n\n" +
      "Base legal: Art. 7, II (contrato) e Art. 7, IX (consentimento) da LGPD",
  );
}

// Auth
function switchAuthTab(tab) {
  $("tab-login").classList.toggle("active", tab === "login");
  $("tab-register").classList.toggle("active", tab === "register");
  $("panel-login").classList.toggle("active", tab === "login");
  $("panel-register").classList.toggle("active", tab === "register");
}

function togglePass(inputId, btn) {
  const inp = $(inputId);
  const show = inp.type === "password";
  inp.type = show ? "text" : "password";
  btn.innerHTML = `<i class="fi ${show ? "fi-rr-eye-crossed" : "fi-rr-eye"}"></i>`;
}

function doLogin() {
  const email = $("login-email").value.trim();
  const pass = $("login-pass").value;
  if (!email || !pass) {
    toast("Preencha e-mail e senha", "err");
    return;
  }
  if (!email.includes("@")) {
    toast("E-mail inválido", "err");
    return;
  }
  state.user = {
    name: "João da Silva",
    email,
    points: 1240,
    orders: 3,
    joined: "2024-03-15",
  };
  toast(`Bem-vindo de volta, ${state.user.name.split(" ")[0]}!`);
  navigate("home");
}

function doRegister() {
  const name = $("reg-name").value.trim();
  const email = $("reg-email").value.trim();
  const pass = $("reg-pass").value;
  const pass2 = $("reg-pass2").value;
  const lgpd = $("reg-lgpd").checked;

  if (!name || !email || !pass) {
    toast("Preencha todos os campos obrigatórios", "err");
    return;
  }
  if (!lgpd) {
    toast("Aceite os termos de privacidade para continuar", "err");
    return;
  }
  if (pass.length < 8) {
    toast("Senha deve ter pelo menos 8 caracteres", "err");
    return;
  }
  if (pass !== pass2) {
    toast("As senhas não coincidem", "err");
    return;
  }

  state.user = {
    name,
    email,
    points: 50,
    orders: 0,
    joined: new Date().toISOString().slice(0, 10),
  };
  toast(`Conta criada! Você ganhou 50 pontos de boas-vindas!`);
  navigate("home");
}

function doLogout() {
  state.user = null;
  state.cart = [];
  updateCartUI();
  navigate("home");
  toast("Até logo!");
}

// Iniciar
window.addEventListener("DOMContentLoaded", () => {
  if (state.lgpdConsented) $("lgpd-overlay").classList.add("hidden");
  navigate("home");
});
