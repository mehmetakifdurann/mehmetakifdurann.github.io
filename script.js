const PROJECTS = {
  tuskorteks: {
    title: "TusKorteks",
    meta: "2026 – Present · Medical Exam & Study Companion (iOS/Android)",
    status: "2026 – Present",
    specPath: "tuskorteks/overview.md",
    specs: [
      { key: "Features", val: "Committee/TUS progress tracking, practice questions, 2,000-term medical Latin dictionary & regional leaderboards across 127 medical faculties" },
      { key: "Security", val: "Row-Level Security (RLS) policies, automated database schema assertions & Dockerized API security tests (forged tokens, injection, quotas)" },
      { key: "Stack", val: "React Native, Supabase (PostgreSQL/PLpgSQL), Docker, GitHub Actions CI" }
    ],
    desc: "Cross-platform mobile study companion engineered for medical residency candidates with strict row-level data isolation and automated CI security verification.",
    tags: ["React Native", "Supabase", "PostgreSQL / PLpgSQL", "Docker", "GitHub Actions"],
    link: "https://github.com/mehmetakifdurann"
  },
  goldish: {
    title: "Goldish",
    meta: "2026 – Present · Real-Time Spot Paper Trading Engine",
    status: "2026 – Present",
    specPath: "goldish/overview.md",
    specs: [
      { key: "Streaming", val: "Continuous PAXG/USDT paper trading engine on Binance Spot streaming hourly candles & order-book quotes over WebSocket with REST gap backfilling" },
      { key: "Strategies", val: "Daily/4H trend strategies (EMA, Donchian, Keltner) with ATR stops, risk caps, daily loss locks & SQLite state persistence" },
      { key: "Ops", val: "Containerized Docker Compose deployment with real-time Telegram/webhook reporting" }
    ],
    desc: "Algorithmic spot paper trading engine combining resilient WebSocket market ingestion, risk-managed trend strategies, and automated trade telemetry.",
    tags: ["Python", "WebSocket", "SQLite", "Docker Compose", "Telegram API"],
    link: "https://github.com/mehmetakifdurann"
  },
  optisched: {
    title: "Course Scheduling & Classroom Reservation",
    meta: "2025 – Present · Başkent University Graduation Project",
    status: "Capstone",
    specPath: "optisched/overview.md",
    specs: [
      { key: "Algorithms", val: "Modeled as a Constraint Satisfaction Problem (CSP) using backtracking, forward checking & graph-coloring heuristics" },
      { key: "Refinement", val: "Local-search gap reduction combined with transactional conflict checks for live room reservations" },
      { key: "Domain", val: "Automated university course timetabling and web-based classroom booking for Başkent University" }
    ],
    desc: "Automated academic timetabling and web-based classroom reservation system built as a B.Sc. graduation project to resolve multi-dimensional scheduling constraints.",
    tags: ["Python", "CSP Algorithms", "PostgreSQL", "FastAPI"],
    link: "https://github.com/mehmetakifdurann"
  },
  parking: {
    title: "Parking Space Detector",
    meta: "2026 · Overhead Computer Vision Tool",
    status: "2026",
    specPath: "parking-space-app/overview.md",
    specs: [
      { key: "Pipeline", val: "Classical computer vision in Python using top-hat morphological filtering, Hough line detection & Theil–Sen robust regression (no GPUs or training datasets)" },
      { key: "Interfaces", val: "Both a CLI batch processor and a standard-library web interface" },
      { key: "Validation", val: "Validated across 300 synthetic parking lots (4,121 spaces) under rotated and low-light conditions" }
    ],
    desc: "Lightweight geometric computer vision pipeline that detects and classifies overhead parking spaces reliably without deep-learning hardware dependencies.",
    tags: ["Python", "OpenCV", "Morphological Filtering", "Theil–Sen Regression"],
    link: "https://github.com/mehmetakifdurann"
  },
  har: {
    title: "Human Activity Recognition (BIL477)",
    meta: "2026 · Ambient Smart-Home Sensor Research",
    status: "2026",
    specPath: "bil477-har/overview.md",
    specs: [
      { key: "Dataset", val: "Processed 1.59M+ sequential smart-home sensor records (37 activity classes) from UCI CASAS using chronological 80/20 splitting to prevent temporal data leakage" },
      { key: "Models", val: "Benchmarked Decision Tree, Random Forest, and HistGradientBoosting classifiers" },
      { key: "Analysis", val: "Identified key time-of-day and room-transition predictors via feature importance and confusion matrix evaluation" }
    ],
    desc: "Temporal machine learning benchmark on large-scale ambient smart-home sensor streams, evaluating tree-based ensembles under strict leak-free chronological splits.",
    tags: ["Python", "Pandas", "NumPy", "Scikit-learn", "Machine Learning"],
    link: "https://github.com/mehmetakifdurann"
  },
  medassist: {
    title: "MedAssist (İlaç Asistanım)",
    meta: "2025 · Medication & Caregiver Management App",
    status: "2025",
    specPath: "medassist/overview.md",
    specs: [
      { key: "Workflows", val: "Cross-platform mobile app with separate Patient and Caregiver workflows, OAuth authentication & adherence history tracking" },
      { key: "Notifications", val: "Daily/weekly medication scheduling and reliable push notifications via Firebase Cloud Messaging (FCM) & Apple Push Notification Service (APNs)" },
      { key: "Queue", val: "Redis background job queue powering scheduled reminder dispatch" }
    ],
    desc: "Cross-platform medication adherence and caregiver coordination app backed by Node.js, Redis background queues, and multi-platform push delivery.",
    tags: ["React Native", "Node.js", "Redis", "FCM / APNs", "OAuth"],
    link: "https://github.com/mehmetakifdurann"
  },
  filebridge: {
    title: "File Bridge",
    meta: "2024 · Secure File Transfer Client",
    status: "2024",
    specPath: "filebridge/overview.md",
    specs: [
      { key: "Transfer", val: "Multithreaded secure file transfer client supporting resumable transfers across interrupted sessions" },
      { key: "Security", val: "Host-key authentication and end-to-end checksum integrity verification" }
    ],
    desc: "Concurrent secure file transfer utility engineered for reliable delivery, host verification, and automated checksum validation.",
    tags: ["Python", "Multithreading", "Cryptography", "Linux"],
    link: "https://github.com/mehmetakifdurann"
  },
  ecg: {
    title: "ECG Signal Analysis & Arrhythmia Detection",
    meta: "2023 · Biomedical Signal Processing Pipeline",
    status: "2023",
    specPath: "ecg-analysis/overview.md",
    specs: [
      { key: "Pipeline", val: "C++/MATLAB signal-processing pipeline for noise filtering and Pan-Tompkins QRS complex detection" },
      { key: "Features", val: "Derived RR-interval and heart-rate variability (HRV) features validated against annotated ECG datasets" }
    ],
    desc: "Biomedical signal processing pipeline implementing Pan-Tompkins QRS detection and HRV feature extraction for cardiac rhythm analysis.",
    tags: ["C++", "MATLAB", "Signal Processing", "Pan-Tompkins"],
    link: "https://github.com/mehmetakifdurann"
  },
  smartbin: {
    title: "Smart Trash Bin & Mobile Application",
    meta: "2023 · Embedded IoT & Companion App",
    status: "2023",
    specPath: "smart-trash-bin/overview.md",
    specs: [
      { key: "Hardware", val: "Arduino-based touchless smart bin using ultrasonic distance sensors and servo-actuated lids" },
      { key: "Mobile", val: "Companion mobile application displaying real-time fill levels and recycling metrics" }
    ],
    desc: "Embedded IoT waste management prototype pairing ultrasonic fill-level telemetry and automated lid actuation with a live mobile dashboard.",
    tags: ["Arduino", "C++", "Ultrasonic Sensors", "Mobile App"],
    link: "https://github.com/mehmetakifdurann"
  }
};

function renderProject(key) {
  const p = PROJECTS[key];
  if (!p) return;

  document.querySelectorAll(".node-pill").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.project === key);
  });

  document.getElementById("cardTitle").textContent = p.title;
  document.getElementById("cardMeta").textContent = p.meta;
  document.getElementById("cardStatus").textContent = p.status;
  document.getElementById("specPath").textContent = p.specPath;
  document.getElementById("cardDesc").textContent = p.desc;
  document.getElementById("cardLink").href = p.link;

  document.getElementById("specContent").innerHTML = p.specs
    .map(
      (s) =>
        `<div class="spec-row"><span class="spec-key">${s.key}</span><span class="spec-val">${s.val}</span></div>`
    )
    .join("");

  document.getElementById("cardTags").innerHTML = p.tags
    .map((t) => `<span>${t}</span>`)
    .join("");
}

document.querySelectorAll(".node-pill").forEach((btn) => {
  btn.addEventListener("click", () => renderProject(btn.dataset.project));
});

document.getElementById("copyEmailBtn").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText("mehmetakifdurann@gmail.com");
    const fb = document.getElementById("copyFeedback");
    fb.textContent = "Copied";
    setTimeout(() => {
      fb.textContent = "Copy";
    }, 2000);
  } catch (_) {
    window.location.href = "mailto:mehmetakifdurann@gmail.com";
  }
});

/* COBALT & CREAM STIPPLE VORTEX WITH REFINED SILHOUETTE */
(function initVortex() {
  const canvas = document.getElementById("vortexCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let mouseX = 0;
  let targetMouseX = 0;
  let phase = 0;

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  window.addEventListener("resize", resize);
  window.addEventListener("mousemove", (e) => {
    targetMouseX = (e.clientX / window.innerWidth - 0.5) * 24;
  });

  function drawSilhouette(x, feetY) {
    ctx.save();
    ctx.translate(x, feetY);

    const shadowGrad = ctx.createLinearGradient(0, 0, 34, 4);
    shadowGrad.addColorStop(0, "rgba(6, 53, 166, 0.55)");
    shadowGrad.addColorStop(1, "rgba(6, 53, 166, 0)");
    ctx.fillStyle = shadowGrad;
    ctx.beginPath();
    ctx.ellipse(15, 0.5, 17, 2.2, 0.06, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#091122";

    ctx.beginPath();
    ctx.moveTo(-4.2, -18);
    ctx.lineTo(-1.0, -18);
    ctx.lineTo(-1.3, 0);
    ctx.lineTo(-3.9, 0);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(1.0, -18);
    ctx.lineTo(4.2, -18);
    ctx.lineTo(3.9, 0);
    ctx.lineTo(1.3, 0);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(-5.8, -35);
    ctx.quadraticCurveTo(0, -37.2, 5.8, -35);
    ctx.lineTo(6.6, -22);
    ctx.lineTo(4.6, -16);
    ctx.lineTo(-4.6, -16);
    ctx.lineTo(-6.6, -22);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.roundRect(-7.2, -34.2, 2.1, 14.5, 1.1);
    ctx.fill();
    ctx.beginPath();
    ctx.roundRect(5.1, -34.2, 2.1, 14.5, 1.1);
    ctx.fill();

    ctx.fillRect(-1.5, -38.2, 3, 2.8);

    ctx.beginPath();
    ctx.ellipse(0, -41.5, 3.1, 3.7, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  function draw() {
    mouseX += (targetMouseX - mouseX) * 0.05;
    phase += 0.007;

    ctx.clearRect(0, 0, width, height);

    const cx = width * 0.5 + mouseX;
    const horizonY = height * 0.22;

    ctx.beginPath();
    ctx.ellipse(cx, height * 1.18, width * 0.88, height * 0.96, 0, Math.PI, 0, false);
    ctx.lineTo(width, height);
    ctx.lineTo(0, height);
    ctx.closePath();
    ctx.fillStyle = "#F3E6D3";
    ctx.fill();

    const centerY = height * 0.55;
    const rings = 16;

    for (let r = 1; r <= rings; r++) {
      const progress = r / rings;
      const rx = width * (0.055 + progress * 0.68);
      const ry = height * (0.022 + progress * 0.34);
      const dotCount = Math.floor(48 + progress * 280);

      for (let i = 0; i < dotCount; i++) {
        const baseAngle = (i / dotCount) * Math.PI * 2 + phase * (r % 2 === 0 ? 1 : -0.75);
        const jitter = Math.sin(i * 12.9898 + r * 78.233) * 0.5;
        const radialOffset = jitter * (3.5 + progress * 13);

        const x = cx + Math.cos(baseAngle) * (rx + radialOffset);
        const y = centerY + Math.sin(baseAngle) * (ry + radialOffset * 0.36);

        if (y < horizonY + 8) continue;

        const size = 1.05 + Math.abs(jitter) * (1.15 + progress * 1.35);
        ctx.fillStyle = r % 3 === 0 ? "rgba(6, 53, 166, 0.52)" : "rgba(6, 53, 166, 0.88)";
        ctx.fillRect(x, y, size, size);
      }
    }

    drawSilhouette(cx, centerY + 3);

    requestAnimationFrame(draw);
  }

  resize();
  draw();
})();

renderProject("tuskorteks");
