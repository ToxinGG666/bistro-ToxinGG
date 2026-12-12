/* ==========================================================================
   L'Île de Brume 霧嶼餐酒館 — Shared Interactive Logic
   ========================================================================== */

/**
 * 餐廳對外聯絡設定（部署前請替換為您的真實資料）
 * lineOfficialId: 請填入您的 LINE 官方帳號 ID（包含 @，例如 '@liledebrume'）
 */
const RESTAURANT_CONFIG = {
  brandName: "霧嶼餐酒館 L'Île de Brume",
  lineOfficialId: '@liledebrume',
  phone: '02-8900-1742',
  address: '汐霧鎮 · 潮汐港區舊燈塔石階 17 號',
};

/**
 * 完整單點菜單資料（可於此處直接增減菜色與價格）
 */
const MENU_ITEMS = [
  // Entrées 開胃前菜
  {
    id: 'entree-1',
    category: 'entrees',
    categoryLabel: '開胃前菜 Entrées',
    name: '炭烤無花果與煙燻布拉塔起司',
    en: 'Charred Fig & Smoked Burrata',
    price: 420,
    desc: '直火微炙新鮮黑無花果，搭配蘋果木煙燻布拉塔、十年陳釀巴薩米克醋與烘烤開心果碎。',
    pairing: '建議佐酒：Loire Valley Sauvignon Blanc',
    chefPick: true,
    vegetarian: true,
    glutenFree: true,
    allergens: ['乳製品', '堅果'],
  },
  {
    id: 'entree-2',
    category: 'entrees',
    categoryLabel: '開胃前菜 Entrées',
    name: '潮汐生醃白魽魚佐柚子橄欖油',
    en: 'Harbour Amberjack Crudo & Yuzu Oil',
    price: 480,
    desc: '當日港邊現流白魽薄切，佐鹽之花、冷壓柚子橄欖油、醃漬海蘆筍與脆炸酸豆。',
    pairing: '建議佐酒：Champagne Blanc de Blancs',
    chefPick: true,
    vegetarian: false,
    glutenFree: true,
    allergens: ['魚類'],
  },
  {
    id: 'entree-3',
    category: 'entrees',
    categoryLabel: '開胃前菜 Entrées',
    name: '干邑焦化洋蔥法式清湯',
    en: 'Cognac Roasted Onion Consommé',
    price: 340,
    desc: '慢炒六小時的焦糖紫洋蔥注入白蘭地與牛骨清湯，覆上 Gruyère 酥烤起司脆餅。',
    pairing: '建議佐酒：Amontillado Sherry',
    chefPick: false,
    vegetarian: false,
    glutenFree: false,
    allergens: ['乳製品', '麩質', '含微量酒精'],
  },
  {
    id: 'entree-4',
    category: 'entrees',
    categoryLabel: '開胃前菜 Entrées',
    name: '油封蒜香野菇與松露塔丁',
    en: 'Confit Wild Mushrooms & Truffle Tartine',
    price: 380,
    desc: '天然酵母酸種麵包炭烤至酥脆，鋪滿百里香油封舞菇與牛肝菌，點綴黑松露醬。',
    pairing: '建議佐酒：Jura Chardonnay',
    chefPick: false,
    vegetarian: true,
    glutenFree: false,
    allergens: ['麩質'],
  },

  // Pâtes 手作麵點
  {
    id: 'pasta-1',
    category: 'pastas',
    categoryLabel: '手作麵點 Pâtes',
    name: '手桿細扁麵佐冬季黑松露與發酵奶油',
    en: 'Handmade Tagliolini with Black Truffle',
    price: 680,
    desc: '每日清晨以放牧蛋黃與杜蘭小麥粉手揉切絲，裹上艾許發酵奶油乳化醬汁、36 個月帕瑪森雪花與現刨黑松露。',
    pairing: '建議佐酒：Barbaresco Nebbiolo',
    chefPick: true,
    vegetarian: true,
    glutenFree: false,
    allergens: ['麩質', '蛋類', '乳製品'],
  },
  {
    id: 'pasta-2',
    category: 'pastas',
    categoryLabel: '手作麵點 Pâtes',
    name: '焦糖海膽與炭烤甜蝦鳥巢麵',
    en: 'Sea Urchin & Grilled Prawn Tagliatelle',
    price: 760,
    desc: '手工寬麵拌入馬糞海膽奶油醬與龍蝦高湯濃縮汁，搭配炭烤赤蝦與檸檬百里香碎。',
    pairing: '建議佐酒：Etna Bianco Superiore',
    chefPick: true,
    vegetarian: false,
    glutenFree: false,
    allergens: ['麩質', '蛋類', '甲殼類', '乳製品'],
  },
  {
    id: 'pasta-3',
    category: 'pastas',
    categoryLabel: '手作麵點 Pâtes',
    name: '慢燉油封鴨腿瑞可塔義大利餃',
    en: 'Duck Confit & Ricotta Agnolotti',
    price: 640,
    desc: '薄透麵皮包裹手撕油封鴨腿與瑞可塔起司，佐鼠尾草焦化奶油與烤核桃碎。',
    pairing: '建議佐酒：Bourgogne Pinot Noir',
    chefPick: false,
    vegetarian: false,
    glutenFree: false,
    allergens: ['麩質', '蛋類', '乳製品', '堅果'],
  },

  // Plats 炭火主菜
  {
    id: 'main-1',
    category: 'mains',
    categoryLabel: '炭火主菜 Plats',
    name: '脆皮熟成胭脂鴨胸佐黑莓紅酒醬汁',
    en: 'Dry-Aged Duck Breast & Blackberry Jus',
    price: 1180,
    desc: '乾式熟成十四日鴨胸以鐵鍋慢煎至表皮酥脆、內裡五分熟粉嫩，搭配黑莓雪莉酒濃縮醬、烤無花果與炭燒迷你胡蘿蔔。',
    pairing: '建議佐酒：Côte-Rôtie Syrah',
    chefPick: true,
    vegetarian: false,
    glutenFree: true,
    allergens: ['含微量酒精'],
  },
  {
    id: 'main-2',
    category: 'mains',
    categoryLabel: '炭火主菜 Plats',
    name: '龍眼木直火和牛肋眼心 8oz',
    en: 'Wood-Fired Wagyu Ribeye Cap',
    price: 1680,
    desc: '精選 M9 和牛上蓋肉於磚砌窯火炭烤，靜置鎖住肉汁，佐骨髓紅酒醬、煙燻海鹽與烤大蒜。',
    pairing: '建議佐酒：Pauillac Cabernet Blend',
    chefPick: true,
    vegetarian: false,
    glutenFree: true,
    allergens: ['乳製品', '含微量酒精'],
  },
  {
    id: 'main-3',
    category: 'mains',
    categoryLabel: '炭火主菜 Plats',
    name: '紙包炭烤海鱸魚佐番紅花茴香湯',
    en: 'En Papillote Sea Bass & Saffron Fumet',
    price: 980,
    desc: '野生海鱸魚搭配茴香頭、馬鈴薯薄片與番紅花白酒魚湯封烤，上桌掀封釋放海洋與香草芬芳。',
    pairing: '建議佐酒：Chablis Premier Cru',
    chefPick: false,
    vegetarian: false,
    glutenFree: true,
    allergens: ['魚類', '含微量酒精'],
  },
  {
    id: 'main-4',
    category: 'mains',
    categoryLabel: '炭火主菜 Plats',
    name: '炭燒焦化白花椰菜排佐黑蒜鷹嘴豆泥',
    en: 'Charred Cauliflower Steak & Black Garlic',
    price: 690,
    desc: '整顆白花椰菜厚切以橄欖油與孜然炭烤至邊緣焦香，襯以綿密黑蒜鷹嘴豆泥與烤杏仁片。',
    pairing: '建議佐酒：Alsace Pinot Gris',
    chefPick: false,
    vegetarian: true,
    glutenFree: true,
    allergens: ['堅果'],
  },

  // Desserts 手工甜點
  {
    id: 'dessert-1',
    category: 'desserts',
    categoryLabel: '手工甜點 Desserts',
    name: '炙燒無花果塔佐煙燻香草義式冰淇淋',
    en: 'Burnt Fig Tartlet & Smoked Vanilla Gelato',
    price: 360,
    desc: '酥香杏仁塔皮填入焦糖馬斯卡彭，佐微炙鮮無花果、煙燻馬達加斯加香草冰淇淋與金箔榛果碎。',
    pairing: '建議佐酒：Sauternes Premier Cru',
    chefPick: true,
    vegetarian: true,
    glutenFree: false,
    allergens: ['麩質', '蛋類', '乳製品', '堅果'],
  },
  {
    id: 'dessert-2',
    category: 'desserts',
    categoryLabel: '手工甜點 Desserts',
    name: '霧嶼海鹽黑巧克力甘納許',
    en: 'Misty Sea-Salt Dark Chocolate Ganache',
    price: 320,
    desc: '72% 法芙娜黑巧克力製成絲滑生巧口感，淋上特級初榨橄欖油、潮汐鹽之花與現磨黑胡椒。',
    pairing: '建議佐酒：10-Year Tawny Port',
    chefPick: false,
    vegetarian: true,
    glutenFree: true,
    allergens: ['乳製品'],
  },

  // Vins & Cocktails 佐餐酒飲
  {
    id: 'drink-1',
    category: 'drinks',
    categoryLabel: '佐餐酒飲 Vins & Cocktails',
    name: '暮色琴酒酸酒（微燻迷迭香）',
    en: 'Twilight Rosemary Gin Sour',
    price: 380,
    desc: '小批次植物琴酒搭配新鮮葡萄柚、蜂蜜、現壓檸檬汁與燃燒迷迭香煙燻香氣。',
    pairing: '餐前開胃 / 適合搭配前菜',
    chefPick: true,
    vegetarian: true,
    glutenFree: true,
    allergens: ['含酒精'],
  },
  {
    id: 'drink-2',
    category: 'drinks',
    categoryLabel: '佐餐酒飲 Vins & Cocktails',
    name: '勃艮第黑皮諾單杯精選',
    en: 'Bourgogne Pinot Noir (By the Glass)',
    price: 460,
    desc: '紅櫻桃、野莓與淡淡森林濕土氣息，單寧細緻絲滑，與炭烤鴨胸與野菇料理極為契合。',
    pairing: '150ml 單杯 / 亦提供整瓶藏酒',
    chefPick: false,
    vegetarian: true,
    glutenFree: true,
    allergens: ['含酒精'],
  },
  {
    id: 'drink-3',
    category: 'drinks',
    categoryLabel: '佐餐酒飲 Vins & Cocktails',
    name: '白桃烏龍無酒精氣泡發酵茶',
    en: 'White Peach Oolong Kombucha (Zero-Proof)',
    price: 260,
    desc: '低溫冷萃炭焙烏龍茶與白桃果泥二次發酵，氣泡細膩、尾韻帶柔和茶香與微酸果韻。',
    pairing: '無酒精餐搭首選',
    chefPick: false,
    vegetarian: true,
    glutenFree: true,
    allergens: [],
  },
];

/* --------------------------------------------------------------------------
   Navigation & Header Effects
   -------------------------------------------------------------------------- */
function initNavigation() {
  const header = document.querySelector('.site-header');
  const toggleBtn = document.querySelector('.nav-toggle');
  const mobileNav = document.querySelector('.mobile-nav');

  if (header) {
    const onScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  if (toggleBtn && mobileNav) {
    toggleBtn.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('is-open');
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('is-open');
        toggleBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }
}

/* --------------------------------------------------------------------------
   Scroll Reveal Animations
   -------------------------------------------------------------------------- */
function initReveal() {
  const elements = document.querySelectorAll('[data-reveal]');
  if (!elements.length) return;

  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-revealed'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   Toast Feedback
   -------------------------------------------------------------------------- */
function showToast(message) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 2600);
}

/* --------------------------------------------------------------------------
   Menu Page: Category & Dietary/Allergen Filtering
   -------------------------------------------------------------------------- */
function initMenuPage() {
  const menuContainer = document.getElementById('menu-list');
  if (!menuContainer) return;

  const state = {
    category: 'all',
    filters: new Set(),
  };

  const tabs = document.querySelectorAll('[data-category]');
  const filterChips = document.querySelectorAll('[data-diet-filter]');

  const matchesFilters = (item) => {
    if (state.category !== 'all' && item.category !== state.category) {
      return false;
    }
    if (state.filters.has('chef') && !item.chefPick) return false;
    if (state.filters.has('veg') && !item.vegetarian) return false;
    if (state.filters.has('gf') && !item.glutenFree) return false;
    if (state.filters.has('no-nuts') && item.allergens.includes('堅果')) return false;
    if (state.filters.has('no-shellfish') && item.allergens.includes('甲殼類')) return false;
    return true;
  };

  const renderMenu = () => {
    const filtered = MENU_ITEMS.filter(matchesFilters);

    if (!filtered.length) {
      menuContainer.innerHTML = `
        <div class="menu-empty">
          <p>目前篩選條件下沒有符合的菜色，試著放寬過敏原或分類條件吧。</p>
        </div>
      `;
      return;
    }

    menuContainer.innerHTML = filtered
      .map((item) => {
        const badges = [];
        if (item.chefPick) badges.push('<span class="tag tag--chef">主廚推薦</span>');
        if (item.vegetarian) badges.push('<span class="tag tag--veg">奶蛋素可</span>');
        if (item.glutenFree) badges.push('<span class="tag tag--gf">無麩質</span>');
        item.allergens.forEach((allergen) => {
          badges.push(`<span class="tag tag--allergen">含${allergen}</span>`);
        });

        return `
          <article class="menu-item">
            <div>
              <div class="menu-item__top">
                <div>
                  <h3 class="menu-item__name">${item.name}</h3>
                  <span class="menu-item__en">${item.en}</span>
                </div>
                <span class="price">NT$ ${item.price.toLocaleString()}</span>
              </div>
              <p class="menu-item__desc">${item.desc}</p>
            </div>
            <div>
              <div class="tag-list">${badges.join('')}</div>
              <p class="menu-item__pairing">${item.pairing}</p>
            </div>
          </article>
        `;
      })
      .join('');
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => t.classList.remove('is-active'));
      tab.classList.add('is-active');
      state.category = tab.dataset.category;
      renderMenu();
    });
  });

  filterChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const key = chip.dataset.dietFilter;
      if (state.filters.has(key)) {
        state.filters.delete(key);
        chip.classList.remove('is-active');
      } else {
        state.filters.add(key);
        chip.classList.add('is-active');
      }
      renderMenu();
    });
  });

  renderMenu();
}

/* --------------------------------------------------------------------------
   Story Page: Space & Craft Gallery Lightbox
   -------------------------------------------------------------------------- */
function initLightbox() {
  const lightbox = document.getElementById('gallery-lightbox');
  const triggers = document.querySelectorAll('[data-lightbox-img]');
  if (!lightbox || !triggers.length) return;

  const imgEl = lightbox.querySelector('.lightbox__img');
  const titleEl = lightbox.querySelector('.lightbox__title');
  const descEl = lightbox.querySelector('.lightbox__desc');
  const closeBtn = lightbox.querySelector('.lightbox__close');

  const close = () => {
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
  };

  triggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      imgEl.src = btn.dataset.lightboxImg;
      imgEl.alt = btn.dataset.lightboxTitle || '';
      titleEl.textContent = btn.dataset.lightboxTitle || '';
      descEl.textContent = btn.dataset.lightboxDesc || '';
      lightbox.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', close);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('is-open')) {
      close();
    }
  });
}

/* --------------------------------------------------------------------------
   Reserve Page: Reservation Summary & LINE Pre-filled Message
   -------------------------------------------------------------------------- */
function initReservationForm() {
  const form = document.getElementById('reservation-form');
  if (!form) return;

  const dateInput = document.getElementById('res-date');
  if (dateInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    const minDate = `${yyyy}-${mm}-${dd}`;
    dateInput.min = minDate;
    if (!dateInput.value) dateInput.value = minDate;
  }

  const resultBox = document.getElementById('reservation-result');
  const previewEl = document.getElementById('reservation-preview');
  const lineLink = document.getElementById('line-send-link');
  const copyBtn = document.getElementById('copy-reservation-btn');

  let latestSummary = '';

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('res-name').value.trim();
    const phone = document.getElementById('res-phone').value.trim();
    const date = document.getElementById('res-date').value;
    const time = document.getElementById('res-time').value;
    const guests = document.getElementById('res-guests').value;
    const seating = document.getElementById('res-seating').value;
    const notes = document.getElementById('res-notes').value.trim();

    const specials = Array.from(
      form.querySelectorAll('input[name="specials"]:checked')
    ).map((el) => el.value);

    if (!name || !phone || !date) {
      showToast('請填寫姓名、電話與預約日期');
      return;
    }

    latestSummary = [
      `【${RESTAURANT_CONFIG.brandName} 訂位申請】`,
      `貴賓姓名：${name}`,
      `聯絡電話：${phone}`,
      `預約日期：${date}`,
      `用餐時段：${time}`,
      `用餐人數：${guests}`,
      `座位偏好：${seating}`,
      `特別需求：${specials.length ? specials.join('、') : '無特別標註'}`,
      `補充備註：${notes || '無'}`,
      '— 請為我確認是否有席次，謝謝！',
    ].join('\n');

    previewEl.textContent = latestSummary;

    const encodedMsg = encodeURIComponent(latestSummary);
    const cleanLineId = RESTAURANT_CONFIG.lineOfficialId.trim();
    lineLink.href = `https://line.me/R/oaMessage/${cleanLineId}/?${encodedMsg}`;

    resultBox.classList.add('is-visible');
    resultBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    showToast('已產生訂位摘要，請點擊開啟 LINE 傳送');
  });

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      if (!latestSummary) return;
      try {
        await navigator.clipboard.writeText(latestSummary);
        showToast('訂位內容已複製到剪貼簿');
      } catch {
        showToast('請手動選取上方預約文字進行複製');
      }
    });
  }
}

/* --------------------------------------------------------------------------
   Boot
   -------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initReveal();
  initMenuPage();
  initLightbox();
  initReservationForm();
});
