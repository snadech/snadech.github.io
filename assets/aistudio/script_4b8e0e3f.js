// =========================================================
// WHATSAPP-NUMMER HIER EINTRAGEN (ohne +, z.B. 213550123456)
// =========================================================
const siteLoader = document.getElementById('site-loader');
if (siteLoader) {
  document.body.classList.add('site-loading');
  window.setTimeout(() => {
    siteLoader.classList.add('is-hidden');
    document.body.classList.remove('site-loading');
    window.setTimeout(() => siteLoader.remove(), 500);
  }, 3000);
}

const WHATSAPP_NUMBER = '213541641102';

let currentLang = 'fr';
let currentCategory = 'frites';

const bannerRotator = document.getElementById('banner-rotator');
if (bannerRotator) {
  const slides = [...bannerRotator.querySelectorAll('.banner-frame')];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let activeSlide = 0;
  let autoplayTimer;

  const showSlide = (index) => {
    activeSlide = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      const isActive = slideIndex === activeSlide;
      slide.classList.toggle('is-active', isActive);
      slide.setAttribute('aria-hidden', String(!isActive));
    });
  };

  const stopAutoplay = () => window.clearInterval(autoplayTimer);
  const startAutoplay = () => {
    stopAutoplay();
    if (reducedMotion || document.hidden || slides.length < 2) return;
    autoplayTimer = window.setInterval(() => showSlide(activeSlide + 1), 5000);
  };

  startAutoplay();
  document.addEventListener('visibilitychange', startAutoplay);
}

// =========================================================
// 1. ZWEISPRACHIGES WÖRTERBUCH (FR / AR)
// =========================================================
const I18N = {
  fr: {
    currency: 'da',
    brandSub: 'Snadech',
    navHome: 'Accueil',
    navPhotos: 'Photos',
    navBuild: 'Composer',
    navMenu: 'La Carte',
    navContact: 'Contact',
    contactEyebrow: '● Adresse',
    contactTitle: 'Nous trouver',
    contactAddress: 'Numéro C2G, Zone Nord, cité 274 logements, rez-de-chaussée, bloc/aile, Sidi Bel Abbès 22000, Algérie',
    contactPhoneLabel: 'Téléphone / WhatsApp',
    contactDirections: 'Ouvrir dans Google Maps',
    cartBtn: 'Panier',
    heroSlogan: '🔥 صنادش بنّة خرافية وقرمشة خيالية',
    heroTitle1: 'CROUSTILLANCE',
    heroTitle2: 'UNIQUE & FONDANTE.',
    heroDesc: "Des sandwichs savoureux grillés à la perfection, découpés en 4 quarts dorés aux graines de sésame et nigelle, garnis de frites croustillantes et d'un fromage fondant irrésistible.",
    heroCta1: 'Composer mon Sandwich →',
    heroCta2: 'Voir toute la Carte',
    spec1: 'Omelette dès',
    spec2: 'Sandwich Frites',
    spec3: 'Suppléments',
    bestSeller: 'BEST SELLER',
    heroCardTitle: 'Sandwich Mix',
    galEyebrow: '● En Images // بنّة وقرمشة',
    galTitle: 'Nos Créations en Direct',
    gal1Title: 'Le Cheese Pull Signature',
    gal1Desc: 'Fromage fondant généreux à chaque quart soulevé.',
    gal2Title: 'Garniture Généreuse',
    gal2Desc: 'Poulet, Viande Hachée, Kebda ou Merguez avec frites.',
    gal3Title: 'Assiettes 1, 2 & 3 Viandes',
    gal3Desc: 'Grillades servies avec frites dorées, salade & sauces.',
    p1Num: '01 / PAIN GRILLÉ SIGNÉ',
    p1Title: 'Galette Quadrillée Sésame & Nigelle',
    p1Desc: 'Pressée sur grill brûlant pour obtenir ce motif quadrillé iconique et une croûte ultra-croustillante.',
    p2Num: '02 / LE CHEESE PULL',
    p2Title: 'Cœur Fromage Étirable',
    p2Desc: 'Un mélange fondant généreux sublimé par nos suppléments Gouda ou Camembert.',
    p3Num: '03 / GARNITURE & FRITES',
    p3Title: 'Viandes Grillées + Frites Dorées',
    p3Desc: "Poulet, Kebda, Viande Hachée, Merguez ou Mix — avec frites chaudes à l'intérieur.",
    cfgEyebrow: '● Sur-Mesure Snadech',
    cfgTitle: 'Composez Votre Sandwich',
    cfgSub: 'Votre Base & Suppléments',
    lblBase: 'Base Sandwich',
    lblBaseNote: 'Avec Frites ou Omelette',
    lblSupp: 'Suppléments',
    sumEyebrow: '● Récapitulatif Live',
    sumDesc: 'Pain rond grillé aux graines, frites dorées & fromage fondant.',
    sumOriginal: 'Recette Originale',
    sumTotal: 'Total Sandwich',
    addCustomBtn: 'Ajouter au Panier',
    menuEyebrow: '● La Carte Complète Snadech',
    menuTitle: 'Nos Spécialités',
    tabFrites: 'Sandwich avec Frites',
    tabOmelette: 'Sandwich Omelette',
    tabPlats: 'Nos Plats',
    addBtn: '+ Ajouter',
    footerTag: 'Des sandwichs savoureux avec une croustillance unique !',
    footerRight: '@snadech • Commande directe via WhatsApp',
    drawerTitle: 'Votre Commande',
    emptyCart: 'Votre panier est vide. Composez votre sandwich Snadech !',
    phName: 'Votre Nom',
    phPhone: 'Téléphone (05/06/07...)',
    phAddr: 'Quartier / Adresse',
    modes: ['À emporter (Sur place)', 'Livraison à domicile'],
    drawerTotal: 'Total',
    waBtn: 'Commander sur WhatsApp',
    emptyToast: 'Votre panier est vide !',
    selectedSingle: '1 sélectionné',
    selectedMulti: 'sélectionnés'
  },
  ar: {
    currency: 'دج',
    brandSub: 'صنادش',
    navHome: 'الرئيسية',
    navPhotos: 'الصور',
    navBuild: 'ركّب ساندويشك',
    navMenu: 'القائمة',
    navContact: 'اتصل بنا',
    contactEyebrow: '● العنوان',
    contactTitle: 'موقعنا',
    contactAddress: 'الرقم C2G، المنطقة الشمالية، حي 274 مسكن، الطابق الأرضي، بلوك/جناح، سيدي بلعباس 22000، الجزائر',
    contactPhoneLabel: 'الهاتف / واتساب',
    contactDirections: 'افتح في خرائط Google',
    cartBtn: 'السلة',
    heroSlogan: '🔥 صنادش بنّة خرافية وقرمشة خيالية',
    heroTitle1: 'قرمشة خرافية',
    heroTitle2: 'وجبن يذوب.',
    heroDesc: 'ساندويشات لذيذة مشوية بإتقان، مقطّعة إلى 4 أرباع ذهبية بالسمسم والسانوج، محشوة بالبطاطا المقرمشة والجبن السائح الذي لا يقاوم.',
    heroCta1: 'ركّب ساندويشك الآن ←',
    heroCta2: 'تصفح القائمة كاملة',
    spec1: 'أومليت ابتداءً من',
    spec2: 'ساندويش بالبطاطا',
    spec3: 'إضافات متنوعة',
    bestSeller: 'الأكثر طلباً',
    heroCardTitle: 'ساندويش ميكس',
    galEyebrow: '● بالصور // بنّة وقرمشة',
    galTitle: 'إبداعاتنا مباشرة من المطبخ',
    gal1Title: 'مطّة الجبن السائح',
    gal1Desc: 'جبن غني وسائح في كل قطعة ترفعها.',
    gal2Title: 'حشوة غنية ومشبعة',
    gal2Desc: 'دجاج، لحم مفروم، كبدة أو مرقاز مع البطاطا.',
    gal3Title: 'أطباق 1، 2 و3 لحوم',
    gal3Desc: 'مشويات تقدم مع البطاطا الذهبية، السلطة والصلصات.',
    p1Num: '01 / خبز مشوي خاص',
    p1Title: 'خبز محمّص بالسمسم والسانوج',
    p1Desc: 'يُضغط على الشواية الساخنة للحصول على قرمشة ذهبية لا مثيل لها.',
    p2Num: '02 / قلب من الجبن',
    p2Title: 'جبن غني قابل للمطّ',
    p2Desc: 'خلطة أجبان سائحة تزداد روعة مع إضافات الغودا أو الكامومبير.',
    p3Num: '03 / اللحوم والبطاطا',
    p3Title: 'لحوم مشوية + بطاطا ذهبية',
    p3Desc: 'دجاج، كبدة، لحم مفروم، مرقاز أو ميكس — مع البطاطا الساخنة بالداخل.',
    cfgEyebrow: '● حضّر طلبك بنفسك',
    cfgTitle: 'ركّب ساندويشك على ذوقك',
    cfgSub: 'اختيار القاعدة والإضافات',
    lblBase: 'نوع الساندويش',
    lblBaseNote: 'مع البطاطا أو أومليت',
    lblSupp: 'الإضافات (Suppléments)',
    sumEyebrow: '● ملخص الطلب المباشر',
    sumDesc: 'خبز دائري مشوي بالبذور، بطاطا مقرمشة وجبن سائح.',
    sumOriginal: 'الوصفة الأصلية',
    sumTotal: 'سعر الساندويش',
    addCustomBtn: 'أضف إلى السلة',
    menuEyebrow: '● قائمة صنادش الكاملة',
    menuTitle: 'أطباقنا المميزة',
    tabFrites: 'ساندويش بالبطاطا',
    tabOmelette: 'ساندويش أومليت',
    tabPlats: 'أطباقنا (Nos Plats)',
    addBtn: '+ أضف',
    footerTag: 'صنادش: بنّة خرافية وقرمشة خيالية!',
    footerRight: '@snadech • اطلب مباشرة عبر واتساب',
    drawerTitle: 'سلة طلباتك',
    emptyCart: 'سلتك فارغة. ركّب ساندويش صنادش الخاص بك!',
    phName: 'الاسم الكامل',
    phPhone: 'رقم الهاتف (05/06/07...)',
    phAddr: 'الحي / العنوان',
    modes: ['استلام من المحل', 'توصيل للمنزل'],
    drawerTotal: 'المجموع',
    waBtn: 'اطلب عبر واتساب',
    emptyToast: 'السلة فارغة!',
    selectedSingle: 'إضافة واحدة',
    selectedMulti: 'إضافات مختارة'
  }
};

const BASES = [
  { id: 'poulet', price: 300, fr: 'Poulet', ar: 'دجاج', fullFr: 'Sandwich Poulet', fullAr: 'ساندويش دجاج' },
  { id: 'kebda', price: 350, fr: 'Kebda', ar: 'كبدة', fullFr: 'Sandwich Kebda', fullAr: 'ساندويش كبدة' },
  { id: 'vhachee', price: 400, fr: 'V. Hachée', ar: 'لحم مفروم', fullFr: 'Sandwich V. Hachée', fullAr: 'ساندويش لحم مفروم' },
  { id: 'merguez', price: 400, fr: 'Merguez', ar: 'مرقاز', fullFr: 'Sandwich Merguez', fullAr: 'ساندويش مرقاز' },
  { id: 'mix', price: 500, fr: 'Mix', ar: 'ميكس', fullFr: 'Sandwich Mix', fullAr: 'ساندويش ميكس' },
  { id: 'omelette', price: 150, fr: 'Omelette', ar: 'أومليت', fullFr: 'Omelette Classique', fullAr: 'أومليت كلاسيك' }
];

const SUPPLEMENTS = [
  { id: 'gouda', price: 150, fr: 'Gouda', ar: 'غودا' },
  { id: 'camembert', price: 150, fr: 'Camembert', ar: 'كامومبير' },
  { id: 'roti', price: 100, fr: 'Rôti Fumé', ar: 'روتي مدخن' },
  { id: 'thon', price: 100, fr: 'Thon', ar: 'تونة' },
  { id: 'pepperoni', price: 100, fr: 'Pepperoni', ar: 'بيبروني' },
  { id: 'escalope', price: 200, fr: 'Escalope', ar: 'إسكالوب' },
  { id: 'vhachee', price: 200, fr: 'V. Hachée', ar: 'لحم مفروم' },
  { id: 'kebda', price: 200, fr: 'Kebda', ar: 'كبدة' },
  { id: 'merguez', price: 200, fr: 'Merguez', ar: 'مرقاز' }
];

const MENU_DATA = {
  frites: [
    { id: 'm-poulet', price: 300, img: 'assets/images/sandwich-poulet.jpeg', fr: { name: 'Sandwich Poulet', badge: 'Avec Frites', desc: 'Pain rond grillé aux graines, poulet tendre, frites dorées et fromage fondant.' }, ar: { name: 'ساندويش دجاج', badge: 'مع البطاطا', desc: 'خبز دائري مشوي بالبذور، دجاج متبل، بطاطا ذهبية وجبن سائح.' } },
    { id: 'm-kebda', price: 350, img: 'assets/images/sandwich-kebda.jpeg', fr: { name: 'Sandwich Kebda', badge: 'Avec Frites', desc: 'Kebda grillée épicée, frites croustillantes et fromage coulant.' }, ar: { name: 'ساندويش كبدة', badge: 'مع البطاطا', desc: 'كبدة مشوية متبلة، بطاطا مقرمشة وجبن غني.' } },
    { id: 'm-vh', price: 400, img: 'assets/images/sandwich-hachee.jpeg', fr: { name: 'Sandwich V. Hachée', badge: 'Avec Frites', desc: 'Viande hachée savoureuse, frites à l’intérieur et cœur fromage étirable.' }, ar: { name: 'ساندويش لحم مفروم', badge: 'مع البطاطا', desc: 'لحم مفروم مشوي مع البطاطا الساخنة وقلب من الجبن السائح.' } },
    { id: 'm-merguez', price: 400, img: 'assets/images/sandwich-merguez.jpeg', fr: { name: 'Sandwich Merguez', badge: 'Avec Frites', desc: 'Merguez grillées relevées, frites et fromage fondant dans galette quadrillée.' }, ar: { name: 'ساندويش مرقاز', badge: 'مع البطاطا', desc: 'مرقاز مشوي متبل مع البطاطا والجبن في خبز محمّص.' } },
    { id: 'm-mix', price: 500, img: 'assets/images/sandwich-mix.jpeg', fr: { name: 'Sandwich Mix', badge: 'Best Seller', desc: 'Le combo royal multi-viandes avec frites et double dose de fromage.' }, ar: { name: 'ساندويش ميكس', badge: 'الأكثر طلباً', desc: 'تشكيلة لحوم فاخرة مع البطاطا وجبن مضاعف.' } }
  ],
  omelette: [
    { id: 'm-om-cl', price: 150, img: 'assets/omelette.jpg', fr: { name: 'Omelette Classique', badge: 'Base', desc: 'Omelette moelleuse et fromage fondant dans notre pain rond grillé quadrillé.' }, ar: { name: 'أومليت كلاسيك', badge: 'القاعدة', desc: 'أومليت طرية مع الجبن السائح في خبزنا المشوي المقرمش.' } },
    { id: 'm-om-leg', price: 150, img: 'assets/omelette-legumes.jpg', fr: { name: 'Omelette Légumes', badge: '5 Garnitures', desc: 'Omelette aux légumes frais sautés et fromage fondant.' }, ar: { name: 'أومليت خضار', badge: '5 حشوات', desc: 'أومليت بالخضار الطازجة والجبن السائح.' } },
    { id: 'm-om-rot', price: 250, img: 'assets/omelette-roti.jpg', fr: { name: 'Omelette Rôti', badge: 'Garniture', desc: 'Omelette garnie de tranches de rôti fumé et fromage coulant.' }, ar: { name: 'أومليت روتي', badge: 'حشوة خاصة', desc: 'أومليت بشرائح الروتي المدخن والجبن.' } },
    { id: 'm-om-thon', price: 250, img: 'assets/omelette-thon.jpg', fr: { name: 'Omelette Thon', badge: 'Garniture', desc: 'Omelette généreuse au thon et fromage fondant.' }, ar: { name: 'أومليت تونة', badge: 'حشوة خاصة', desc: 'أومليت غنية بالتونة والجبن السائح.' } },
    { id: 'm-om-frm', price: 300, img: 'assets/omelette-fromages.jpg', fr: { name: 'Omelette Fromages', badge: 'Ultra Fondant', desc: 'Omelette multi-fromages (Gouda & Camembert) à la croustillance unique.' }, ar: { name: 'أومليت أجبان', badge: 'فائق الذوبان', desc: 'أومليت بتشكيلة أجبان (غودا وكامومبير) بقرمشة رائعة.' } }
  ],
  plats: [
    { id: 'm-plat1', price: 600, img: 'assets/plat-1.jpg', fr: { name: 'Plat 1 Viande', badge: 'Assiette Complète', desc: '1 viande grillée au choix, frites maison, salade fraîche et sauces Snadech.' }, ar: { name: 'طبق لحم واحد', badge: 'طبق متكامل', desc: 'نوع واحد من اللحوم المشوية، بطاطا مقلية، سلطة طازجة وصلصات صنادش.' } },
    { id: 'm-plat2', price: 800, img: 'assets/plat-2.jpg', fr: { name: 'Plat 2 Viandes', badge: 'Assiette Complète', desc: 'Duo de viandes grillées, frites généreuses, salade composée et duo de sauces.' }, ar: { name: 'طبق لحمين', badge: 'طبق متكامل', desc: 'ثنائي لحوم مشوية، بطاطا ذهبية، سلطة مشكلة وصلصات.' } },
    { id: 'm-plat3', price: 1000, img: 'assets/plat-3.jpg', fr: { name: 'Plat 3 Viandes', badge: 'Format Royal', desc: 'Trio de viandes, frites, salade fraîche et sauces maison.' }, ar: { name: 'طبق 3 لحوم', badge: 'الحجم الملكي', desc: 'ثلاثة أنواع لحوم مشوية مع البطاطا والسلطة والصلصات.' } }
  ]
};

// =========================================================
// 2. THREE.JS 3D AMBIENT PARTICLES
// =========================================================
const canvas = document.getElementById('webgl-canvas');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.z = 8;

scene.add(new THREE.AmbientLight(0xffe7cc, 0.8));
const pLight = new THREE.PointLight(0xff7a00, 2.2, 25);
pLight.position.set(4, 4, 5);
scene.add(pLight);

const particlesGroup = new THREE.Group();
scene.add(particlesGroup);

const particles = [];
const geoBox = new THREE.BoxGeometry(0.11, 0.11, 0.11);
const matGold = new THREE.MeshStandardMaterial({ color: 0xffc400, emissive: 0x442200, roughness: 0.35 });
const matEmber = new THREE.MeshStandardMaterial({ color: 0xff4d00, emissive: 0x661200, roughness: 0.3 });

for (let i = 0; i < 42; i++) {
  const mesh = new THREE.Mesh(geoBox, i % 2 === 0 ? matGold : matEmber);
  const y = (Math.random() - 0.5) * 10;
  mesh.position.set((Math.random() - 0.5) * 16, y, (Math.random() - 0.5) * 6 - 1);
  mesh.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
  particlesGroup.add(mesh);
  particles.push({ mesh, baseY: y, speed: 0.35 + Math.random() * 0.7 });
}

let mouseX = 0, mouseY = 0;
window.addEventListener('pointermove', (e) => {
  mouseX = (e.clientX / window.innerWidth - 0.5) * 0.8;
  mouseY = (e.clientY / window.innerHeight - 0.5) * 0.8;
});

const tiltCard = document.getElementById('tilt-card');
if (tiltCard) {
  tiltCard.addEventListener('pointermove', (e) => {
    const r = tiltCard.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    tiltCard.style.transform = `rotateY(${x * 16}deg) rotateX(${-y * 16}deg)`;
  });
  tiltCard.addEventListener('pointerleave', () => {
    tiltCard.style.transform = 'rotateY(0deg) rotateX(0deg)';
  });
}

const clock = new THREE.Clock();
function animate() {
  requestAnimationFrame(animate);
  const t = clock.getElapsedTime();
  camera.position.x += (mouseX - camera.position.x) * 0.04;
  camera.position.y += (-mouseY - camera.position.y) * 0.04;
  camera.lookAt(0, 0, 0);

  particles.forEach((p, idx) => {
    p.mesh.position.y = p.baseY + Math.sin(t * p.speed + idx) * 0.45;
    p.mesh.rotation.x += 0.007 * p.speed;
    p.mesh.rotation.y += 0.009 * p.speed;
  });
  renderer.render(scene, camera);
}
animate();

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// =========================================================
// 4. CONFIGURATOR STATE & RENDERING
// =========================================================
const configState = {
  baseId: 'poulet',
  suppIds: []
};

function fmtPrice(val) {
  return `${val} ${I18N[currentLang].currency}`;
}

function renderConfiguratorControls() {
  const baseGrid = document.getElementById('base-grid');
  baseGrid.innerHTML = BASES.map(b => `
    <button class="option-btn ${configState.baseId === b.id ? 'active' : ''}" onclick="selectBase('${b.id}')">
      ${b[currentLang]}
      <span>${fmtPrice(b.price)}</span>
    </button>
  `).join('');

  const suppGrid = document.getElementById('supplements-grid');
  suppGrid.innerHTML = SUPPLEMENTS.map(s => `
    <button class="supp-btn ${configState.suppIds.includes(s.id) ? 'active' : ''}" onclick="toggleSupp('${s.id}')">
      ${s[currentLang]}
      <small>+${fmtPrice(s.price)}</small>
    </button>
  `).join('');

  updateConfiguratorSummary();
}

window.selectBase = (id) => {
  configState.baseId = id;
  renderConfiguratorControls();
};

window.toggleSupp = (id) => {
  const idx = configState.suppIds.indexOf(id);
  if (idx >= 0) configState.suppIds.splice(idx, 1);
  else configState.suppIds.push(id);
  renderConfiguratorControls();
};

function updateConfiguratorSummary() {
  const baseObj = BASES.find(b => b.id === configState.baseId);
  const selectedSupps = SUPPLEMENTS.filter(s => configState.suppIds.includes(s.id));
  const total = baseObj.price + selectedSupps.reduce((a, s) => a + s.price, 0);
  const baseTitle = currentLang === 'fr' ? baseObj.fullFr : baseObj.fullAr;

  document.getElementById('config-price').textContent = fmtPrice(total);
  document.getElementById('preview-price').textContent = fmtPrice(total);
  document.getElementById('selected-base-label').textContent = baseTitle;
  document.getElementById('preview-title').textContent = baseTitle;

  const countEl = document.getElementById('supp-count-label');
  if (selectedSupps.length === 0) countEl.textContent = `0`;
  else if (selectedSupps.length === 1) countEl.textContent = I18N[currentLang].selectedSingle;
  else countEl.textContent = `${selectedSupps.length} ${I18N[currentLang].selectedMulti}`;

  const listEl = document.getElementById('preview-supps');
  if (selectedSupps.length === 0) {
    listEl.innerHTML = `<span class="summary-chip">${I18N[currentLang].sumOriginal}</span>`;
  } else {
    listEl.innerHTML = selectedSupps
      .map(s => `<span class="summary-chip">+ ${s[currentLang]} (${fmtPrice(s.price)})</span>`)
      .join('');
  }
}

// =========================================================
// 5. MENU & CART DRAWER
// =========================================================
const menuGrid = document.getElementById('menu-grid');
function renderMenu(cat) {
  currentCategory = cat;
  menuGrid.innerHTML = MENU_DATA[cat].map(item => {
    const t = item[currentLang];
    return `
      <div class="menu-card">
        <div>
          <div class="menu-img-wrap">
            <img src="${item.img}" alt="${t.name}"
                 onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
            <div class="img-fallback">
              <strong style="color:var(--gold); font-size:0.9rem;">${t.name}</strong>
              <small style="color:var(--muted); font-size:0.7rem; margin-top:4px;">${item.img}</small>
            </div>
          </div>
          <span class="menu-badge">${t.badge}</span>
          <h3>${t.name}</h3>
          <p>${t.desc}</p>
        </div>
        <div class="menu-footer">
          <span class="menu-price">${fmtPrice(item.price)}</span>
          <button class="btn-pill" onclick="addMenuItem('${cat}', '${item.id}')">${I18N[currentLang].addBtn}</button>
        </div>
      </div>
    `;
  }).join('');
}

document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderMenu(btn.dataset.cat);
  });
});

const cart = [];
const drawer = document.getElementById('cart-drawer');
const backdrop = document.getElementById('drawer-backdrop');
const toast = document.getElementById('toast');

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2300);
}

function openCart() { drawer.classList.add('open'); backdrop.classList.add('open'); }
function closeCart() { drawer.classList.remove('open'); backdrop.classList.remove('open'); }

document.getElementById('open-cart-btn').addEventListener('click', openCart);
document.getElementById('close-cart-btn').addEventListener('click', closeCart);
backdrop.addEventListener('click', closeCart);

function renderCart() {
  const container = document.getElementById('cart-items');
  const totalQty = cart.reduce((a, i) => a + i.qty, 0);
  const totalCost = cart.reduce((a, i) => a + i.price * i.qty, 0);
  document.getElementById('cart-count').textContent = totalQty;
  document.getElementById('cart-total').textContent = fmtPrice(totalCost);

  if (cart.length === 0) {
    container.innerHTML = `<p style="color:var(--muted); text-align:center; margin-top:40px;">${I18N[currentLang].emptyCart}</p>`;
    return;
  }

  container.innerHTML = cart.map((item, idx) => {
    const displayName = item.names[currentLang];
    const displayMeta = item.metas ? item.metas[currentLang] : '';
    return `
      <div class="cart-item">
        <div>
          <h4>${displayName}</h4>
          ${displayMeta ? `<small>${displayMeta}</small>` : ''}
          <strong style="color:var(--gold); font-size:0.86rem;">${fmtPrice(item.price * item.qty)}</strong>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" onclick="changeQty(${idx}, -1)">-</button>
          <span>${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${idx}, 1)">+</button>
        </div>
      </div>
    `;
  }).join('');
}

window.changeQty = (idx, delta) => {
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  renderCart();
};

window.addMenuItem = (cat, itemId) => {
  const item = MENU_DATA[cat].find(i => i.id === itemId);
  if (!item) return;
  const key = item.id;
  const existing = cart.find(c => c.key === key);
  if (existing) existing.qty += 1;
  else cart.push({
    key,
    price: item.price,
    qty: 1,
    names: { fr: item.fr.name, ar: item.ar.name },
    metas: null
  });
  renderCart();
  showToast(`+ ${item[currentLang].name} (${fmtPrice(item.price)})`);
};

document.getElementById('add-custom-btn').addEventListener('click', () => {
  const baseObj = BASES.find(b => b.id === configState.baseId);
  const selectedSupps = SUPPLEMENTS.filter(s => configState.suppIds.includes(s.id));
  const total = baseObj.price + selectedSupps.reduce((a, s) => a + s.price, 0);

  const suppKey = selectedSupps.map(s => s.id).sort().join(',');
  const key = `custom-${baseObj.id}-${suppKey}`;
  const metaFr = selectedSupps.length ? `Suppléments: ${selectedSupps.map(s => s.fr).join(', ')}` : I18N.fr.sumOriginal;
  const metaAr = selectedSupps.length ? `الإضافات: ${selectedSupps.map(s => s.ar).join('، ')}` : I18N.ar.sumOriginal;

  const existing = cart.find(c => c.key === key);
  if (existing) existing.qty += 1;
  else cart.push({
    key,
    price: total,
    qty: 1,
    names: { fr: baseObj.fullFr, ar: baseObj.fullAr },
    metas: { fr: metaFr, ar: metaAr }
  });

  renderCart();
  openCart();
  showToast(`+ ${currentLang === 'fr' ? baseObj.fullFr : baseObj.fullAr}`);
});

// =========================================================
// 6. LANGUAGE SWITCHER (FR / AR) + RTL
// =========================================================
window.setLang = (lang) => {
  currentLang = lang;
  const t = I18N[lang];

  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

  document.getElementById('btn-fr').classList.toggle('active', lang === 'fr');
  document.getElementById('btn-ar').classList.toggle('active', lang === 'ar');

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const k = el.dataset.i18n;
    if (t[k] !== undefined) el.textContent = t[k];
  });

  document.getElementById('spec-1-val').textContent = fmtPrice(150);
  document.getElementById('spec-2-val').textContent = fmtPrice(300);
  document.getElementById('hero-card-price').textContent = fmtPrice(500);

  // Update form placeholders & select options
  document.getElementById('cust-name').placeholder = t.phName;
  document.getElementById('cust-phone').placeholder = t.phPhone;
  document.getElementById('cust-address').placeholder = t.phAddr;

  const modeSelect = document.getElementById('cust-mode');
  const prevIdx = modeSelect.selectedIndex >= 0 ? modeSelect.selectedIndex : 0;
  modeSelect.innerHTML = t.modes.map(m => `<option value="${m}">${m}</option>`).join('');
  modeSelect.selectedIndex = prevIdx;

  renderConfiguratorControls();
  renderMenu(currentCategory);
  renderCart();
};

// =========================================================
// 7. WHATSAPP ORDER SUBMISSION (BILINGUAL FR / AR)
// =========================================================
document.getElementById('whatsapp-order-btn').addEventListener('click', () => {
  if (!cart.length) {
    showToast(I18N[currentLang].emptyToast);
    return;
  }

  const isAr = currentLang === 'ar';
  const name = document.getElementById('cust-name').value.trim() || (isAr ? 'زبون' : 'Client');
  const phone = document.getElementById('cust-phone').value.trim() || (isAr ? 'غير محدد' : 'Non précisé');
  const mode = document.getElementById('cust-mode').value;
  const address = document.getElementById('cust-address').value.trim();

  let lines = isAr ? [
    `🔥 *طلب جديد من صنادش SNADECH* 🔥`,
    `👤 *الاسم:* ${name}`,
    `📞 *الهاتف:* ${phone}`,
    `🛵 *الاستلام:* ${mode}`
  ] : [
    `🔥 *NOUVELLE COMMANDE SNADECH* 🔥`,
    `👤 *Client:* ${name}`,
    `📞 *Tél:* ${phone}`,
    `🛵 *Mode:* ${mode}`
  ];

  if (address) lines.push(`${isAr ? '📍 *العنوان:*' : '📍 *Adresse:*'} ${address}`);
  lines.push('', isAr ? '🛒 *تفاصيل الطلب:*' : '🛒 *Détails de la commande:*');

  let totalCost = 0;
  cart.forEach(item => {
    const sub = item.price * item.qty;
    totalCost += sub;
    lines.push(`• *${item.qty}x ${item.names[currentLang]}* — ${fmtPrice(sub)}`);
    if (item.metas) lines.push(`   _${item.metas[currentLang]}_`);
  });

  lines.push('', `💰 *${isAr ? 'المجموع الكلي' : 'TOTAL'}: ${fmtPrice(totalCost)}*`);

  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
  window.open(waUrl, '_blank');
});

// Init
setLang('fr');
