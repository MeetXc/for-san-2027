// ============================================================
//  SANDHYA (SAN) NEW YEAR GIFT — INTERACTIVE LOGIC
// ============================================================

(function () {
  const cfg = window.GIFT_CONFIG || GIFT_CONFIG;
  const unlockTimestamp = new Date(cfg.unlockDate).getTime();

  const params = new URLSearchParams(window.location.search);
  const isPreviewParam = params.get("preview") === "true";

  // DOM Elements
  const previewBanner = document.getElementById("preview-banner");
  const toggleLockBtn = document.getElementById("toggle-lock-btn");
  const lockScreen = document.getElementById("lock-screen");
  const envelopeScreen = document.getElementById("envelope-screen");
  const giftPage = document.getElementById("gift-page");

  const cdHours = document.getElementById("cd-hours");
  const cdMinutes = document.getElementById("cd-minutes");
  const cdSeconds = document.getElementById("cd-seconds");
  const lockTeaser = document.getElementById("lock-teaser");
  const sendHeartBtn = document.getElementById("send-heart-btn");
  const heartCountEl = document.getElementById("heart-count");
  const floatingHeartsLayer = document.getElementById("floating-hearts-layer");
  const starsLayer = document.getElementById("stars-layer");

  const openEnvelopeBtn = document.getElementById("open-envelope-btn");
  const replayFireworksBtn = document.getElementById("replay-fireworks-btn");

  // Audio player elements
  const bgMusic = document.getElementById("bg-music");
  const vinylDisc = document.getElementById("vinyl-disc");
  const cardPlayBtn = document.getElementById("card-play-btn");
  const lockMusicBtn = document.getElementById("lock-music-btn");
  const audioProgressBar = document.getElementById("audio-progress-bar");
  const audioProgressFill = document.getElementById("audio-progress-fill");
  const audioTimeEl = document.getElementById("audio-time");
  const floatingMusicBtn = document.getElementById("floating-music-btn");
  const floatingMusicLabel = document.getElementById("floating-music-label");

  let currentTrackMode = null; // "waiting" | "unlocked"
  let wasPlayingBeforeVideo = false;
  let userPausedMusic = false;

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxVideo = document.getElementById("lightbox-video");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxCounter = document.getElementById("lightbox-counter");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");

  let currentMediaIndex = 0;
  let previewUnlocked = isPreviewParam;
  let hasUnlocked = false;
  let heartTaps = 0;
  let teaserIndex = 0;

  // ------------------------------------------------------------
  // 1. POPULATE CONTENT FROM CONFIG
  // ------------------------------------------------------------
  function bindTextContent() {
    document.title = `Happy New Year ${cfg.newYear}, ${cfg.herFullName} 🎀✨`;

    document.querySelectorAll('[data-bind="herFullName"]').forEach((el) => {
      el.textContent = cfg.herFullName;
    });
    document.querySelectorAll('[data-bind="herName"]').forEach((el) => {
      el.textContent = cfg.herName;
    });
    document.querySelectorAll('[data-bind="yourName"]').forEach((el) => {
      el.textContent = cfg.yourName;
    });
    document.querySelectorAll('[data-bind="newYear"]').forEach((el) => {
      el.textContent = cfg.newYear;
    });

    // Days together pill
    if (cfg.anniversaryDate) {
      const start = new Date(`${cfg.anniversaryDate}T00:00:00`).getTime();
      const target = Math.max(Date.now(), unlockTimestamp);
      const days = Math.max(1, Math.floor((target - start) / (1000 * 60 * 60 * 24)));
      const pill = document.getElementById("days-together-pill");
      if (pill) pill.textContent = `💕 ${days} Days Since 6 Sep 2026`;
    }

    document.getElementById("hero-subtitle").textContent = cfg.heroSubtitle;

    // Favorite stickers
    const stickersStrip = document.getElementById("stickers-strip");
    if (stickersStrip && cfg.favoriteStickers) {
      stickersStrip.innerHTML = "";
      const rots = [-2, 1.5, -1.2, 2, -1.6, 1.2];
      cfg.favoriteStickers.forEach((label, i) => {
        const chip = document.createElement("span");
        chip.className = "sticker-chip";
        chip.style.setProperty("--r", `${rots[i % rots.length]}deg`);
        chip.textContent = label;
        stickersStrip.appendChild(chip);
      });
    }

    // Song card metadata
    if (cfg.song) {
      document.getElementById("song-title").textContent = cfg.song.title;
      document.getElementById("song-artist").textContent = cfg.song.artist;
      document.getElementById("song-note").textContent = cfg.song.note;
    }
    if (bgMusic) {
      bgMusic.volume = 0.85;
    }

    // Letter
    document.getElementById("letter-date").textContent = cfg.letter.date;
    document.getElementById("letter-salutation").textContent = cfg.letter.salutation;
    document.getElementById("letter-closing").textContent = cfg.letter.closing;
    document.getElementById("letter-ps").textContent = cfg.letter.ps || "";

    const letterBody = document.getElementById("letter-body");
    letterBody.innerHTML = "";
    cfg.letter.paragraphs.forEach((text) => {
      const p = document.createElement("p");
      p.textContent = text;
      letterBody.appendChild(p);
    });

    // Polaroids (Images + Videos)
    const grid = document.getElementById("polaroid-grid");
    grid.innerHTML = "";
    const tilts = [-2.4, 1.8, -1.4, 2.1, -1.9, 1.5];

    cfg.media.forEach((item, idx) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "polaroid-card";
      card.style.setProperty("--tilt", `${tilts[idx % tilts.length]}deg`);
      card.setAttribute("aria-label", `View memory: ${item.caption}`);

      const mediaMarkup =
        item.type === "video"
          ? `<video src="${item.src}#t=0.1" muted loop playsinline preload="metadata"></video>
             <span class="video-badge">▶ Video</span>`
          : `<img src="${item.src}" alt="${item.caption}" loading="lazy" />`;

      card.innerHTML = `
        <span class="polaroid-pin" aria-hidden="true"></span>
        <div class="polaroid-photo-wrap">
          ${mediaMarkup}
        </div>
        <p class="polaroid-caption">${item.caption}</p>
        ${item.tag ? `<span class="polaroid-tag">${item.tag}</span>` : ""}
      `;

      if (item.type === "video") {
        const vid = card.querySelector("video");
        card.addEventListener("mouseenter", () => vid && vid.play().catch(() => {}));
        card.addEventListener("mouseleave", () => {
          if (vid) {
            vid.pause();
            vid.currentTime = 0.1;
          }
        });
      }

      card.addEventListener("click", () => openLightbox(idx));
      grid.appendChild(card);
    });

    // Flip notes
    const notesGrid = document.getElementById("notes-grid");
    notesGrid.innerHTML = "";
    cfg.loveNotes.forEach((note) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "flip-card";
      card.innerHTML = `
        <div class="flip-card-inner">
          <div class="flip-face flip-front">
            <span class="flip-emoji">${note.frontEmoji}</span>
            <span>${note.frontTitle}</span>
          </div>
          <div class="flip-face flip-back">
            <p>${note.backText}</p>
          </div>
        </div>
      `;
      card.addEventListener("click", () => card.classList.toggle("flipped"));
      notesGrid.appendChild(card);
    });

    // LDR Story Timeline
    const timelineList = document.getElementById("timeline-list");
    if (timelineList && cfg.timeline) {
      timelineList.innerHTML = "";
      cfg.timeline.forEach((step, idx) => {
        const item = document.createElement("div");
        item.className = `timeline-item${idx === cfg.timeline.length - 1 ? " highlight" : ""}`;
        item.innerHTML = `
          <span class="timeline-dot" aria-hidden="true"></span>
          <div class="timeline-card">
            <span class="timeline-date">${step.emoji} ${step.date}</span>
            <h3 class="timeline-title">${step.title}</h3>
            <p class="timeline-desc">${step.desc}</p>
          </div>
        `;
        timelineList.appendChild(item);
      });
    }

    // Siliguri 2027 Date Coupons
    const couponsGrid = document.getElementById("coupons-grid");
    if (couponsGrid && cfg.coupons) {
      couponsGrid.innerHTML = "";
      let claimedMap = {};
      try {
        claimedMap = JSON.parse(localStorage.getItem("san_claimed_coupons") || "{}");
      } catch (_) {}

      cfg.coupons.forEach((c) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `coupon-ticket${claimedMap[c.id] ? " claimed" : ""}`;
        btn.innerHTML = `
          <span class="coupon-stamp">CLAIMED ✓</span>
          <div class="coupon-top">
            <span class="coupon-emoji">${c.emoji}</span>
            <span class="coupon-badge">${c.badge}</span>
          </div>
          <h3 class="coupon-title">${c.title}</h3>
          <p class="coupon-desc">${c.desc}</p>
          <span class="coupon-action">${claimedMap[c.id] ? "Saved for Siliguri 💕" : "Tap to claim 🎟️"}</span>
        `;
        btn.addEventListener("click", () => {
          const isNowClaimed = btn.classList.toggle("claimed");
          claimedMap[c.id] = isNowClaimed;
          try {
            localStorage.setItem("san_claimed_coupons", JSON.stringify(claimedMap));
          } catch (_) {}
          btn.querySelector(".coupon-action").textContent = isNowClaimed
            ? "Saved for Siliguri 💕"
            : "Tap to claim 🎟️";
          if (isNowClaimed) launchCelebrationBurst(1);
        });
        couponsGrid.appendChild(btn);
      });
    }
  }

  // Interactive Changu Mangu Love Jar
  const loveJarBtn = document.getElementById("love-jar-btn");
  const jarNoteCard = document.getElementById("jar-note-card");
  const jarNoteText = document.getElementById("jar-note-text");
  const jarNoteCounter = document.getElementById("jar-note-counter");
  let jarIndex = 0;

  if (loveJarBtn && cfg.jarNotes && cfg.jarNotes.length) {
    if (jarNoteCounter) jarNoteCounter.textContent = `Note 0 / ${cfg.jarNotes.length}`;
    loveJarBtn.addEventListener("click", () => {
      loveJarBtn.classList.remove("shaking");
      void loveJarBtn.offsetWidth;
      loveJarBtn.classList.add("shaking");

      const note = cfg.jarNotes[jarIndex % cfg.jarNotes.length];
      jarIndex = (jarIndex % cfg.jarNotes.length) + 1;

      if (jarNoteCounter) jarNoteCounter.textContent = `Note ${jarIndex} / ${cfg.jarNotes.length}`;
      if (jarNoteText) jarNoteText.textContent = note;
      if (jarNoteCard) {
        jarNoteCard.classList.remove("pop");
        void jarNoteCard.offsetWidth;
        jarNoteCard.classList.add("pop");
      }
    });
  }

  // Floating Pink Lily Petals
  function createPetals() {
    const layer = document.getElementById("petals-layer");
    if (!layer) return;
    const count = 16;
    for (let i = 0; i < count; i++) {
      const petal = document.createElement("span");
      petal.className = "petal";
      petal.style.left = `${Math.random() * 100}%`;
      petal.style.setProperty("--fall-dur", `${(10 + Math.random() * 9).toFixed(1)}s`);
      petal.style.setProperty("--fall-delay", `${(-Math.random() * 14).toFixed(1)}s`);
      petal.style.setProperty("--sway", `${(Math.random() * 90 - 45).toFixed(0)}px`);
      layer.appendChild(petal);
    }
  }

  // Smooth Scroll-Reveal Observer
  function setupRevealAnimations() {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    els.forEach((el) => observer.observe(el));
  }

  // ------------------------------------------------------------
  // 2. STARRY SKY & FLOATING HEARTS ON LOCK SCREEN
  // ------------------------------------------------------------
  function createStars() {
    const count = 65;
    for (let i = 0; i < count; i++) {
      const star = document.createElement("span");
      star.className = "star";
      const size = Math.random() * 2.6 + 1.2;
      star.style.width = `${size}px`;
      star.style.height = `${size}px`;
      star.style.left = `${Math.random() * 100}%`;
      star.style.top = `${Math.random() * 100}%`;
      star.style.setProperty("--dur", `${(Math.random() * 3 + 1.8).toFixed(2)}s`);
      star.style.animationDelay = `${(Math.random() * 2.5).toFixed(2)}s`;
      starsLayer.appendChild(star);
    }
  }

  function spawnHeart() {
    const hearts = ["🎀", "🌸", "💕", "💖", "✨", "💗"];
    const el = document.createElement("span");
    el.className = "floating-heart";
    el.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    el.style.left = `${10 + Math.random() * 80}%`;
    floatingHeartsLayer.appendChild(el);
    setTimeout(() => el.remove(), 3300);
  }

  sendHeartBtn.addEventListener("click", () => {
    heartTaps += 1;
    heartCountEl.textContent = `(${heartTaps})`;
    for (let i = 0; i < 4; i++) {
      setTimeout(spawnHeart, i * 110);
    }
  });

  setInterval(() => {
    if (!lockScreen.classList.contains("hidden") && cfg.lockTeasers.length > 1) {
      teaserIndex = (teaserIndex + 1) % cfg.lockTeasers.length;
      lockTeaser.style.opacity = "0";
      setTimeout(() => {
        lockTeaser.textContent = cfg.lockTeasers[teaserIndex];
        lockTeaser.style.opacity = "1";
      }, 320);
    }
  }, 4200);

  // ------------------------------------------------------------
  // 3. COUNTDOWN & MIDNIGHT UNLOCK LOGIC
  // ------------------------------------------------------------
  function pad(n) {
    return String(Math.max(0, n)).padStart(2, "0");
  }

  function showLockState() {
    lockScreen.classList.remove("hidden");
    envelopeScreen.classList.add("hidden");
    giftPage.classList.add("hidden");
    switchTrack("waiting", !userPausedMusic);
  }

  function showEnvelopeState() {
    lockScreen.classList.add("hidden");
    envelopeScreen.classList.remove("hidden");
    giftPage.classList.add("hidden");
    switchTrack("unlocked", !userPausedMusic);
    launchCelebrationBurst(3);
  }

  function showGiftPage() {
    lockScreen.classList.add("hidden");
    envelopeScreen.classList.add("hidden");
    giftPage.classList.remove("hidden");
    switchTrack("unlocked", !userPausedMusic);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function checkCountdown() {
    const now = Date.now();
    const diff = unlockTimestamp - now;

    if (diff <= 0) {
      cdHours.textContent = "00";
      cdMinutes.textContent = "00";
      cdSeconds.textContent = "00";
      if (!hasUnlocked) {
        hasUnlocked = true;
        showEnvelopeState();
      }
      return;
    }

    const totalSeconds = Math.floor(diff / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    cdHours.textContent = pad(hours);
    cdMinutes.textContent = pad(minutes);
    cdSeconds.textContent = pad(seconds);
  }

  // ------------------------------------------------------------
  // 2B. BACKGROUND SONG AUTOPLAY & CONTROLS
  // ------------------------------------------------------------
  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, "0")}`;
  }

  function getTrackInfo(mode) {
    if (mode === "waiting" && cfg.waitingSong) return cfg.waitingSong;
    return cfg.song;
  }

  function switchTrack(mode, autoPlay = true) {
    if (!bgMusic) return;
    const track = getTrackInfo(mode);
    if (!track || !track.src) return;

    if (currentTrackMode !== mode) {
      currentTrackMode = mode;
      bgMusic.pause();
      bgMusic.src = track.src;
      bgMusic.currentTime = 0;
      if (audioProgressFill) audioProgressFill.style.width = "0%";
      if (audioTimeEl) audioTimeEl.textContent = "0:00 / 0:00";
    }

    if (autoPlay && !userPausedMusic) {
      startMusic();
    } else {
      syncMusicUI();
    }
  }

  function syncMusicUI() {
    const isPlaying = bgMusic && !bgMusic.paused;
    const track = getTrackInfo(currentTrackMode || "unlocked");
    const shortTitle = currentTrackMode === "waiting" ? "Waiting Song" : "I Like Her";

    if (vinylDisc) vinylDisc.classList.toggle("paused", !isPlaying || currentTrackMode !== "unlocked");
    if (cardPlayBtn) cardPlayBtn.textContent = isPlaying ? "⏸ Pause Song" : "▶ Play Song";
    if (lockMusicBtn) {
      lockMusicBtn.textContent = isPlaying ? "⏸ Pause Music 🎵" : "▶ Play Waiting Song 🎵";
    }
    if (floatingMusicBtn) {
      floatingMusicBtn.classList.remove("hidden");
      floatingMusicBtn.classList.toggle("playing", isPlaying);
    }
    if (floatingMusicLabel) {
      floatingMusicLabel.textContent = isPlaying
        ? `Pause: ${shortTitle}`
        : `Play: ${track ? shortTitle : "Song"}`;
    }
  }

  function startMusic() {
    if (!bgMusic || !bgMusic.src || userPausedMusic) return;
    const promise = bgMusic.play();
    if (promise && typeof promise.then === "function") {
      promise
        .then(() => syncMusicUI())
        .catch(() => {
          syncMusicUI();
        });
    }
  }

  function toggleMusic() {
    if (!bgMusic || !bgMusic.src) return;
    if (bgMusic.paused) {
      userPausedMusic = false;
      bgMusic.play().then(syncMusicUI).catch(() => {});
    } else {
      userPausedMusic = true;
      bgMusic.pause();
      syncMusicUI();
    }
  }

  if (cardPlayBtn) cardPlayBtn.addEventListener("click", toggleMusic);
  if (lockMusicBtn) lockMusicBtn.addEventListener("click", toggleMusic);
  if (floatingMusicBtn) floatingMusicBtn.addEventListener("click", toggleMusic);

  if (bgMusic) {
    bgMusic.addEventListener("play", syncMusicUI);
    bgMusic.addEventListener("pause", syncMusicUI);
    bgMusic.addEventListener("timeupdate", () => {
      if (!bgMusic.duration) return;
      const pct = (bgMusic.currentTime / bgMusic.duration) * 100;
      if (audioProgressFill) audioProgressFill.style.width = `${pct}%`;
      if (audioTimeEl) {
        audioTimeEl.textContent = `${formatTime(bgMusic.currentTime)} / ${formatTime(bgMusic.duration)}`;
      }
    });
    bgMusic.addEventListener("loadedmetadata", () => {
      if (audioTimeEl) {
        audioTimeEl.textContent = `0:00 / ${formatTime(bgMusic.duration)}`;
      }
    });
  }

  if (audioProgressBar) {
    audioProgressBar.addEventListener("click", (e) => {
      if (!bgMusic || !bgMusic.duration) return;
      const rect = audioProgressBar.getBoundingClientRect();
      const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      bgMusic.currentTime = ratio * bgMusic.duration;
    });
  }

  // Try starting music on very first tap/click anywhere on the page (except Play/Pause buttons)
  function unlockAudioOnFirstGesture(e) {
    if (e && e.target && e.target.closest && e.target.closest("#lock-music-btn, #card-play-btn, #floating-music-btn")) {
      return;
    }
    if (bgMusic && bgMusic.paused && !userPausedMusic) {
      startMusic();
    }
  }
  window.addEventListener("pointerdown", unlockAudioOnFirstGesture, { once: true });
  window.addEventListener("keydown", unlockAudioOnFirstGesture, { once: true });

  openEnvelopeBtn.addEventListener("click", () => {
    userPausedMusic = false;
    startMusic();
    openEnvelopeBtn.classList.add("opening");
    launchCelebrationBurst(4);
    setTimeout(() => {
      showGiftPage();
      openEnvelopeBtn.classList.remove("opening");
    }, 850);
  });

  function updatePreviewUI() {
    if (isPreviewParam) {
      previewBanner.classList.remove("hidden");
    }
    if (previewUnlocked) {
      toggleLockBtn.textContent = "View Lock Screen";
      showEnvelopeState();
    } else {
      toggleLockBtn.textContent = "Preview Unlocked Gift";
      showLockState();
    }
  }

  toggleLockBtn.addEventListener("click", () => {
    previewUnlocked = !previewUnlocked;
    updatePreviewUI();
  });

  window.addEventListener("keydown", (e) => {
    if (e.shiftKey && e.key.toLowerCase() === "p") {
      previewBanner.classList.remove("hidden");
      previewUnlocked = !previewUnlocked;
      updatePreviewUI();
    }
  });

  // ------------------------------------------------------------
  // 4. LIGHTBOX FOR PHOTOS & VIDEOS
  // ------------------------------------------------------------
  function renderLightbox() {
    const item = cfg.media[currentMediaIndex];
    if (!item) return;

    // Reset video playback before switching
    lightboxVideo.pause();
    lightboxVideo.removeAttribute("src");
    lightboxVideo.load();

    if (item.type === "video") {
      if (bgMusic && !bgMusic.paused) {
        wasPlayingBeforeVideo = true;
        bgMusic.pause();
      }
      lightboxImg.classList.add("hidden");
      lightboxVideo.classList.remove("hidden");
      lightboxVideo.src = item.src;
      lightboxVideo.play().catch(() => {});
    } else {
      if (wasPlayingBeforeVideo && !userPausedMusic && bgMusic && bgMusic.paused) {
        wasPlayingBeforeVideo = false;
        bgMusic.play().catch(() => {});
      }
      lightboxVideo.classList.add("hidden");
      lightboxImg.classList.remove("hidden");
      lightboxImg.src = item.src;
      lightboxImg.alt = item.caption;
    }

    lightboxCaption.textContent = item.caption;
    lightboxCounter.textContent = `${currentMediaIndex + 1} / ${cfg.media.length}`;
  }

  function openLightbox(index) {
    currentMediaIndex = index;
    renderLightbox();
    lightbox.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightboxVideo.pause();
    lightbox.classList.add("hidden");
    document.body.style.overflow = "";
    if (wasPlayingBeforeVideo && !userPausedMusic && bgMusic && bgMusic.paused) {
      wasPlayingBeforeVideo = false;
      bgMusic.play().catch(() => {});
    }
  }

  function stepLightbox(delta) {
    currentMediaIndex = (currentMediaIndex + delta + cfg.media.length) % cfg.media.length;
    renderLightbox();
  }

  lightboxClose.addEventListener("click", closeLightbox);
  lightboxPrev.addEventListener("click", () => stepLightbox(-1));
  lightboxNext.addEventListener("click", () => stepLightbox(1));
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Mobile swipe left/right inside lightbox
  let touchStartX = 0;
  lightbox.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].clientX;
    },
    { passive: true }
  );
  lightbox.addEventListener(
    "touchend",
    (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 45) {
        stepLightbox(dx < 0 ? 1 : -1);
      }
    },
    { passive: true }
  );

  window.addEventListener("keydown", (e) => {
    if (lightbox.classList.contains("hidden")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });

  // ------------------------------------------------------------
  // 5. PINK & GOLD FIREWORKS CANVAS
  // ------------------------------------------------------------
  const canvas = document.getElementById("celebration-canvas");
  const ctx = canvas.getContext("2d");
  let particles = [];
  let animFrameId = null;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  function spawnFirework(x, y) {
    const colors = ["#ff75a0", "#ffb8d0", "#ffd166", "#ffffff", "#f06595", "#e599f7"];
    const count = 44;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
      const speed = Math.random() * 5.2 + 2;
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        decay: Math.random() * 0.015 + 0.012,
        size: Math.random() * 3.5 + 1.8,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }
    if (!animFrameId) animateParticles();
  }

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles = particles.filter((p) => p.alpha > 0.02);

    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.06;
      p.vx *= 0.985;
      p.alpha -= p.decay;

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    if (particles.length > 0) {
      animFrameId = requestAnimationFrame(animateParticles);
    } else {
      animFrameId = null;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  function launchCelebrationBurst(bursts = 3) {
    for (let i = 0; i < bursts; i++) {
      setTimeout(() => {
        const x = canvas.width * (0.2 + Math.random() * 0.6);
        const y = canvas.height * (0.18 + Math.random() * 0.35);
        spawnFirework(x, y);
      }, i * 320);
    }
  }

  replayFireworksBtn.addEventListener("click", () => launchCelebrationBurst(5));

  // ------------------------------------------------------------
  // 6. INIT
  // ------------------------------------------------------------
  bindTextContent();
  createStars();
  createPetals();
  setupRevealAnimations();

  if (Date.now() >= unlockTimestamp) {
    hasUnlocked = true;
    showEnvelopeState();
  } else {
    checkCountdown();
    setInterval(checkCountdown, 1000);
    if (isPreviewParam) {
      updatePreviewUI();
    } else {
      showLockState();
    }
  }
})();
