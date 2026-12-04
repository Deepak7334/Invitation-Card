// ============================================================
// WEDDING INVITATION INTERACTIVE LOGIC
// ============================================================

(function () {
  const shell = document.getElementById("invitationShell");
  const envelopeOverlay = document.getElementById("envelopeOverlay");
  const musicBtn = document.getElementById("musicBtn");

  // ----------------------------------------------------------
  // 1. Populate Content from config.js
  // ----------------------------------------------------------
  function applyConfig() {
    if (typeof INVITATION_CONFIG === "undefined") return;
    const cfg = INVITATION_CONFIG;

    const setText = (id, value) => {
      const el = document.getElementById(id);
      if (el && value) el.textContent = value;
    };

    setText("waxMonogram", cfg.monogram);
    setText("invocationText", cfg.invocationText);
    setText("familyInviteTitle", cfg.familyInviteTitle);
    setText("familyInviteSubtitle", cfg.familyInviteSubtitle);
    setText("groomName", cfg.groomName);
    setText("groomFullInfo", cfg.groomFullInfo);
    setText("brideName", cfg.brideName);
    setText("brideFullInfo", cfg.brideFullInfo);
    setText("heroSubtitle", cfg.heroSubtitle);
    setText("heroDateTeaser", cfg.heroDateTeaser);

    // Story & Baal Manuhar
    setText("familiesLine", cfg.familiesLine);
    setText("welcomeTitle", cfg.welcomeTitle);
    setText("welcomeMessage", cfg.welcomeMessage);
    setText("baalManuharTitle", cfg.baalManuharTitle);
    setText("baalManuharText", cfg.baalManuharText);

    // Scratch & Date
    setText("scratchTitle", cfg.scratchTitle);
    setText("scratchHint", cfg.scratchHint);
    setText("unionBadgeLabel", cfg.unionBadgeLabel);
    setText("weddingDateDisplay", cfg.weddingDateDisplay);
    setText("weddingDayTime", cfg.weddingDayTime);
    setText("weddingCity", cfg.weddingCity);

    // Venue & Footer
    if (cfg.venue) {
      setText("venueName", cfg.venue.name);
      setText("venueAddress", cfg.venue.address);
      const mapBtn = document.getElementById("venueMapBtn");
      const openBadge = document.getElementById("venueOpenBadge");
      const mapFrame = document.getElementById("venueMapFrame");
      if (mapBtn && cfg.venue.mapUrl) mapBtn.href = cfg.venue.mapUrl;
      if (openBadge && cfg.venue.mapUrl) openBadge.href = cfg.venue.mapUrl;
      if (mapFrame && cfg.venue.embedQuery) {
        mapFrame.src = `https://maps.google.com/maps?q=${encodeURIComponent(cfg.venue.embedQuery)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
      }
    }

    setText("darshanabhilashi", cfg.darshanabhilashi);
    setText("footerMonogram", cfg.monogram);
    setText("galleryYear", cfg.galleryYear);
    setText("galleryTitle", cfg.galleryTitle);

    // Cinematic Hero Photo Spotlight (Couple / Groom / Bride)
    const makeSpotlightSvg = (title, subtitle, bg1, bg2) => {
      const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 440">
          <defs>
            <linearGradient id="sbg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="${bg1}"/>
              <stop offset="100%" stop-color="${bg2}"/>
            </linearGradient>
            <radialGradient id="sglow" cx="50%" cy="42%" r="55%">
              <stop offset="0%" stop-color="rgba(255,234,168,0.34)"/>
              <stop offset="100%" stop-color="rgba(255,234,168,0)"/>
            </radialGradient>
          </defs>
          <rect width="480" height="440" fill="url(#sbg)"/>
          <circle cx="240" cy="185" r="155" fill="url(#sglow)"/>
          <circle cx="240" cy="185" r="118" fill="none" stroke="#FFEAA8" stroke-width="1.3" stroke-dasharray="5 5" opacity="0.45"/>
          <circle cx="205" cy="148" r="32" fill="#FFEAA8" opacity="0.9"/>
          <path d="M150,275 C150,205 260,205 260,275 Z" fill="#FFEAA8" opacity="0.86"/>
          <circle cx="278" cy="156" r="29" fill="#FFF8EE" opacity="0.92"/>
          <path d="M225,275 C225,212 330,212 330,275 Z" fill="#FFF8EE" opacity="0.88"/>
          <text x="240" y="334" text-anchor="middle" fill="#FFEAA8" font-family="Georgia, serif" font-size="26" font-style="italic">${title}</text>
          <text x="240" y="366" text-anchor="middle" fill="#D6C7AD" font-family="monospace" font-size="13" letter-spacing="2">${subtitle}</text>
        </svg>`;
      return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
    };

    const spotlightData = {
      couple: {
        src: cfg.couplePhotoUrl || makeSpotlightSvg(`${cfg.groomName} Weds ${cfg.brideName}`, "14 • 12 • 2026", "#2A1D0F", "#090603"),
        label: `${cfg.groomName} Weds ${cfg.brideName}`,
      },
      groom: {
        src: cfg.groomPhotoUrl || makeSpotlightSvg(cfg.groomName, "- GROOM -", "#24170B", "#090603"),
        label: `- Groom • ${cfg.groomName} -`,
      },
      bride: {
        src: cfg.bridePhotoUrl || makeSpotlightSvg(cfg.brideName, "- BRIDE -", "#2D1C0E", "#090603"),
        label: `- Bride • ${cfg.brideName} -`,
      },
    };

    const spotlightImg = document.getElementById("heroSpotlightImg");
    const spotlightLabel = document.getElementById("heroSpotlightLabel");
    const photoFrame = document.getElementById("photoVignetteFrame");
    const roleTabs = document.querySelectorAll(".role-tab");
    const roles = ["couple", "groom", "bride"];
    let currentRoleIdx = 0;

    function setSpotlightRole(role) {
      const item = spotlightData[role];
      if (!item || !spotlightImg) return;
      if (photoFrame) photoFrame.classList.add("is-swapping");
      window.setTimeout(() => {
        spotlightImg.src = item.src;
        spotlightImg.alt = item.label;
        if (spotlightLabel) spotlightLabel.textContent = item.label;
        if (photoFrame) photoFrame.classList.remove("is-swapping");
      }, 220);

      roleTabs.forEach((tab) => {
        tab.classList.toggle("is-active", tab.dataset.role === role);
      });
    }

    roleTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const idx = roles.indexOf(tab.dataset.role);
        if (idx !== -1) currentRoleIdx = idx;
        setSpotlightRole(tab.dataset.role);
      });
    });

    setSpotlightRole("couple");
    window.setInterval(() => {
      currentRoleIdx = (currentRoleIdx + 1) % roles.length;
      setSpotlightRole(roles[currentRoleIdx]);
    }, 4500);

    document.title = `शुभ विवाह — ${cfg.groomName} & ${cfg.brideName}`;
  }

  // ----------------------------------------------------------
  // 2. Ambient Music Controller (MP3 or gentle Web Audio chimes)
  // ----------------------------------------------------------
  let isPlaying = false;
  let audioEl = null;
  let audioCtx = null;
  let chimeTimer = null;

  function playGentleChimeLoop() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    if (!audioCtx) {
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }

    // Soft pentatonic romantic notes (Hz)
    const notes = [523.25, 587.33, 659.25, 783.99, 880.0, 783.99, 659.25, 587.33];
    let step = 0;

    const triggerNote = () => {
      if (!isPlaying || !audioCtx) return;
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(notes[step % notes.length], now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.045, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.8);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 1.9);

      step += 1;
    };

    triggerNote();
    chimeTimer = window.setInterval(triggerNote, 1300);
  }

  function startMusic() {
    if (isPlaying) return;
    isPlaying = true;
    musicBtn.classList.add("is-playing");

    const url = typeof INVITATION_CONFIG !== "undefined" ? INVITATION_CONFIG.musicUrl : "";
    if (url) {
      if (!audioEl) {
        audioEl = new Audio(url);
        audioEl.loop = true;
        audioEl.volume = 0.55;
      }
      audioEl.play().catch(() => {
        playGentleChimeLoop();
      });
    } else {
      playGentleChimeLoop();
    }
  }

  function stopMusic() {
    isPlaying = false;
    musicBtn.classList.remove("is-playing");

    if (audioEl) {
      audioEl.pause();
    }
    if (chimeTimer) {
      clearInterval(chimeTimer);
      chimeTimer = null;
    }
  }

  musicBtn.addEventListener("click", () => {
    if (isPlaying) {
      stopMusic();
    } else {
      startMusic();
    }
  });

  // ----------------------------------------------------------
  // 3. Envelope Open Interaction
  // ----------------------------------------------------------
  shell.classList.add("is-locked");

  function openEnvelope() {
    if (envelopeOverlay.classList.contains("is-opened")) return;

    envelopeOverlay.classList.add("is-opened");
    shell.classList.add("is-revealed");
    startMusic();
    runCinematicHeroIntro();

    window.setTimeout(() => {
      shell.classList.remove("is-locked");
      envelopeOverlay.style.display = "none";
    }, 1450);
  }

  // ----------------------------------------------------------
  // 3B. Cinematic Golden Particle Heart & Intro Sequence
  // ----------------------------------------------------------
  function runCinematicHeroIntro() {
    const overlay = document.getElementById("heroIntroOverlay");
    const slideOne = document.getElementById("introSlideOne");
    const slideTwo = document.getElementById("introSlideTwo");
    const stage = document.getElementById("heroCinematicStage");
    const fxCanvas = document.getElementById("heroFxCanvas");

    if (fxCanvas) {
      const ctx = fxCanvas.getContext("2d");
      const resizeFx = () => {
        fxCanvas.width = fxCanvas.offsetWidth * window.devicePixelRatio;
        fxCanvas.height = fxCanvas.offsetHeight * window.devicePixelRatio;
        ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
      };
      resizeFx();
      window.addEventListener("resize", resizeFx);

      const heartDots = [];
      for (let t = 0; t < Math.PI * 2; t += 0.045) {
        const hx = 16 * Math.pow(Math.sin(t), 3);
        const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
        heartDots.push({
          hx,
          hy,
          jitterX: (Math.random() - 0.5) * 18,
          jitterY: (Math.random() - 0.5) * 18,
          r: 1 + Math.random() * 2.2,
          phase: Math.random() * Math.PI * 2,
        });
      }

      const startTime = performance.now();
      function animateHeart(now) {
        const elapsed = (now - startTime) / 1000;
        const w = fxCanvas.offsetWidth;
        const h = fxCanvas.offsetHeight;
        ctx.clearRect(0, 0, w, h);

        // Draw sweeping golden particle heart between 1.8s and 5.2s
        if (elapsed > 1.6 && elapsed < 5.8) {
          const progress = Math.min(1, (elapsed - 1.6) / 1.8);
          const fadeOut = elapsed > 4.2 ? Math.max(0, 1 - (elapsed - 4.2) / 1.5) : 1;
          const scale = Math.min(w, h) * 0.017;
          const cx = w / 2;
          const cy = h / 2;

          const count = Math.floor(heartDots.length * progress);
          for (let i = 0; i < count; i++) {
            const d = heartDots[i];
            const px = cx + d.hx * scale + d.jitterX * (1 - fadeOut * 0.4);
            const py = cy + d.hy * scale + d.jitterY * (1 - fadeOut * 0.4);
            const alpha = fadeOut * (0.45 + 0.5 * Math.sin(elapsed * 4 + d.phase));
            ctx.beginPath();
            ctx.arc(px, py, d.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 234, 168, ${alpha.toFixed(3)})`;
            ctx.fill();
          }
        }

        if (elapsed < 6.0) {
          requestAnimationFrame(animateHeart);
        } else {
          ctx.clearRect(0, 0, w, h);
        }
      }
      requestAnimationFrame(animateHeart);
    }

    if (!overlay || !slideOne || !slideTwo || !stage) return;

    window.setTimeout(() => {
      slideOne.classList.remove("is-active");
      slideTwo.classList.add("is-active");
    }, 1800);

    window.setTimeout(() => {
      overlay.classList.add("is-done");
      stage.classList.add("is-visible");
    }, 3900);
  }

  envelopeOverlay.addEventListener("click", openEnvelope);
  envelopeOverlay.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openEnvelope();
    }
  });

  // ----------------------------------------------------------
  // 4. Floating Gold Dust Sparkle Canvas
  // ----------------------------------------------------------
  function initSparkles() {
    const canvas = document.getElementById("sparkleCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let width = 0;
    let height = 0;

    function resize() {
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = width * window.devicePixelRatio;
      canvas.height = height * window.devicePixelRatio;
      ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
    }

    resize();
    window.addEventListener("resize", resize);

    const particles = Array.from({ length: 28 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.9 + Math.random() * 2.1,
      vy: -0.15 - Math.random() * 0.35,
      vx: (Math.random() - 0.5) * 0.25,
      alpha: 0.25 + Math.random() * 0.6,
      phase: Math.random() * Math.PI * 2,
    }));

    function draw() {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.y += p.vy;
        p.x += p.vx;
        p.phase += 0.03;

        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        const twinkle = p.alpha * (0.55 + 0.45 * Math.sin(p.phase));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(212, 175, 106, ${twinkle.toFixed(3)})`;
        ctx.fill();
      }
      requestAnimationFrame(draw);
    }

    draw();
  }

  // ----------------------------------------------------------
  // 5. Interactive Scratch-to-Reveal Heart Canvas
  // ----------------------------------------------------------
  function initScratchHeart() {
    const canvas = document.getElementById("scratchCanvas");
    const hintEl = document.getElementById("scratchHint");
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    const w = canvas.width;
    const h = canvas.height;
    let isDrawing = false;
    let isCleared = false;
    let strokeCount = 0;

    function traceHeartPath(context, width, height) {
      const cx = width / 2;
      const topY = height * 0.27;
      context.beginPath();
      context.moveTo(cx, height * 0.9);
      context.bezierCurveTo(
        width * 0.08,
        height * 0.65,
        width * 0.04,
        height * 0.25,
        width * 0.28,
        height * 0.14
      );
      context.bezierCurveTo(
        width * 0.42,
        height * 0.08,
        cx,
        height * 0.2,
        cx,
        topY
      );
      context.bezierCurveTo(
        cx,
        height * 0.2,
        width * 0.58,
        height * 0.08,
        width * 0.72,
        height * 0.14
      );
      context.bezierCurveTo(
        width * 0.96,
        height * 0.25,
        width * 0.92,
        height * 0.65,
        cx,
        height * 0.9
      );
      context.closePath();
    }

    function drawMetallicHeart() {
      ctx.save();
      traceHeartPath(ctx, w, h);
      ctx.clip();

      // Royal Antique Gold metallic gradient
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, "#F5DF97");
      grad.addColorStop(0.35, "#D9B04A");
      grad.addColorStop(0.7, "#A87B1F");
      grad.addColorStop(1, "#E4C165");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Subtle metallic foil shimmer speckles
      for (let i = 0; i < 420; i++) {
        const sx = Math.random() * w;
        const sy = Math.random() * h;
        const alpha = Math.random() * 0.16;
        ctx.fillStyle = i % 2 === 0 ? `rgba(255,255,255,${alpha})` : `rgba(40,52,35,${alpha})`;
        ctx.fillRect(sx, sy, 1.5, 1.5);
      }

      // Soft inner highlight
      const sheen = ctx.createRadialGradient(w * 0.35, h * 0.32, 6, w * 0.4, h * 0.38, 95);
      sheen.addColorStop(0, "rgba(255, 255, 255, 0.28)");
      sheen.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = sheen;
      ctx.fillRect(0, 0, w, h);

      // Subtle heart outline
      traceHeartPath(ctx, w, h);
      ctx.strokeStyle = "rgba(231, 212, 174, 0.65)";
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.restore();
    }

    function getPointerPos(e) {
      const rect = canvas.getBoundingClientRect();
      const scaleX = w / rect.width;
      const scaleY = h / rect.height;
      return {
        x: (e.clientX - rect.left) * scaleX,
        y: (e.clientY - rect.top) * scaleY,
      };
    }

    function scratchAt(x, y) {
      if (isCleared) return;
      ctx.save();
      ctx.globalCompositeOperation = "destination-out";
      const brush = ctx.createRadialGradient(x, y, 4, x, y, 24);
      brush.addColorStop(0, "rgba(0,0,0,1)");
      brush.addColorStop(0.75, "rgba(0,0,0,0.9)");
      brush.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = brush;
      ctx.beginPath();
      ctx.arc(x, y, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function checkRevealProgress() {
      if (isCleared) return;
      const imageData = ctx.getImageData(0, 0, w, h).data;
      let opaquePixels = 0;
      // Sample every 4th pixel for fast performance
      for (let i = 3; i < imageData.length; i += 16) {
        if (imageData[i] > 30) opaquePixels += 1;
      }
      // Heart fills roughly 52% of bounding box; clear when < 24% of box remains opaque
      const totalSampled = imageData.length / 16;
      const remainingRatio = opaquePixels / totalSampled;
      if (remainingRatio < 0.24) {
        isCleared = true;
        canvas.classList.add("is-cleared");
        if (hintEl) {
          hintEl.textContent = "We can't wait to celebrate with you!";
        }
      }
    }

    canvas.addEventListener("pointerdown", (e) => {
      if (isCleared) return;
      isDrawing = true;
      canvas.setPointerCapture(e.pointerId);
      const pos = getPointerPos(e);
      scratchAt(pos.x, pos.y);
    });

    canvas.addEventListener("pointermove", (e) => {
      if (!isDrawing || isCleared) return;
      const pos = getPointerPos(e);
      scratchAt(pos.x, pos.y);
      strokeCount += 1;
      if (strokeCount % 6 === 0) {
        checkRevealProgress();
      }
    });

    const endStroke = () => {
      if (!isDrawing) return;
      isDrawing = false;
      checkRevealProgress();
    };

    canvas.addEventListener("pointerup", endStroke);
    canvas.addEventListener("pointercancel", endStroke);

    drawMetallicHeart();
  }

  // ----------------------------------------------------------
  // 6. Save the Date (.ics Calendar Download)
  // ----------------------------------------------------------
  function initSaveTheDate() {
    const btn = document.getElementById("saveDateBtn");
    if (!btn || typeof INVITATION_CONFIG === "undefined") return;

    btn.addEventListener("click", () => {
      const ev = INVITATION_CONFIG.calendarEvent;
      const icsContent = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Wedding Invitation//EN",
        "BEGIN:VEVENT",
        `SUMMARY:${ev.title}`,
        `DESCRIPTION:${ev.description}`,
        `LOCATION:${ev.location}`,
        `DTSTART:${ev.startISO}`,
        `DTEND:${ev.endISO}`,
        "END:VEVENT",
        "END:VCALENDAR",
      ].join("\r\n");

      const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "save-the-date.ics";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    });
  }

  // ----------------------------------------------------------
  // 7. Live Countdown Timer
  // ----------------------------------------------------------
  function initCountdown() {
    if (typeof INVITATION_CONFIG === "undefined") return;
    const targetMs = new Date(INVITATION_CONFIG.countdownTargetISO).getTime();
    if (Number.isNaN(targetMs)) return;

    const daysEl = document.getElementById("cdDays");
    const hoursEl = document.getElementById("cdHours");
    const minsEl = document.getElementById("cdMinutes");
    const secsEl = document.getElementById("cdSeconds");
    if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

    const pad = (n) => String(Math.max(0, n)).padStart(2, "0");

    function update() {
      const diff = Math.max(0, targetMs - Date.now());
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      const secs = Math.floor((diff / 1000) % 60);

      daysEl.textContent = pad(days);
      hoursEl.textContent = pad(hours);
      minsEl.textContent = pad(mins);
      secsEl.textContent = pad(secs);
    }

    update();
    window.setInterval(update, 1000);
  }

  // ----------------------------------------------------------
  // 8. Render Wedding Events List
  // ----------------------------------------------------------
  function renderEvents() {
    const listEl = document.getElementById("eventsList");
    if (!listEl || typeof INVITATION_CONFIG === "undefined") return;

    const events = INVITATION_CONFIG.events || [];
    listEl.innerHTML = "";

    for (const ev of events) {
      const card = document.createElement("article");
      card.className = "event-card";

      const name = document.createElement("h3");
      name.className = "event-name";
      name.textContent = ev.name;

      const meta = document.createElement("p");
      meta.className = "event-meta";
      meta.textContent = `${ev.date} • ${ev.time}`;

      const venue = document.createElement("p");
      venue.className = "event-venue";
      venue.textContent = ev.venue;

      const attire = document.createElement("span");
      attire.className = "event-attire";
      attire.textContent = `Dress Code: ${ev.attire}`;

      card.append(name, meta, venue, attire);
      listEl.appendChild(card);
    }
  }

  // ----------------------------------------------------------
  // 9. 3D Coverflow Photo Gallery (Auto-moves Left to Right)
  // ----------------------------------------------------------
  function createFallbackPhotoSvg(item, index) {
    const palettes = {
      crimson: ["#8E1426", "#4A0712", "#F3D98B"],
      marigold: ["#D97706", "#78350F", "#FDE68A"],
      emerald: ["#1B5E3A", "#0D3320", "#F3D98B"],
      royal: ["#6B1D4A", "#380B26", "#F7DF9C"],
      gold: ["#B47B1B", "#5C3A06", "#FFF3C4"],
      maroon: ["#7A1222", "#3D050E", "#F3D98B"],
    };
    const [c1, c2, accent] = palettes[item.theme] || palettes.crimson;
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 420">
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${c1}"/>
            <stop offset="100%" stop-color="${c2}"/>
          </linearGradient>
        </defs>
        <rect width="300" height="420" fill="url(#bg)"/>
        <circle cx="150" cy="175" r="105" fill="none" stroke="${accent}" stroke-width="1.5" stroke-dasharray="5 5" opacity="0.55"/>
        <circle cx="150" cy="175" r="78" fill="none" stroke="${accent}" stroke-width="1" opacity="0.4"/>
        <!-- Stylized Couple Silhouette -->
        <circle cx="122" cy="145" r="22" fill="${accent}" opacity="0.9"/>
        <path d="M92,250 C92,195 152,195 152,250 Z" fill="${accent}" opacity="0.88"/>
        <circle cx="178" cy="152" r="20" fill="#FFF9EE" opacity="0.92"/>
        <path d="M148,250 C148,200 208,200 208,250 Z" fill="#FFF9EE" opacity="0.9"/>
        <text x="150" y="315" text-anchor="middle" fill="${accent}" font-family="Georgia, serif" font-size="18" letter-spacing="3">0${index + 1}</text>
      </svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  function initGallery() {
    const stage = document.getElementById("coverflowStage");
    const prevBtn = document.getElementById("galleryPrev");
    const nextBtn = document.getElementById("galleryNext");
    const counterEl = document.getElementById("galleryCounter");
    if (!stage || typeof INVITATION_CONFIG === "undefined") return;

    const photos = INVITATION_CONFIG.galleryPhotos || [];
    const total = photos.length;
    if (total === 0) return;

    let activeIndex = 0;
    let autoTimer = null;

    const cards = photos.map((item, idx) => {
      const card = document.createElement("div");
      card.className = "coverflow-card";

      const img = document.createElement("img");
      img.src = item.src || createFallbackPhotoSvg(item, idx);
      img.alt = item.caption || `Wedding photo ${idx + 1}`;
      img.loading = "lazy";

      const cap = document.createElement("div");
      cap.className = "coverflow-caption";
      cap.textContent = item.caption || "";

      card.append(img, cap);
      card.addEventListener("click", () => {
        activeIndex = idx;
        updateLayout();
      });
      stage.appendChild(card);
      return card;
    });

    function updateLayout() {
      const isDesktop = window.innerWidth >= 768;
      const stepX = isDesktop ? 135 : 90;

      cards.forEach((card, i) => {
        let offset = i - activeIndex;
        if (offset > total / 2) offset -= total;
        if (offset < -total / 2) offset += total;

        const abs = Math.abs(offset);
        const tx = offset * stepX;
        const tz = -abs * 110;
        const rotY = offset === 0 ? 0 : offset < 0 ? 24 : -24;
        const scale = Math.max(0.62, 1 - abs * 0.14);
        const opacity = abs > 2 ? 0 : Math.max(0.35, 1 - abs * 0.25);

        card.style.transform = `translateX(${tx}px) translateZ(${tz}px) rotateY(${rotY}deg) scale(${scale})`;
        card.style.zIndex = String(20 - abs);
        card.style.opacity = String(opacity);
        card.style.pointerEvents = abs > 2 ? "none" : "auto";
      });

      if (counterEl) {
        counterEl.textContent = `${activeIndex + 1} / ${total}`;
      }
    }

    // Decrementing activeIndex makes cards glide visually from LEFT to RIGHT
    function moveLeftToRight() {
      activeIndex = (activeIndex - 1 + total) % total;
      updateLayout();
    }

    function moveRightToLeft() {
      activeIndex = (activeIndex + 1) % total;
      updateLayout();
    }

    function startAuto() {
      stopAuto();
      autoTimer = window.setInterval(moveLeftToRight, 2800);
    }

    function stopAuto() {
      if (autoTimer) {
        clearInterval(autoTimer);
        autoTimer = null;
      }
    }

    if (prevBtn) prevBtn.addEventListener("click", moveLeftToRight);
    if (nextBtn) nextBtn.addEventListener("click", moveRightToLeft);

    stage.addEventListener("mouseenter", stopAuto);
    stage.addEventListener("mouseleave", startAuto);
    window.addEventListener("resize", updateLayout);

    updateLayout();
    startAuto();
  }

  // ----------------------------------------------------------
  // 10. RSVP Form Handling (LocalStorage Persistence)
  // ----------------------------------------------------------
  function initRsvp() {
    const form = document.getElementById("rsvpForm");
    const confirmation = document.getElementById("rsvpConfirmation");
    const confirmText = document.getElementById("rsvpConfirmText");
    const editBtn = document.getElementById("rsvpEditBtn");
    if (!form || !confirmation || !confirmText || !editBtn) return;

    const STORAGE_KEY = "wedding_rsvp_response_v1";

    function showConfirmation(data) {
      form.hidden = true;
      confirmation.hidden = false;
      if (data.attendance === "attending") {
        confirmText.textContent = `Dear ${data.guestName}, we are delighted to welcome ${data.guestCount} guest(s) to our celebrations!`;
      } else {
        confirmText.textContent = `Dear ${data.guestName}, thank you for letting us know. We will miss you and appreciate your warm wishes!`;
      }
    }

    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        showConfirmation(JSON.parse(saved));
      }
    } catch (_) {
      // Ignore storage errors
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = {
        guestName: form.guestName.value.trim(),
        attendance: form.attendance.value,
        guestCount: form.guestCount.value,
        blessingNote: form.blessingNote.value.trim(),
      };
      if (!data.guestName) return;

      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      } catch (_) {
        // Ignore storage errors
      }
      showConfirmation(data);
    });

    editBtn.addEventListener("click", () => {
      confirmation.hidden = true;
      form.hidden = false;
    });
  }

  // ----------------------------------------------------------
  // 11. Smooth Scroll-Reveal Observer
  // ----------------------------------------------------------
  function initScrollReveal() {
    const sections = document.querySelectorAll(
      ".story-section, .scratch-section, .countdown-section, .events-section, .gallery-section, .venue-section, .rsvp-section"
    );
    if (!sections.length) return;

    sections.forEach((sec) => sec.classList.add("reveal-section"));

    if (!("IntersectionObserver" in window)) {
      sections.forEach((sec) => sec.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12 }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  // Initialize
  applyConfig();
  initSparkles();
  initScratchHeart();
  initSaveTheDate();
  initCountdown();
  renderEvents();
  initGallery();
  initRsvp();
  initScrollReveal();
})();
