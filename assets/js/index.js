// ^ Write your JavaScript code here

var hum = document.querySelector(".hum i");
var links = document.querySelector(".nav-links");
var btnDark = document.querySelector(".bttn");
var spanDark = document.querySelector(".bttn span");
var icon = document.querySelector(".bttn span .icon");
var page = document.querySelector(".page");
var asi = document.querySelector(".asi");
var sid = document.querySelector(".sid");
var x = document.querySelector(".fa-circle-xmark");
var alex = document.querySelector(".alex ");
var Tajawal = document.querySelector(".Tajawal");
var Cairo = document.querySelector(".Cairo ");
var I_alex = document.querySelector(".alex i");
var I_Tajawal = document.querySelector(".Tajawal i");
var I_Cairo = document.querySelector(".Cairo i");
var BtnLeft = document.querySelector("#next-testimonial");
var BtnRight = document.querySelector("#prev-testimonial");
var User = document.querySelector("#testimonials-carousel");
var po = document.querySelectorAll(".carousel-indicator");
var cBlue = document.querySelector('[data-theme="blue"]');
var cGreen = document.querySelector('[data-theme="green"]');
var cRed = document.querySelector('[data-theme="red"]');
var cPurple = document.querySelector('[data-theme="purple"]');
var cOrange = document.querySelector('[data-theme="orange"]');
var cPink = document.querySelector('[data-theme="pink"]');
var btnShow = document.querySelectorAll(".portfolio-filter");

console.log(btnShow);
BtnLeft.addEventListener("click", function () {
  if (User.classList.contains("left-1")) {
    User.classList.replace("left-1", "left-2");
    po[1].classList.add("dark:bg-slate-600");
    po[2].classList.remove("dark:bg-slate-600");
  } else if (User.classList.contains("left-2")) {
    User.classList.replace("left-2", "left-3");
    po[2].classList.add("dark:bg-slate-600");
    po[3].classList.remove("dark:bg-slate-600");
  } else if (User.classList.contains("left-3")) {
    User.classList.remove("left-3");
    po[3].classList.add("dark:bg-slate-600");
    po[0].classList.remove("dark:bg-slate-600");
  } else {
    User.classList.add("left-1");
    po[0].classList.add("dark:bg-slate-600");
    po[1].classList.remove("dark:bg-slate-600");
  }
});
BtnRight.addEventListener("click", function () {
  if (User.classList.contains("left-1")) {
    User.classList.remove("left-1");
    po[1].classList.add("dark:bg-slate-600");
    po[0].classList.remove("dark:bg-slate-600");
  } else if (User.classList.contains("left-2")) {
    User.classList.replace("left-2", "left-1");
    po[2].classList.add("dark:bg-slate-600");
    po[1].classList.remove("dark:bg-slate-600");
  } else if (User.classList.contains("left-3")) {
    User.classList.replace("left-3", "left-2");
    po[3].classList.add("dark:bg-slate-600");
    po[2].classList.remove("dark:bg-slate-600");
  } else {
    User.classList.add("left-3");
    po[0].classList.add("dark:bg-slate-600");
    po[3].classList.remove("dark:bg-slate-600");
  }
});

hum.addEventListener("click", function () {
  if (links.classList.contains("activ")) {
    links.classList.remove("activ");
    hum.classList.replace("fa-bars", "fa-x");
  } else {
    links.classList.add("activ");
    hum.classList.replace("fa-x", "fa-bars");
  }
});
btnDark.addEventListener("click", function () {
  if (btnDark.classList.contains("dark:bg-slate-700")) {
    btnDark.classList.remove("dark:bg-slate-700");
    spanDark.classList.remove("dark:bg-slate-800");
    spanDark.classList.replace("left-1", "right-1");
    icon.classList.replace("fa-moon", "fa-sun");
    icon.classList.add("color-sun");
    page.classList.remove("dark");
    page.classList.add("co-black");
    hum.style.color = "black";
    links.classList.add("Bg-white");
  } else {
    btnDark.classList.add("dark:bg-slate-700");
    spanDark.classList.replace("right-1", "left-1");
    spanDark.classList.add("dark:bg-slate-800");
    icon.classList.replace("fa-sun", "fa-moon");
    icon.classList.remove("color-sun");
    page.classList.add("dark");
    hum.classList.remove("fg-black");
    hum.style.color = "white";
    links.classList.remove("Bg-white");
    page.classList.remove("co-black");
  }
});
asi.addEventListener("click", function () {
  if (!asi.classList.contains("syst")) {
    asi.classList.add("syst");
    sid.classList.remove("d-none");
  }
});
x.addEventListener("click", function () {
  sid.classList.add("d-none");
  asi.classList.remove("syst");
});
alex.addEventListener("click", function () {
  if (I_alex.classList.contains("d-none")) {
    I_alex.classList.remove("d-none");
  }
  if (!I_Tajawal.classList.contains("d-none")) {
    I_Tajawal.classList.add("d-none");
  }
  if (!I_Cairo.classList.contains("d-none")) {
    I_Cairo.classList.add("d-none");
  }
  fwBOld();
});
Tajawal.addEventListener("click", function () {
  if (I_Tajawal.classList.contains("d-none")) {
    I_Tajawal.classList.remove("d-none");
  }
  if (!I_alex.classList.contains("d-none")) {
    I_alex.classList.add("d-none");
  }
  if (!I_Cairo.classList.contains("d-none")) {
    I_Cairo.classList.add("d-none");
  }
  fwBOlder();
});
Cairo.addEventListener("click", function () {
  if (I_Cairo.classList.contains("d-none")) {
    I_Cairo.classList.remove("d-none");
  }
  if (!I_alex.classList.contains("d-none")) {
    I_alex.classList.add("d-none");
  }
  if (!I_Tajawal.classList.contains("d-none")) {
    I_Tajawal.classList.add("d-none");
  }
  fwlighter();
});
function fwBOld() {
  if (!page.classList.contains("fw-Bold")) {
    page.classList.add("fw-Bold");
  }
  if (page.classList.contains("fw-Bolder")) {
    page.classList.remove("fw-Bolder");
  }
  if (page.classList.contains("fw-lighter")) {
    page.classList.remove("fw-lighter");
  }
}
function fwBOlder() {
  if (!page.classList.contains("fw-Bolder")) {
    page.classList.add("fw-Bolder");
  }
  if (page.classList.contains("fw-Bold")) {
    page.classList.remove("fw-Bold");
  }
  if (page.classList.contains("fw-lighter")) {
    page.classList.remove("fw-lighter");
  }
}
function fwlighter() {
  if (!page.classList.contains("fw-lighter")) {
    page.classList.add("fw-lighter");
  }
  if (page.classList.contains("fw-Bold")) {
    page.classList.remove("fw-Bold");
  }
  if (page.classList.contains("fw-Bold")) {
    page.classList.remove("fw-Bold");
  }
}

cBlue.addEventListener("click", function () {
  cBlue.classList.add("active");
  cGreen.classList.remove("active");
  cRed.classList.remove("active");
  cPurple.classList.remove("active");
  cOrange.classList.remove("active");
  cPink.classList.remove("active");
  theme_blue();
});
cGreen.addEventListener("click", function () {
  cGreen.classList.add("active");
  cBlue.classList.remove("active");
  cRed.classList.remove("active");
  cPurple.classList.remove("active");
  cOrange.classList.remove("active");
  cPink.classList.remove("active");
  theme_green();
});
cRed.addEventListener("click", function () {
  cRed.classList.add("active");
  cBlue.classList.remove("active");
  cGreen.classList.remove("active");
  cPurple.classList.remove("active");
  cOrange.classList.remove("active");
  cPink.classList.remove("active");
  theme_red();
});
cPurple.addEventListener("click", function () {
  cPurple.classList.add("active");
  cBlue.classList.remove("active");
  cGreen.classList.remove("active");
  cRed.classList.remove("active");
  cOrange.classList.remove("active");
  cPink.classList.remove("active");
  theme_purple();
});
cOrange.addEventListener("click", function () {
  cOrange.classList.add("active");
  cBlue.classList.remove("active");
  cGreen.classList.remove("active");
  cRed.classList.remove("active");
  cPurple.classList.remove("active");
  cPink.classList.remove("active");
  theme_orange();
});

cPink.addEventListener("click", function () {
  cPink.classList.add("active");
  cBlue.classList.remove("active");
  cGreen.classList.remove("active");
  cRed.classList.remove("active");
  cPurple.classList.remove("active");
  cOrange.classList.remove("active");
  theme_pink();
});

function theme_blue() {
  document.documentElement.style.setProperty("--color-primary", "#3b82f6");
  document.documentElement.style.setProperty("--color-secondary", "#6366f1");
  document.documentElement.style.setProperty("--color-accent", "#06b6d4");
}

function theme_green() {
  document.documentElement.style.setProperty("--color-primary", "#22c55e");
  document.documentElement.style.setProperty("--color-secondary", "#10b981");
  document.documentElement.style.setProperty("--color-accent", "#84cc16");
}

function theme_red() {
  document.documentElement.style.setProperty("--color-primary", "#f43f5e");
  document.documentElement.style.setProperty("--color-secondary", "#ef4444");
  document.documentElement.style.setProperty("--color-accent", "#f97316");
}

function theme_purple() {
  document.documentElement.style.setProperty("--color-primary", "#8b5cf6");
  document.documentElement.style.setProperty("--color-secondary", "#a855f7");
  document.documentElement.style.setProperty("--color-accent", "#6366f1");
}

function theme_orange() {
  document.documentElement.style.setProperty("--color-primary", "#f97316");
  document.documentElement.style.setProperty("--color-secondary", "#fb923c");
  document.documentElement.style.setProperty("--color-accent", "#eab308");
}

function theme_pink() {
  document.documentElement.style.setProperty("--color-primary", "#ec4899");
  document.documentElement.style.setProperty("--color-secondary", "#f43f5e");
  document.documentElement.style.setProperty("--color-accent", "#8b5cf6");
}

function allProject() {
  cartona = `
    <div
              class="portfolio-item group relative bg-slate-50 dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 hover:border-primary transition-all duration-300"
              data-category="web"
            >
              <div class="relative h-72 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  src="assets/imgs/portfolio-1-BqicZ04C.webp"
                  alt="modern e-commerce website design with purple gradient, shopping cart interface, product showcase"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></div>
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between mb-3">
                  <span
                    class="px-4 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium"
                    >موقع ويب</span
                  >
                  <div class="flex gap-2">
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-primary transition-colors duration-300 group"
                      aria-label="معاينة المشروع"
                    >
                      <i
                        class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-primary transition-colors duration-300 group"
                      aria-label="كود المشروع على GitHub"
                    >
                      <i
                        class="fa-brands fa-github text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                  </div>
                </div>
                <h3 class="text-2xl font-bold mb-2">متجر إلكتروني متكامل</h3>
                <p class="text-slate-500 dark:text-slate-400 mb-4">
                  منصة تجارة إلكترونية حديثة مع نظام دفع آمن وإدارة المنتجات
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >React</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Node.js</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >MongoDB</span
                  >
                </div>
              </div>
            </div>

            <div
              class="portfolio-item group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 hover:border-secondary transition-all duration-300"
              data-category="app"
            >
              <div class="relative h-72 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  src="assets/imgs/portfolio-2-D0_acfF_.webp"
                  alt="mobile task management app interface with colorful cards, todo list, modern UI design"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></div>
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between mb-3">
                  <span
                    class="px-4 py-1 bg-secondary/20 text-secondary rounded-full text-sm font-medium"
                    >تطبيق</span
                  >
                  <div class="flex space-x-2">
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors duration-300 group"
                      aria-label="معاينة المشروع"
                    >
                      <i
                        class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors duration-300 group"
                      aria-label="كود المشروع على GitHub"
                    >
                      <i
                        class="fa-brands fa-github text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                  </div>
                </div>
                <h3 class="text-2xl font-bold mb-2">تطبيق إدارة المهام</h3>
                <p class="text-slate-500 dark:text-slate-400 mb-4">
                  تطبيق ويب تفاعلي لإدارة المهام مع ميزات التعاون الجماعي
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Vue.js</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Firebase</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Tailwind</span
                  >
                </div>
              </div>
            </div>

            <div
              class="portfolio-item group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 hover:border-accent transition-all duration-300"
              data-category="design"
            >
              <div class="relative h-72 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  src="assets/imgs/portfolio-3-uJsBXCgl.webp"
                  alt="modern portfolio website design with minimalist layout, creative typography, pink and purple accents"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></div>
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between mb-3">
                  <span
                    class="px-4 py-1 bg-accent/20 text-accent rounded-full text-sm font-medium"
                    >تصميم</span
                  >
                  <div class="flex space-x-2">
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-accent transition-colors duration-300 group"
                      aria-label="معاينة المشروع"
                    >
                      <i
                        class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-accent transition-colors duration-300 group"
                      aria-label="تصميم المشروع على Figma"
                    >
                      <i
                        class="fa-brands fa-figma text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                  </div>
                </div>
                <h3 class="text-2xl font-bold mb-2">موقع شخصي إبداعي</h3>
                <p class="text-slate-500 dark:text-slate-400 mb-4">
                  تصميم موقع شخصي بأسلوب عصري وألوان جريئة
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Figma</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >UI/UX</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Prototype</span
                  >
                </div>
              </div>
            </div>

            <div
              class="portfolio-item group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 hover:border-primary transition-all duration-300"
              data-category="web"
            >
              <div class="relative h-72 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  src="assets/imgs/portfolio-4-Czusdp5K.webp"
                  alt="corporate business website with professional layout, blue and white color scheme, modern design"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></div>
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between mb-3">
                  <span
                    class="px-4 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium"
                    >موقع ويب</span
                  >
                  <div class="flex space-x-2">
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-primary transition-colors duration-300 group"
                      aria-label="معاينة المشروع"
                    >
                      <i
                        class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-primary transition-colors duration-300 group"
                      aria-label="كود المشروع على GitHub"
                    >
                      <i
                        class="fa-brands fa-github text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                  </div>
                </div>
                <h3 class="text-2xl font-bold mb-2">موقع شركة استشارية</h3>
                <p class="text-slate-500 dark:text-slate-400 mb-4">
                  موقع احترافي لشركة استشارات مع نظام حجز المواعيد
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Next.js</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >TypeScript</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Prisma</span
                  >
                </div>
              </div>
            </div>

            <div
              class="portfolio-item group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 hover:border-secondary transition-all duration-300"
              data-category="app"
            >
              <div class="relative h-72 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  src="assets/imgs/portfolio-5-ChqqtI-W.webp"
                  alt="social media dashboard with analytics charts, user engagement metrics, modern interface design"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></div>
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between mb-3">
                  <span
                    class="px-4 py-1 bg-secondary/20 text-secondary rounded-full text-sm font-medium"
                    >تطبيق</span
                  >
                  <div class="flex space-x-2">
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors duration-300 group"
                      aria-label="معاينة المشروع"
                    >
                      <i
                        class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors duration-300 group"
                      aria-label="كود المشروع على GitHub"
                    >
                      <i
                        class="fa-brands fa-github text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                  </div>
                </div>
                <h3 class="text-2xl font-bold mb-2">لوحة تحليلات اجتماعية</h3>
                <p class="text-slate-500 dark:text-slate-400 mb-4">
                  منصة تحليل وإدارة حسابات التواصل الاجتماعي
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >React</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Chart.js</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >API</span
                  >
                </div>
              </div>
            </div>

            <div
              class="portfolio-item group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 hover:border-accent transition-all duration-300"
              data-category="ecommerce"
            >
              <div class="relative h-72 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  src="assets/imgs/portfolio-6-C9bxzsei.webp"
                  alt="fashion e-commerce website with luxury product display, elegant design, shopping experience"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></div>
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between mb-3">
                  <span
                    class="px-4 py-1 bg-accent/20 text-accent rounded-full text-sm font-medium"
                    >تجارة</span
                  >
                  <div class="flex space-x-2">
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-accent transition-colors duration-300 group"
                      aria-label="معاينة المشروع"
                    >
                      <i
                        class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-accent transition-colors duration-300 group"
                      aria-label="كود المشروع على GitHub"
                    >
                      <i
                        class="fa-brands fa-github text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                  </div>
                </div>
                <h3 class="text-2xl font-bold mb-2">متجر أزياء فاخر</h3>
                <p class="text-slate-500 dark:text-slate-400 mb-4">
                  منصة تسوق راقية للأزياء مع تجربة مستخدم استثنائية
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Next.js</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Stripe</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Sanity</span
                  >
                </div>
              </div>
            </div>

            <div
              class="portfolio-item group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 hover:border-primary transition-all duration-300"
              data-category="web"
            >
              <div class="relative h-72 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  src="assets/imgs/portfolio-7-BXDNVwGk.webp"
                  alt="restaurant website with food menu, online ordering system, appetizing food photography"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></div>
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between mb-3">
                  <span
                    class="px-4 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium"
                    >موقع ويب</span
                  >
                  <div class="flex space-x-2">
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-primary transition-colors duration-300 group"
                      aria-label="معاينة المشروع"
                    >
                      <i
                        class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-primary transition-colors duration-300 group"
                      aria-label="كود المشروع على GitHub"
                    >
                      <i
                        class="fa-brands fa-github text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                  </div>
                </div>
                <h3 class="text-2xl font-bold mb-2">موقع مطعم وتوصيل</h3>
                <p class="text-slate-500 dark:text-slate-400 mb-4">
                  منصة طلب طعام مع نظام توصيل وتتبع الطلبات
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >React</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Express</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >PostgreSQL</span
                  >
                </div>
              </div>
            </div>

            <div
              class="portfolio-item group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 hover:border-secondary transition-all duration-300"
              data-category="app"
            >
              <div class="relative h-72 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  src="assets/imgs/portfolio-8-BnHB_F_a.webp"
                  alt="fitness tracking app interface with workout plans, progress charts, health metrics dashboard"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></div>
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between mb-3">
                  <span
                    class="px-4 py-1 bg-secondary/20 text-secondary rounded-full text-sm font-medium"
                    >تطبيق</span
                  >
                  <div class="flex space-x-2">
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors duration-300 group"
                      aria-label="معاينة المشروع"
                    >
                      <i
                        class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors duration-300 group"
                      aria-label="كود المشروع على GitHub"
                    >
                      <i
                        class="fa-brands fa-github text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                  </div>
                </div>
                <h3 class="text-2xl font-bold mb-2">تطبيق لياقة بدنية</h3>
                <p class="text-slate-500 dark:text-slate-400 mb-4">
                  تطبيق متكامل لتتبع التمارين والتغذية والتقدم
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >React Native</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Redux</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Firebase</span
                  >
                </div>
              </div>
            </div>

            <div
              class="portfolio-item group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 hover:border-accent transition-all duration-300"
              data-category="design"
            >
              <div class="relative h-72 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  src="assets/imgs/portfolio-9-Q6q-wpwU.webp"
                  alt="mobile app ui design mockup with colorful screens, modern interface, user experience showcase"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></div>
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between mb-3">
                  <span
                    class="px-4 py-1 bg-accent/20 text-accent rounded-full text-sm font-medium"
                    >تصميم</span
                  >
                  <div class="flex space-x-2">
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-accent transition-colors duration-300 group"
                      aria-label="معاينة المشروع"
                    >
                      <i
                        class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-accent transition-colors duration-300 group"
                      aria-label="تصميم المشروع على Figma"
                    >
                      <i
                        class="fa-brands fa-figma text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                  </div>
                </div>
                <h3 class="text-2xl font-bold mb-2">تصميم تطبيق جوال</h3>
                <p class="text-slate-500 dark:text-slate-400 mb-4">
                  تصميم UI/UX كامل لتطبيق جوال متعدد الوظائف
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Figma</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Adobe XD</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Sketch</span
                  >
                </div>
              </div>
            </div>
    
    `;

  displayProject(cartona);
}
allProject();

function website() {
  cartona = `
    <div
              class="portfolio-item group relative bg-slate-50 dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 hover:border-primary transition-all duration-300"
              data-category="web"
            >
              <div class="relative h-72 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  src="assets/imgs/portfolio-1-BqicZ04C.webp"
                  alt="modern e-commerce website design with purple gradient, shopping cart interface, product showcase"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></div>
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between mb-3">
                  <span
                    class="px-4 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium"
                    >موقع ويب</span
                  >
                  <div class="flex gap-2">
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-primary transition-colors duration-300 group"
                      aria-label="معاينة المشروع"
                    >
                      <i
                        class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-primary transition-colors duration-300 group"
                      aria-label="كود المشروع على GitHub"
                    >
                      <i
                        class="fa-brands fa-github text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                  </div>
                </div>
                <h3 class="text-2xl font-bold mb-2">متجر إلكتروني متكامل</h3>
                <p class="text-slate-500 dark:text-slate-400 mb-4">
                  منصة تجارة إلكترونية حديثة مع نظام دفع آمن وإدارة المنتجات
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >React</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Node.js</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >MongoDB</span
                  >
                </div>
              </div>
            </div>


            <div
              class="portfolio-item group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 hover:border-primary transition-all duration-300"
              data-category="web"
            >
              <div class="relative h-72 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  src="assets/imgs/portfolio-4-Czusdp5K.webp"
                  alt="corporate business website with professional layout, blue and white color scheme, modern design"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></div>
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between mb-3">
                  <span
                    class="px-4 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium"
                    >موقع ويب</span
                  >
                  <div class="flex space-x-2">
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-primary transition-colors duration-300 group"
                      aria-label="معاينة المشروع"
                    >
                      <i
                        class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-primary transition-colors duration-300 group"
                      aria-label="كود المشروع على GitHub"
                    >
                      <i
                        class="fa-brands fa-github text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                  </div>
                </div>
                <h3 class="text-2xl font-bold mb-2">موقع شركة استشارية</h3>
                <p class="text-slate-500 dark:text-slate-400 mb-4">
                  موقع احترافي لشركة استشارات مع نظام حجز المواعيد
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Next.js</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >TypeScript</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Prisma</span
                  >
                </div>
              </div>
            </div>


            <div
              class="portfolio-item group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 hover:border-primary transition-all duration-300"
              data-category="web"
            >
              <div class="relative h-72 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  src="assets/imgs/portfolio-7-BXDNVwGk.webp"
                  alt="restaurant website with food menu, online ordering system, appetizing food photography"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></div>
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between mb-3">
                  <span
                    class="px-4 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium"
                    >موقع ويب</span
                  >
                  <div class="flex space-x-2">
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-primary transition-colors duration-300 group"
                      aria-label="معاينة المشروع"
                    >
                      <i
                        class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-primary transition-colors duration-300 group"
                      aria-label="كود المشروع على GitHub"
                    >
                      <i
                        class="fa-brands fa-github text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                  </div>
                </div>
                <h3 class="text-2xl font-bold mb-2">موقع مطعم وتوصيل</h3>
                <p class="text-slate-500 dark:text-slate-400 mb-4">
                  منصة طلب طعام مع نظام توصيل وتتبع الطلبات
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >React</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Express</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >PostgreSQL</span
                  >
                </div>
              </div>
            </div>
    `;
  displayProject(cartona);
}
function app() {
  cartona = `
    <div
              class="portfolio-item group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 hover:border-secondary transition-all duration-300"
              data-category="app"
            >
              <div class="relative h-72 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  src="assets/imgs/portfolio-2-D0_acfF_.webp"
                  alt="mobile task management app interface with colorful cards, todo list, modern UI design"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></div>
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between mb-3">
                  <span
                    class="px-4 py-1 bg-secondary/20 text-secondary rounded-full text-sm font-medium"
                    >تطبيق</span
                  >
                  <div class="flex space-x-2">
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors duration-300 group"
                      aria-label="معاينة المشروع"
                    >
                      <i
                        class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors duration-300 group"
                      aria-label="كود المشروع على GitHub"
                    >
                      <i
                        class="fa-brands fa-github text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                  </div>
                </div>
                <h3 class="text-2xl font-bold mb-2">تطبيق إدارة المهام</h3>
                <p class="text-slate-500 dark:text-slate-400 mb-4">
                  تطبيق ويب تفاعلي لإدارة المهام مع ميزات التعاون الجماعي
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Vue.js</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Firebase</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Tailwind</span
                  >
                </div>
              </div>
            </div>
<div
              class="portfolio-item group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 hover:border-secondary transition-all duration-300"
              data-category="app"
            >
              <div class="relative h-72 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  src="assets/imgs/portfolio-5-ChqqtI-W.webp"
                  alt="social media dashboard with analytics charts, user engagement metrics, modern interface design"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></div>
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between mb-3">
                  <span
                    class="px-4 py-1 bg-secondary/20 text-secondary rounded-full text-sm font-medium"
                    >تطبيق</span
                  >
                  <div class="flex space-x-2">
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors duration-300 group"
                      aria-label="معاينة المشروع"
                    >
                      <i
                        class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors duration-300 group"
                      aria-label="كود المشروع على GitHub"
                    >
                      <i
                        class="fa-brands fa-github text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                  </div>
                </div>
                <h3 class="text-2xl font-bold mb-2">لوحة تحليلات اجتماعية</h3>
                <p class="text-slate-500 dark:text-slate-400 mb-4">
                  منصة تحليل وإدارة حسابات التواصل الاجتماعي
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >React</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Chart.js</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >API</span
                  >
                </div>
              </div>
            </div>
            
            <div
              class="portfolio-item group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 hover:border-secondary transition-all duration-300"
              data-category="app"
            >
              <div class="relative h-72 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  src="assets/imgs/portfolio-8-BnHB_F_a.webp"
                  alt="fitness tracking app interface with workout plans, progress charts, health metrics dashboard"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></div>
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between mb-3">
                  <span
                    class="px-4 py-1 bg-secondary/20 text-secondary rounded-full text-sm font-medium"
                    >تطبيق</span
                  >
                  <div class="flex space-x-2">
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors duration-300 group"
                      aria-label="معاينة المشروع"
                    >
                      <i
                        class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors duration-300 group"
                      aria-label="كود المشروع على GitHub"
                    >
                      <i
                        class="fa-brands fa-github text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                  </div>
                </div>
                <h3 class="text-2xl font-bold mb-2">تطبيق لياقة بدنية</h3>
                <p class="text-slate-500 dark:text-slate-400 mb-4">
                  تطبيق متكامل لتتبع التمارين والتغذية والتقدم
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >React Native</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Redux</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Firebase</span
                  >
                </div>
              </div>
            </div>
    `;
  displayProject(cartona);
}
function disegn() {
  cartona = `
    <div
              class="portfolio-item group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 hover:border-accent transition-all duration-300"
              data-category="design"
            >
              <div class="relative h-72 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  src="assets/imgs/portfolio-3-uJsBXCgl.webp"
                  alt="modern portfolio website design with minimalist layout, creative typography, pink and purple accents"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></div>
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between mb-3">
                  <span
                    class="px-4 py-1 bg-accent/20 text-accent rounded-full text-sm font-medium"
                    >تصميم</span
                  >
                  <div class="flex space-x-2">
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-accent transition-colors duration-300 group"
                      aria-label="معاينة المشروع"
                    >
                      <i
                        class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-accent transition-colors duration-300 group"
                      aria-label="تصميم المشروع على Figma"
                    >
                      <i
                        class="fa-brands fa-figma text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                  </div>
                </div>
                <h3 class="text-2xl font-bold mb-2">موقع شخصي إبداعي</h3>
                <p class="text-slate-500 dark:text-slate-400 mb-4">
                  تصميم موقع شخصي بأسلوب عصري وألوان جريئة
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Figma</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >UI/UX</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Prototype</span
                  >
                </div>
              </div>
            </div>

            <div
              class="portfolio-item group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 hover:border-accent transition-all duration-300"
              data-category="design"
            >
              <div class="relative h-72 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  src="assets/imgs/portfolio-9-Q6q-wpwU.webp"
                  alt="mobile app ui design mockup with colorful screens, modern interface, user experience showcase"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></div>
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between mb-3">
                  <span
                    class="px-4 py-1 bg-accent/20 text-accent rounded-full text-sm font-medium"
                    >تصميم</span
                  >
                  <div class="flex space-x-2">
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-accent transition-colors duration-300 group"
                      aria-label="معاينة المشروع"
                    >
                      <i
                        class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-accent transition-colors duration-300 group"
                      aria-label="تصميم المشروع على Figma"
                    >
                      <i
                        class="fa-brands fa-figma text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                  </div>
                </div>
                <h3 class="text-2xl font-bold mb-2">تصميم تطبيق جوال</h3>
                <p class="text-slate-500 dark:text-slate-400 mb-4">
                  تصميم UI/UX كامل لتطبيق جوال متعدد الوظائف
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Figma</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Adobe XD</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Sketch</span
                  >
                </div>
              </div>
            </div>
    `;
  displayProject(cartona);
}
function drob() {
  cartona = `
    <div
              class="portfolio-item group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 hover:border-accent transition-all duration-300"
              data-category="ecommerce"
            >
              <div class="relative h-72 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  src="assets/imgs/portfolio-6-C9bxzsei.webp"
                  alt="fashion e-commerce website with luxury product display, elegant design, shopping experience"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></div>
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between mb-3">
                  <span
                    class="px-4 py-1 bg-accent/20 text-accent rounded-full text-sm font-medium"
                    >تجارة</span
                  >
                  <div class="flex space-x-2">
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-accent transition-colors duration-300 group"
                      aria-label="معاينة المشروع"
                    >
                      <i
                        class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-accent transition-colors duration-300 group"
                      aria-label="كود المشروع على GitHub"
                    >
                      <i
                        class="fa-brands fa-github text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                  </div>
                </div>
                <h3 class="text-2xl font-bold mb-2">متجر أزياء فاخر</h3>
                <p class="text-slate-500 dark:text-slate-400 mb-4">
                  منصة تسوق راقية للأزياء مع تجربة مستخدم استثنائية
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Next.js</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Stripe</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >Sanity</span
                  >
                </div>
              </div>
            </div>
    `;
  displayProject(cartona);
}

btnShow[0].addEventListener("click", function () {
  if (!btnShow[0].classList.contains("from-primary")) {
    btnShow[0].classList.add(
      "bg-linear-to-r",
      "from-primary",
      "to-secondary",
      "text-white",
      "hover:shadow-lg",
      "hover:shadow-primary/50",
    );
    btnShow[0].classList.remove(
      "bg-white",
      "dark:bg-slate-800",
      "text-slate-600",
      "dark:text-slate-300",
      "hover:bg-slate-100",
      "dark:hover:bg-slate-700",
      "border",
      "border-slate-300",
      "dark:border-slate-700",
    );
  }
  if (btnShow[1].classList.contains("from-primary")) {
    btnShow[1].classList.remove(
      "bg-linear-to-r",
      "from-primary",
      "to-secondary",
      "text-white",
      "hover:shadow-lg",
      "hover:shadow-primary/50",
    );
    btnShow[1].classList.add(
      "bg-white",
      "dark:bg-slate-800",
      "text-slate-600",
      "dark:text-slate-300",
      "hover:bg-slate-100",
      "dark:hover:bg-slate-700",
      "border",
      "border-slate-300",
      "dark:border-slate-700",
    );
  }
  if (btnShow[2].classList.contains("from-primary")) {
    btnShow[2].classList.remove(
      "bg-linear-to-r",
      "from-primary",
      "to-secondary",
      "text-white",
      "hover:shadow-lg",
      "hover:shadow-primary/50",
    );
    btnShow[2].classList.add(
      "bg-white",
      "dark:bg-slate-800",
      "text-slate-600",
      "dark:text-slate-300",
      "hover:bg-slate-100",
      "dark:hover:bg-slate-700",
      "border",
      "border-slate-300",
      "dark:border-slate-700",
    );
  }
  if (btnShow[3].classList.contains("from-primary")) {
    btnShow[3].classList.remove(
      "bg-linear-to-r",
      "from-primary",
      "to-secondary",
      "text-white",
      "hover:shadow-lg",
      "hover:shadow-primary/50",
    );
    btnShow[3].classList.add(
      "bg-white",
      "dark:bg-slate-800",
      "text-slate-600",
      "dark:text-slate-300",
      "hover:bg-slate-100",
      "dark:hover:bg-slate-700",
      "border",
      "border-slate-300",
      "dark:border-slate-700",
    );
  }
  if (btnShow[4].classList.contains("from-primary")) {
    btnShow[4].classList.remove(
      "bg-linear-to-r",
      "from-primary",
      "to-secondary",
      "text-white",
      "hover:shadow-lg",
      "hover:shadow-primary/50",
    );
    btnShow[4].classList.add(
      "bg-white",
      "dark:bg-slate-800",
      "text-slate-600",
      "dark:text-slate-300",
      "hover:bg-slate-100",
      "dark:hover:bg-slate-700",
      "border",
      "border-slate-300",
      "dark:border-slate-700",
    );
  }

  allProject();
});
btnShow[1].addEventListener("click", function () {
  if (!btnShow[1].classList.contains("from-primary")) {
    btnShow[1].classList.add(
      "bg-linear-to-r",
      "from-primary",
      "to-secondary",
      "text-white",
      "hover:shadow-lg",
      "hover:shadow-primary/50",
    );
    btnShow[1].classList.remove(
      "bg-white",
      "dark:bg-slate-800",
      "text-slate-600",
      "dark:text-slate-300",
      "hover:bg-slate-100",
      "dark:hover:bg-slate-700",
      "border",
      "border-slate-300",
      "dark:border-slate-700",
    );
  }

  if (btnShow[0].classList.contains("from-primary")) {
    btnShow[0].classList.remove(
      "bg-linear-to-r",
      "from-primary",
      "to-secondary",
      "text-white",
      "hover:shadow-lg",
      "hover:shadow-primary/50",
    );
    btnShow[0].classList.add(
      "bg-white",
      "dark:bg-slate-800",
      "text-slate-600",
      "dark:text-slate-300",
      "hover:bg-slate-100",
      "dark:hover:bg-slate-700",
      "border",
      "border-slate-300",
      "dark:border-slate-700",
    );
  }
  if (btnShow[2].classList.contains("from-primary")) {
    btnShow[2].classList.remove(
      "bg-linear-to-r",
      "from-primary",
      "to-secondary",
      "text-white",
      "hover:shadow-lg",
      "hover:shadow-primary/50",
    );
    btnShow[2].classList.add(
      "bg-white",
      "dark:bg-slate-800",
      "text-slate-600",
      "dark:text-slate-300",
      "hover:bg-slate-100",
      "dark:hover:bg-slate-700",
      "border",
      "border-slate-300",
      "dark:border-slate-700",
    );
  }
  if (btnShow[3].classList.contains("from-primary")) {
    btnShow[3].classList.remove(
      "bg-linear-to-r",
      "from-primary",
      "to-secondary",
      "text-white",
      "hover:shadow-lg",
      "hover:shadow-primary/50",
    );
    btnShow[3].classList.add(
      "bg-white",
      "dark:bg-slate-800",
      "text-slate-600",
      "dark:text-slate-300",
      "hover:bg-slate-100",
      "dark:hover:bg-slate-700",
      "border",
      "border-slate-300",
      "dark:border-slate-700",
    );
  }
  if (btnShow[4].classList.contains("from-primary")) {
    btnShow[4].classList.remove(
      "bg-linear-to-r",
      "from-primary",
      "to-secondary",
      "text-white",
      "hover:shadow-lg",
      "hover:shadow-primary/50",
    );
    btnShow[4].classList.add(
      "bg-white",
      "dark:bg-slate-800",
      "text-slate-600",
      "dark:text-slate-300",
      "hover:bg-slate-100",
      "dark:hover:bg-slate-700",
      "border",
      "border-slate-300",
      "dark:border-slate-700",
    );
  }

  website();
});
btnShow[2].addEventListener("click", function () {
  if (!btnShow[2].classList.contains("from-primary")) {
    btnShow[2].classList.add(
      "bg-linear-to-r",
      "from-primary",
      "to-secondary",
      "text-white",
      "hover:shadow-lg",
      "hover:shadow-primary/50",
    );
    btnShow[2].classList.remove(
      "bg-white",
      "dark:bg-slate-800",
      "text-slate-600",
      "dark:text-slate-300",
      "hover:bg-slate-100",
      "dark:hover:bg-slate-700",
      "border",
      "border-slate-300",
      "dark:border-slate-700",
    );
  }
  if (btnShow[0].classList.contains("from-primary")) {
    btnShow[0].classList.remove(
      "bg-linear-to-r",
      "from-primary",
      "to-secondary",
      "text-white",
      "hover:shadow-lg",
      "hover:shadow-primary/50",
    );
    btnShow[0].classList.add(
      "bg-white",
      "dark:bg-slate-800",
      "text-slate-600",
      "dark:text-slate-300",
      "hover:bg-slate-100",
      "dark:hover:bg-slate-700",
      "border",
      "border-slate-300",
      "dark:border-slate-700",
    );
  }
  if (btnShow[1].classList.contains("from-primary")) {
    btnShow[1].classList.remove(
      "bg-linear-to-r",
      "from-primary",
      "to-secondary",
      "text-white",
      "hover:shadow-lg",
      "hover:shadow-primary/50",
    );
    btnShow[1].classList.add(
      "bg-white",
      "dark:bg-slate-800",
      "text-slate-600",
      "dark:text-slate-300",
      "hover:bg-slate-100",
      "dark:hover:bg-slate-700",
      "border",
      "border-slate-300",
      "dark:border-slate-700",
    );
  }
  if (btnShow[3].classList.contains("from-primary")) {
    btnShow[3].classList.remove(
      "bg-linear-to-r",
      "from-primary",
      "to-secondary",
      "text-white",
      "hover:shadow-lg",
      "hover:shadow-primary/50",
    );
    btnShow[3].classList.add(
      "bg-white",
      "dark:bg-slate-800",
      "text-slate-600",
      "dark:text-slate-300",
      "hover:bg-slate-100",
      "dark:hover:bg-slate-700",
      "border",
      "border-slate-300",
      "dark:border-slate-700",
    );
  }
  if (btnShow[4].classList.contains("from-primary")) {
    btnShow[4].classList.remove(
      "bg-linear-to-r",
      "from-primary",
      "to-secondary",
      "text-white",
      "hover:shadow-lg",
      "hover:shadow-primary/50",
    );
    btnShow[4].classList.add(
      "bg-white",
      "dark:bg-slate-800",
      "text-slate-600",
      "dark:text-slate-300",
      "hover:bg-slate-100",
      "dark:hover:bg-slate-700",
      "border",
      "border-slate-300",
      "dark:border-slate-700",
    );
  }

  app();
});
btnShow[3].addEventListener("click", function () {
  if (!btnShow[3].classList.contains("from-primary")) {
    btnShow[3].classList.add(
      "bg-linear-to-r",
      "from-primary",
      "to-secondary",
      "text-white",
      "hover:shadow-lg",
      "hover:shadow-primary/50",
    );
    btnShow[3].classList.remove(
      "bg-white",
      "dark:bg-slate-800",
      "text-slate-600",
      "dark:text-slate-300",
      "hover:bg-slate-100",
      "dark:hover:bg-slate-700",
      "border",
      "border-slate-300",
      "dark:border-slate-700",
    );
  }
  if (btnShow[0].classList.contains("from-primary")) {
    btnShow[0].classList.remove(
      "bg-linear-to-r",
      "from-primary",
      "to-secondary",
      "text-white",
      "hover:shadow-lg",
      "hover:shadow-primary/50",
    );
    btnShow[0].classList.add(
      "bg-white",
      "dark:bg-slate-800",
      "text-slate-600",
      "dark:text-slate-300",
      "hover:bg-slate-100",
      "dark:hover:bg-slate-700",
      "border",
      "border-slate-300",
      "dark:border-slate-700",
    );
  }
  if (btnShow[1].classList.contains("from-primary")) {
    btnShow[1].classList.remove(
      "bg-linear-to-r",
      "from-primary",
      "to-secondary",
      "text-white",
      "hover:shadow-lg",
      "hover:shadow-primary/50",
    );
    btnShow[1].classList.add(
      "bg-white",
      "dark:bg-slate-800",
      "text-slate-600",
      "dark:text-slate-300",
      "hover:bg-slate-100",
      "dark:hover:bg-slate-700",
      "border",
      "border-slate-300",
      "dark:border-slate-700",
    );
  }
  if (btnShow[2].classList.contains("from-primary")) {
    btnShow[2].classList.remove(
      "bg-linear-to-r",
      "from-primary",
      "to-secondary",
      "text-white",
      "hover:shadow-lg",
      "hover:shadow-primary/50",
    );
    btnShow[2].classList.add(
      "bg-white",
      "dark:bg-slate-800",
      "text-slate-600",
      "dark:text-slate-300",
      "hover:bg-slate-100",
      "dark:hover:bg-slate-700",
      "border",
      "border-slate-300",
      "dark:border-slate-700",
    );
  }
  if (btnShow[4].classList.contains("from-primary")) {
    btnShow[4].classList.remove(
      "bg-linear-to-r",
      "from-primary",
      "to-secondary",
      "text-white",
      "hover:shadow-lg",
      "hover:shadow-primary/50",
    );
    btnShow[4].classList.add(
      "bg-white",
      "dark:bg-slate-800",
      "text-slate-600",
      "dark:text-slate-300",
      "hover:bg-slate-100",
      "dark:hover:bg-slate-700",
      "border",
      "border-slate-300",
      "dark:border-slate-700",
    );
  }

  disegn();
});
btnShow[4].addEventListener("click", function () {
  if (!btnShow[4].classList.contains("from-primary")) {
    btnShow[4].classList.add(
      "bg-linear-to-r",
      "from-primary",
      "to-secondary",
      "text-white",
      "hover:shadow-lg",
      "hover:shadow-primary/50",
    );
    btnShow[4].classList.remove(
      "bg-white",
      "dark:bg-slate-800",
      "text-slate-600",
      "dark:text-slate-300",
      "hover:bg-slate-100",
      "dark:hover:bg-slate-700",
      "border",
      "border-slate-300",
      "dark:border-slate-700",
    );
  }
  if (btnShow[0].classList.contains("from-primary")) {
    btnShow[0].classList.remove(
      "bg-linear-to-r",
      "from-primary",
      "to-secondary",
      "text-white",
      "hover:shadow-lg",
      "hover:shadow-primary/50",
    );
    btnShow[0].classList.add(
      "bg-white",
      "dark:bg-slate-800",
      "text-slate-600",
      "dark:text-slate-300",
      "hover:bg-slate-100",
      "dark:hover:bg-slate-700",
      "border",
      "border-slate-300",
      "dark:border-slate-700",
    );
  }
  if (btnShow[1].classList.contains("from-primary")) {
    btnShow[1].classList.remove(
      "bg-linear-to-r",
      "from-primary",
      "to-secondary",
      "text-white",
      "hover:shadow-lg",
      "hover:shadow-primary/50",
    );
    btnShow[1].classList.add(
      "bg-white",
      "dark:bg-slate-800",
      "text-slate-600",
      "dark:text-slate-300",
      "hover:bg-slate-100",
      "dark:hover:bg-slate-700",
      "border",
      "border-slate-300",
      "dark:border-slate-700",
    );
  }
  if (btnShow[2].classList.contains("from-primary")) {
    btnShow[2].classList.remove(
      "bg-linear-to-r",
      "from-primary",
      "to-secondary",
      "text-white",
      "hover:shadow-lg",
      "hover:shadow-primary/50",
    );
    btnShow[2].classList.add(
      "bg-white",
      "dark:bg-slate-800",
      "text-slate-600",
      "dark:text-slate-300",
      "hover:bg-slate-100",
      "dark:hover:bg-slate-700",
      "border",
      "border-slate-300",
      "dark:border-slate-700",
    );
  }
  if (btnShow[3].classList.contains("from-primary")) {
    btnShow[3].classList.remove(
      "bg-linear-to-r",
      "from-primary",
      "to-secondary",
      "text-white",
      "hover:shadow-lg",
      "hover:shadow-primary/50",
    );
    btnShow[3].classList.add(
      "bg-white",
      "dark:bg-slate-800",
      "text-slate-600",
      "dark:text-slate-300",
      "hover:bg-slate-100",
      "dark:hover:bg-slate-700",
      "border",
      "border-slate-300",
      "dark:border-slate-700",
    );
  }

  drob();
});

function displayProject(cartona) {
  display = cartona;
  document.getElementById("portfolio-grid").innerHTML = display;
}
