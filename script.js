const PROJECTS = {
  goldish: {
    title: "Goldish",
    meta: "2026 – Ongoing · Financial Data & Portfolio Analytics",
    status: "Active",
    specPath: "goldish/system-overview.md",
    specs: [
      { key: "Domain", val: "Real-time precious metals & market asset analytics" },
      { key: "Backend", val: "Asynchronous REST APIs & historical price aggregation" },
      { key: "Data Layer", val: "PostgreSQL time-series indexing & containerized services" }
    ],
    desc: "Financial tracking and market analytics platform delivering real-time asset valuation, historical trend metrics, and low-latency portfolio endpoints.",
    tags: ["Python", "FastAPI", "PostgreSQL", "Docker"],
    link: "https://github.com/mehmetakifdurann",
    linkText: "GitHub"
  },
  optisched: {
    title: "Course & Room Scheduling System",
    meta: "2025 – Ongoing · Başkent University Graduation Project",
    status: "Capstone",
    specPath: "optisched/system-overview.md",
    specs: [
      { key: "Scope", val: "Faculty-wide course timetabling & classroom reservation" },
      { key: "Engine", val: "Constraint solver for instructor availability & room capacity" },
      { key: "Backend", val: "FastAPI scheduling endpoints backed by PostgreSQL" }
    ],
    desc: "Automated scheduling and room reservation platform built as a B.Sc. graduation project to eliminate timetable conflicts across the engineering faculty.",
    tags: ["Python", "FastAPI", "PostgreSQL", "Constraint Optimization"],
    link: "https://github.com/mehmetakifdurann",
    linkText: "GitHub"
  },
  medassist: {
    title: "MedAssist",
    meta: "2025 · Medication Tracking & Reminder Backend Service",
    status: "Completed",
    specPath: "medassist/system-overview.md",
    specs: [
      { key: "Scope", val: "Prescription schedules, dosage intervals & refill alerts" },
      { key: "Architecture", val: "RESTful API service with scheduled notification triggers" },
      { key: "Storage", val: "Normalized PostgreSQL schema for patient medication logs" }
    ],
    desc: "Healthcare assistant backend managing recurring prescription schedules, dosage timing rules, and automated inventory alerts with clean API contracts.",
    tags: ["Python", "FastAPI", "PostgreSQL", "REST API"],
    link: "https://github.com/mehmetakifdurann",
    linkText: "GitHub"
  },
  tuskorteks: {
    title: "TusKorteks",
    meta: "2026 – Ongoing · Medical Exam Study & Analytics Platform",
    status: "Active",
    specPath: "tuskorteks/system-overview.md",
    specs: [
      { key: "Scope", val: "TUS exam performance analytics & spaced-repetition planner" },
      { key: "Engine", val: "Topic mastery scoring & adaptive review priority calculation" },
      { key: "Stack", val: "FastAPI microservice architecture with PostgreSQL & Docker" }
    ],
    desc: "Comprehensive study tracking and analytics platform helping medical residency candidates monitor exam metrics, weak subjects, and optimal review intervals.",
    tags: ["Python", "FastAPI", "PostgreSQL", "Docker"],
    link: "https://github.com/mehmetakifdurann",
    linkText: "GitHub"
  },
  parking: {
    title: "Parking Space Detector",
    meta: "2026 · Computer Vision Parking Occupancy Service",
    status: "2026",
    specPath: "parking-space-app/system-overview.md",
    specs: [
      { key: "Scope", val: "Real-time parking slot occupancy detection from camera feeds" },
      { key: "Pipeline", val: "Frame inference service exposing live lot availability via REST" },
      { key: "Deployment", val: "Containerized Python inference worker & API gateway" }
    ],
    desc: "Computer vision occupancy service that processes parking lot video feeds and serves real-time free/occupied slot counts over lightweight HTTP endpoints.",
    tags: ["Python", "Computer Vision", "FastAPI", "Docker"],
    link: "https://github.com/mehmetakifdurann",
    linkText: "GitHub"
  },
  filebridge: {
    title: "File Bridge",
    meta: "2024 · Networked File Transfer & Pool Management System",
    status: "Completed",
    specPath: "filebridge/system-overview.md",
    specs: [
      { key: "Scope", val: "Cross-device file sharing & centralized storage pool" },
      { key: "Features", val: "Expiring share links, directory pooling & access control" },
      { key: "Environment", val: "Python service running natively on Linux network hosts" }
    ],
    desc: "Lightweight file transfer and shared pool system built for fast cross-device delivery, temporary link generation, and structured file management.",
    tags: ["Python", "Linux", "Networking", "Git"],
    link: "https://github.com/mehmetakifdurann",
    linkText: "GitHub"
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
  document.getElementById("cardLinkText").textContent = p.linkText;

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

    // Subtle ground shadow cast to the right
    const shadowGrad = ctx.createLinearGradient(0, 0, 34, 4);
    shadowGrad.addColorStop(0, "rgba(6, 53, 166, 0.55)");
    shadowGrad.addColorStop(1, "rgba(6, 53, 166, 0)");
    ctx.fillStyle = shadowGrad;
    ctx.beginPath();
    ctx.ellipse(15, 0.5, 17, 2.2, 0.06, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#091122";

    // Left & Right Legs (tapered trousers)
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

    // Torso & Coat (natural shoulders, tapered waist)
    ctx.beginPath();
    ctx.moveTo(-5.8, -35);
    ctx.quadraticCurveTo(0, -37.2, 5.8, -35);
    ctx.lineTo(6.6, -22);
    ctx.lineTo(4.6, -16);
    ctx.lineTo(-4.6, -16);
    ctx.lineTo(-6.6, -22);
    ctx.closePath();
    ctx.fill();

    // Arms at sides
    ctx.beginPath();
    ctx.roundRect(-7.2, -34.2, 2.1, 14.5, 1.1);
    ctx.fill();
    ctx.beginPath();
    ctx.roundRect(5.1, -34.2, 2.1, 14.5, 1.1);
    ctx.fill();

    // Neck
    ctx.fillRect(-1.5, -38.2, 3, 2.8);

    // Head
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

    // Curved cream horizon ground
    ctx.beginPath();
    ctx.ellipse(cx, height * 1.18, width * 0.88, height * 0.96, 0, Math.PI, 0, false);
    ctx.lineTo(width, height);
    ctx.lineTo(0, height);
    ctx.closePath();
    ctx.fillStyle = "#F3E6D3";
    ctx.fill();

    const centerY = height * 0.55;
    const rings = 16;

    // Stippled concentric cobalt ripples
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

    // Crisp standing figure at center of ripples
    drawSilhouette(cx, centerY + 3);

    requestAnimationFrame(draw);
  }

  resize();
  draw();
})();

renderProject("goldish");
