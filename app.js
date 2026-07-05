/* =====================================================
   app.js - Blood Donation App Logic  v2.0
   قطرة دم — LocalStorage | Compatibility | Requests Board
===================================================== */

/* ======= COMPATIBILITY MAP ======= */
// Key = donor blood type, Value = list of patient types they can donate to
const compatibilityMap = {
  'O-':  ['O-', 'O+', 'A-', 'A+', 'B-', 'B+', 'AB-', 'AB+'],
  'O+':  ['O+', 'A+', 'B+', 'AB+'],
  'A-':  ['A-', 'A+', 'AB-', 'AB+'],
  'A+':  ['A+', 'AB+'],
  'B-':  ['B-', 'B+', 'AB-', 'AB+'],
  'B+':  ['B+', 'AB+'],
  'AB-': ['AB-', 'AB+'],
  'AB+': ['AB+'],
};

// Returns true if a donor with donorBlood can donate to a patient needing patientBlood
function canDonate(donorBlood, patientBlood) {
  return !!(compatibilityMap[donorBlood]?.includes(patientBlood));
}

/* ======= URGENCY CONFIG ======= */
const urgencyConfig = {
  'عاجل':  { order: 0, emoji: '🔴', label: 'عاجل جداً',    cssClass: 'urgency-critical' },
  'متوسط': { order: 1, emoji: '🟡', label: 'في أقرب وقت', cssClass: 'urgency-medium'   },
  'عادي':  { order: 2, emoji: '🟢', label: 'مرن',           cssClass: 'urgency-low'     },
};

/* ======= STATIC DATA ======= */
const bloodTypes = [
  { type: 'A+',  name: 'آي بلس',   compat: 'يتبرع لـ: A+ AB+',           count: 0 },
  { type: 'A-',  name: 'آي مينوس', compat: 'يتبرع لـ: A+, A-, AB+, AB-', count: 0 },
  { type: 'B+',  name: 'بي بلس',   compat: 'يتبرع لـ: B+ AB+',           count: 0 },
  { type: 'B-',  name: 'بي مينوس', compat: 'يتبرع لـ: B+, B-, AB+, AB-', count: 0 },
  { type: 'AB+', name: 'آب بلس',   compat: 'يتبرع لـ: AB+ فقط',          count: 0 },
  { type: 'AB-', name: 'آب مينوس', compat: 'يتبرع لـ: AB+, AB-',         count: 0 },
  { type: 'O+',  name: 'أو بلس',   compat: 'يتبرع لـ: A+ B+ AB+ O+',     count: 0 },
  { type: 'O-',  name: 'أو مينوس', compat: 'متبرع عالمي 🌍',              count: 0 },
];

const defaultDonors = [
  { id: 1,  name: 'أحمد محمد العلي',      age: 28, blood: 'O+',  gender: 'ذكر',  city: 'الرياض',     lastDonate: '2025-12-01', available: true,  phone: '0501234567',  emoji: '👨' },
  { id: 2,  name: 'فاطمة عبدالله',         age: 32, blood: 'A+',  gender: 'أنثى', city: 'جدة',        lastDonate: '2025-10-15', available: true,  phone: '0551234567',  emoji: '👩' },
  { id: 3,  name: 'خالد إبراهيم الزهراني', age: 24, blood: 'B-',  gender: 'ذكر',  city: 'مكة',        lastDonate: '2025-09-20', available: false, phone: '0521234567',  emoji: '👨' },
  { id: 4,  name: 'نورة سعد القحطاني',     age: 30, blood: 'AB+', gender: 'أنثى', city: 'الدمام',     lastDonate: '2025-11-05', available: true,  phone: '0561234567',  emoji: '👩' },
  { id: 5,  name: 'محمد علي حسين',         age: 35, blood: 'O-',  gender: 'ذكر',  city: 'القاهرة',    lastDonate: '2025-08-30', available: true,  phone: '01012345678', emoji: '👨' },
  { id: 6,  name: 'سارة أحمد عبدالرحمن',   age: 27, blood: 'A-',  gender: 'أنثى', city: 'الاسكندرية', lastDonate: '2025-07-12', available: true,  phone: '01112345678', emoji: '👩' },
  { id: 7,  name: 'يوسف محمد الخطيب',      age: 40, blood: 'B+',  gender: 'ذكر',  city: 'دمشق',       lastDonate: '2025-11-28', available: true,  phone: '0931234567',  emoji: '👨' },
  { id: 8,  name: 'مريم حسن النجار',       age: 23, blood: 'AB-', gender: 'أنثى', city: 'بغداد',      lastDonate: '2025-06-10', available: false, phone: '07712345678', emoji: '👩' },
  { id: 9,  name: 'عمر سالم البلوشي',      age: 31, blood: 'O+',  gender: 'ذكر',  city: 'الرياض',     lastDonate: '2025-12-10', available: true,  phone: '0591234567',  emoji: '👨' },
  { id: 10, name: 'هند علي الشمري',        age: 26, blood: 'A+',  gender: 'أنثى', city: 'المدينة',    lastDonate: '2025-11-20', available: true,  phone: '0571234567',  emoji: '👩' },
  { id: 11, name: 'طارق محمود رضا',        age: 38, blood: 'B+',  gender: 'ذكر',  city: 'القاهرة',    lastDonate: '2025-10-05', available: true,  phone: '01212345678', emoji: '👨' },
  { id: 12, name: 'ليلى حمود الرشيدي',     age: 29, blood: 'O-',  gender: 'أنثى', city: 'الكويت',     lastDonate: '2025-09-15', available: true,  phone: '00965123456', emoji: '👩' },
  { id: 13, name: 'بلال إسماعيل حمزة',     age: 22, blood: 'AB+', gender: 'ذكر',  city: 'بيروت',      lastDonate: '2025-12-20', available: true,  phone: '0031234567',  emoji: '👨' },
  { id: 14, name: 'رهف سعيد الجمال',       age: 25, blood: 'A-',  gender: 'أنثى', city: 'جدة',        lastDonate: '2025-08-08', available: false, phone: '0541234567',  emoji: '👩' },
  { id: 15, name: 'ناصر فهد العتيبي',      age: 45, blood: 'O+',  gender: 'ذكر',  city: 'الرياض',     lastDonate: '2025-12-25', available: true,  phone: '0581234567',  emoji: '👨' },
  { id: 16, name: 'دانة ماجد الطيب',       age: 33, blood: 'B-',  gender: 'أنثى', city: 'الدمام',     lastDonate: '2025-07-30', available: true,  phone: '0531234567',  emoji: '👩' },
];

const faqs = [
  {
    q: 'ما هي متطلبات التبرع بالدم؟',
    a: 'يجب أن يكون المتبرع بصحة جيدة، عمره بين 18 و65 سنة، وزنه أكثر من 50 كيلو جرام، ولم يتبرع بالدم في الثلاثة أشهر الماضية. يُمنع التبرع إذا كان المتبرع مريضاً أو يتناول أدوية معينة.'
  },
  {
    q: 'هل التبرع بالدم مؤلم أو خطير؟',
    a: 'التبرع بالدم آمن تماماً وقد يسبب وخزاً بسيطاً لا يدوم أكثر من ثانية. الجسم يعوّض الدم المتبرع به في غضون 24 ساعة، وتعود مستويات الحديد لطبيعتها خلال أسابيع قليلة.'
  },
  {
    q: 'كم مرة يمكنني التبرع بالدم في السنة؟',
    a: 'يمكن للذكور التبرع كل 3 أشهر (4 مرات في السنة)، والإناث كل 4 أشهر (3 مرات في السنة). يجب إعطاء الجسم وقتاً كافياً لتعويض ما تم التبرع به.'
  },
  {
    q: 'ما المدة التي يستغرقها التبرع؟',
    a: 'عملية التبرع الفعلية تستغرق من 8 إلى 10 دقائق فقط. مع فترة الاستراحة والفحوصات الأولية، تستغرق الزيارة الكاملة للمستشفى من 45 دقيقة إلى ساعة.'
  },
  {
    q: 'هل يمكن للمرأة التبرع بالدم؟',
    a: 'نعم، يمكن للمرأة التبرع بالدم بشرط ألا تكون حاملاً أو مرضعاً، وأن تمر 4 أشهر على آخر تبرع لها. يُنصح بالتأكد من مستوى الهيموجلوبين قبل التبرع.'
  },
  {
    q: 'ماذا يحدث لدمي بعد التبرع؟',
    a: 'يتم فحص الدم المتبرع به في المختبر للتأكد من خلوه من الأمراض، ثم يتم فصله إلى مكونات (كريات حمراء، صفائح دموية، بلازما). كل مكوّن يُستخدم لعلاج مريض مختلف، مما يعني أن تبرعك الواحد قد ينقذ 3 أشخاص!'
  },
];

/* ======= LOCAL STORAGE HELPERS ======= */
function loadStoredDonors() {
  try { return JSON.parse(localStorage.getItem('donors') || '[]'); }
  catch { return []; }
}

function saveNewDonor(donor) {
  const stored = loadStoredDonors();
  stored.push(donor);
  localStorage.setItem('donors', JSON.stringify(stored));
}

function loadStoredRequests() {
  try { return JSON.parse(localStorage.getItem('bloodRequests') || '[]'); }
  catch { return []; }
}

function saveNewRequest(req) {
  const stored = loadStoredRequests();
  stored.push(req);
  localStorage.setItem('bloodRequests', JSON.stringify(stored));
}

/* ======= STATE (merged on load) ======= */
let donors = [...defaultDonors, ...loadStoredDonors()];
let filteredDonors = [...donors];
let activeBloodType = 'all';
let bloodRequests = loadStoredRequests();

/* ======= INIT ======= */
document.addEventListener('DOMContentLoaded', () => {
  initParticles();
  initNavbar();
  renderBloodTypes();
  renderDonors(donors, 'all');
  renderFAQ();
  renderRequests();
  initScrollAnimations();
  initCounters();
  updateBloodTypeCounts();
});

/* ======= PARTICLES ======= */
function initParticles() {
  const container = document.getElementById('particles');
  for (let i = 0; i < 18; i++) {
    const p = document.createElement('div');
    p.classList.add('particle');
    const size = Math.random() * 6 + 2;
    p.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${Math.random() * 100}%;
      animation-duration: ${Math.random() * 10 + 8}s;
      animation-delay: ${Math.random() * 8}s;
      opacity: ${Math.random() * 0.5 + 0.2};
    `;
    container.appendChild(p);
  }
}

/* ======= NAVBAR ======= */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
    updateActiveNav();
  });
}

function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const scrollY = window.scrollY + 100;
  sections.forEach(sec => {
    const top = sec.offsetTop;
    const bottom = top + sec.offsetHeight;
    const link = document.querySelector(`.nav-link[href="#${sec.id}"]`);
    if (link) link.classList.toggle('active', scrollY >= top && scrollY < bottom);
  });
}

function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('open');
}

/* ======= BLOOD TYPES GRID ======= */
function renderBloodTypes() {
  const grid = document.getElementById('bloodTypesGrid');
  grid.innerHTML = '';
  bloodTypes.forEach(bt => {
    const card = document.createElement('div');
    card.className = 'blood-type-card reveal';
    card.dataset.type = bt.type;
    card.id = `bt-${bt.type.replace('+', 'pos').replace('-', 'neg')}`;
    card.innerHTML = `
      <div class="blood-type-badge">${bt.type}</div>
      <div class="blood-type-name">${bt.name}</div>
      <div class="blood-type-count" id="count-${bt.type.replace('+','P').replace('-','N')}">${bt.count} متبرع</div>
      <div class="blood-type-compat">${bt.compat}</div>
    `;
    card.addEventListener('click', () => filterByBloodType(bt.type, card));
    grid.appendChild(card);
  });
}

function filterByBloodType(type, card) {
  document.querySelectorAll('.blood-type-card').forEach(c => c.classList.remove('active'));
  if (activeBloodType === type) {
    // Toggle off → reset
    activeBloodType = 'all';
    document.getElementById('filterBloodType').value = 'all';
    renderDonors(donors, 'all');
    return;
  }
  activeBloodType = type;
  card.classList.add('active');
  document.getElementById('filterBloodType').value = type;
  filterDonors();
  document.getElementById('donors').scrollIntoView({ behavior: 'smooth' });
}

function updateBloodTypeCounts() {
  bloodTypes.forEach(bt => {
    bt.count = donors.filter(d => d.blood === bt.type && d.available).length;
    const el = document.getElementById(`count-${bt.type.replace('+', 'P').replace('-', 'N')}`);
    if (el) el.textContent = `${bt.count} متبرع`;
  });
}

/* ======= DONORS GRID ======= */
function renderDonors(list, patientBloodType) {
  const grid = document.getElementById('donorsGrid');
  const noResults = document.getElementById('noResults');
  grid.innerHTML = '';

  if (list.length === 0) {
    noResults.style.display = 'block';
    return;
  }
  noResults.style.display = 'none';

  list.forEach((donor, i) => {
    const card = document.createElement('div');
    card.className = 'donor-card reveal';
    card.style.transitionDelay = `${i * 0.04}s`;
    card.id = `donor-${donor.id}`;

    const lastDonate = donor.lastDonate
      ? new Date(donor.lastDonate).toLocaleDateString('ar-SA')
      : 'لم يتبرع بعد';

    // Compatibility badge
    const hasFilter = patientBloodType && patientBloodType !== 'all';
    const isExact   = hasFilter && donor.blood === patientBloodType;
    const isCompat  = hasFilter && !isExact && canDonate(donor.blood, patientBloodType);
    const compatBadge = isCompat ? `<span class="compat-badge">✓ متوافق</span>` : '';

    card.innerHTML = `
      <div class="donor-header">
        <div class="donor-avatar">${donor.emoji}</div>
        <div class="donor-info">
          <h3>${donor.name} ${compatBadge}</h3>
          <div class="donor-city">📍 ${donor.city}</div>
        </div>
        <div class="donor-blood-badge">${donor.blood}</div>
      </div>
      <div class="donor-details">
        <span class="donor-tag">👤 ${donor.gender}</span>
        <span class="donor-tag">🎂 ${donor.age} سنة</span>
        <span class="donor-tag">📅 ${lastDonate}</span>
      </div>
      <div class="donor-status">
        <div class="status-dot ${donor.available ? '' : 'unavailable'}"></div>
        <span class="status-text ${donor.available ? '' : 'unavailable'}">
          ${donor.available ? 'متاح للتبرع' : 'غير متاح حالياً'}
        </span>
      </div>
      ${donor.available ? `<button class="donor-contact-btn" onclick="showDonorDetail(${donor.id})">📞 التواصل مع المتبرع</button>` : ''}
    `;
    grid.appendChild(card);
  });

  setTimeout(() => {
    document.querySelectorAll('.donor-card.reveal').forEach(el => el.classList.add('visible'));
  }, 80);
}

function filterDonors() {
  const bloodFilter = document.getElementById('filterBloodType').value; // = patient blood type
  const cityFilter  = document.getElementById('filterCity').value;
  const search      = document.getElementById('searchDonor').value.trim().toLowerCase();

  // Sync blood type card active state with dropdown
  document.querySelectorAll('.blood-type-card').forEach(c => {
    c.classList.toggle('active', bloodFilter !== 'all' && c.dataset.type === bloodFilter);
  });
  activeBloodType = bloodFilter;

  filteredDonors = donors.filter(d => {
    // Compatibility filter: donor can donate to selected patient type
    const matchBlood  = bloodFilter === 'all' || canDonate(d.blood, bloodFilter);
    const matchCity   = cityFilter === 'all'  || d.city === cityFilter;
    const matchSearch = !search               || d.name.toLowerCase().includes(search);
    return matchBlood && matchCity && matchSearch;
  });

  renderDonors(filteredDonors, bloodFilter);
}

/* ======= DONOR DETAIL MODAL ======= */
function showDonorDetail(id) {
  const donor = donors.find(d => d.id === id);
  if (!donor) return;

  const lastDonate = donor.lastDonate
    ? new Date(donor.lastDonate).toLocaleDateString('ar-SA')
    : 'لم يتبرع بعد';

  document.getElementById('donorDetailContent').innerHTML = `
    <div class="donor-detail-wrap">
      <div class="donor-detail-avatar">${donor.emoji}</div>
      <div class="donor-detail-blood">${donor.blood}</div>
      <div class="donor-detail-name">${donor.name}</div>
      <div class="donor-detail-info">
        <div class="donor-detail-row"><span>الفصيلة</span><span>${donor.blood}</span></div>
        <div class="donor-detail-row"><span>العمر</span><span>${donor.age} سنة</span></div>
        <div class="donor-detail-row"><span>الجنس</span><span>${donor.gender}</span></div>
        <div class="donor-detail-row"><span>المدينة</span><span>📍 ${donor.city}</span></div>
        <div class="donor-detail-row"><span>آخر تبرع</span><span>📅 ${lastDonate}</span></div>
        <div class="donor-detail-row"><span>الحالة</span><span style="color:#22c55e;">✅ متاح للتبرع</span></div>
      </div>
      <a href="tel:${donor.phone}" style="text-decoration:none;">
        <button class="call-btn">📞 اتصل الآن: ${donor.phone}</button>
      </a>
    </div>
  `;
  openModal('donorDetailModal');
}

/* ======= REQUESTS BOARD ======= */
function sortRequests(reqs) {
  return [...reqs].sort((a, b) => {
    const oa = (urgencyConfig[a.urgency] ?? { order: 99 }).order;
    const ob = (urgencyConfig[b.urgency] ?? { order: 99 }).order;
    if (oa !== ob) return oa - ob;                     // urgency first
    return new Date(b.date) - new Date(a.date);        // then newest first
  });
}

function renderRequests() {
  const grid  = document.getElementById('requestsGrid');
  const noReq = document.getElementById('noRequests');
  if (!grid) return;

  grid.innerHTML = '';
  const sorted = sortRequests(bloodRequests);

  if (sorted.length === 0) {
    noReq.style.display = 'block';
    return;
  }
  noReq.style.display = 'none';

  sorted.forEach((req, i) => {
    const cfg = urgencyConfig[req.urgency] || urgencyConfig['عادي'];
    const dateStr = req.date
      ? new Date(req.date).toLocaleDateString('ar-SA', { year: 'numeric', month: 'long', day: 'numeric' })
      : '—';

    const card = document.createElement('div');
    card.className = `request-card reveal ${cfg.cssClass}`;
    card.style.transitionDelay = `${i * 0.06}s`;
    card.innerHTML = `
      <div class="request-top">
        <div class="request-blood-badge">${req.bloodType}</div>
        <span class="request-urgency-badge req-badge-${cfg.cssClass}">
          ${cfg.emoji} ${cfg.label}
        </span>
      </div>
      <div class="request-body">
        <h3 class="request-patient">${req.patientName}</h3>
        <div class="request-meta">
          <span>🏥 ${req.hospital}</span>
          <span>📍 ${req.city}</span>
        </div>
        <div class="request-meta">
          <span>🩸 ${req.units} وحدة دم</span>
          <span>📅 ${dateStr}</span>
        </div>
        ${req.notes ? `<p class="request-notes">"${req.notes}"</p>` : ''}
      </div>
      <a href="tel:${req.contact}" style="text-decoration:none; display:block;">
        <button class="request-call-btn">📞 تواصل الآن</button>
      </a>
    `;
    grid.appendChild(card);
  });

  setTimeout(() => {
    document.querySelectorAll('.request-card.reveal').forEach(el => el.classList.add('visible'));
  }, 80);
}

/* ======= MODALS ======= */
function openModal(id) {
  document.getElementById(id).classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(id, event) {
  if (event && event.target !== document.getElementById(id)) return;
  document.getElementById(id).classList.remove('open');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.open').forEach(m => {
      m.classList.remove('open');
      document.body.style.overflow = '';
    });
  }
});

/* ======= FORM: REGISTER DONOR ======= */
function submitDonorForm(e) {
  e.preventDefault();
  const newDonor = {
    id:         Date.now(),   // timestamp → unique, won't clash with default IDs
    name:       document.getElementById('donorName').value,
    age:        parseInt(document.getElementById('donorAge').value),
    blood:      document.getElementById('donorBlood').value,
    gender:     document.getElementById('donorGender').value,
    city:       document.getElementById('donorCity').value,
    phone:      document.getElementById('donorPhone').value,
    lastDonate: document.getElementById('donorLastDonate').value || null,
    available:  true,
    emoji:      document.getElementById('donorGender').value === 'أنثى' ? '👩' : '👨',
  };

  // 1. Persist
  saveNewDonor(newDonor);

  // 2. Update in-memory state
  donors.unshift(newDonor);

  // 3. Refresh UI & Filters
  updateBloodTypeCounts();
  filterDonors();

  // 4. Animate hero counter to real total
  animateHeroCount(donors.length);

  e.target.reset();
  closeModal('donateModal');
  showToast('✅ تم تسجيلك كمتبرع بنجاح! شكراً لك على إنسانيتك ❤️');
}

/* ======= FORM: BLOOD REQUEST ======= */
function submitRequestForm(e) {
  e.preventDefault();
  const newRequest = {
    id:          Date.now(),
    patientName: document.getElementById('reqName').value,
    bloodType:   document.getElementById('reqBlood').value,
    units:       document.getElementById('reqUnits').value,
    urgency:     document.getElementById('reqUrgency').value,
    hospital:    document.getElementById('reqHospital').value,
    city:        document.getElementById('reqCity').value,
    contact:     document.getElementById('reqContact').value,
    notes:       document.getElementById('reqNotes').value.trim(),
    date:        new Date().toISOString(),
  };

  // 1. Persist
  saveNewRequest(newRequest);

  // 2. Update in-memory
  bloodRequests.push(newRequest);

  // 3. Re-render requests board
  renderRequests();

  e.target.reset();
  closeModal('requestModal');

  // 4. Calculate matching donors for Notification Simulation
  const matchedDonors = donors.filter(d => 
    d.city === newRequest.city && 
    canDonate(d.blood, newRequest.bloodType) && 
    d.available
  );

  if (matchedDonors.length > 0) {
    showToast(`🆘 تم تسجيل الطلب، وتم إرسال إشعار عاجل 🔔 إلى ${matchedDonors.length} متبرع متوافق في ${newRequest.city}!`);
  } else {
    showToast('🆘 تم إرسال طلبك بنجاح! سيتم إضافته للوحة الطلبات.');
  }

  // 5. Scroll to requests board so user sees their entry
  setTimeout(() => {
    document.getElementById('requests')?.scrollIntoView({ behavior: 'smooth' });
  }, 600);
}

/* ======= HERO COUNTER ======= */
function animateHeroCount(total) {
  const el = document.querySelector('[data-target]');
  if (!el) return;
  const current = parseInt(el.textContent.replace(/[^0-9]/g, '')) || 0;
  el.dataset.target = total;
  animateCounter(el, current, total);
}

/* ======= TOAST ======= */
function showToast(msg) {
  const toast = document.getElementById('toast');
  document.getElementById('toastMsg').textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4000);
}

/* ======= FAQ ======= */
function renderFAQ() {
  const list = document.getElementById('faqList');
  faqs.forEach((faq, i) => {
    const item = document.createElement('div');
    item.className = 'faq-item reveal';
    item.id = `faq-${i}`;
    item.innerHTML = `
      <div class="faq-question" onclick="toggleFAQ(${i})">
        <span>${faq.q}</span>
        <div class="faq-icon">+</div>
      </div>
      <div class="faq-answer"><p>${faq.a}</p></div>
    `;
    list.appendChild(item);
  });
}

function toggleFAQ(i) {
  const item = document.getElementById(`faq-${i}`);
  const wasOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item').forEach(el => el.classList.remove('open'));
  if (!wasOpen) item.classList.add('open');
}

/* ======= SCROLL ANIMATIONS ======= */
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

/* ======= COUNTERS ======= */
function initCounters() {
  // Set the real donor count as target before animating
  const statsEl = document.querySelector('.hero-stats');
  if (!statsEl) return;

  const donorCounter = statsEl.querySelector('[data-target]');
  if (donorCounter) donorCounter.dataset.target = donors.length;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('[data-target]').forEach(counter => {
          animateCounter(counter, 0, parseInt(counter.dataset.target));
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  observer.observe(statsEl);
}

function animateCounter(el, from, to) {
  const duration = 1800;
  const start    = performance.now();
  const easeOut  = t => 1 - Math.pow(1 - t, 3);

  (function update(now) {
    const p = Math.min((now - start) / duration, 1);
    el.textContent = Math.round(from + (to - from) * easeOut(p)).toLocaleString('ar-SA');
    if (p < 1) requestAnimationFrame(update);
    else el.textContent = to.toLocaleString('ar-SA');
  })(performance.now());
}

/* ======= SMOOTH NAV LINKS ======= */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
    document.getElementById('navLinks').classList.remove('open');
  });
});

/* ======= REVEAL ON LOAD ======= */
window.addEventListener('load', () => {
  document.querySelectorAll('.step-card, .blood-type-card, .faq-item, .donor-card, .request-card')
    .forEach(el => { if (!el.classList.contains('reveal')) el.classList.add('reveal'); });
  initScrollAnimations();
});
