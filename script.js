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

/* ORGANIC STIPPLED VORTEX (DENSE FOAM & SAND TEXTURE) */
(function initVortex() {
  const canvas = document.getElementById("vortexCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let particles = [];
  let mouseX = 0;
  let targetMouseX = 0;
  let time = 0;

  function seededRandom(seed) {
    const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
    return x - Math.floor(x);
  }

  function buildParticles() {
    particles = [];
    const total = Math.min(9500, Math.max(5200, Math.floor(width * 6.5)));

    for (let i = 0; i < total; i++) {
      const u = seededRandom(i * 1.13);
      const v = seededRandom(i * 2.71);
      const w = seededRandom(i * 4.19);
      const z = seededRandom(i * 6.07);

      // Radial distribution biased toward outer textured bands
      const radiusNorm = Math.pow(u, 0.72);
      const angle = v * Math.PI * 2;

      // Spiral wave crest equation (creates thick organic blue ridges & cream troughs)
      const spiralPhase = radiusNorm * 28.0 - angle * 1.0 + Math.sin(angle * 3.0 + radiusNorm * 8.0) * 0.85;
      const waveCrest = Math.sin(spiralPhase);

      // Keep particles mostly on the blue wave crests and foam edges
      if (waveCrest < -0.25 && w > 0.22) continue;

      const bandThickness = (w - 0.5) * (0.048 + radiusNorm * 0.055);
      const rFinal = Math.max(0.035, radiusNorm + bandThickness);

      let colorType = "cobalt";
      if (waveCrest > 0.68 && z > 0.55) {
        colorType = "foam"; // Crisp white/light-blue stipple highlights on wave peaks
      } else if (waveCrest > 0.25) {
        colorType = "cobalt_deep";
      } else {
        colorType = "cobalt_mid";
      }

      particles.push({
        rNorm: rFinal,
        angle: angle,
        speed: (0.0014 + (1 - rFinal) * 0.0022) * (i % 7 === 0 ? -0.4 : 1),
        size: 1.0 + z * (1.3 + rFinal * 1.5),
        alpha: 0.45 + w * 0.52,
        colorType: colorType,
        jitterX: (seededRandom(i * 8.3) - 0.5) * 6,
        jitterY: (seededRandom(i * 9.7) - 0.5) * 2.5
      });
    }
  }

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildParticles();
  }

  window.addEventListener("resize", resize);
  window.addEventListener("mousemove", (e) => {
    targetMouseX = (e.clientX / window.innerWidth - 0.5) * 22;
  });

  function drawSilhouette(x, feetY) {
    ctx.save();
    ctx.translate(x, feetY);

    // Clear cream aura directly beneath feet so figure stands cleanly
    const clearGrad = ctx.createRadialGradient(0, -4, 2, 0, -4, 26);
    clearGrad.addColorStop(0, "rgba(243, 230, 211, 0.95)");
    clearGrad.addColorStop(1, "rgba(243, 230, 211, 0)");
    ctx.fillStyle = clearGrad;
    ctx.beginPath();
    ctx.ellipse(0, -3, 26, 8, 0, 0, Math.PI * 2);
    ctx.fill();

    // Directional cobalt shadow cast to the right
    const shadowGrad = ctx.createLinearGradient(0, 0, 38, 5);
    shadowGrad.addColorStop(0, "rgba(6, 53, 166, 0.72)");
    shadowGrad.addColorStop(1, "rgba(6, 53, 166, 0)");
    ctx.fillStyle = shadowGrad;
    ctx.beginPath();
    ctx.ellipse(17, 0.6, 19, 2.4, 0.05, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#081020";

    // Legs
    ctx.beginPath();
    ctx.moveTo(-3.8, -17);
    ctx.lineTo(-0.9, -17);
    ctx.lineTo(-1.2, 0);
    ctx.lineTo(-3.5, 0);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(0.9, -17);
    ctx.lineTo(3.8, -17);
    ctx.lineTo(3.5, 0);
    ctx.lineTo(1.2, 0);
    ctx.closePath();
    ctx.fill();

    // Long coat / torso
    ctx.beginPath();
    ctx.moveTo(-5.4, -33);
    ctx.quadraticCurveTo(0, -35.2, 5.4, -33);
    ctx.lineTo(6.1, -15);
    ctx.lineTo(-6.1, -15);
    ctx.closePath();
    ctx.fill();

    // Arms
    ctx.beginPath();
    ctx.roundRect(-6.8, -32.2, 2.0, 14, 1);
    ctx.fill();
    ctx.beginPath();
    ctx.roundRect(4.8, -32.2, 2.0, 14, 1);
    ctx.fill();

    // Neck & Head
    ctx.fillRect(-1.4, -36.2, 2.8, 2.6);
    ctx.beginPath();
    ctx.ellipse(0, -39.4, 2.9, 3.5, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  function draw() {
    mouseX += (targetMouseX - mouseX) * 0.05;
    time += 1;

    ctx.clearRect(0, 0, width, height);

    const cx = width * 0.5 + mouseX;
    const horizonApexY = height * 0.21;

    // Curved cream ground dome
    ctx.beginPath();
    ctx.ellipse(cx, height * 1.18, width * 0.9, height * 0.97, 0, Math.PI, 0, false);
    ctx.lineTo(width, height);
    ctx.lineTo(0, height);
    ctx.closePath();
    ctx.fillStyle = "#F3E6D3";
    ctx.fill();

    // Soft grainy edge along the horizon curve
    const centerY = height * 0.54;
    const maxRx = width * 0.78;
    const maxRy = height * 0.36;

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const a = p.angle + time * p.speed;
      const rx = p.rNorm * maxRx;
      const ry = p.rNorm * maxRy;

      const x = cx + Math.cos(a) * rx + p.jitterX;
      const y = centerY + Math.sin(a) * ry + p.jitterY;

      // Clip cleanly inside the cream ground curve
      const dxNorm = (x - cx) / (width * 0.9);
      const domeTopY = height * 1.18 - Math.sqrt(Math.max(0, 1 - dxNorm * dxNorm)) * (height * 0.97);
      if (y < domeTopY + 3 || y < horizonApexY + 2) continue;

      if (p.colorType === "foam") {
        ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha * 0.85})`;
      } else if (p.colorType === "cobalt_deep") {
        ctx.fillStyle = `rgba(6, 53, 166, ${Math.min(1, p.alpha + 0.18)})`;
      } else {
        ctx.fillStyle = `rgba(24, 75, 201, ${p.alpha * 0.78})`;
      }

      ctx.fillRect(x, y, p.size, p.size);
    }

    drawSilhouette(cx, centerY + 2);
    requestAnimationFrame(draw);
  }

  resize();
  draw();
})();

renderProject("tuskorteks");
