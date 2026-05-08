import { buildSuperQiCheckoutPayload } from './payments.js';

const courses = [
  {
    id: 'sixth-bio-bootcamp',
    title: 'إنقاذ السادس العلمي: أحياء + كيمياء بخطة 45 يوم',
    teacher: 'د. رشا البغدادية',
    city: 'بغداد / المنصور',
    price: 49000,
    rating: 4.9,
    seats: 3120,
    tag: 'الأكثر طلباً',
    accent: 'emerald',
    outcome: 'ملزمة ذكية، اختبارات وزارية، ومراجعة قبل الامتحان بساعتين.',
  },
  {
    id: 'math-weak-net',
    title: 'رياضيات بلا إنترنت: من الصفر إلى 90+',
    teacher: 'أ. مصطفى الموصلّي',
    city: 'نينوى / الموصل',
    price: 39000,
    rating: 4.8,
    seats: 1844,
    tag: 'خفيف للإنترنت',
    accent: 'blue',
    outcome: 'دروس 7 دقائق، بنك أسئلة، ونسخة صوتية للطرق الطويلة.',
  },
  {
    id: 'english-jobs',
    title: 'إنكليزي عملي للجامعة والعمل والسفر',
    teacher: 'م. زينب البصراوية',
    city: 'البصرة / العشار',
    price: 29000,
    rating: 4.7,
    seats: 981,
    tag: 'مهارة عمل',
    accent: 'orange',
    outcome: 'محادثة يومية، CV، مقابلات، ومصطلحات الشركات النفطية.',
  },
];

const problemCards = [
  ['📡', 'الإنترنت يقطع؟ لا تتوقف الدراسة', 'كل درس يتحول تلقائياً إلى نسخة 144p، صوت فقط، PDF مضغوط، وبطاقات مراجعة تعمل بعد التحميل.'],
  ['🗺️', 'فرق المستوى بين المحافظات', 'خارطة مستوى حسب المحافظة والمدرسة تقترح لك خطة واقعية وتجمعك بزملاء قريبين منك للمذاكرة.'],
  ['🤖', 'ازدحام الأسئلة قبل الامتحان', 'مساعد عراقي يفهم اللهجة، يصنّف السؤال حسب المنهج، ويرسل شرحاً قصيراً أو يحجز جلسة مع مدرس موثّق.'],
];

const roadmap = [
  'اختبار تشخيصي باللهجة العراقية يحدد الفجوات خلال 12 دقيقة',
  'خطة يومية حسب الكهرباء والإنترنت وموعد الامتحان الوزاري',
  'ملازم تفاعلية لا تسمح بالتشتت وتختصر المهم من غير حشو',
  'مجموعات محافظة صغيرة مع مشرف يمنع الغش ويشجع الالتزام',
];

const governorates = [
  ['بغداد', 92],
  ['نينوى', 81],
  ['البصرة', 88],
  ['ذي قار', 74],
  ['الأنبار', 69],
  ['كربلاء', 77],
];

const plans = [
  ['طالب مجتهد', 19000, 'شهرياً', ['كل الملازم الخفيفة', 'تحميل 20 درس', 'مساعد أسئلة يومي', 'اختبار أسبوعي']],
  ['إنقاذ وزاري', 49000, 'لخطة 45 يوم', ['خطة مركزة', 'تصحيح يدوي', 'جلسات مباشرة', 'تنبيه ولي الأمر', 'دفع SuperQi تجريبي'], true],
  ['منحة محافظة', 0, 'مدعوم للمتعففين', ['طلب منحة', 'دروس أساسية', 'مجموعة مذاكرة', 'متابعة مشرف']],
];

const formatIqd = (amount) => `${amount.toLocaleString('ar-IQ')} د.ع`;
const icon = (symbol) => `<span class="emoji-icon" aria-hidden="true">${symbol}</span>`;

function renderApp() {
  document.getElementById('root').innerHTML = `
    <header class="site-header">
      <a class="brand" href="#top" aria-label="العودة للبداية">
        <span class="brand-mark">م</span>
        <span><strong>مَنَصّة</strong><small>تعليم عراقي ذكي</small></span>
      </a>
      <nav class="nav" id="nav" aria-label="روابط المنصة">
        ${['الحل', 'الدورات', 'المنح', 'الدفع', 'لوحة الطالب'].map((link) => `<a href="#${link.replace(' ', '-')}">${link}</a>`).join('')}
      </nav>
      <div class="header-actions">
        <a class="ghost-button" href="#الدفع">جرّب الدفع</a>
        <button class="menu-button" id="menuButton" aria-label="فتح القائمة">☰</button>
      </div>
    </header>
    <main>
      ${hero()}
      ${problemSolution()}
      ${coursesSection()}
      ${grantsAndMap()}
      ${paymentSection()}
      ${dashboard()}
    </main>
    <footer class="site-footer"><strong>مَنَصّة العراق التعليمية</strong><span>تعليم راقٍ، خفيف، عادل، ومناسب للواقع العراقي.</span></footer>
    <div id="modalRoot"></div>
  `;
  bindEvents();
}

function hero() {
  return `
    <section id="top" class="hero section-shell">
      <div class="hero-copy reveal">
        <div class="eyebrow">${icon('✨')} صُممت خصيصاً لمشكلة الطالب العراقي الآن</div>
        <h1>منصّة تجعل الدراسة ممكنة حتى لو الإنترنت ضعيف والوقت ضيق.</h1>
        <p>مَنَصّة تجمع المدرّس الموثوق، الملزمة الذكية، المساعد باللهجة العراقية، وخطة الوزاري في تجربة واحدة تعمل على الموبايل وتدعم الدفع المحلي عبر نموذج SuperQi.</p>
        <div class="hero-actions">
          <a class="primary-button" href="#الدورات">ابدأ خطة إنقاذك ‹</a>
          <button class="secondary-button" data-pay="sixth-bio-bootcamp">ادفع تجريبياً بسوبر كي</button>
        </div>
        <div class="trust-row" aria-label="مؤشرات الثقة">
          <span>✅ دروس صوتية للنت الضعيف</span><span>🛡️ مدرسون موثقون</span><span>💳 IQD / SuperQi</span>
        </div>
      </div>
      <div class="hero-panel reveal delay-1" aria-label="لوحة طالب تجريبية">
        <div class="phone-frame">
          <div class="phone-header"><span>خطة اليوم</span><b>74%</b></div>
          <div class="daily-card active"><small>08:30 مساءً</small><strong>كيمياء: الاتزان</strong><span>نسخة صوت + أسئلة وزارية 2014-2025</span></div>
          <div class="daily-card"><small>بعد الدرس</small><strong>اختبار 10 دقائق</strong><span>إذا انقطع النت، تحفظ الإجابات تلقائياً</span></div>
          <div class="ai-bubble">${icon('🤖')}<p>أشرحلك قانون هنري بمثال من قنينة الغاز؟</p></div>
          <div class="signal-card">${icon('📶')} وضع الإنترنت الضعيف مفعل</div>
        </div>
      </div>
    </section>`;
}

function problemSolution() {
  return `
    <section id="الحل" class="section-shell problem-section">
      <div class="section-heading"><span>الفكرة المبدعة</span><h2>نحل ثلاث وجعات حقيقية: ضعف الإنترنت، تشتت المصادر، وصعوبة الدفع.</h2></div>
      <div class="problem-grid">${problemCards.map(([emoji, title, text]) => `<article class="glass-card"><span class="card-icon">${emoji}</span><h3>${title}</h3><p>${text}</p></article>`).join('')}</div>
      <div class="roadmap-card"><div><span class="mini-label">مسار الطالب</span><h3>خوارزمية “لا تضيعني”</h3><p>تسأل الطالب عن مرحلته، محافظته، ساعات الكهرباء، ونوع الإنترنت ثم تبني له خطة عملية لا تشبه الخطط العامة.</p></div><ul>${roadmap.map((item) => `<li>✅ ${item}</li>`).join('')}</ul></div>
    </section>`;
}

function coursesSection() {
  return `
    <section id="الدورات" class="section-shell">
      <div class="section-heading inline-heading"><div><span>سوق تعليمي محلي</span><h2>دورات مصممة للمنهج العراقي والوقت الحقيقي للطالب.</h2></div><a href="#المنح" class="text-link">شاهد المنح ‹</a></div>
      <div class="course-grid">${courses.map((course) => `
        <article class="course-card ${course.accent}">
          <div class="course-top"><span>${course.tag}</span><span>★ ${course.rating}</span></div>
          <h3>${course.title}</h3><p>${course.outcome}</p>
          <div class="teacher-row">🎓 <span>${course.teacher}</span></div><div class="teacher-row">📍 <span>${course.city}</span></div>
          <div class="course-footer"><strong>${formatIqd(course.price)}</strong><button data-pay="${course.id}">اشترك الآن</button></div>
          <small>${course.seats.toLocaleString('ar-IQ')} طالب داخل الخطة</small>
        </article>`).join('')}</div>
    </section>`;
}

function grantsAndMap() {
  return `
    <section id="المنح" class="section-shell split-section">
      <div class="grant-panel"><span class="mini-label">منح وعدالة تعليمية</span><h2>صندوق “طالب ما ينترك”</h2><p>كل اشتراك مدفوع يضيف نقاط دعم تلقائية لطلاب المناطق الأبعد أو العوائل المتعففة. المدير يرى الطلبات، يراجع الوثائق، ويمنح وصولاً مؤقتاً بلا إحراج للطالب.</p><div class="grant-stats"><strong>12,480</strong><span>درس مجاني قابل للتفعيل</span><strong>18</strong><span>محافظة مشمولة</span></div></div>
      <div class="map-panel"><h3>مؤشر الالتزام حسب المحافظة</h3>${governorates.map(([name, value]) => `<div class="progress-row"><span>${name}</span><div><i style="width:${value}%"></i></div><b>${value}%</b></div>`).join('')}</div>
    </section>`;
}

function paymentSection() {
  return `
    <section id="الدفع" class="section-shell payment-section">
      <div class="section-heading"><span>نموذج ربط بوابة الدفع</span><h2>تجربة Checkout عراقية: SuperQi / QiCard بشكل آمن وقابل للتحويل للإنتاج.</h2><p>النموذج لا يطلب مفاتيح حقيقية داخل الواجهة. عند الإنتاج ينتقل إنشاء الطلب والتوقيع إلى الخادم، وتصل نتيجة الدفع عبر Webhook لتفعيل الدورة فوراً.</p></div>
      <div class="plan-grid">${plans.map(([name, price, note, features, featured]) => `<article class="plan-card ${featured ? 'featured' : ''}">${featured ? '<span class="plan-badge">الأفضل للوزاري</span>' : ''}<h3>${name}</h3><strong>${formatIqd(price)}</strong><small>${note}</small><ul>${features.map((feature) => `<li>✅ ${feature}</li>`).join('')}</ul><button data-plan-name="${name}" data-plan-price="${price}">${price === 0 ? 'قدّم على منحة' : 'ادفع بسوبر كي'}</button></article>`).join('')}</div>
    </section>`;
}

function dashboard() {
  return `
    <section id="لوحة-الطالب" class="section-shell dashboard-section">
      <div class="section-heading inline-heading"><div><span>الداخلية</span><h2>لوحة طالب ومدرّس وإدارة — جاهزة كتصور لمنصة كاملة.</h2></div></div>
      <div class="dashboard-grid">
        <div class="dashboard-card large"><h3>📅 جدول ذكي</h3><div class="timeline-item">⏱️ فيزياء — قوانين الحركة <span>25 دقيقة</span></div><div class="timeline-item">☁️ تحميل ملزمة مضغوطة <span>3 MB</span></div><div class="timeline-item">🎧 مراجعة صوتية أثناء الطريق <span>12 دقيقة</span></div></div>
        <div class="dashboard-card"><h3>🤖 مساعد عراقي</h3><p>يفهم: “استاذ شلون أميز بين الاشتقاق والتكامل؟” ويحولها لشرح وتمارين.</p></div>
        <div class="dashboard-card"><h3>👥 حلقات مذاكرة</h3><p>غرف صغيرة حسب المحافظة، المرحلة، والهدف؛ مع نقاط التزام يومية.</p></div>
        <div class="dashboard-card"><h3>📚 ملزمة حية</h3><p>كل صفحة فيها فيديو قصير، سؤال وزاري، ومؤشر: مهم/متوسط/إثرائي.</p></div>
        <div class="dashboard-card"><h3>⚡ مركز المدرّس</h3><p>رفع درس مرة واحدة وتحويله تلقائياً لفيديو خفيف وصوت وPDF وبطاقات.</p></div>
      </div>
    </section>`;
}

function bindEvents() {
  document.getElementById('menuButton').addEventListener('click', () => document.getElementById('nav').classList.toggle('open'));
  document.querySelectorAll('[data-pay]').forEach((button) => button.addEventListener('click', () => openPayment(courses.find((course) => course.id === button.dataset.pay))));
  document.querySelectorAll('[data-plan-name]').forEach((button) => button.addEventListener('click', () => openPayment({ id: button.dataset.planName, title: button.dataset.planName, price: Number(button.dataset.planPrice) })));
}

function openPayment(item) {
  const payload = buildSuperQiCheckoutPayload({ courseId: item.id, amount: item.price, studentPhone: '07701234567', studentName: 'علي من بغداد' });
  document.getElementById('modalRoot').innerHTML = `
    <div class="modal-backdrop" role="dialog" aria-modal="true" aria-label="نموذج الدفع عبر سوبر كي">
      <div class="payment-modal">
        <button class="close-button" id="closePayment" aria-label="إغلاق">×</button>
        <div class="modal-title">${icon('💳')}<div><span>SuperQi Checkout Sandbox</span><h2>${item.title}</h2></div></div>
        <div class="form-grid"><label>اسم الطالب<input id="studentName" value="علي من بغداد" /></label><label>رقم الهاتف العراقي<input id="studentPhone" value="07701234567" inputmode="tel" /></label></div>
        <div class="checkout-preview"><div><span>المبلغ</span><strong>${formatIqd(item.price)}</strong></div><div><span>العملة</span><strong>IQD</strong></div><div><span>الحالة</span><strong>جاهز للتوجيه</strong></div></div>
        <pre id="payloadPreview">${JSON.stringify(payload, null, 2)}</pre>
        <div class="modal-actions"><button class="primary-button" id="successPayment">محاكاة دفع ناجح ‹</button><small>ملاحظة: هذا نموذج واجهة. مفاتيح SuperQi، التوقيع، والتحقق من Webhook يجب أن تكون حصراً في الخادم.</small></div>
      </div>
    </div>`;
  const refreshPayload = () => {
    const nextPayload = buildSuperQiCheckoutPayload({ courseId: item.id, amount: item.price, studentPhone: document.getElementById('studentPhone').value, studentName: document.getElementById('studentName').value });
    document.getElementById('payloadPreview').textContent = JSON.stringify(nextPayload, null, 2);
  };
  document.getElementById('studentName').addEventListener('input', refreshPayload);
  document.getElementById('studentPhone').addEventListener('input', refreshPayload);
  document.getElementById('closePayment').addEventListener('click', closePayment);
  document.getElementById('successPayment').addEventListener('click', closePayment);
}

function closePayment() {
  document.getElementById('modalRoot').innerHTML = '';
}

renderApp();
