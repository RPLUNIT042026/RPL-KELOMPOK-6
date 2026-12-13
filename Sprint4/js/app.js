/* =========================================================
   SMART PARKING DIGITAL TWIN — KELOMPOK 8 RPL (SPRINT 3)
   Core State, Digital Twin Telemetry, Simulation & LocalStorage
   ========================================================= */

(() => {
  "use strict";

  const STORAGE_KEY = "k8_smart_parking_digital_twin_v1";

  const VIEW_META = {
    dashboard: { label: "Dashboard", title: "Ringkasan Kondisi Parkir" },
    map: { label: "Peta Parkir", title: "Peta Digital 10 Slot Parkir" },
    simulation: { label: "Simulasi", title: "Simulator Kendaraan & Skenario" },
    history: { label: "Riwayat", title: "Riwayat Perubahan Status Parkir" },
    team: { label: "Profil Kelompok 8", title: "Kelompok 8 — Cyberpunk Lab" }
  };

  const ACTOR_META = {
    admin: {
      badge: "ADMIN / PENGELOLA",
      desc: "Akses penuh: monitoring dashboard, peta digital 10 slot, simulasi masuk/keluar, toggle nonaktif, dan riwayat lengkap.",
      canSimulate: true,
      canMaintenance: true,
      canHistory: true
    },
    petugas: {
      badge: "PETUGAS PARKIR",
      desc: "Akses operasional: pemantauan slot real-time serta simulasi kendaraan masuk dan keluar area parkir.",
      canSimulate: true,
      canMaintenance: false,
      canHistory: false
    },
    pengguna: {
      badge: "PENGGUNA AREA PARKIR",
      desc: "Akses pengguna: melihat ketersediaan slot, memesan kendaraan masuk, melihat animasi pada menu Simulasi, dan mengeluarkan kendaraan miliknya sendiri.",
      canSimulate: false,
      canMaintenance: false,
      canHistory: false
    }
  };

  const CAR_COLORS = {
    Sedan: "#00F5D4",
    SUV: "#FF2E88",
    EV: "#34D399",
    Compact: "#FCEE0A"
  };

  function createDefaultSlots() {
    const now = Date.now();
    const initialOccupied = {
      P02: { vehicleType: "Sedan", plate: "BL 8042 K8", offsetMin: 42 },
      P04: { vehicleType: "SUV", plate: "BL 1920 R8", offsetMin: 28 },
      P06: { vehicleType: "EV", plate: "BL 8808 EV", offsetMin: 15 },
      P08: { vehicleType: "Compact", plate: "BL 4102 AA", offsetMin: 9 }
    };

    return Array.from({ length: 10 }, (_, idx) => {
      const num = idx + 1;
      const id = `P${String(num).padStart(2, "0")}`;
      const zone = num <= 5 ? "Zona A" : "Zona B";
      const preset = initialOccupied[id];

      return {
        id,
        zone,
        status: preset ? "occupied" : "available", // available | occupied | inactive
        vehicleType: preset ? preset.vehicleType : null,
        plate: preset ? preset.plate : null,
        bookedBy: null,
        entryTime: preset ? now - preset.offsetMin * 60000 : null,
        updatedAt: preset ? now - preset.offsetMin * 60000 : now
      };
    });
  }

  function createDefaultHistory() {
    const now = Date.now();
    return [
      {
        id: "h-init-4",
        timestamp: now - 9 * 60000,
        slotId: "P08",
        action: "MASUK",
        detail: "Compact (BL 4102 AA) masuk ke Zona B",
        actor: "Petugas Parkir"
      },
      {
        id: "h-init-3",
        timestamp: now - 15 * 60000,
        slotId: "P06",
        action: "MASUK",
        detail: "EV (BL 8808 EV) masuk ke Zona B",
        actor: "Admin / Pengelola"
      },
      {
        id: "h-init-2",
        timestamp: now - 28 * 60000,
        slotId: "P04",
        action: "MASUK",
        detail: "SUV (BL 1920 R8) masuk ke Zona A",
        actor: "Petugas Parkir"
      },
      {
        id: "h-init-1",
        timestamp: now - 42 * 60000,
        slotId: "P02",
        action: "MASUK",
        detail: "Sedan (BL 8042 K8) masuk ke Zona A",
        actor: "Admin / Pengelola"
      }
    ];
  }

  // Application State
  const state = {
    slots: [],
    history: [],
    trend: [20, 30, 30, 40],
    actor: "admin",
    activeView: "dashboard",
    mapFilter: "all",
    mapSearch: "",
    recommendedSlotId: null,
    sfxEnabled: false,
    autoSim: false,
    autoSimTimer: null,
    selectedModalSlotId: null,
    lastUpdatedSlotId: null,
    lastExitedSlotId: null
  };

  let audioCtx = null;
  let movementInProgress = false;

  function playSfx(type) {
    if (!state.sfxEnabled) return;
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      if (!audioCtx) audioCtx = new AudioContextClass();
      if (audioCtx.state === "suspended") audioCtx.resume();

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      const now = audioCtx.currentTime;
      if (type === "entry") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.14);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        osc.start(now);
        osc.stop(now + 0.19);
      } else if (type === "exit") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(660, now);
        osc.frequency.exponentialRampToValueAtTime(380, now + 0.16);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        osc.start(now);
        osc.stop(now + 0.19);
      } else if (type === "alert") {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(240, now);
        gain.gain.setValueAtTime(0.04, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
        osc.start(now);
        osc.stop(now + 0.21);
      } else {
        osc.type = "sine";
        osc.frequency.setValueAtTime(720, now);
        gain.gain.setValueAtTime(0.035, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
        osc.start(now);
        osc.stop(now + 0.08);
      }
    } catch {
      // Ignore Web Audio errors on restricted browsers
    }
  }


  // ==================== LOGIN DEMO ====================
  // Akun ini hanya untuk demonstrasi frontend, bukan autentikasi produksi.
  const DEMO_ACCOUNTS = [
    { username: "admin", password: "admin123", name: "Admin / Pengelola", role: "admin" },
    { username: "petugas", password: "petugas123", name: "Petugas Parkir", role: "petugas" },
    { username: "pengguna", password: "pengguna123", name: "Pengguna Area Parkir", role: "pengguna" }
  ];
  const LOGIN_SESSION_KEY = "k8_smart_parking_login_demo";

  function getLoginSession() {
    try {
      const raw = sessionStorage.getItem(LOGIN_SESSION_KEY);
      if (!raw) return null;
      const session = JSON.parse(raw);
      return DEMO_ACCOUNTS.find((account) =>
        account.username === session.username && account.role === session.role
      ) || null;
    } catch {
      return null;
    }
  }

  function getCurrentUsername() {
    const session = getLoginSession();
    return session?.username || state.actor;
  }

  function isUserOwnedSlot(slot) {
    return state.actor !== "pengguna" || slot.bookedBy === getCurrentUsername();
  }

  function showLoginError(message) {
    const error = document.getElementById("login-error");
    if (error) error.textContent = message;
  }

  function setupLoginScreen() {
    const session = getLoginSession();
    if (session) {
      document.body.classList.add("is-authenticated");
      state.actor = session.role;
      const userLabel = document.getElementById("logged-user-name");
      if (userLabel) userLabel.textContent = session.name;
      const actorSelect = document.getElementById("actor-select");
      if (actorSelect) {
        actorSelect.value = session.role;
        actorSelect.disabled = true;
      }
    }

    const form = document.getElementById("login-form");
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const username = document.getElementById("login-username").value.trim().toLowerCase();
      const password = document.getElementById("login-password").value;
      const account = DEMO_ACCOUNTS.find((item) =>
        item.username === username && item.password === password
      );

      if (!account) {
        showLoginError("Username atau password tidak sesuai.");
        return;
      }

      sessionStorage.setItem(LOGIN_SESSION_KEY, JSON.stringify({
        username: account.username,
        role: account.role
      }));
      window.location.reload();
    });

    document.getElementById("logout-btn").addEventListener("click", () => {
      sessionStorage.removeItem(LOGIN_SESSION_KEY);
      window.location.reload();
    });

    return Boolean(session);
  }

  // ==================== STORAGE ====================
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.slots) && parsed.slots.length === 10) {
          state.slots = parsed.slots;
          state.history = Array.isArray(parsed.history) ? parsed.history : [];
          if (Array.isArray(parsed.trend) && parsed.trend.length >= 2) {
            state.trend = parsed.trend.slice(-14);
          }
          state.actor = ACTOR_META[parsed.actor] ? parsed.actor : "admin";
          return;
        }
      }
    } catch (err) {
      console.warn("Gagal membaca LocalStorage, menggunakan data default.", err);
    }
    state.slots = createDefaultSlots();
    state.history = createDefaultHistory();
    saveState(false);
  }

  function saveState(updateBadge = true) {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          slots: state.slots,
          history: state.history.slice(0, 80),
          trend: state.trend.slice(-14),
          actor: state.actor,
          savedAt: Date.now()
        })
      );
      if (updateBadge) {
        const el = document.getElementById("last-sync-time");
        if (el) el.textContent = `Sync ${formatTime(Date.now())}`;
      }
    } catch (err) {
      console.warn("LocalStorage tidak tersedia.", err);
    }
  }

  // ==================== HELPERS ====================
  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatTime(ts) {
    if (!ts) return "-";
    return new Date(ts).toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });
  }

  function formatDuration(entryTs) {
    if (!entryTs) return "-";
    const diffSec = Math.max(0, Math.floor((Date.now() - entryTs) / 1000));
    const mins = Math.floor(diffSec / 60);
    const secs = diffSec % 60;
    if (mins === 0) return `${secs} detik`;
    return `${mins} mnt ${secs} dtk`;
  }

  function generatePlate() {
    const num = Math.floor(1000 + Math.random() * 8999);
    const letters = "ABCDEFGHJKLMNPRSTUVWXYZ";
    const s1 = letters[Math.floor(Math.random() * letters.length)];
    const s2 = letters[Math.floor(Math.random() * letters.length)];
    return `BL ${num} ${s1}${s2}`;
  }

  function getActorLabel() {
    const select = document.getElementById("actor-select");
    return select?.options[select.selectedIndex]?.text || "Admin / Pengelola";
  }

  function getCounts() {
    const total = state.slots.length;
    const available = state.slots.filter((s) => s.status === "available").length;
    const occupied = state.slots.filter((s) => s.status === "occupied").length;
    const inactive = state.slots.filter((s) => s.status === "inactive").length;
    const activeTotal = Math.max(1, total - inactive);
    const occupancyPct = Math.round((occupied / activeTotal) * 100);
    return { total, available, occupied, inactive, occupancyPct };
  }

  function showToast(message, type = "info") {
    const container = document.getElementById("toast-container");
    if (!container) return;

    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateX(20px)";
      toast.style.transition = "all 0.25s ease";
      setTimeout(() => toast.remove(), 260);
    }, 3200);
  }

  // ==================== SVG CAR VISUAL ====================
  function renderCarSvg(vehicleType) {
    const accent = CAR_COLORS[vehicleType] || "#00F5D4";
    return `
      <svg class="car-svg" viewBox="0 0 64 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="10" y="6" width="44" height="84" rx="14" fill="#17233D" stroke="${accent}" stroke-width="2.5"/>
        <rect x="16" y="20" width="32" height="18" rx="5" fill="#080B18" stroke="${accent}" stroke-opacity="0.7" stroke-width="1.5"/>
        <rect x="16" y="60" width="32" height="14" rx="4" fill="#080B18" stroke="${accent}" stroke-opacity="0.5" stroke-width="1.5"/>
        <rect x="18" y="40" width="28" height="18" rx="4" fill="${accent}" fill-opacity="0.22"/>
        <rect x="14" y="8" width="10" height="4" rx="2" fill="#FCEE0A"/>
        <rect x="40" y="8" width="10" height="4" rx="2" fill="#FCEE0A"/>
        <rect x="14" y="84" width="10" height="4" rx="2" fill="#FF2E88"/>
        <rect x="40" y="84" width="10" height="4" rx="2" fill="#FF2E88"/>
      </svg>
    `;
  }

  // ==================== CORE ACTIONS ====================
  function addHistory(slotId, action, detail) {
    state.history.unshift({
      id: `h-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      timestamp: Date.now(),
      slotId,
      action,
      detail,
      actor: getActorLabel()
    });
    if (state.history.length > 80) state.history.pop();
  }

  function recordTrendPoint() {
    const { occupancyPct } = getCounts();
    state.trend.push(occupancyPct);
    if (state.trend.length > 14) state.trend.shift();
  }

  function triggerGateAnimation(direction) {
    const box = document.getElementById(direction === "in" ? "gate-in-box" : "gate-out-box");
    if (!box) return;
    box.classList.add("gate-open");
    setTimeout(() => box.classList.remove("gate-open"), 1300);
  }

  // LIVE DIGITAL TWIN: render the ten parking slots in an SVG map.
  function renderLiveMovementMap() {
    const layer = document.getElementById("movement-svg-slots");
    if (!layer) return;
    layer.innerHTML = state.slots.map((slot, index) => {
      const col = index % 5, row = index < 5 ? 0 : 1;
      const x = 150 + col * 175, y = row === 0 ? 92 : 328;
      const color = slot.status === "occupied" ? "#ff4d91" : slot.status === "inactive" ? "#64748b" : "#00d9b2";
      const label = slot.status === "occupied" ? "TERISI" : slot.status === "inactive" ? "NONAKTIF" : "KOSONG";
      const accent = CAR_COLORS[slot.vehicleType] || "#00f5d4";
      const vehicle = slot.status === "occupied"
        ? `<g transform="translate(${x} ${y}) rotate(90)"><rect x="-25" y="-12" width="50" height="24" rx="8" fill="#142b43" stroke="${accent}" stroke-width="2"/><rect x="-11" y="-9" width="22" height="18" rx="4" fill="#071321" stroke="${accent}" stroke-opacity=".7"/><rect x="-21" y="-9" width="4" height="5" rx="1.5" fill="#fcee0a"/><rect x="-21" y="4" width="4" height="5" rx="1.5" fill="#fcee0a"/><rect x="17" y="-9" width="4" height="5" rx="1.5" fill="#ff4d91"/><rect x="17" y="4" width="4" height="5" rx="1.5" fill="#ff4d91"/></g>`
        : `<text x="${x}" y="${y + 5}" fill="${color}" font-size="18" text-anchor="middle" font-weight="700">${slot.status === "inactive" ? "×" : "P"}</text>`;
      return `<g class="movement-svg-slot movement-svg-${slot.status}"><rect x="${x-57}" y="${y-43}" width="114" height="86" rx="9" fill="${slot.status === "occupied" ? "rgba(255,77,145,.10)" : slot.status === "inactive" ? "rgba(100,116,139,.10)" : "rgba(0,217,178,.07)"}" stroke="${color}" stroke-width="1.6" ${slot.status === "inactive" ? 'stroke-dasharray="4 4"' : ""}/>${vehicle}<text x="${x}" y="${y-28}" fill="#dce9f7" font-size="10" text-anchor="middle" font-weight="700">${slot.id}</text><text x="${x}" y="${y+34}" fill="${color}" font-size="8" text-anchor="middle" font-weight="700">${label}</text></g>`;
    }).join("");
  }

  function updateMovementTelemetry(data) {
    const values = {
      "movement-plate": data.plate || "—", "movement-type": data.vehicleType || "—",
      "movement-target": data.slotId || "—", "movement-direction": data.direction || "Standby",
      "movement-status-text": data.status || "Menunggu simulasi kendaraan.",
      "movement-activity": data.activity || "Pilih simulasi kendaraan masuk atau keluar di bawah untuk memulai visualisasi.",
      "movement-progress-label": `${Math.round(data.progress || 0)}%`
    };
    Object.entries(values).forEach(([id, value]) => { const el = document.getElementById(id); if (el) el.textContent = value; });
    const fill = document.getElementById("movement-progress-fill");
    if (fill) fill.style.width = `${Math.max(0, Math.min(100, data.progress || 0))}%`;
    const badge = document.getElementById("movement-state-badge");
    if (badge) {
      badge.textContent = data.progress >= 100 ? "SELESAI" : data.direction === "Standby" ? "STANDBY" : "MOVING";
      badge.className = `badge-chip ${data.direction === "Masuk" ? "badge-green" : data.direction === "Keluar" ? "badge-red" : "badge-cyan"}`;
    }
  }

  function animateLiveVehicle(direction, slotId, vehicleType, plate, onComplete) {
    const route = document.getElementById("movement-route-path");
    const car = document.getElementById("movement-live-car");
    if (!route || !car) { onComplete(); return; }
    const index = state.slots.findIndex((slot) => slot.id === slotId);
    if (index < 0) { onComplete(); return; }
    const x = 150 + (index % 5) * 175, y = index < 5 ? 92 : 328, approachY = index < 5 ? 145 : 275;
    const points = direction === "in" ? [{x:100,y:210},{x,y:210},{x,y:approachY},{x,y}] : [{x,y},{x,y:approachY},{x,y:210},{x:900,y:210}];
    route.setAttribute("d", points.map((p,i) => `${i ? "L" : "M"} ${p.x} ${p.y}`).join(" "));
    route.setAttribute("stroke", direction === "in" ? "#00f5d4" : "#ff4d91");
    route.setAttribute("opacity", "1");
    route.style.filter = `drop-shadow(0 0 5px ${direction === "in" ? "#00f5d4" : "#ff4d91"})`;
    const accent = CAR_COLORS[vehicleType] || "#00f5d4";
    car.querySelector("rect").setAttribute("stroke", accent);
    car.querySelectorAll("rect")[1].setAttribute("stroke", accent);
    car.style.display = "block";
    const directionLabel = direction === "in" ? "Masuk" : "Keluar";
    const statusText = direction === "in" ? `Kendaraan ${plate} sedang menuju slot ${slotId}.` : `Kendaraan ${plate} sedang bergerak dari ${slotId} menuju gerbang keluar.`;
    const activity = direction === "in" ? "Rute: gerbang masuk → jalur utama → area slot tujuan." : "Rute: area slot → jalur utama → gerbang keluar.";
    const totalLength = route.getTotalLength();
    const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 500 : 4200;
    let startTime = null;
    function frame(timestamp) {
      if (startTime === null) startTime = timestamp;
      const raw = Math.min(1, (timestamp - startTime) / duration);
      const eased = raw < .5 ? 4 * raw * raw * raw : 1 - Math.pow(-2 * raw + 2, 3) / 2;
      const point = route.getPointAtLength(totalLength * eased);
      const next = route.getPointAtLength(Math.min(totalLength, totalLength * eased + 1));
      const angle = Math.atan2(next.y - point.y, next.x - point.x) * 180 / Math.PI;
      car.setAttribute("transform", `translate(${point.x} ${point.y}) rotate(${angle})`);
      updateMovementTelemetry({plate,vehicleType,slotId,direction:directionLabel,status:statusText,activity,progress:eased*100});
      if (raw < 1) requestAnimationFrame(frame);
      else { car.style.display = "none"; route.setAttribute("opacity", ".25"); onComplete(); }
    }
    requestAnimationFrame(frame);
  }

  function parkVehicle(slotId, vehicleType = "Sedan", plateInput = "", actionLabel = "MASUK") {
    const slot = state.slots.find((s) => s.id === slotId);
    if (!slot) return false;
    if (state.actor === "pengguna" && state.activeView !== "simulation") {
      showToast("Pengguna hanya dapat memesan slot melalui menu Simulasi.", "warn");
      return false;
    }
    if (movementInProgress) { showToast("Tunggu sampai pergerakan kendaraan selesai.", "warn"); return false; }
    if (slot.status !== "available") { playSfx("alert"); showToast(`Slot ${slot.id} tidak tersedia untuk ditempati.`, "error"); return false; }
    const plate = (plateInput || "").trim().toUpperCase() || generatePlate();
    movementInProgress = true;
    if (state.actor === "pengguna") switchView("simulation");
    triggerGateAnimation("in");
    animateLiveVehicle("in", slotId, vehicleType, plate, () => {
      slot.status = "occupied"; slot.vehicleType = vehicleType; slot.plate = plate;
      slot.bookedBy = actionLabel === "PESAN" || state.actor === "pengguna" ? getCurrentUsername() : null;
      slot.entryTime = Date.now(); slot.updatedAt = Date.now();
      state.lastUpdatedSlotId = slot.id;
      if (state.recommendedSlotId === slot.id) state.recommendedSlotId = null;
      recordTrendPoint(); addHistory(slot.id, actionLabel, `${vehicleType} (${plate}) menempati ${slot.zone}`);
      saveState(); movementInProgress = false; renderAll();
      updateMovementTelemetry({plate,vehicleType,slotId,direction:"Masuk",status:`Kendaraan berhasil menempati ${slotId}.`,activity:"Perjalanan selesai. Status slot, dashboard, dan riwayat telah diperbarui.",progress:100});
      playSfx("entry"); showToast(`Kendaraan ${plate} berhasil masuk ke slot ${slot.id}.`, "success");
    });
    return true;
  }

  function exitVehicle(slotId) {
    const slot = state.slots.find((s) => s.id === slotId);
    if (!slot) return false;
    if (state.actor === "pengguna" && state.activeView !== "simulation") {
      showToast("Pengguna hanya dapat keluar parkir melalui menu Simulasi.", "warn");
      return false;
    }
    if (movementInProgress) { showToast("Tunggu sampai pergerakan kendaraan selesai.", "warn"); return false; }
    if (slot.status !== "occupied") { playSfx("alert"); showToast(`Slot ${slot.id} sedang tidak terisi.`, "warn"); return false; }
    if (state.actor === "pengguna" && !isUserOwnedSlot(slot)) {
      playSfx("alert");
      showToast("Kamu hanya bisa mengeluarkan kendaraan dari slot yang kamu pesan.", "warn");
      return false;
    }
    if (state.actor === "pengguna") switchView("simulation");
    const prevPlate = slot.plate || "Kendaraan";
    const vehicleType = slot.vehicleType || "Sedan";
    const duration = formatDuration(slot.entryTime);
    movementInProgress = true;
    triggerGateAnimation("out");
    animateLiveVehicle("out", slotId, vehicleType, prevPlate, () => {
      slot.status = "available"; slot.vehicleType = null; slot.plate = null;
      slot.bookedBy = null;
      slot.entryTime = null; slot.updatedAt = Date.now(); state.lastExitedSlotId = slot.id;
      recordTrendPoint(); addHistory(slot.id, "KELUAR", `${prevPlate} keluar setelah ${duration}`);
      saveState(); movementInProgress = false; renderAll();
      updateMovementTelemetry({plate:prevPlate,vehicleType,slotId,direction:"Keluar",status:`Kendaraan berhasil keluar dari ${slotId}.`,activity:"Perjalanan selesai. Slot kini tersedia kembali dan data telah diperbarui.",progress:100});
      playSfx("exit"); showToast(`Slot ${slot.id} kini kosong (${prevPlate} keluar).`, "info");
    });
    return true;
  }

  function toggleMaintenance(slotId) {
    if (movementInProgress) { showToast("Tunggu sampai pergerakan kendaraan selesai.", "warn"); return false; }
    if (!ACTOR_META[state.actor].canMaintenance) {
      showToast("Hanya Admin yang dapat mengubah status Tidak Aktif.", "warn");
      return false;
    }

    const slot = state.slots.find((s) => s.id === slotId);
    if (!slot) return false;

    if (slot.status === "occupied") {
      showToast(`Keluarkan kendaraan di ${slot.id} terlebih dahulu sebelum menonaktifkan slot.`, "warn");
      return false;
    }

    const becomingInactive = slot.status !== "inactive";
    slot.status = becomingInactive ? "inactive" : "available";
    slot.updatedAt = Date.now();

    state.lastUpdatedSlotId = slot.id;
    recordTrendPoint();
    addHistory(
      slot.id,
      becomingInactive ? "NONAKTIF" : "AKTIF",
      becomingInactive ? `Slot ${slot.id} dinonaktifkan (maintenance)` : `Slot ${slot.id} diaktifkan kembali`
    );
    saveState();
    renderAll();
    playSfx("click");
    showToast(
      becomingInactive ? `Slot ${slot.id} diatur ke Tidak Aktif.` : `Slot ${slot.id} kembali Tersedia.`,
      "warn"
    );
    return true;
  }

  function applyPreset(presetName) {
    if (movementInProgress) { showToast("Preset tidak dapat diubah saat kendaraan sedang bergerak.", "warn"); return; }
    if (!ACTOR_META[state.actor].canSimulate) {
      showToast("Ganti aktor ke Admin atau Petugas untuk memakai preset simulasi.", "warn");
      return;
    }

    const now = Date.now();
    if (presetName === "default") {
      state.slots = createDefaultSlots();
      addHistory("ALL", "PRESET", "Reset ke kondisi default (4 terisi, 6 tersedia)");
    } else if (presetName === "empty") {
      state.slots.forEach((s) => {
        s.status = "available";
        s.vehicleType = null;
        s.plate = null;
        s.entryTime = null;
        s.updatedAt = now;
      });
      addHistory("ALL", "PRESET", "Semua 10 slot dikosongkan");
    } else if (presetName === "busy") {
      const types = ["Sedan", "SUV", "EV", "Compact"];
      state.slots.forEach((s, i) => {
        if (i < 8) {
          s.status = "occupied";
          s.vehicleType = types[i % types.length];
          s.plate = generatePlate();
          s.entryTime = now - (i + 3) * 5 * 60000;
        } else {
          s.status = "available";
          s.vehicleType = null;
          s.plate = null;
          s.entryTime = null;
        }
        s.updatedAt = now;
      });
      addHistory("ALL", "PRESET", "Simulasi jam sibuk (8 slot terisi, 2 tersedia)");
    } else if (presetName === "full") {
      const types = ["Sedan", "SUV", "EV", "Compact"];
      state.slots.forEach((s, i) => {
        s.status = "occupied";
        s.vehicleType = types[i % types.length];
        s.plate = generatePlate();
        s.entryTime = now - (i + 1) * 4 * 60000;
        s.updatedAt = now;
      });
      addHistory("ALL", "PRESET", "Simulasi parkir penuh (10/10 terisi)");
    }

    recordTrendPoint();
    saveState();
    renderAll();
    playSfx("click");
    showToast(`Preset "${presetName.toUpperCase()}" diterapkan.`, "success");
  }

  // ==================== RENDERING ====================
  function createSlotElement(slot, compact = false) {
    const el = document.createElement("div");
    el.className = `slot-card status-${slot.status}`;
    if (state.lastUpdatedSlotId === slot.id) {
      el.classList.add("just-updated");
    }
    if (state.lastExitedSlotId === slot.id) {
      el.classList.add("just-exited");
    }
    if (!compact && state.recommendedSlotId === slot.id && slot.status === "available") {
      el.classList.add("is-recommended");
    }

    if (!compact) {
      const q = state.mapSearch.trim().toLowerCase();
      const matchesFilter = state.mapFilter === "all" || slot.status === state.mapFilter;
      const matchesSearch =
        !q ||
        slot.id.toLowerCase().includes(q) ||
        (slot.plate || "").toLowerCase().includes(q) ||
        (slot.vehicleType || "").toLowerCase().includes(q);

      if (!matchesFilter || !matchesSearch) {
        el.classList.add("dimmed");
      } else if (q && matchesSearch) {
        el.classList.add("is-search-match");
      }
    }

    el.setAttribute("role", "button");
    el.setAttribute("tabindex", "0");
    el.setAttribute("aria-label", `Slot ${slot.id}, status ${slot.status}`);

    const statusLabel =
      slot.status === "available"
        ? "KOSONG"
        : slot.status === "occupied"
        ? "TERISI"
        : "NONAKTIF";

    let visualHtml = "";
    if (slot.status === "occupied") {
      visualHtml = renderCarSvg(slot.vehicleType);
    } else if (slot.status === "available") {
      visualHtml = `<div class="slot-empty-mark">P</div>`;
    } else {
      visualHtml = `<div class="slot-inactive-mark">OFFLINE</div>`;
    }

    const plateHtml =
      slot.status === "occupied"
        ? `<span class="slot-plate">${escapeHtml(slot.plate)}</span>`
        : `<span class="slot-plate">${escapeHtml(slot.zone)}</span>`;

    el.innerHTML = `
      <div class="slot-top">
        <span class="slot-code">${escapeHtml(slot.id)}</span>
        <span class="slot-led"></span>
      </div>
      <div class="slot-visual">${visualHtml}</div>
      <span class="slot-status-pill">${statusLabel}</span>
      ${plateHtml}
    `;

    el.addEventListener("click", () => openSlotModal(slot.id));
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openSlotModal(slot.id);
      }
    });

    return el;
  }

  function renderKPIs() {
    const { total, available, occupied, inactive, occupancyPct } = getCounts();

    document.getElementById("kpi-total").textContent = total;
    document.getElementById("kpi-available").textContent = available;
    document.getElementById("kpi-occupied").textContent = occupied;
    document.getElementById("kpi-occupancy").textContent = `${occupancyPct}%`;
    document.getElementById("kpi-inactive-label").textContent = `${inactive} NONAKTIF`;

    document.getElementById("bar-available").style.width = `${(available / total) * 100}%`;
    document.getElementById("bar-occupied").style.width = `${(occupied / total) * 100}%`;
    document.getElementById("bar-occupancy").style.width = `${occupancyPct}%`;

    document.getElementById("sidebar-available-count").textContent = available;
    document.getElementById("sidebar-occupied-count").textContent = occupied;
    document.getElementById("sidebar-occupancy-pct").textContent = `${occupancyPct}%`;
    document.getElementById("nav-history-badge").textContent = state.history.length;

    // Radial Gauge (circumference = 2 * PI * 64 = 402.12)
    const circ = 402.12;
    const offset = circ - (occupancyPct / 100) * circ;
    document.getElementById("gauge-arc").style.strokeDashoffset = offset.toFixed(2);
    document.getElementById("gauge-pct").textContent = `${occupancyPct}%`;

    const capBadge = document.getElementById("capacity-status-badge");
    const capMsg = document.getElementById("capacity-message");

    if (available === 0) {
      capBadge.className = "badge-chip badge-red";
      capBadge.textContent = "PENUH";
      capMsg.textContent = "Semua slot aktif sedang terisi. Sistem menampilkan status Parkir Penuh.";
    } else if (occupancyPct >= 75) {
      capBadge.className = "badge-chip badge-yellow";
      capBadge.textContent = "PADAT";
      capMsg.textContent = `Tersisa ${available} slot tersedia. Area parkir mulai padat.`;
    } else {
      capBadge.className = "badge-chip badge-green";
      capBadge.textContent = "TERSEDIA";
      capMsg.textContent = `${available} dari ${total} slot siap digunakan kendaraan.`;
    }

    // Zone A & B breakdown
    const zoneAOcc = state.slots.slice(0, 5).filter((s) => s.status === "occupied").length;
    const zoneBOcc = state.slots.slice(5, 10).filter((s) => s.status === "occupied").length;
    document.getElementById("dash-zone-a-txt").textContent = `${zoneAOcc}/5 Terisi`;
    document.getElementById("dash-zone-b-txt").textContent = `${zoneBOcc}/5 Terisi`;
    document.getElementById("dash-zone-a-fill").style.width = `${(zoneAOcc / 5) * 100}%`;
    document.getElementById("dash-zone-b-fill").style.width = `${(zoneBOcc / 5) * 100}%`;

    renderTrendChart();
  }

  function renderTrendChart() {
    const container = document.getElementById("occupancy-trend-chart");
    const badge = document.getElementById("trend-latest-pct");
    if (!container) return;

    const points = state.trend.length >= 2 ? state.trend : [0, getCounts().occupancyPct];
    const latest = points[points.length - 1];
    if (badge) badge.textContent = `${latest}%`;

    const w = 320;
    const h = 100;
    const padX = 10;
    const padY = 12;
    const innerW = w - padX * 2;
    const innerH = h - padY * 2;

    const coords = points.map((val, idx) => {
      const x = padX + (idx / Math.max(1, points.length - 1)) * innerW;
      const y = padY + innerH - (Math.min(100, Math.max(0, val)) / 100) * innerH;
      return { x: Number(x.toFixed(1)), y: Number(y.toFixed(1)), val };
    });

    const polyPoints = coords.map((c) => `${c.x},${c.y}`).join(" ");
    const areaPath = `M ${coords[0].x},${h - padY} L ${coords.map((c) => `${c.x},${c.y}`).join(" L ")} L ${coords[coords.length - 1].x},${h - padY} Z`;

    const circles = coords
      .map(
        (c, i) =>
          `<circle class="trend-point" cx="${c.x}" cy="${c.y}" r="${i === coords.length - 1 ? 4.5 : 3}">
            <title>Titik #${i + 1}: ${c.val}% okupansi</title>
          </circle>`
      )
      .join("");

    container.innerHTML = `
      <svg class="trend-svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">
        <defs>
          <linearGradient id="trendAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#00F5D4" stop-opacity="0.34"/>
            <stop offset="100%" stop-color="#00F5D4" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <line x1="${padX}" y1="${padY}" x2="${w - padX}" y2="${padY}" stroke="rgba(255,255,255,0.06)" stroke-dasharray="3 3"/>
        <line x1="${padX}" y1="${h / 2}" x2="${w - padX}" y2="${h / 2}" stroke="rgba(255,255,255,0.06)" stroke-dasharray="3 3"/>
        <line x1="${padX}" y1="${h - padY}" x2="${w - padX}" y2="${h - padY}" stroke="rgba(255,255,255,0.08)"/>
        <path d="${areaPath}" fill="url(#trendAreaGrad)"/>
        <polyline class="trend-line" points="${polyPoints}"/>
        ${circles}
      </svg>
    `;
  }

  function renderLots() {
    // Dashboard compact 10-slot grid
    const dashGrid = document.getElementById("dashboard-lot-grid");
    dashGrid.innerHTML = "";
    state.slots.forEach((slot) => {
      dashGrid.appendChild(createSlotElement(slot, true));
    });

    // Map Zone A (P01-P05) & Zone B (P06-P10)
    const zoneAContainer = document.getElementById("zone-a-slots");
    const zoneBContainer = document.getElementById("zone-b-slots");
    zoneAContainer.innerHTML = "";
    zoneBContainer.innerHTML = "";

    const zoneASlots = state.slots.slice(0, 5);
    const zoneBSlots = state.slots.slice(5, 10);

    zoneASlots.forEach((slot) => zoneAContainer.appendChild(createSlotElement(slot, false)));
    zoneBSlots.forEach((slot) => zoneBContainer.appendChild(createSlotElement(slot, false)));

    const aOcc = zoneASlots.filter((s) => s.status === "occupied").length;
    const bOcc = zoneBSlots.filter((s) => s.status === "occupied").length;
    document.getElementById("zone-a-summary").textContent = `${aOcc}/5 Terisi`;
    document.getElementById("zone-b-summary").textContent = `${bOcc}/5 Terisi`;

    // Clear animation flags after render
    state.lastUpdatedSlotId = null;
    state.lastExitedSlotId = null;
  }

  function renderSimulationControls() {
    const entrySelect = document.getElementById("entry-slot-select");
    const exitSelect = document.getElementById("exit-slot-select");
    const submitEntryBtn = document.getElementById("submit-entry-btn");
    const submitExitBtn = document.getElementById("submit-exit-btn");

    const availableSlots = state.slots.filter((s) => s.status === "available");
    const canSim = ACTOR_META[state.actor].canSimulate;
    const canUserPark = state.actor === "pengguna";

    // Formulir masuk/keluar manual hanya untuk admin dan petugas.
    // Pengguna melakukan pesan/keluar melalui denah dan modal slot miliknya.
    entrySelect.closest(".sim-card")?.classList.toggle("hidden", !canSim);
    exitSelect.closest(".sim-card")?.classList.toggle("hidden", !canSim);

    const occupiedSlots = state.slots.filter((s) => s.status === "occupied" && (canSim || isUserOwnedSlot(s)));

    entrySelect.innerHTML = "";
    if (availableSlots.length === 0) {
      entrySelect.innerHTML = `<option value="">-- Tidak ada slot kosong (Parkir Penuh) --</option>`;
      submitEntryBtn.disabled = true;
    } else {
      availableSlots.forEach((s) => {
        const opt = document.createElement("option");
        opt.value = s.id;
        opt.textContent = `${s.id} — ${s.zone} (Tersedia)`;
        entrySelect.appendChild(opt);
      });
      submitEntryBtn.disabled = !(canSim || canUserPark);
    }
    if (canUserPark) {
      const entryLabel = submitEntryBtn.querySelector("span");
      if (entryLabel) entryLabel.textContent = "Pesan Slot & Simulasikan Kendaraan Masuk";
    }

    exitSelect.innerHTML = "";
    if (occupiedSlots.length === 0) {
      exitSelect.innerHTML = `<option value="">-- Tidak ada kendaraan terparkir --</option>`;
      submitExitBtn.disabled = true;
    } else {
      occupiedSlots.forEach((s) => {
        const opt = document.createElement("option");
        opt.value = s.id;
        opt.textContent = `${s.id} — ${s.plate} (${s.vehicleType})`;
        exitSelect.appendChild(opt);
      });
      submitExitBtn.disabled = !(canSim || canUserPark);
    }
    if (canUserPark) {
      const exitLabel = submitExitBtn.querySelector("span");
      if (exitLabel) exitLabel.textContent = "Keluar Parkir (Kendaraan Saya)";
    }

    updateExitPreview();

    // Maintenance chips
    const maintBox = document.getElementById("maintenance-chips");
    maintBox.innerHTML = "";
    state.slots.forEach((s) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `maint-chip ${s.status === "inactive" ? "is-inactive" : ""}`;
      btn.textContent = s.id;
      btn.title = s.status === "occupied" ? "Slot sedang terisi" : `Toggle status ${s.id}`;
      btn.disabled = !ACTOR_META[state.actor].canMaintenance;
      btn.addEventListener("click", () => toggleMaintenance(s.id));
      maintBox.appendChild(btn);
    });
  }

  function updateExitPreview() {
    const exitSelect = document.getElementById("exit-slot-select");
    const preview = document.getElementById("exit-preview-box");
    const slot = state.slots.find((s) => s.id === exitSelect.value);

    if (!slot || slot.status !== "occupied") {
      preview.innerHTML = `<span class="mono-dim">Tidak ada kendaraan terpilih untuk simulasi keluar.</span>`;
      return;
    }

    preview.innerHTML = `
      <div><strong>${escapeHtml(slot.id)} (${escapeHtml(slot.zone)})</strong> — ${escapeHtml(slot.vehicleType)}</div>
      <div class="mono-dim">ID: ${escapeHtml(slot.plate)} • Masuk: ${formatTime(slot.entryTime)} (${formatDuration(slot.entryTime)})</div>
    `;
  }

  function renderHistory() {
    // Dashboard Mini Activity Feed
    const feed = document.getElementById("dashboard-activity-list");
    feed.innerHTML = "";
    const recent = state.history.slice(0, 4);

    if (recent.length === 0) {
      feed.innerHTML = `<li class="activity-item"><span class="mono-dim">Belum ada aktivitas tercatat.</span></li>`;
    } else {
      recent.forEach((item) => {
        const dotColor =
          item.action === "MASUK" || item.action === "PESAN"
            ? "var(--red-bright)"
            : item.action === "KELUAR"
            ? "var(--green-bright)"
            : "var(--cyan)";
        const li = document.createElement("li");
        li.className = "activity-item";
        li.innerHTML = `
          <span class="activity-dot" style="background:${dotColor}"></span>
          <div class="activity-meta">
            <strong>[${escapeHtml(item.slotId)}] ${escapeHtml(item.action)} — ${escapeHtml(item.detail)}</strong>
            <small>${formatTime(item.timestamp)} • ${escapeHtml(item.actor)}</small>
          </div>
        `;
        feed.appendChild(li);
      });
    }

    // Full History Table
    const tbody = document.getElementById("history-table-body");
    const query = (document.getElementById("history-search")?.value || "").trim().toLowerCase();
    tbody.innerHTML = "";

    const filtered = state.history.filter((item) => {
      if (!query) return true;
      return (
        item.slotId.toLowerCase().includes(query) ||
        item.action.toLowerCase().includes(query) ||
        item.detail.toLowerCase().includes(query) ||
        item.actor.toLowerCase().includes(query)
      );
    });

    if (filtered.length === 0) {
      tbody.innerHTML = `<tr><td colspan="5" class="mono-dim">Tidak ada riwayat yang cocok.</td></tr>`;
      return;
    }

    filtered.forEach((item) => {
      const badgeClass =
        item.action === "MASUK"
          ? "badge-red"
          : item.action === "KELUAR"
          ? "badge-green"
          : item.action === "PESAN"
          ? "badge-cyan"
          : "badge-yellow";

      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td class="mono-dim">${formatTime(item.timestamp)}</td>
        <td><strong>${escapeHtml(item.slotId)}</strong></td>
        <td><span class="badge-chip ${badgeClass}">${escapeHtml(item.action)}</span></td>
        <td>${escapeHtml(item.detail)}</td>
        <td>${escapeHtml(item.actor)}</td>
      `;
      tbody.appendChild(tr);
    });
  }

  function applyActorPermissions() {
    const meta = ACTOR_META[state.actor];
    document.getElementById("actor-badge").textContent = meta.badge;
    document.getElementById("actor-desc").textContent = meta.desc;

    const quickActions = document.getElementById("actor-quick-actions");
    quickActions.classList.toggle("hidden", !meta.canSimulate);

    const navHistory = document.getElementById("nav-history");
    navHistory.classList.toggle("is-hidden", !meta.canHistory);

    // If user is on history tab when switching away from Admin, move back to dashboard
    if (state.activeView === "history" && !meta.canHistory) {
      switchView("dashboard");
    }
  }

  function renderAll() {
    applyActorPermissions();
    renderKPIs();
    renderLots();
    renderLiveMovementMap();
    renderSimulationControls();
    renderHistory();

    if (state.selectedModalSlotId) {
      renderModalContent(state.selectedModalSlotId);
    }
  }

  // ==================== NAVIGATION & MODAL ====================
  function switchView(viewName) {
    if (!VIEW_META[viewName]) return;
    state.activeView = viewName;

    document.querySelectorAll(".view").forEach((el) => {
      el.classList.toggle("active", el.id === `view-${viewName}`);
    });

    document.querySelectorAll(".nav-item[data-view]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === viewName);
    });

    document.getElementById("current-view-label").textContent = VIEW_META[viewName].label;
    document.getElementById("current-view-title").textContent = VIEW_META[viewName].title;

    closeMobileSidebar();
  }

  function openSlotModal(slotId) {
    state.selectedModalSlotId = slotId;
    renderModalContent(slotId);
    document.getElementById("slot-modal").classList.remove("hidden");
  }

  function closeSlotModal() {
    state.selectedModalSlotId = null;
    document.getElementById("slot-modal").classList.add("hidden");
  }

  function renderModalContent(slotId) {
    const slot = state.slots.find((s) => s.id === slotId);
    if (!slot) return;

    document.getElementById("modal-slot-zone").textContent = `${slot.zone.toUpperCase()} // DIGITAL TWIN NODE`;
    document.getElementById("modal-slot-title").textContent = `Slot Parkir ${slot.id}`;

    const statusBadge =
      slot.status === "available"
        ? `<span class="badge-chip badge-green">TERSEDIA (KOSONG)</span>`
        : slot.status === "occupied"
        ? `<span class="badge-chip badge-red">TERISI</span>`
        : `<span class="badge-chip badge-gray">TIDAK AKTIF</span>`;

    const sensorDistance = slot.status === "occupied" ? "42 cm (Objek Terdeteksi)" : slot.status === "available" ? "215 cm (Kosong)" : "Offline";
    const meta = ACTOR_META[state.actor];

    let actionsHtml = "";
    const userCanActHere = state.actor === "pengguna" && state.activeView === "simulation";
    if (slot.status === "available") {
      if (meta.canSimulate) {
        actionsHtml += `<button class="cyber-btn cyber-btn-green btn-block" id="modal-park-btn">Simulasikan Kendaraan Masuk ke ${slot.id}</button>`;
      } else if (userCanActHere) {
        actionsHtml += `<button class="cyber-btn cyber-btn-cyan btn-block" id="modal-book-btn">Pesan Slot ${slot.id} (Pengguna)</button>`;
      } else if (state.actor === "pengguna") {
        actionsHtml += `<div class="mono-dim" style="text-align:center">Untuk memesan slot, buka menu Simulasi.</div>`;
      }
      if (meta.canMaintenance) {
        actionsHtml += `<button class="cyber-btn cyber-btn-ghost btn-block" id="modal-maint-btn">Set Status Tidak Aktif</button>`;
      }
    } else if (slot.status === "occupied") {
      if (meta.canSimulate || (userCanActHere && isUserOwnedSlot(slot))) {
        actionsHtml += `<button class="cyber-btn cyber-btn-pink btn-block" id="modal-exit-btn">${state.actor === "pengguna" ? "Keluar Parkir" : "Simulasikan Kendaraan Keluar"}</button>`;
      } else if (state.actor === "pengguna" && state.activeView !== "simulation") {
        actionsHtml += `<div class="mono-dim" style="text-align:center">Untuk keluar parkir, buka menu Simulasi.</div>`;
      } else {
        actionsHtml += `<div class="mono-dim" style="text-align:center">Slot ini bukan pesanan akun kamu atau sudah terisi oleh pengguna lain.</div>`;
      }
    } else {
      if (meta.canMaintenance) {
        actionsHtml += `<button class="cyber-btn cyber-btn-cyan btn-block" id="modal-maint-btn">Aktifkan Kembali Slot ${slot.id}</button>`;
      } else {
        actionsHtml += `<div class="mono-dim" style="text-align:center">Slot sedang dinonaktifkan oleh pengelola.</div>`;
      }
    }

    document.getElementById("modal-body").innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">
        <span class="mono-dim">Status Sensor Digital Twin</span>
        ${statusBadge}
      </div>

      <div class="telemetry-grid">
        <div class="telemetry-item">
          <small>Pembacaan Sensor (Simulasi)</small>
          <strong>${sensorDistance}</strong>
        </div>
        <div class="telemetry-item">
          <small>Pembaruan Terakhir</small>
          <strong>${formatTime(slot.updatedAt)}</strong>
        </div>
        <div class="telemetry-item">
          <small>Kendaraan / Label</small>
          <strong>${slot.status === "occupied" ? escapeHtml(`${slot.vehicleType} • ${slot.plate}`) : "-"}</strong>
        </div>
        <div class="telemetry-item">
          <small>Durasi Parkir</small>
          <strong id="modal-live-duration">${slot.status === "occupied" ? formatDuration(slot.entryTime) : "-"}</strong>
        </div>
      </div>

      <div class="modal-actions">${actionsHtml}</div>
    `;

    document.getElementById("modal-park-btn")?.addEventListener("click", () => {
      parkVehicle(slot.id, "Sedan", "");
      closeSlotModal();
    });
    document.getElementById("modal-book-btn")?.addEventListener("click", () => {
      parkVehicle(slot.id, "Sedan", generatePlate(), "PESAN");
      closeSlotModal();
    });
    document.getElementById("modal-exit-btn")?.addEventListener("click", () => {
      exitVehicle(slot.id);
      closeSlotModal();
    });
    document.getElementById("modal-maint-btn")?.addEventListener("click", () => {
      toggleMaintenance(slot.id);
      closeSlotModal();
    });
  }

  // ==================== SEQUENCE DIAGRAM CHECK FLOW ====================
  function runSequenceCheck() {
    const steps = document.querySelectorAll("#sequence-steps .seq-step");
    const resultBox = document.getElementById("sequence-result-box");
    steps.forEach((s) => s.classList.remove("active", "error"));
    resultBox.classList.remove("hidden", "is-full");
    resultBox.innerHTML = `<span class="mono-dim">Memeriksa ketersediaan slot pada sistem parkir...</span>`;

    steps[0].classList.add("active");

    setTimeout(() => {
      const available = state.slots.filter((s) => s.status === "available");
      if (available.length === 0) {
        steps[0].classList.add("error");
        resultBox.classList.add("is-full");
        resultBox.innerHTML = `
          <strong>Parkir Penuh!</strong><br/>
          Sistem menemukan 0 slot tersedia. Pemesanan tidak dapat dilanjutkan.
        `;
        showToast("Pemberitahuan Sistem: Area parkir penuh.", "error");
        return;
      }

      steps[1].classList.add("active");
      const target = available[0];
      resultBox.innerHTML = `
        <strong>${available.length} Slot Tersedia</strong> (${available.map((s) => s.id).join(", ")}).<br/>
        Rekomendasi sistem: <strong>${target.id} (${target.zone})</strong>
        <div style="margin-top:10px;">
          <button id="seq-confirm-book-btn" class="cyber-btn cyber-btn-green btn-sm">Pesan Slot ${target.id} Sekarang</button>
        </div>
      `;

      document.getElementById("seq-confirm-book-btn").addEventListener("click", () => {
        steps[2].classList.add("active");
        parkVehicle(target.id, "Sedan", generatePlate(), "PESAN");
        resultBox.innerHTML = `<strong>Konfirmasi Berhasil!</strong> Slot <strong>${target.id}</strong> telah dipesan dan status diperbarui ke LocalStorage.`;
      });
    }, 360);
  }

  // ==================== AUTO-SIMULATION MODE ====================
  function toggleAutoSim() {
    state.autoSim = !state.autoSim;
    const btn = document.getElementById("auto-sim-btn");
    const label = document.getElementById("auto-sim-label");
    btn.classList.toggle("is-on", state.autoSim);
    label.textContent = state.autoSim ? "Auto-Sim: ON" : "Auto-Sim: OFF";

    if (state.autoSim) {
      showToast("Mode Auto-Simulasi aktif (pembaruan tiap 3.5 detik).", "success");
      state.autoSimTimer = setInterval(() => {
        const available = state.slots.filter((s) => s.status === "available");
        const occupied = state.slots.filter((s) => s.status === "occupied");
        const types = ["Sedan", "SUV", "EV", "Compact"];

        const doEntry = available.length > 0 && (occupied.length < 3 || Math.random() > 0.45);
        if (doEntry) {
          const pick = available[Math.floor(Math.random() * available.length)];
          const type = types[Math.floor(Math.random() * types.length)];
          parkVehicle(pick.id, type, generatePlate());
        } else if (occupied.length > 0) {
          const pick = occupied[Math.floor(Math.random() * occupied.length)];
          exitVehicle(pick.id);
        }
      }, 3500);
    } else {
      clearInterval(state.autoSimTimer);
      state.autoSimTimer = null;
      showToast("Mode Auto-Simulasi dimatikan.", "info");
    }
  }

  // ==================== MOBILE SIDEBAR & CLOCK ====================
  function openMobileSidebar() {
    document.getElementById("sidebar").classList.add("open");
    document.getElementById("sidebar-backdrop").classList.add("open");
  }

  function closeMobileSidebar() {
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("sidebar-backdrop").classList.remove("open");
  }

  function startClock() {
    const clockEl = document.getElementById("live-clock");
    const tick = () => {
      clockEl.textContent = new Date().toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
      });
      if (state.selectedModalSlotId) {
        const openSlot = state.slots.find((s) => s.id === state.selectedModalSlotId);
        if (openSlot && openSlot.status === "occupied") {
          const durEl = document.getElementById("modal-live-duration");
          if (durEl) durEl.textContent = formatDuration(openSlot.entryTime);
        }
      }
      if (state.activeView === "simulation") {
        updateExitPreview();
      }
    };
    tick();
    setInterval(tick, 1000);
  }

  // ==================== EVENT LISTENERS ====================
  function bindEvents() {
    // Sidebar nav items
    document.querySelectorAll(".nav-item[data-view]").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });

    // Quick view buttons inside panels
    document.querySelectorAll("[data-goto]").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.goto));
    });

    // Mobile sidebar controls
    document.getElementById("open-sidebar-btn").addEventListener("click", openMobileSidebar);
    document.getElementById("close-sidebar-btn").addEventListener("click", closeMobileSidebar);
    document.getElementById("sidebar-backdrop").addEventListener("click", closeMobileSidebar);
    window.addEventListener("resize", () => {
      if (window.innerWidth > 860) closeMobileSidebar();
    });

    // Peran aktor ditentukan oleh akun yang berhasil login.
    const actorSelect = document.getElementById("actor-select");
    actorSelect.value = state.actor;
    actorSelect.disabled = true;

    // Quick banner actions
    document.getElementById("quick-entry-btn").addEventListener("click", () => {
      const available = state.slots.find((s) => s.status === "available");
      if (!available) {
        showToast("Parkir penuh! Tidak ada slot tersedia.", "error");
        return;
      }
      const types = ["Sedan", "SUV", "EV", "Compact"];
      parkVehicle(available.id, types[Math.floor(Math.random() * types.length)], "");
    });

    document.getElementById("quick-exit-btn").addEventListener("click", () => {
      const occupied = state.slots.find((s) => s.status === "occupied");
      if (!occupied) {
        showToast("Semua slot sudah kosong.", "warn");
        return;
      }
      exitVehicle(occupied.id);
    });

    // SFX toggle
    document.getElementById("sfx-btn").addEventListener("click", () => {
      state.sfxEnabled = !state.sfxEnabled;
      const btn = document.getElementById("sfx-btn");
      btn.classList.toggle("is-on", state.sfxEnabled);
      document.getElementById("sfx-label").textContent = state.sfxEnabled ? "SFX: ON" : "SFX: OFF";
      if (state.sfxEnabled) playSfx("click");
      showToast(state.sfxEnabled ? "Efek suara UI aktif." : "Efek suara UI dimatikan.", "info");
    });

    // Auto-sim button
    document.getElementById("auto-sim-btn").addEventListener("click", toggleAutoSim);

    // Map search & recommend
    document.getElementById("map-search-input").addEventListener("input", (e) => {
      state.mapSearch = e.target.value;
      renderLots();
    });

    document.getElementById("recommend-slot-btn").addEventListener("click", () => {
      const available = state.slots.find((s) => s.status === "available");
      if (!available) {
        playSfx("alert");
        showToast("Tidak ada slot tersedia untuk direkomendasikan.", "error");
        return;
      }
      state.recommendedSlotId = available.id;
      renderLots();
      playSfx("click");
      showToast(`Rekomendasi terdekat dari gerbang masuk: ${available.id} (${available.zone}).`, "success");
    });

    // Keyboard shortcuts 1-5 to switch views
    document.addEventListener("keydown", (e) => {
      if (e.target && ["INPUT", "SELECT", "TEXTAREA"].includes(e.target.tagName)) return;
      const views = ["dashboard", "map", "simulation", "history", "team"];
      const idx = Number(e.key) - 1;
      if (idx >= 0 && idx < views.length) {
        if (views[idx] === "history" && !ACTOR_META[state.actor].canHistory) return;
        switchView(views[idx]);
      }
    });

    // Map filter pills
    document.querySelectorAll(".filter-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        state.mapFilter = pill.dataset.filter;
        document.querySelectorAll(".filter-pill").forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        renderLots();
      });
    });

    // Simulation forms
    document.getElementById("sim-entry-form").addEventListener("submit", (e) => {
      e.preventDefault();
      if (!ACTOR_META[state.actor].canSimulate) {
        showToast("Pengguna tidak memiliki akses simulasi masuk manual. Silakan pesan slot melalui denah parkir.", "warn");
        return;
      }
      const slotId = document.getElementById("entry-slot-select").value;
      const vehicleType = document.getElementById("entry-vehicle-type").value;
      const plateInput = document.getElementById("entry-plate-input");
      if (parkVehicle(slotId, vehicleType, plateInput.value, "MASUK")) {
        plateInput.value = "";
      }
    });

    document.getElementById("exit-slot-select").addEventListener("change", updateExitPreview);

    document.getElementById("sim-exit-form").addEventListener("submit", (e) => {
      e.preventDefault();
      if (!ACTOR_META[state.actor].canSimulate) {
        showToast("Pengguna tidak memiliki akses simulasi keluar manual. Silakan pilih slot milikmu pada denah parkir.", "warn");
        return;
      }
      const slotId = document.getElementById("exit-slot-select").value;
      exitVehicle(slotId);
    });

    // Sequence diagram check
    document.getElementById("run-sequence-check-btn").addEventListener("click", runSequenceCheck);

    // Scenario presets
    document.querySelectorAll("[data-preset]").forEach((btn) => {
      btn.addEventListener("click", () => applyPreset(btn.dataset.preset));
    });

    // History search, export, clear
    document.getElementById("history-search").addEventListener("input", renderHistory);

    document.getElementById("export-history-btn").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state.history, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `smart-parking-history-${Date.now()}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast("Riwayat berhasil diekspor ke JSON.", "success");
    });

    document.getElementById("clear-history-btn").addEventListener("click", () => {
      state.history = [];
      saveState();
      renderHistory();
      renderKPIs();
      showToast("Riwayat aktivitas dibersihkan.", "warn");
    });

    // Modal close events
    document.getElementById("close-modal-btn").addEventListener("click", closeSlotModal);
    document.getElementById("slot-modal").addEventListener("click", (e) => {
      if (e.target.id === "slot-modal") closeSlotModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeSlotModal();
    });
  }

  // ==================== INIT ====================
  const isLoggedIn = setupLoginScreen();
  if (isLoggedIn) {
    loadState();
    // Role berasal dari akun login, bukan dari role terakhir yang tersimpan.
    const loginSession = getLoginSession();
    if (loginSession) state.actor = loginSession.role;
    bindEvents();
    startClock();
    renderAll();
  }
})();
