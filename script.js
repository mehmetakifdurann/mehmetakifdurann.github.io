const PROJECTS = {
  goldish: {
    title: { tr: "Goldish", en: "Goldish" },
    meta: { tr: "2026 – Devam Ediyor · Finansal Veri & Portföy Takip Platformu", en: "2026 – Ongoing · Financial Data & Portfolio Tracking Platform" },
    status: { tr: "Aktif Geliştirme", en: "Active" },
    desc: { tr: "Gerçek zamanlı piyasa verilerini işleyen, fiyat hareketlerini ve varlık dağılımını düşük gecikmeli FastAPI ve PostgreSQL altyapısıyla sunan finansal takip uygulaması.", en: "Financial tracking application processing real-time market feeds and serving price analytics and portfolio metrics via a low-latency FastAPI and PostgreSQL backend." },
    tags: ["Python", "FastAPI", "PostgreSQL", "Docker"],
    images: ["stoxly-main.png", "stoxly-price.png"],
    link: "https://github.com/mehmetakifdurann",
    linkText: { tr: "GitHub Profili", en: "GitHub Profile" }
  },
  optisched: {
    title: { tr: "Ders & Sınıf Planlama Sistemi", en: "Course & Room Scheduling System" },
    meta: { tr: "2025 – Devam Ediyor · Başkent Üniversitesi Bitirme Projesi", en: "2025 – Ongoing · Başkent University Graduation Project" },
    status: { tr: "Bitirme Projesi", en: "Capstone" },
    desc: { tr: "Fakülte genelinde öğretim üyeleri, derslik kapasiteleri ve çakışma kısıtlarını otomatik çözerek haftalık ders programı ve anlık salon rezervasyonu üreten optimizasyon sistemi.", en: "Constraint-based scheduling and room reservation platform resolving instructor availability, classroom capacities, and conflict rules across the engineering faculty." },
    tags: ["Python", "FastAPI", "PostgreSQL", "Optimization"],
    images: ["assets/optisched-1.jpeg", "assets/optisched-2.jpeg", "assets/optisched-3.jpeg"],
    link: "https://github.com/mehmetakifdurann",
    linkText: { tr: "Detayları Gör", en: "View Details" }
  },
  medassist: {
    title: { tr: "MedAssist (İlaç Asistanım)", en: "MedAssist" },
    meta: { tr: "2025 · Akıllı İlaç Takip & Hatırlatma Backend Servisi", en: "2025 · Medication Tracking & Reminder Backend Service" },
    status: { tr: "Tamamlandı", en: "Completed" },
    desc: { tr: "Kullanıcıların reçete planlarını, doz zamanlamalarını ve stok uyarılarını yöneten; bildirim tetikleyicileri ve güvenli veri katmanı sunan sağlık asistanı uygulaması.", en: "Healthcare assistant service managing prescription schedules, dosage intervals, and automated refill alerts with a structured relational backend." },
    tags: ["Python", "FastAPI", "PostgreSQL", "REST API"],
    images: ["assets/ilac-1.png", "assets/ilac-2.png", "assets/ilac-3.png", "assets/ilac-4.png", "assets/ilac-5.png", "assets/ilac-6.png"],
    link: "https://github.com/mehmetakifdurann",
    linkText: { tr: "GitHub", en: "GitHub" }
  },
  tuskorteks: {
    title: { tr: "TusKorteks", en: "TusKorteks" },
    meta: { tr: "2026 – Devam Ediyor · TUS Çalışma & Performans Analiz Platformu", en: "2026 – Ongoing · Medical Exam Study & Analytics Platform" },
    status: { tr: "Aktif Geliştirme", en: "Active" },
    desc: { tr: "TUS adaylarının konu bazlı ilerlemelerini, deneme netlerini ve tekrar aralıklarını analiz ederek kişiselleştirilmiş çalışma planı sunan tam kapsamlı uygulama.", en: "Full-featured study tracking platform analyzing exam scores, topic mastery, and spaced-repetition intervals for medical residency candidates." },
    tags: ["Python", "FastAPI", "PostgreSQL", "Docker"],
    images: [],
    archPath: "tuskorteks/core/analytics_engine.py",
    archCode: `POST /api/v1/sessions/evaluate\n{\n  "subject": "Pathology",\n  "accuracy_rate": 0.84,\n  "retention_window_days": 7,\n  "next_review_priority": "HIGH"\n}\n-> PostgreSQL materialized view updated (4.2ms)`,
    link: "https://github.com/mehmetakifdurann",
    linkText: { tr: "GitHub Profili", en: "GitHub Profile" }
  },
  parking: {
    title: { tr: "Parking Space Detector", en: "Parking Space Detector" },
    meta: { tr: "2026 · Bilgisayarla Görü Tabanlı Otopark Doluluk Servisi", en: "2026 · Computer Vision Parking Occupancy Service" },
    status: { tr: "2026", en: "2026" },
    desc: { tr: "Kamera akışları üzerinden park alanlarının doluluk durumunu gerçek zamanlı tespit eden ve sonuçları REST uç noktaları üzerinden istemcilere aktaran görüntü işleme servisi.", en: "Real-time parking slot occupancy detection pipeline processing camera feeds and exposing live availability metrics over REST endpoints." },
    tags: ["Python", "Computer Vision", "FastAPI", "Docker"],
    images: [],
    archPath: "parking-space-app/inference/detector.py",
    archCode: `GET /api/v1/lots/campus-north/status\n{\n  "total_slots": 120,\n  "occupied": 87,\n  "available": 33,\n  "inference_latency_ms": 18.4\n}`,
    link: "https://github.com/mehmetakifdurann",
    linkText: { tr: "GitHub Profili", en: "GitHub Profile" }
  },
  filebridge: {
    title: { tr: "File Bridge", en: "File Bridge" },
    meta: { tr: "2024 · Güvenli Dosya Aktarım & Havuz Yönetim Sistemi", en: "2024 · Secure File Transfer & Pool Management System" },
    status: { tr: "Tamamlandı", en: "Completed" },
    desc: { tr: "Cihazlar ve ekipler arasında hızlı dosya paylaşımı, geçici bağlantı üretimi ve merkezi dosya havuzu yönetimi sağlayan ağ tabanlı aktarım çözümü.", en: "Networked file sharing solution enabling fast cross-device transfers, temporary access links, and centralized file pool management." },
    tags: ["Python", "Linux", "Networking", "Git"],
    images: ["filebridge-main.png", "filebridge-pool.png"],
    link: "https://github.com/mehmetakifdurann",
    linkText: { tr: "GitHub", en: "GitHub" }
  }
};

const I18N = {
  tr: {
    nav_systems: "Sistemler & Projeler", nav_stack: "Teknoloji Yığını", nav_background: "Eğitim & Liderlik", nav_contact: "İletişim", nav_cv: "CV İndir",
    hero_badge: "Ankara, Türkiye · Bilgisayar Mühendisliği '27",
    hero_title: 'Ölçeklenebilir backend ve <span class="serif-italic">akıllı sistemler</span> geliştiriyorum',
    hero_subtitle: "Python, FastAPI ve PostgreSQL odağında yüksek erişilebilirlikli API mimarileri, optimizasyon motorları ve veri odaklı uygulamalar tasarlıyorum.",
    cta_explore: "Projeleri İncele", cta_cv: "Özgeçmiş (PDF)", stack_label: "Çekirdek Mühendislik Yığını", node_optisched: "Ders Planlama Sistemi · 2025",
    editorial_title: 'Güvenilir mimariyle <span class="serif-italic">daha akıllı</span> yazılım çözümleri',
    editorial_sub: "Kısıt tabanlı zamanlama algoritmalarından bilgisayarla görü tabanlı tespit servislerine kadar uçtan uca mühendislik deneyimi.",
    edu_kicker: "Eğitim & Topluluk Liderliği", edu_degree: "Bilgisayar Mühendisliği (Lisans) · Ankara",
    edu_desc: "Bitirme Projesi: Fakülte genelinde ders, derslik ve rezervasyon optimizasyon sistemi.",
    club_role: "Organizasyon Komitesi Başkanı & Üyesi",
    club_desc: "Teknik zirveler, geliştirici atölyeleri ve üniversite-sektör etkinliklerinin planlanması ve ekip koordinasyonu.",
    early_projects_title: "Erken Dönem Mühendislik Projeleri",
    early_projects_desc: "EKG Sinyal Analizi & Aritmi Tespiti ve Gömülü Sensör Tabanlı Akıllı Atık Kutusu sistemleri.",
    cert_kicker: "Doğrulanmış Sertifikalar & Alanlar", domains_label: "Odak Alanları",
    footer_title: "Birlikte üretelim.", footer_sub: "Backend geliştirme fırsatları, teknik projeler ve iş birlikleri için doğrudan ulaşabilirsiniz.",
    copy_btn: "Kopyala", copied_btn: "Kopyalandı", card_note: "Düğümlere tıklayarak projeler arasında geçiş yapın"
  },
  en: {
    nav_systems: "Systems & Projects", nav_stack: "Tech Stack", nav_background: "Education & Leadership", nav_contact: "Contact", nav_cv: "Download CV",
    hero_badge: "Ankara, Turkey · Computer Engineering '27",
    hero_title: 'Building scalable backends &amp; <span class="serif-italic">smart systems</span>',
    hero_subtitle: "Designing high-availability API architectures, constraint optimization engines, and data-driven applications with Python, FastAPI, and PostgreSQL.",
    cta_explore: "Explore Projects", cta_cv: "Resume (PDF)", stack_label: "Core Engineering Stack", node_optisched: "Course Scheduling System · 2025",
    editorial_title: 'Empowering <span class="serif-italic">smarter</span> software with solid architecture',
    editorial_sub: "End-to-end engineering experience spanning constraint-based scheduling algorithms to computer vision inference services.",
    edu_kicker: "Education & Leadership", edu_degree: "B.Sc. in Computer Engineering · Ankara",
    edu_desc: "Graduation Project: Faculty-wide course, classroom scheduling, and reservation optimization system.",
    club_role: "Organization Committee Chair & Member",
    club_desc: "Led planning, developer workshops, and university-industry technical summits.",
    early_projects_title: "Early Engineering Projects",
    early_projects_desc: "ECG Signal Analysis & Arrhythmia Detection and Embedded Sensor-Based Smart Trash Bin systems.",
    cert_kicker: "Verified Certifications & Domains", domains_label: "Focus Areas",
    footer_title: "Let's build together.", footer_sub: "Reach out directly for backend engineering roles, technical projects, or collaborations.",
    copy_btn: "Copy", copied_btn: "Copied", card_note: "Click the surrounding nodes to inspect systems"
  }
};

let currentLang = "tr", activeProjectKey = "goldish", activeImageIdx = 0;

function renderProject(key) {
  activeProjectKey = key;
  const p = PROJECTS[key];
  if (!p) return;
  document.querySelectorAll(".node-pill").forEach((btn) => btn.classList.toggle("active", btn.dataset.project === key));
  document.getElementById("cardTitle").textContent = p.title[currentLang];
  document.getElementById("cardMeta").textContent = p.meta[currentLang];
  document.getElementById("cardStatus").textContent = p.status[currentLang];
  document.getElementById("cardDesc").textContent = p.desc[currentLang];
  document.getElementById("cardNote").textContent = I18N[currentLang].card_note;
  document.getElementById("cardLink").href = p.link;
  document.getElementById("cardLinkText").textContent = p.linkText[currentLang];
  document.getElementById("cardTags").innerHTML = p.tags.map((t) => `<span>${t}</span>`).join("");

  const imgEl = document.getElementById("stageImage"), archEl = document.getElementById("archPreview"), controlsEl = document.getElementById("galleryControls");
  if (p.images && p.images.length > 0) {
    if (activeImageIdx >= p.images.length) activeImageIdx = 0;
    imgEl.src = p.images[activeImageIdx];
    imgEl.classList.remove("hidden");
    archEl.classList.add("hidden");
    if (p.images.length > 1) {
      controlsEl.classList.remove("hidden");
      document.getElementById("imgCounter").textContent = `${activeImageIdx + 1} / ${p.images.length}`;
    } else {
      controlsEl.classList.add("hidden");
    }
  } else {
    imgEl.classList.add("hidden");
    controlsEl.classList.add("hidden");
    archEl.classList.remove("hidden");
    document.getElementById("archPath").textContent = p.archPath || "system/architecture";
    document.getElementById("archCode").textContent = p.archCode || "";
  }
}

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.getElementById("langToggle").textContent = lang === "tr" ? "EN" : "TR";
  const cvFile = lang === "tr" ? "assets/Mehmet_Akif_Duran_CV.pdf" : "assets/Mehmet_Akif_Duran_CV_EN.pdf";
  document.getElementById("cvDownloadNav").href = cvFile;
  document.getElementById("cvDownloadHero").href = cvFile;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (I18N[lang][key]) el.innerHTML = I18N[lang][key];
  });
  renderProject(activeProjectKey);
}

document.querySelectorAll(".node-pill").forEach((btn) => btn.addEventListener("click", () => { activeImageIdx = 0; renderProject(btn.dataset.project); }));
document.getElementById("prevImg").addEventListener("click", () => { const imgs = PROJECTS[activeProjectKey].images; if (imgs && imgs.length > 1) { activeImageIdx = (activeImageIdx - 1 + imgs.length) % imgs.length; renderProject(activeProjectKey); } });
document.getElementById("nextImg").addEventListener("click", () => { const imgs = PROJECTS[activeProjectKey].images; if (imgs && imgs.length > 1) { activeImageIdx = (activeImageIdx + 1) % imgs.length; renderProject(activeProjectKey); } });
document.getElementById("langToggle").addEventListener("click", () => applyLanguage(currentLang === "tr" ? "en" : "tr"));
document.getElementById("copyEmailBtn").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText("mehmetakifdurann@gmail.com");
    const fb = document.getElementById("copyFeedback");
    fb.textContent = I18N[currentLang].copied_btn;
    setTimeout(() => { fb.textContent = I18N[currentLang].copy_btn; }, 2000);
  } catch (_) { window.location.href = "mailto:mehmetakifdurann@gmail.com"; }
});

(function initVortex() {
  const canvas = document.getElementById("vortexCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let width = 0, height = 0, dpr = Math.min(window.devicePixelRatio || 1, 2), mouseX = 0, targetMouseX = 0, phase = 0;
  function resize() { const rect = canvas.parentElement.getBoundingClientRect(); width = rect.width; height = rect.height; canvas.width = width * dpr; canvas.height = height * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
  window.addEventListener("resize", resize);
  window.addEventListener("mousemove", (e) => { targetMouseX = (e.clientX / window.innerWidth - 0.5) * 28; });
  function draw() {
    mouseX += (targetMouseX - mouseX) * 0.05; phase += 0.008;
    ctx.clearRect(0, 0, width, height);
    const cx = width * 0.5 + mouseX, horizonY = height * 0.22;
    ctx.beginPath(); ctx.ellipse(cx, height * 1.18, width * 0.88, height * 0.96, 0, Math.PI, 0, false); ctx.lineTo(width, height); ctx.lineTo(0, height); ctx.closePath(); ctx.fillStyle = "#F3E6D3"; ctx.fill();
    const centerY = height * 0.54, rings = 15;
    for (let r = 1; r <= rings; r++) {
      const progress = r / rings, rx = width * (0.06 + progress * 0.68), ry = height * (0.025 + progress * 0.34), dotCount = Math.floor(42 + progress * 260);
      for (let i = 0; i < dotCount; i++) {
        const baseAngle = (i / dotCount) * Math.PI * 2 + phase * (r % 2 === 0 ? 1 : -0.8);
        const jitter = Math.sin(i * 12.9898 + r * 78.233) * 0.5, radialOffset = jitter * (4 + progress * 14);
        const x = cx + Math.cos(baseAngle) * (rx + radialOffset), y = centerY + Math.sin(baseAngle) * (ry + radialOffset * 0.38);
        if (y < horizonY + 8) continue;
        const size = 1.1 + Math.abs(jitter) * (1.2 + progress * 1.4);
        ctx.fillStyle = r % 3 === 0 ? "rgba(6, 53, 166, 0.55)" : "rgba(6, 53, 166, 0.88)";
        ctx.fillRect(x, y, size, size);
      }
    }
    const figY = centerY - 26;
    ctx.fillStyle = "#08142C";
    ctx.beginPath(); ctx.arc(cx, figY, 4.2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.roundRect(cx - 4.5, figY + 5.5, 9, 16, 3); ctx.fill();
    ctx.fillRect(cx - 3.6, figY + 21, 3, 11); ctx.fillRect(cx + 0.6, figY + 21, 3, 11);
    requestAnimationFrame(draw);
  }
  resize(); draw();
})();

applyLanguage("tr");
