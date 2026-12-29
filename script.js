// No hace falta tocar este archivo. Tus datos van en datos.js
(function () {
  const d = window.DATOS || (typeof DATOS !== "undefined" ? DATOS : {});
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Datos de contacto ---------- */
  const set = (sel, url, label) => $$(sel).forEach(a => {
    if (!url) { a.remove(); return; }
    a.href = url;
    if (label) a.querySelector("span").textContent = label;
  });
  if (d.apellido) $$(".js-apellido").forEach(e => e.textContent = " " + d.apellido);
  const ig = (d.instagram || "").replace("@", "");
  set(".js-email", d.email && "mailto:" + d.email, d.email);
  set(".js-instagram", ig && "https://instagram.com/" + ig, ig && "@" + ig);
  set(".js-linkedin", d.linkedin && (d.linkedin.startsWith("http") ? d.linkedin : "https://" + d.linkedin));
  set(".js-whatsapp", d.whatsapp && "https://wa.me/" + d.whatsapp.replace(/\D/g, ""));
  set(".js-cv", d.cv);

  /* ---------- Barra de progreso ---------- */
  const bar = document.querySelector(".progress");
  const onScroll = () => {
    const h = document.documentElement;
    bar.style.transform = `scaleX(${h.scrollTop / (h.scrollHeight - h.clientHeight || 1)})`;
  };
  addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Aparecer al hacer scroll ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
    io.unobserve(e.target);
    // contador de números
    $$("[data-count]", e.target).forEach(b => {
      const end = +b.dataset.count; let n = 0;
      const t = setInterval(() => { b.textContent = (b.dataset.prefix || "") + ++n; if (n >= end) clearInterval(t); }, 90);
    });
  }), { threshold: 0.15 });
  $$(".script-title, .index__list li, .polaroid, .note, .counter, .paper, .phone, .subtabs, .tabs, .panels, .igprofile, .desk, .feedcard, .pkgshow, .notion, .planner, .soft, .ecojourney, .service, .claim")
    .forEach((el, i) => { el.classList.add("reveal"); el.style.transitionDelay = (i % 4) * 80 + "ms"; io.observe(el); });

  /* ---------- Inclinación 3D al pasar el mouse ---------- */
  if (!reduce && matchMedia("(hover: hover)").matches) {
    $$("[data-tilt]").forEach(el => {
      const base = getComputedStyle(el).transform === "none" ? "" : getComputedStyle(el).transform;
      el.addEventListener("mousemove", e => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        el.style.transform = `${base} perspective(800px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) scale(1.02)`;
      });
      el.addEventListener("mouseleave", () => el.style.transform = "");
    });
  }

  /* ---------- Estrellas: quietas, destellan y se pueden arrastrar ---------- */
  $$(".chrome-star.drag").forEach(s => {
    let ox = 0, oy = 0, sx, sy, drag = false;
    s.addEventListener("pointerdown", e => {
      s.setPointerCapture(e.pointerId); s.classList.add("dragging"); drag = true;
      sx = e.clientX - ox; sy = e.clientY - oy;
    });
    s.addEventListener("pointermove", e => {
      if (!drag) return;
      ox = e.clientX - sx; oy = e.clientY - sy;
      s.style.translate = ox + "px " + oy + "px";
    });
    const up = () => { drag = false; s.classList.remove("dragging"); };
    s.addEventListener("pointerup", up); s.addEventListener("pointercancel", up);
  });

  /* ---------- Estampilla que sigue al mouse ---------- */
  const stamp = document.querySelector(".stamp-wrap");
  if (stamp && !reduce) {
    document.querySelector(".hero").addEventListener("mousemove", e => {
      const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
      stamp.style.transform = `rotate(${-3 + x * 4}deg) translate(${x * 14}px, ${y * 14}px)`;
    });
  }

  /* ---------- Trivia de la story ---------- */
  const msg = document.querySelector(".story__msg");
  $$(".story__opt").forEach(b => b.addEventListener("click", e => {
    $$(".story__opt").forEach(o => o.classList.remove("ok", "no"));
    if (b.dataset.ok === "1") {
      b.classList.add("ok");
      msg.textContent = "¡Correcto! 🎉 Así la comunidad aprendía jugando.";
      burst(e.clientX, e.clientY);
    } else {
      b.classList.add("no");
      msg.textContent = "Casi… ¡probá de nuevo! 😉";
    }
  }));
  function burst(x, y) {
    if (reduce) return;
    ["✦", "★", "🌱", "⚡", "☀️", "✦", "★", "💙"].forEach(ch => {
      const c = document.createElement("span");
      c.className = "confetti"; c.textContent = ch;
      c.style.left = x + "px"; c.style.top = y + "px";
      c.style.setProperty("--dx", (Math.random() - .5) * 260 + "px");
      c.style.setProperty("--dy", -(Math.random() * 200 + 60) + "px");
      document.body.appendChild(c); setTimeout(() => c.remove(), 1000);
    });
  }

  /* ---------- Pestañas Di Cuore ---------- */
  $$(".tab").forEach(t => t.addEventListener("click", () => {
    $$(".tab").forEach(x => x.classList.toggle("is-active", x === t));
    $$(".panel").forEach(p => p.classList.toggle("is-active", p.dataset.panel === t.dataset.tab));
  }));

  /* ---------- Tarjetas que se dan vuelta ---------- */
  $$(".flip").forEach(f => f.addEventListener("click", () => f.classList.toggle("is-flipped")));

  /* ---------- Sub-pestañas (Stories / Posteos / Copys, Etiquetas / Posteos) ---------- */
  $$(".subtabs").forEach(tabs => {
    const panels = document.querySelector('.subpanels[data-group="' + tabs.dataset.group + '"]');
    $$(".subtab", tabs).forEach(t => t.addEventListener("click", () => {
      $$(".subtab", tabs).forEach(x => x.classList.toggle("is-active", x === t));
      $$(":scope > .subpanel", panels).forEach(p => p.classList.toggle("is-active", p.dataset.sub === t.dataset.sub));
      document.dispatchEvent(new CustomEvent("subtab", { detail: t.dataset.sub }));
    }));
  });

  /* ---------- Celular que reproduce las stories ---------- */
  $$(".storyplayer").forEach(sp => {
    const items = $$(".storyplayer__data i", sp);
    const img = sp.querySelector(".storyplayer__img");
    const bars = sp.querySelector(".storyplayer__bars");
    bars.innerHTML = items.map(() => "<i><b></b></i>").join("");
    const bs = $$("i", bars);
    let n = 0, timer;
    const go = i => {
      n = (i + items.length) % items.length;
      img.style.opacity = 0;
      setTimeout(() => { img.src = items[n].dataset.src; img.alt = items[n].dataset.alt; img.style.opacity = 1; }, 150);
      bs.forEach((b, k) => { b.classList.toggle("done", k < n); b.classList.remove("on"); });
      void bars.offsetWidth;
      bs[n].classList.add("on");
      clearTimeout(timer);
      if (!reduce) timer = setTimeout(() => go(n + 1), 5000);
    };
    sp.querySelector(".storyplayer__next").addEventListener("click", () => go(n + 1));
    sp.querySelector(".storyplayer__prev").addEventListener("click", () => go(n - 1));
    sp.addEventListener("keydown", e => { if (e.key === "ArrowRight") go(n + 1); if (e.key === "ArrowLeft") go(n - 1); });
    items.forEach(i => { const p = new Image(); p.src = i.dataset.src; });
    new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) go(n); else clearTimeout(timer);
    }), { threshold: .4 }).observe(sp);
  });

  /* ---------- Copys: cambiar de posteo ---------- */
  $$(".copypick").forEach(pick => {
    const post = pick.nextElementSibling;
    const img = post.querySelector(".igpost__media img");
    const copies = $$(".igcopy", post);
    $$(".copypick__btn", pick).forEach(b => b.addEventListener("click", () => {
      $$(".copypick__btn", pick).forEach(x => x.classList.toggle("is-active", x === b));
      const c = copies[+b.dataset.copy];
      copies.forEach(x => x.classList.toggle("is-active", x === c));
      img.style.opacity = 0;
      setTimeout(() => { img.src = c.dataset.img; img.style.opacity = 1; }, 150);
      post.querySelector(".igpost__caption").scrollTop = 0;
    }));
  });

  /* ---------- Mockups: elegir fragancia ---------- */
  $$(".swatches").forEach(sw => {
    const label = document.querySelector('[data-mock="' + sw.dataset.for + '"] .mock__label');
    $$("button", sw).forEach(b => {
      const p = new Image(); p.src = b.dataset.src;
      b.addEventListener("click", () => {
        $$("button", sw).forEach(x => x.classList.toggle("is-active", x === b));
        label.style.opacity = 0;
        setTimeout(() => { label.src = b.dataset.src; label.alt = "Etiqueta " + b.getAttribute("aria-label"); label.style.opacity = 1; }, 150);
      });
    });
  });

  /* ---------- Tarjeta de Nadia que se da vuelta ---------- */
  $$(".bizcard").forEach(c => c.addEventListener("click", () => c.classList.toggle("is-flipped")));

  /* ---------- Copys en carrusel: leer completo ---------- */
  const cm = document.createElement("div");
  cm.className = "copymodal"; cm.hidden = true;
  cm.innerHTML = '<div class="copymodal__box" role="dialog" aria-modal="true"><button class="copymodal__close" aria-label="Cerrar">✕</button><div class="copymodal__content"></div></div>';
  document.body.appendChild(cm);
  let cmLast;
  const cmClose = () => { cm.hidden = true; document.body.classList.remove("no-scroll"); if (cmLast) cmLast.focus(); };
  const cmOpen = c => {
    cmLast = c;
    cm.querySelector(".copymodal__content").innerHTML = c.innerHTML;
    cm.hidden = false; document.body.classList.add("no-scroll");
    cm.querySelector(".copymodal__close").focus();
  };
  $$(".ccard").forEach(c => {
    c.addEventListener("click", () => cmOpen(c));
    c.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); cmOpen(c); } });
  });
  cm.addEventListener("click", e => { if (e.target === cm || e.target.closest(".copymodal__close")) cmClose(); });
  addEventListener("keydown", e => { if (e.key === "Escape" && !cm.hidden) cmClose(); });

  /* ---------- Bandeja de correos ---------- */
  $$(".mailapp").forEach(app => {
    const items = $$(".mailitem", app), mails = $$(".mail", app);
    items.forEach(it => it.addEventListener("click", () => {
      items.forEach(x => x.classList.toggle("is-active", x === it));
      it.classList.remove("is-unread");
      mails.forEach((m, i) => m.classList.toggle("is-active", i === +it.dataset.mail));
      app.querySelector(".mailapp__read").scrollTop = 0;
    }));
  });

  /* ---------- Likes ---------- */
  $$(".like").forEach(like => like.addEventListener("click", () => {
    like.classList.toggle("is-on");
    like.textContent = like.classList.contains("is-on") ? "♥" : "♡";
  }));

  /* ---------- EcoBite: números que suben ---------- */
  document.addEventListener("subtab", () => {});
  $$("[data-eco]").forEach(b => {
    const end = parseFloat(b.dataset.eco), suf = b.dataset.suf || "", dec = end % 1 ? 1 : 0;
    new IntersectionObserver((es, o) => es.forEach(e => {
      if (!e.isIntersecting) return; o.disconnect();
      if (reduce) return;
      let t0 = null;
      const step = t => { t0 = t0 || t; const k = Math.min((t - t0) / 1200, 1);
        b.textContent = (end * k).toFixed(dec).replace(".", ",") + suf; if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }), { threshold: .6 }).observe(b);
  });

  /* ---------- Copys: corren solos y se arrastran ---------- */
  $$(".marquee-copys").forEach(m => {
    const track = m.querySelector(".marquee-copys__track");
    const speed = (+m.dataset.speed || 35) * (+m.dataset.dir || 1); // px por segundo
    let x = 0, half = 0, last = 0, hover = false, drag = null, moved = 0, visible = false, resumeAt = 0;
    const measure = () => { half = track.scrollWidth / 2; };
    const wrap = () => { if (!half) return; while (x <= -half) x += half; while (x > 0) x -= half; };
    const paint = () => { track.style.transform = "translateX(" + x + "px)"; };
    const tick = t => {
      const dt = last ? Math.min(t - last, 64) / 1000 : 0; last = t;
      if (visible && !drag && !hover && !reduce && t > resumeAt) { x -= speed * dt; wrap(); paint(); }
      raf = visible ? requestAnimationFrame(tick) : 0;
    };
    let raf = 0;
    measure(); addEventListener("resize", measure);
    new IntersectionObserver(es => es.forEach(e => { visible = e.isIntersecting; measure(); if (visible && !raf) { last = 0; raf = requestAnimationFrame(tick); } })).observe(m);
    m.addEventListener("mouseenter", () => hover = true);
    m.addEventListener("mouseleave", () => hover = false);
    m.addEventListener("dragstart", e => e.preventDefault());
    $$("a, img", m).forEach(el => el.setAttribute("draggable", "false"));
    m.addEventListener("pointerdown", e => {
      if (e.button !== 0) return;
      if (e.pointerType === "mouse") e.preventDefault();
      drag = { sx: e.clientX, ox: x }; moved = 0;
    });
    addEventListener("pointermove", e => {
      if (!drag) return;
      const dx = e.clientX - drag.sx; moved = Math.max(moved, Math.abs(dx));
      if (moved > 5) m.classList.add("is-dragging");
      x = drag.ox + dx; wrap(); paint();
    });
    const end = () => {
      if (!drag) return;
      drag = null; resumeAt = performance.now() + 1200;
      setTimeout(() => m.classList.remove("is-dragging"), 0);
    };
    addEventListener("pointerup", end); addEventListener("pointercancel", end);
    // si fue arrastre, no abrir el copy
    m.addEventListener("click", e => { if (moved > 5) { e.stopPropagation(); e.preventDefault(); } }, true);
    // ruedita / trackpad horizontal
    m.addEventListener("wheel", e => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { e.preventDefault(); x -= e.deltaX; wrap(); paint(); resumeAt = performance.now() + 1200; }
    }, { passive: false });
  });

  /* ---------- Calendario 500 RPM ---------- */
  $$(".planner").forEach(p => {
    const rows = $$(".planner__row", p), count = p.querySelector(".planner__count");
    const upd = () => { const v = rows.filter(r => !r.hidden); count.textContent = v.length + " piezas · " + v.filter(r => r.dataset.type === "story").length + " historias · " + v.filter(r => r.dataset.type === "post").length + " post"; };
    $$(".filter", p).forEach(b => b.addEventListener("click", () => {
      $$(".filter", p).forEach(x => x.classList.toggle("is-active", x === b));
      rows.forEach(r => r.hidden = b.dataset.f !== "all" && r.dataset.type !== b.dataset.f);
      upd();
    }));
    rows.filter(r => r.hasAttribute("data-open")).forEach(r => r.addEventListener("click", () => r.classList.toggle("is-open")));
    upd();
  });

  /* ---------- Notion Di Cuore: filtrar y contar ---------- */
  $$(".notion").forEach(n => {
    const rows = $$(".nrow:not(.nrow--head)", n);
    const upd = () => {
      const v = rows.filter(r => !r.hidden);
      const c = k => v.reduce((s, r) => s + (r.dataset.fmt.toLowerCase().includes(k) ? 1 : 0), 0);
      n.querySelector('[data-n="post"]').textContent = c("post");
      n.querySelector('[data-n="story"]').textContent = c("story");
    };
    $$(".nfilter", n).forEach(b => b.addEventListener("click", () => {
      $$(".nfilter", n).forEach(x => x.classList.toggle("is-active", x === b));
      rows.forEach(r => r.hidden = b.dataset.acc !== "all" && r.dataset.acc !== b.dataset.acc);
      upd();
    }));
    upd();
  });

  /* ---------- EcoBite: recorrido ---------- */
  $$(".ecojourney").forEach(j => {
    const steps = $$(".ecostep", j), views = $$(".ecoview", j), url = j.querySelector(".ecoscreen__url"), bar = j.querySelector(".ecoprog i");
    const urls = ["instagram.com/ecobite", "ecobite.com", "Correo · Bienvenido/a a EcoBite", "Correo · Tu comida sigue en el carrito"];
    const go = i => {
      steps.forEach((s, k) => s.classList.toggle("is-active", k === i));
      views.forEach((v, k) => v.classList.toggle("is-active", k === i));
      url.textContent = (i < 2 ? "🔒 " : "✉️ ") + urls[i];
      bar.style.width = (i + 1) * 25 + "%";
    };
    steps.forEach((s, i) => s.addEventListener("click", () => go(i)));
    $$(".eco-go", j).forEach(b => b.addEventListener("click", () => go(+b.dataset.go)));
  });

  /* ---------- 500 RPM · Resultados (datos del reporte) ---------- */
  $$(".results--v2").forEach(r => {
    const D = JSON.parse(r.dataset.r);
    const fmt = n => n.toLocaleString("es-AR");
    const L = {
      ig: { views: "Visualizaciones", reach: "Cuentas alcanzadas", inter: "Interacciones", bars: "Visualizaciones por mes", parts: [["likes", "Me gusta"], ["com", "Comentarios"], ["shares", "Compartidos"], ["saves", "Guardados"]], center: "interacciones" },
      li: { views: "Impresiones", reach: "Miembros alcanzados", inter: "Reacciones", bars: "Impresiones por mes", parts: [["likes", "Reacciones"], ["com", "Comentarios"], ["shares", "Compartidos"]], center: "interacciones" }
    };
    const colors = { ig: ["#c13fd8", "#3a5fe0", "#86a2f7", "#c9d6ff"], li: ["#0a66c2", "#4a9be8", "#9cc6f2", "#d6e7f9"] };
    const months = r.querySelector(".rmonths"), bars = r.querySelector(".rbars"), lbl = r.querySelector(".rbars__lbl");
    const ring = r.querySelector(".rdonut__ring"), ringN = ring.querySelector("b"), legend = r.querySelector(".rlegend"), top = r.querySelector(".rtop span");
    const tiles = ["views", "reach", "inter", "fol"].map(k => r.querySelector('.rtile[data-k="' + k + '"]'));
    let p = "ig", cur = 0, shown = false;
    const tween = (el, to) => {
      const from = +(el.dataset.v || 0), t0 = performance.now(); el.dataset.v = to;
      const step = t => { const q = Math.min(1, (t - t0) / 700), e = 1 - Math.pow(1 - q, 3); el.textContent = fmt(Math.round(from + (to - from) * e)); if (q < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    };
    const build = () => {
      const M = D[p];
      r.classList.toggle("is-li", p === "li");
      r.style.setProperty("--n", M.length);
      bars.style.setProperty("--n", M.length); lbl.style.setProperty("--n", M.length);
      months.innerHTML = M.map(m => "<button>" + m.s + "</button>").join("");
      const max = Math.max(...M.map(m => m.views));
      bars.innerHTML = M.map(m => '<button class="rbar" aria-label="' + m.m + '"><em>' + fmt(m.views) + "</em><span></span></button>").join("");
      lbl.innerHTML = M.map(m => "<span>" + m.m + "</span>").join("");
      r.querySelector(".rbars__t").textContent = L[p].bars;
      ["views", "reach", "inter"].forEach((k, i) => tiles[i].querySelector("small").textContent = L[p][k]);
      $$("button", months).forEach((b, i) => b.addEventListener("click", () => set(i)));
      $$(".rbar", bars).forEach((b, i) => b.addEventListener("click", () => set(i)));
      requestAnimationFrame(() => $$(".rbar span", bars).forEach((s, i) => s.style.setProperty("--h", Math.round(M[i].views / max * 100) + "%")));
      if (cur >= M.length) cur = M.length - 1;
      set(cur);
    };
    const set = i => {
      const M = D[p]; cur = i; const m = M[i], prev = M[i - 1];
      $$("button", months).forEach((b, j) => b.classList.toggle("is-active", j === i));
      $$(".rbar", bars).forEach((b, j) => b.classList.toggle("is-active", j === i));
      ["views", "reach", "inter", "fol"].forEach((k, j) => {
        tween(tiles[j].querySelector("b"), m[k]);
        const d = prev ? Math.round((m[k] - prev[k]) / prev[k] * 100) : 0;
        tiles[j].querySelector("i").textContent = d > 0 ? "▲ " + d + "% vs. " + prev.m.toLowerCase() : "";
      });
      const parts = L[p].parts.map(([k, n]) => [n, m[k] || 0]);
      const tot = parts.reduce((s, x) => s + x[1], 0) || 1;
      let acc = 0; const stops = parts.map(x => (acc += x[1] / tot * 100));
      ["--da", "--db", "--dc"].forEach((v, j) => ring.style.setProperty(v, stops[j] !== undefined ? stops[j] : 100));
      tween(ringN, parts.reduce((s, x) => s + x[1], 0));
      legend.innerHTML = parts.map((x, j) => '<li><i style="--k:' + colors[p][j] + '"></i>' + x[0] + "<b>" + fmt(x[1]) + "</b></li>").join("");
      top.innerHTML = "<b>" + m.top + "</b> · la publicación más destacada de " + m.m.toLowerCase();
    };
    $$(".rplat button", r).forEach(b => b.addEventListener("click", () => {
      $$(".rplat button", r).forEach(x => x.classList.toggle("is-active", x === b));
      p = b.dataset.p; build();
    }));
    new IntersectionObserver((es, o) => es.forEach(e => {
      if (!e.isIntersecting || shown) return; shown = true; o.disconnect();
      $$("[data-to]", r).forEach(el => {
        const to = +el.dataset.to, pre = el.dataset.pre || "", suf = el.dataset.suf || "", dec = +(el.dataset.dec || 0), t0 = performance.now();
        const step = t => { const q = Math.min(1, (t - t0) / 1400), e = 1 - Math.pow(1 - q, 3); el.textContent = pre + (to * e).toLocaleString("es-AR", { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suf; if (q < 1) requestAnimationFrame(step); };
        requestAnimationFrame(step);
      });
      cur = 1; build();
    }), { threshold: .2 }).observe(r);
  });

  /* ---------- Pettunias · carrusel de etiquetas ---------- */
  $$(".lblshow").forEach(s => {
    const car = s.querySelector(".lblcar"), cards = $$(".lblcard", s), dotsBox = s.querySelector(".lbldots");
    const vis = () => cards.filter(c => !c.hidden);
    const dots = () => { dotsBox.innerHTML = vis().map(() => "<i></i>").join(""); mark(); };
    const center = c => c.offsetLeft + c.offsetWidth / 2 - car.clientWidth / 2;
    const mark = () => {
      const mid = car.scrollLeft + car.clientWidth / 2; let best = null, bd = 1e9;
      vis().forEach(c => { const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid); if (d < bd) { bd = d; best = c; } });
      cards.forEach(c => c.classList.toggle("is-active", c === best));
      $$("i", dotsBox).forEach((d, i) => d.classList.toggle("is-active", vis()[i] === best));
      return best;
    };
    const go = c => car.scrollTo({ left: center(c), behavior: "smooth" });
    const step = d => { const v = vis(), i = v.indexOf(mark()); go(v[Math.max(0, Math.min(v.length - 1, i + d))]); };
    car.addEventListener("scroll", () => requestAnimationFrame(mark), { passive: true });
    s.querySelector("[data-prev]").addEventListener("click", () => step(-1));
    s.querySelector("[data-next]").addEventListener("click", () => step(1));
    car.addEventListener("keydown", e => { if (e.key === "ArrowRight") { e.preventDefault(); step(1); } if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); } });
    $$(".lblfilter button", s).forEach(b => b.addEventListener("click", () => {
      $$(".lblfilter button", s).forEach(x => x.classList.toggle("is-active", x === b));
      cards.forEach(c => c.hidden = b.dataset.f !== "all" && c.dataset.type !== b.dataset.f);
      dots(); go(vis()[0]);
    }));
    $$(".lblpal button", s).forEach(b => b.addEventListener("click", () => {
      const c = cards.find(x => !x.hidden && x.dataset.hex === b.dataset.hex) || cards.find(x => x.dataset.hex === b.dataset.hex);
      if (c.hidden) s.querySelector('.lblfilter button[data-f="all"]').click();
      car.scrollIntoView({ behavior: "smooth", block: "center" });
      setTimeout(() => go(c), 50);
    }));
    // arrastre con mouse (en touch ya es nativo)
    let down = false, sx = 0, sl = 0, moved = 0;
    car.addEventListener("pointerdown", e => { if (e.pointerType !== "mouse") return; down = true; moved = 0; sx = e.clientX; sl = car.scrollLeft; });
    window.addEventListener("pointermove", e => { if (!down) return; const dx = e.clientX - sx; moved = Math.max(moved, Math.abs(dx)); if (moved > 4) car.classList.add("is-drag"); car.scrollLeft = sl - dx; });
    window.addEventListener("pointerup", () => { if (!down) return; down = false; if (car.classList.contains("is-drag")) { car.classList.remove("is-drag"); const b = mark(); if (b) go(b); } });
    car.addEventListener("click", e => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); moved = 0; } }, true);
    car.addEventListener("dragstart", e => e.preventDefault());
    dots();
    const start = cards[0];
    requestAnimationFrame(() => { car.scrollLeft = center(start); mark(); });
    window.addEventListener("resize", () => mark());
  });

  /* ---------- Pettunias · sistema de etiquetas ---------- */
  $$(".lsys").forEach(sys => {
    const items = sys.dataset.items.split("|").map(s => s.split(";"));
    const labs = $$(".ls-label", sys), thumbs = $$(".ls-thumb", sys), sws = $$(".lsys__sw button", sys);
    const stage = sys.querySelector(".lsys__stage"), tilt = sys.querySelector(".lsys__tilt"), bar = sys.querySelector(".lsys__bar i");
    const name = sys.querySelector(".lsys__name"), hex = sys.querySelector(".lsys__hex em");
    const kindB = sys.querySelector(".lsys__kind b"), kindS = sys.querySelector(".lsys__kind span"), count = sys.querySelector(".lsys__count b");
    const liveN = sys.querySelector(".lsys__live-name"), liveK = sys.querySelector(".lsys__live-kind");
    const ttl = sys.querySelector(".lsys__title b");
    const TITLE = { vela: "Vela aromática de soja", spray: "Home spray" };
    const KIND = { vela: ["Vela de soja", "200 g"], spray: ["Home spray", "180 ml"] };
    const T = 4200; let i = 0, timer = null, visible = false, hover = false, filter = null;
    labs.forEach(im => im.loading = "eager");
    const swap = (el, txt) => { if (!el) return; el.classList.add("is-out"); setTimeout(() => { el.textContent = txt; el.classList.remove("is-out"); }, 320); };
    const show = n => {
      const pool = filter ? items.map((_, k) => k).filter(k => items[k][2] === filter) : items.map((_, k) => k);
      if (!pool.includes(n)) n = pool[0];
      if (n === i) return;
      i = n; const [k, nm, x] = items[i];
      labs.forEach((im, j) => im.classList.toggle("is-on", j === i));
      thumbs.forEach(t => t.classList.toggle("is-on", +t.dataset.i === i));
      sys.style.setProperty("--k", x); sys.classList.toggle("is-spray", k === "spray");
      swap(name, nm); swap(liveN, nm); swap(liveK, KIND[k][0].toUpperCase());
      hex.textContent = x; kindB.textContent = KIND[k][0]; kindS.textContent = KIND[k][1];
      count.textContent = String(i + 1).padStart(2, "0");
      if (ttl) swap(ttl, TITLE[k]);
      focus++; if (typeof redraw === "function") redraw();
    };
    // concepto anotado: líneas que salen de cada nota y señalan el recurso en la etiqueta
    const NOTES = {
      vela: [["tl", "Isologo", "La P con la llama, igual en toda la línea", .5, .14], ["tr", "Color por fragancia", "{hex}", .9, .3],
             ["bl", "Marco fino", "Un filete interior que enmarca la pieza", .045, .7], ["br", "Cormorant Garamond", "El nombre del aroma, protagonista", .5, .61]],
      spray: [["tl", "Isologo", "Encabeza el frente de cada spray", .24, .22], ["tr", "Dorso", "Notas del aroma y modo de uso", .74, .44],
              ["bl", "Cormorant Garamond", "El nombre del aroma en el frente", .24, .63], ["br", "Color por fragancia", "{hex}", .93, .86]]
    };
    const svg = sys.querySelector(".lsys__lines"), notesBox = sys.querySelector(".lsys__notes");
    let focus = 0;
    const noteEls = $$(".lsys__note", sys);
    const drawNotes = () => {
      const noLines = !svg || getComputedStyle(svg).display === "none";
      const kind = items[i][0], list = NOTES[kind], sr = stage.getBoundingClientRect(), tr = tilt.getBoundingClientRect();
      svg.classList.remove("is-drawn"); notesBox.classList.remove("is-drawn");
      let html = "";
      list.forEach(([pos, t, d, ax, ay], n) => {
        const el = noteEls.find(e => e.classList.contains("lsys__note--" + pos));
        el.querySelector("b").textContent = t; el.querySelector("span").textContent = d.replace("{hex}", items[i][2]); el.classList.toggle("is-hex", d === "{hex}");
        el.style.setProperty("--d", (n * .15) + "s"); el.classList.toggle("is-focus", n === focus % list.length);
        if (noLines) return;
        const er = el.getBoundingClientRect();
        const left = pos[1] === "l", top = pos[0] === "t";
        const sx = (left ? er.left : er.right) - sr.left, sy = (top ? er.bottom + 8 : er.top - 8) - sr.top;
        const tx = tr.left - sr.left + ax * tr.width, ty = tr.top - sr.top + ay * tr.height;
        const mx = sx + (left ? 1 : -1) * Math.min(40, Math.abs(tx - sx) * .4), my = sy;
        const len = Math.hypot(mx - sx, my - sy) + Math.hypot(tx - mx, ty - my) + 2;
        const fc = n === focus % list.length ? ' class="is-focus"' : ""; html += `<path${fc} d="M${sx.toFixed(1)} ${sy.toFixed(1)} L${mx.toFixed(1)} ${my.toFixed(1)} L${tx.toFixed(1)} ${ty.toFixed(1)}" style="--len:${len.toFixed(0)};--d:${(n * .15 + .2).toFixed(2)}s"/><circle${fc} cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="4" style="--d:${(n * .15 + .2).toFixed(2)}s"/>`;
      });
      svg.innerHTML = html;
      void svg.getBoundingClientRect();
      requestAnimationFrame(() => { svg.classList.add("is-drawn"); notesBox.classList.add("is-drawn"); });
    };
    let drawT = null;
    const redraw = (wait = 760) => { clearTimeout(drawT); svg.classList.remove("is-drawn"); notesBox.classList.remove("is-drawn"); drawT = setTimeout(drawNotes, wait); };
    addEventListener("resize", () => redraw(200));
    redraw(300);
    const step = d => {
      const pool = filter ? items.map((_, k) => k).filter(k => items[k][2] === filter) : items.map((_, k) => k);
      const p = pool.indexOf(i); show(pool[(p + d + pool.length) % pool.length]);
    };
    const run = () => {
      clearTimeout(timer); bar.classList.remove("is-run"); void bar.offsetWidth;
      if (!visible || hover || reduce) return;
      bar.style.setProperty("--t", T + "ms"); bar.classList.add("is-run");
      timer = setTimeout(() => { step(1); run(); }, T);
    };
    thumbs.forEach(t => t.addEventListener("click", () => { show(+t.dataset.i); run(); }));
    sys.querySelector(".lsys__prev").addEventListener("click", () => { step(-1); run(); });
    sys.querySelector(".lsys__next").addEventListener("click", () => { step(1); run(); });
    sws.forEach(b => b.addEventListener("click", () => {
      filter = filter === b.dataset.hex ? null : b.dataset.hex;
      sws.forEach(s => s.classList.toggle("is-on", s.dataset.hex === filter));
      sys.classList.toggle("is-filter", !!filter);
      thumbs.forEach(t => t.classList.toggle("is-match", !!filter && items[+t.dataset.i][2] === filter));
      if (filter) show(items.findIndex(it => it[2] === filter));
      run();
    }));
    // inclinación 3D siguiendo el mouse
    stage.addEventListener("pointermove", e => {
      if (reduce || e.pointerType !== "mouse") return;
      const r = stage.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
      stage.classList.add("is-tilting");
      tilt.style.setProperty("--ry", (px * 7).toFixed(2) + "deg"); tilt.style.setProperty("--rx", (-py * 5).toFixed(2) + "deg");
      tilt.style.setProperty("--sx", (50 - px * 100).toFixed(1) + "%");
    });
    stage.addEventListener("pointerleave", () => { stage.classList.remove("is-tilting"); tilt.style.setProperty("--rx", "0deg"); tilt.style.setProperty("--ry", "0deg"); tilt.style.setProperty("--sx", "100%"); });
    stage.addEventListener("click", () => { step(1); run(); });
    // deslizar en el celu
    let sx = null;
    stage.addEventListener("touchstart", e => { sx = e.touches[0].clientX; }, { passive: true });
    stage.addEventListener("touchend", e => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) { step(dx < 0 ? 1 : -1); run(); } sx = null; });
    sys.addEventListener("mouseenter", () => { hover = true; run(); });
    sys.addEventListener("mouseleave", () => { hover = false; run(); });
    new IntersectionObserver(es => es.forEach(e => { visible = e.isIntersecting; run(); }), { threshold: .3 }).observe(stage);
  });

  /* ---------- Pettunias · etiquetas aplicadas (cambian solas) ---------- */
  $$(".pkg").forEach(f => {
    const items = f.dataset.items.split("|").map(s => s.split(";"));
    const imgs = $$(".pkg__photo img", f), chips = $$(".pkg__chips button", f);
    const name = f.querySelector(".pkg__name b"), hex = f.querySelector(".pkg__hex em"), bar = f.querySelector(".pkg__bar i");
    const T = 4200; let i = 0, timer = null, visible = false, hover = false;
    imgs.forEach(im => im.loading = "eager");
    const show = n => {
      if (n === i) return;
      i = (n + items.length) % items.length;
      const [nm, col, x] = items[i];
      imgs.forEach((im, k) => im.classList.toggle("is-on", k === i));
      chips.forEach((c, k) => c.classList.toggle("is-on", k === i));
      f.style.setProperty("--c", x);
      name.classList.add("is-out"); hex.style.opacity = 0;
      setTimeout(() => { name.textContent = nm; hex.textContent = col + " · " + x; name.classList.remove("is-out"); hex.style.opacity = 1; }, 600);
    };
    const run = () => {
      clearTimeout(timer); bar.classList.remove("is-run"); void bar.offsetWidth;
      if (!visible || hover) return;
      bar.style.setProperty("--t", T + "ms"); bar.classList.add("is-run");
      timer = setTimeout(() => { show(i + 1); run(); }, T);
    };
    chips.forEach((c, k) => c.addEventListener("click", () => { show(k); run(); }));
    f.addEventListener("mouseenter", () => { hover = true; run(); });
    f.addEventListener("mouseleave", () => { hover = false; run(); });
    new IntersectionObserver(es => es.forEach(e => {
      const was = visible; visible = e.isIntersecting;
      if (visible && !was) setTimeout(run, +f.dataset.delay || 0); else if (!visible) run();
    }), { threshold: .3 }).observe(f);
  });

  /* ---------- Visor de trabajos (lightbox) ---------- */
  const lb = document.querySelector(".lightbox");
  if (lb) {
    const media = lb.querySelector(".lightbox__media"), cap = lb.querySelector(".lightbox__cap");
    const prev = lb.querySelector(".lightbox__prev"), next = lb.querySelector(".lightbox__next");
    let list = [], idx = 0, lastFocus;
    const show = i => {
      idx = (i + list.length) % list.length;
      const a = list[idx];
      media.innerHTML = "";
      const el = document.createElement(a.dataset.video ? "video" : "img");
      el.src = a.getAttribute("href");
      if (a.dataset.video) { el.controls = true; el.autoplay = true; el.playsInline = true; }
      else el.alt = a.dataset.cap || "";
      media.appendChild(el);
      cap.textContent = (a.dataset.cap || "") + (list.length > 1 ? "  ·  " + (idx + 1) + "/" + list.length : "");
      prev.hidden = next.hidden = list.length < 2;
    };
    const close = () => { lb.hidden = true; media.innerHTML = ""; document.body.classList.remove("no-scroll"); if (lastFocus) lastFocus.focus(); };
    $$("[data-g]").forEach(a => a.addEventListener("click", e => {
      e.preventDefault(); e.stopPropagation();
      lastFocus = a;
      list = $$('[data-g="' + a.dataset.g + '"]').filter(x => !x.closest('[aria-hidden="true"]'));
      let i = list.indexOf(a);
      if (i < 0) i = Math.max(0, list.findIndex(x => x.getAttribute("href") === a.getAttribute("href")));
      show(i);
      lb.hidden = false; document.body.classList.add("no-scroll");
      lb.querySelector(".lightbox__close").focus();
    }));
    prev.addEventListener("click", () => show(idx - 1));
    next.addEventListener("click", () => show(idx + 1));
    lb.querySelector(".lightbox__close").addEventListener("click", close);
    lb.addEventListener("click", e => { if (e.target === lb || e.target.classList.contains("lightbox__fig")) close(); });
    addEventListener("keydown", e => {
      if (lb.hidden) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(idx - 1);
      if (e.key === "ArrowRight") show(idx + 1);
    });
    let tx = null;
    lb.addEventListener("touchstart", e => { tx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", e => {
      if (tx === null) return;
      const dx = e.changedTouches[0].clientX - tx; tx = null;
      if (Math.abs(dx) > 50 && list.length > 1) show(idx + (dx < 0 ? 1 : -1));
    });
  }

  /* ---------- Sobre de contacto ---------- */
  const env = document.querySelector(".envelope");
  const hint = document.querySelector(".envelope__hint");
  const open = () => { env.classList.add("is-open"); hint.style.visibility = "hidden"; };
  env.addEventListener("click", e => { if (!e.target.closest("a")) open(); });
  env.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
  // Se abre solo a los segundos de verlo, para que nadie se pierda tus contactos
  new IntersectionObserver((es, o) => es.forEach(e => {
    if (e.isIntersecting) { setTimeout(open, 2500); o.disconnect(); }
  }), { threshold: .6 }).observe(env);
})();

/* Pausa la portada cuando no se ve */
(() => {
  const hero = document.querySelector(".hero");
  if (hero) new IntersectionObserver(es => hero.classList.toggle("is-off", !es[es.length - 1].isIntersecting)).observe(hero);
})();
