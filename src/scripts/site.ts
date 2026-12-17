// Comportements du site. Tout est progressif : sans JavaScript, le contenu reste lisible.
// Navigation classique entre pages (pas de routeur) : chaque page démarre proprement.

const reduit = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const tactile = () => window.matchMedia('(hover: none), (pointer: coarse)').matches;
const q = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const qa = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];
const mod = (a: number, n: number) => ((a % n) + n) % n;
const n3 = (n: number) => String(n).padStart(3, '0');
const n2 = (n: number) => String(n).padStart(2, '0');

/* =================== horloge d'Oran =================== */
function horloge() {
  const fmt = new Intl.DateTimeFormat('fr-FR', { timeZone: 'Africa/Algiers', hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const els = qa('[data-horloge]');
  if (!els.length) return;
  const maj = () => {
    const t = fmt.format(new Date());
    els.forEach((el) => { if (el.textContent !== t) el.textContent = t; });
  };
  maj();
  setInterval(maj, 1000);
}

/* =================== lumières (thème) =================== */
function lumieres() {
  const html = document.documentElement;
  const maj = () => {
    const on = html.dataset.lumieres === 'on';
    qa('[data-lumieres-bouton]').forEach((b) => {
      b.setAttribute('aria-pressed', String(on));
      b.setAttribute('aria-label', on ? 'Éteindre les lumières (thème sombre)' : 'Allumer les lumières (thème clair)');
    });
    qa('[data-lumieres-etat]').forEach((s) => (s.textContent = on ? 'allumées' : 'éteintes'));
    q('meta[name="theme-color"]')?.setAttribute('content', on ? '#f3ecdd' : '#0f2b20');
  };
  qa('[data-lumieres-bouton]').forEach((b) =>
    b.addEventListener('click', () => {
      html.dataset.lumieres = html.dataset.lumieres === 'on' ? 'off' : 'on';
      try { localStorage.setItem('lumieres-v2', html.dataset.lumieres); } catch {}
      maj();
      window.dispatchEvent(new Event('lumieres'));
    }),
  );
  maj();
}

/* =================== menu mobile =================== */
function menu() {
  const burger = q<HTMLButtonElement>('[data-burger]');
  const panneau = q<HTMLElement>('[data-menu]');
  if (!burger || !panneau) return;
  const texte = q('[data-burger-texte]', burger);
  const basculer = (ouvrir: boolean) => {
    document.body.classList.toggle('menu-ouvert', ouvrir);
    burger.setAttribute('aria-expanded', String(ouvrir));
    panneau.inert = !ouvrir;
    if (texte) texte.textContent = ouvrir ? 'Fermer' : 'Menu';
  };
  burger.addEventListener('click', () => basculer(!document.body.classList.contains('menu-ouvert')));
  // un lien du menu : on ferme, le navigateur suit le lien normalement
  panneau.addEventListener('click', (e) => { if ((e.target as HTMLElement).closest('a')) basculer(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.body.classList.contains('menu-ouvert')) { basculer(false); burger.focus(); } });
  // retour arrière (cache du navigateur) : le menu doit être fermé
  window.addEventListener('pageshow', () => basculer(false));
  window.matchMedia('(min-width: 901px)').addEventListener('change', (m) => { if (m.matches) basculer(false); });
}

/* =================== curseur =================== */
function curseur() {
  const c = q('.curseur');
  if (!c || tactile()) return;
  let x = -200, y = -200, cx = x, cy = y, actif = false;
  window.addEventListener('pointermove', (e) => {
    x = e.clientX; y = e.clientY;
    const cible = (e.target as HTMLElement).closest<HTMLElement>('[data-curseur]');
    const etait = actif;
    actif = !!cible && !cible.closest('.glisse');
    c.classList.toggle('actif', actif);
    if (cible && cible.dataset.curseur && c.textContent !== cible.dataset.curseur) c.textContent = cible.dataset.curseur;
    if (actif && !etait) { cx = x; cy = y; }
  }, { passive: true });
  const boucle = () => {
    cx += (x - cx) * 0.25; cy += (y - cy) * 0.25;
    c.style.setProperty('--x', `${cx.toFixed(1)}px`);
    c.style.setProperty('--y', `${cy.toFixed(1)}px`);
    requestAnimationFrame(boucle);
  };
  requestAnimationFrame(boucle);
}

/* =================== poussière lumineuse (fond des scènes) =================== */
function poussiere() {
  const c = q<HTMLCanvasElement>('[data-poussiere]');
  if (!c || reduit()) return;
  const ctx = c.getContext('2d');
  if (!ctx) return;
  let w = 0, h = 0, couleur = '243, 236, 221';
  type P = { x: number; y: number; r: number; vx: number; vy: number; a: number; ph: number; flou: boolean };
  let pts: P[] = [];
  const lireCouleur = () => { couleur = getComputedStyle(document.documentElement).getPropertyValue('--poussiere').trim() || couleur; };
  const taille = () => {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    w = c.clientWidth; h = c.clientHeight;
    c.width = Math.round(w * dpr); c.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const nb = Math.round(Math.min(120, (w * h) / 11000));
    pts = Array.from({ length: nb }, () => {
      const flou = Math.random() < 0.07;
      return {
        x: Math.random() * w, y: Math.random() * h,
        r: flou ? 3 + Math.random() * 4 : 0.6 + Math.random() * 1.3,
        vx: (Math.random() - 0.5) * 0.12, vy: -0.04 - Math.random() * 0.18,
        a: flou ? 0.12 + Math.random() * 0.1 : 0.3 + Math.random() * 0.55,
        ph: Math.random() * Math.PI * 2, flou,
      };
    });
  };
  lireCouleur(); taille();
  window.addEventListener('resize', taille);
  window.addEventListener('lumieres', lireCouleur);
  let t = 0;
  const boucle = () => {
    if (!document.hidden) {
      t += 0.016;
      ctx.clearRect(0, 0, w, h);
      for (const p of pts) {
        p.x += p.vx; p.y += p.vy;
        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
        if (p.x < -10) p.x = w + 10; else if (p.x > w + 10) p.x = -10;
        const a = p.a * (0.65 + 0.35 * Math.sin(t * 1.3 + p.ph));
        ctx.beginPath();
        ctx.fillStyle = `rgba(${couleur}, ${a.toFixed(3)})`;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    requestAnimationFrame(boucle);
  };
  requestAnimationFrame(boucle);
}

/* =================== scène : carrousel plein écran =================== */
function scene() {
  const sc = q('[data-scene]');
  if (!sc) return;
  const piste = q('[data-piste]', sc)!;
  const diapos = qa<HTMLAnchorElement>('[data-diapo]', sc);
  const geants = qa('[data-geant]', sc);
  const entrees = qa<HTMLAnchorElement>('[data-entree]', sc);
  const descs = qa('[data-desc]', sc);
  const etHaut = q('[data-et-haut]', sc);
  const etBas = q('[data-et-bas]', sc);
  const cote = q('[data-cote-texte]', sc);
  const compteurs = qa('[data-compteur]', sc);
  const n = diapos.length;
  const DUREE = 4500;
  sc.style.setProperty('--duree', `${DUREE}ms`);
  let actif = 0;
  const avantD = diapos.map((_, k) => k);
  const horizontal = () => window.matchMedia('(max-width: 900px)').matches;

  const ecart = (k: number) => {
    let d = k - actif;
    if (n > 2) { if (d > n / 2) d -= n; if (d < -n / 2) d += n; }
    return d;
  };
  const placer = (glisse = 0) => {
    const hor = horizontal();
    const w = diapos[0].offsetWidth, h = diapos[0].offsetHeight;
    diapos.forEach((el, k) => {
      const d = ecart(k);
      el.classList.toggle('sans-transition', Math.abs(d - avantD[k]) > 1.5);
      avantD[k] = d;
      const f = d - glisse;
      const a = Math.abs(f);
      el.style.transform = hor
        ? `translate3d(${(f * (w + 16)).toFixed(1)}px, 0, ${(-a * 90).toFixed(1)}px) rotateY(${(-f * 18).toFixed(2)}deg)`
        : `translate3d(0, ${(f * (h + 34)).toFixed(1)}px, ${(-a * 150).toFixed(1)}px) rotateX(${(-f * 20).toFixed(2)}deg)`;
      el.style.opacity = a > 1.55 ? '0' : (1 - Math.min(1, a) * 0.62).toFixed(3);
      el.style.zIndex = String(10 - Math.round(a));
      el.style.visibility = a > 2.2 ? 'hidden' : 'visible';
    });
  };

  const relancerBarre = () => {
    entrees.forEach((e) => {
      const b = q('.barre i', e);
      if (!b) return;
      b.style.animation = 'none';
      void b.offsetWidth;
      b.style.animation = '';
    });
  };

  const aller = (k: number) => {
    actif = mod(k, n);
    const d = diapos[actif];
    const groupe = Number(d.dataset.groupe || 0);
    diapos.forEach((el, i) => {
      el.classList.toggle('actif', i === actif);
      el.tabIndex = i === actif ? 0 : -1;
    });
    geants.forEach((g, i) => {
      const e = ecart(i);
      g.classList.toggle('actif', i === actif);
      g.classList.toggle('avant', e < 0);
    });
    entrees.forEach((e, i) => e.classList.toggle('actif', i === groupe));
    descs.forEach((e, i) => e.classList.toggle('actif', i === groupe));
    if (etHaut) etHaut.textContent = d.dataset.haut || '';
    if (etBas) etBas.textContent = d.dataset.bas || '';
    if (cote) cote.textContent = d.dataset.cote || '';
    compteurs.forEach((c) => (c.textContent = n3(actif + 1)));
    placer();
    relancerBarre();
    planifier();
  };

  // lecture automatique, figée au survol
  let minuteur = 0;
  let fige = false;
  const auto = !reduit() && n > 1;
  const planifier = () => {
    clearTimeout(minuteur);
    if (!auto || fige) return;
    minuteur = window.setTimeout(() => { if (!document.hidden) aller(actif + 1); else planifier(); }, DUREE);
  };
  const figer = (oui: boolean) => {
    if (fige === oui) return;
    fige = oui;
    sc.classList.toggle('fige', oui);
    if (!oui) { relancerBarre(); planifier(); } else clearTimeout(minuteur);
  };
  if (!auto) sc.classList.add('fige');
  if (!tactile()) {
    [...diapos, q('.index', sc)!].forEach((z) => {
      z.addEventListener('pointerenter', () => figer(true));
      z.addEventListener('pointerleave', () => figer(false));
    });
  }
  sc.addEventListener('focusin', () => figer(true));
  sc.addEventListener('focusout', (e) => { if (!sc.contains(e.relatedTarget as Node)) figer(false); });

  // une carte voisine : on la fait venir au centre au lieu d'ouvrir le lien
  let aGlisse = false;
  diapos.forEach((el, k) => {
    el.addEventListener('click', (e) => {
      if (aGlisse) { e.preventDefault(); return; }
      if (k !== actif) { e.preventDefault(); aller(k); }
    });
  });

  // glisser (souris ou doigt)
  let depart: { x: number; y: number; id: number } | null = null;
  let delta = 0;
  piste.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    depart = { x: e.clientX, y: e.clientY, id: e.pointerId };
    delta = 0;
    aGlisse = false;
  });
  window.addEventListener('pointermove', (e) => {
    if (!depart || e.pointerId !== depart.id) return;
    const hor = horizontal();
    delta = hor ? e.clientX - depart.x : e.clientY - depart.y;
    if (Math.abs(delta) > 6) {
      aGlisse = true;
      piste.classList.add('glisse');
      const pas = hor ? diapos[0].offsetWidth + 16 : diapos[0].offsetHeight + 34;
      placer(-delta / pas);
    }
  });
  const fin = () => {
    if (!depart) return;
    depart = null;
    piste.classList.remove('glisse');
    if (Math.abs(delta) > 40) aller(actif + (delta < 0 ? 1 : -1));
    else placer();
    setTimeout(() => (aGlisse = false), 0);
  };
  window.addEventListener('pointerup', fin);
  window.addEventListener('pointercancel', () => { if (depart) { depart = null; piste.classList.remove('glisse'); placer(); } });

  // molette (écran large uniquement : la scène occupe tout l'écran)
  let cumul = 0, dernier = 0;
  sc.addEventListener('wheel', (e) => {
    if (horizontal()) return;
    e.preventDefault();
    cumul += Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    const maintenant = performance.now();
    if (Math.abs(cumul) > 30 && maintenant - dernier > 650) {
      aller(actif + (cumul > 0 ? 1 : -1));
      dernier = maintenant;
      cumul = 0;
    }
    if (maintenant - dernier > 900) cumul *= 0.5;
  }, { passive: false });

  // clavier
  document.addEventListener('keydown', (e) => {
    const cible = e.target as HTMLElement;
    if (cible.closest('input, textarea, select') || document.body.classList.contains('menu-ouvert')) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); aller(actif + 1); }
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); aller(actif - 1); }
  });

  // index : survol = aperçu, clic = ouvrir
  entrees.forEach((e) => {
    const k = Number(e.dataset.premiere || 0);
    e.addEventListener('pointerenter', () => { if (!tactile()) aller(k); });
    e.addEventListener('focus', () => aller(k));
  });
  q('[data-prec]', sc)?.addEventListener('click', () => aller(actif - 1));
  q('[data-suiv]', sc)?.addEventListener('click', () => aller(actif + 1));

  window.addEventListener('resize', () => placer());
  // mise en place sans animation, puis entrée
  diapos.forEach((el) => el.classList.add('sans-transition'));
  placer();
  requestAnimationFrame(() => requestAnimationFrame(() => {
    diapos.forEach((el) => el.classList.remove('sans-transition'));
    sc.classList.add('pret');
  }));
  planifier();
}

/* =================== projet : mur de captures =================== */
function murProjet() {
  const mur = q('[data-mur]');
  const plan = q('[data-plan]');
  if (!mur || !plan) return;
  const sources = qa<HTMLButtonElement>('[data-source]');
  const N = sources.length;
  if (!N) return;
  const format = mur.dataset.format || 'bureau';
  const pgcd = (a: number, b: number): number => (b ? pgcd(b, a % b) : a);
  const decalage = N > 2 ? 2 : 1; // décalage d'une rangée à l'autre : deux voisines ne se ressemblent pas

  type Tuile = { el: HTMLElement; i: number; j: number };
  let tuiles: Tuile[] = [];
  let W = 0, H = 0, G = 0, SC = 0, SR = 0, vw = 0, vh = 0;
  const borne = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

  const construire = () => {
    vw = mur.clientWidth; vh = mur.clientHeight;
    const etroit = vw < 700;
    if (format === 'mobile') { W = etroit ? 150 : borne(vw * 0.14, 170, 240); H = W * 2.05; }
    else if (format === 'graphique') { W = etroit ? 250 : borne(vw * 0.25, 260, 420); H = W * 0.76; }
    else { W = etroit ? 270 : borne(vw * 0.3, 300, 520); H = W / 1.6; }
    W = Math.round(W); H = Math.round(H);
    G = Math.round(W * 0.09);
    const cw = W + G, ch = H + G;
    const pasC = N, pasR = N / pgcd(decalage, N);
    SC = Math.ceil((Math.ceil(vw / cw) + 3) / pasC) * pasC;
    SR = Math.ceil((Math.ceil(vh / ch) + 3) / pasR) * pasR;
    const frag = document.createDocumentFragment();
    tuiles = [];
    for (let j = 0; j < SR; j++) {
      for (let i = 0; i < SC; i++) {
        const idx = mod(i + j * decalage, N);
        const s = sources[idx];
        const src = q<HTMLImageElement>('img', s)!;
        const el = document.createElement('div');
        const ratio = Number(s.dataset.ratio || 1);
        const type = s.dataset.type;
        el.className = 'tuile';
        if (type === 'g') el.classList.add('graphique');
        else if ((format === 'mobile') !== (type === 'm')) el.classList.add('contient');
        else if (type === 'd' && Math.abs(ratio - 1.6) > 0.15) el.classList.add('contient');
        el.style.width = `${W}px`;
        el.style.height = `${H}px`;
        el.dataset.i = String(idx);
        const img = document.createElement('img');
        img.alt = '';
        img.decoding = 'async';
        img.draggable = false;
        img.sizes = `${W}px`;
        img.srcset = src.getAttribute('srcset') || '';
        img.src = src.getAttribute('src') || '';
        el.appendChild(img);
        frag.appendChild(el);
        tuiles.push({ el, i, j });
      }
    }
    plan.replaceChildren(frag);
  };

  // état du mouvement
  let ox = 0, oy = 0, vx = 0, vy = 0;
  let tire = false, dernierContact = 0;
  const calme = reduit();
  const derive = calme ? 0 : 0.22;
  const fort = window.matchMedia('(min-width: 700px)').matches;

  const dessiner = () => {
    const cw = W + G, ch = H + G;
    const LW = SC * cw, LH = SR * ch;
    const demiW = vw / 2, demiH = vh / 2;
    const prof = fort ? 320 : 170, angY = fort ? 26 : 18, angX = fort ? 20 : 14;
    for (const t of tuiles) {
      const x = mod(t.i * cw + ox + LW / 2, LW) - LW / 2;
      const y = mod(t.j * ch + oy + LH / 2, LH) - LH / 2;
      const nx = x / demiW, ny = y / demiH;
      const r2 = nx * nx + ny * ny;
      const z = -r2 * prof;
      t.el.style.transform = `translate3d(${(x - W / 2).toFixed(1)}px, ${(y - H / 2).toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${(nx * angY).toFixed(2)}deg) rotateX(${(-ny * angX).toFixed(2)}deg)`;
    }
  };

  const boucle = () => {
    if (!document.hidden) {
      if (!tire) {
        ox += vx; oy += vy;
        vx *= 0.94; vy *= 0.94;
        if (performance.now() - dernierContact > 2200) { ox -= derive; oy -= derive * 0.45; }
      }
      dessiner();
    }
    requestAnimationFrame(boucle);
  };

  construire();
  // entrée : les tuiles apparaissent en onde depuis le centre, le mur arrive en glissant
  if (!calme) { vx = -26; vy = -11; }
  dessiner();
  tuiles.forEach((t) => {
    const m = /translate3d\(([-\d.]+)px, ([-\d.]+)px/.exec(t.el.style.transform);
    const dx = m ? Number(m[1]) + W / 2 : 0, dy = m ? Number(m[2]) + H / 2 : 0;
    t.el.style.transitionDelay = calme ? '0s' : `${Math.min(1.1, Math.hypot(dx / vw, dy / vh) * 0.9).toFixed(2)}s`;
  });
  requestAnimationFrame(() => mur.classList.add('pret'));
  requestAnimationFrame(boucle);
  let attente = 0;
  window.addEventListener('resize', () => {
    clearTimeout(attente);
    attente = window.setTimeout(() => { construire(); mur.classList.add('pret'); tuiles.forEach((t) => (t.el.style.transitionDelay = '0s')); dessiner(); }, 150);
  });

  // glisser + inertie
  let px = 0, py = 0, sx = 0, sy = 0, idp = -1, tDebut = 0;
  mur.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    tire = true; idp = e.pointerId; tDebut = performance.now();
    px = sx = e.clientX; py = sy = e.clientY; vx = vy = 0;
    dernierContact = performance.now();
    mur.setPointerCapture(e.pointerId);
    mur.classList.add('glisse');
  });
  mur.addEventListener('pointermove', (e) => {
    if (!tire || e.pointerId !== idp) return;
    const dx = e.clientX - px, dy = e.clientY - py;
    ox += dx; oy += dy;
    vx = dx; vy = dy;
    px = e.clientX; py = e.clientY;
    dernierContact = performance.now();
  });
  const lacher = (e: PointerEvent) => {
    if (!tire || e.pointerId !== idp) return;
    tire = false;
    mur.classList.remove('glisse');
    dernierContact = performance.now();
    const bouge = Math.hypot(e.clientX - sx, e.clientY - sy);
    if (e.type === 'pointerup' && bouge < 7 && performance.now() - tDebut < 500) {
      vx = vy = 0;
      if (document.body.classList.contains('infos-ouvertes')) { fermerInfos(); return; }
      let sous = document.elementFromPoint(e.clientX, e.clientY)?.closest<HTMLElement>('.tuile');
      if (!sous) {
        // entre deux tuiles : on prend la plus proche
        let meilleur = Infinity;
        for (const t of tuiles) {
          const r = t.el.getBoundingClientRect();
          const d = Math.hypot(r.left + r.width / 2 - e.clientX, r.top + r.height / 2 - e.clientY);
          if (d < meilleur) { meilleur = d; sous = t.el; }
        }
      }
      if (sous) ouvrirVisionneuse(Number(sous.dataset.i));
    }
  };
  mur.addEventListener('pointerup', lacher);
  mur.addEventListener('pointercancel', lacher);
  mur.addEventListener('wheel', (e) => {
    e.preventDefault();
    const k = e.deltaMode === 1 ? 30 : 1;
    ox -= e.deltaX * k * 0.9;
    oy -= e.deltaY * k * 0.9;
    vx = vy = 0;
    dernierContact = performance.now();
  }, { passive: false });
  document.addEventListener('keydown', (e) => {
    if (visionneuseOuverte() || document.body.classList.contains('infos-ouvertes') || document.body.classList.contains('menu-ouvert')) return;
    const pas = 18;
    if (e.key === 'ArrowLeft') vx += pas;
    if (e.key === 'ArrowRight') vx -= pas;
    if (e.key === 'ArrowUp') vy += pas;
    if (e.key === 'ArrowDown') vy -= pas;
    if (e.key.startsWith('Arrow')) { e.preventDefault(); dernierContact = performance.now(); }
  });
}

/* =================== projet : panneau d'infos =================== */
let fermerInfos = () => {};
function infos() {
  const ouvrir = q<HTMLButtonElement>('[data-infos-ouvrir]');
  const panneau = q('[data-panneau]');
  if (!ouvrir || !panneau) return;
  const fermer = q<HTMLButtonElement>('[data-infos-fermer]', panneau);
  panneau.inert = true;
  const basculer = (oui: boolean) => {
    document.body.classList.toggle('infos-ouvertes', oui);
    ouvrir.setAttribute('aria-expanded', String(oui));
    panneau.inert = !oui;
    if (oui) setTimeout(() => fermer?.focus({ preventScroll: true }), 60);
    else ouvrir.focus({ preventScroll: true });
  };
  fermerInfos = () => basculer(false);
  ouvrir.addEventListener('click', () => basculer(!document.body.classList.contains('infos-ouvertes')));
  fermer?.addEventListener('click', () => basculer(false));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !visionneuseOuverte() && document.body.classList.contains('infos-ouvertes')) basculer(false);
  });
  qa<HTMLButtonElement>('[data-source]').forEach((b) => b.addEventListener('click', () => ouvrirVisionneuse(Number(b.dataset.source))));
}

/* =================== projet : visionneuse =================== */
let ouvrirVisionneuse = (_i: number) => {};
let visionneuseOuverte = () => false;
function visionneuse() {
  const v = q('[data-visionneuse]');
  if (!v) return;
  const sources = qa<HTMLButtonElement>('[data-source]');
  const img = q<HTMLImageElement>('[data-v-img]', v)!;
  const legende = q('[data-v-legende]', v)!;
  const num = q('[data-v-num]', v)!;
  const fermer = q<HTMLButtonElement>('[data-v-fermer]', v)!;
  let actuel = 0;
  let retourFocus: HTMLElement | null = null;
  const montrer = (i: number) => {
    actuel = mod(i, sources.length);
    const s = sources[actuel];
    img.classList.toggle('graphique', s.dataset.type === 'g');
    img.src = s.dataset.grand || '';
    img.alt = q<HTMLImageElement>('img', s)?.alt || '';
    legende.textContent = s.dataset.legende || '';
    num.textContent = `${n2(actuel + 1)} / ${n2(sources.length)}`;
    img.style.animation = 'none'; void img.offsetWidth; img.style.animation = '';
  };
  ouvrirVisionneuse = (i: number) => {
    retourFocus = document.activeElement as HTMLElement;
    montrer(i);
    v.hidden = false;
    document.body.classList.add('visionneuse-ouverte');
    fermer.focus({ preventScroll: true });
  };
  visionneuseOuverte = () => !v.hidden;
  const clore = () => {
    v.hidden = true;
    document.body.classList.remove('visionneuse-ouverte');
    retourFocus?.focus?.({ preventScroll: true });
  };
  fermer.addEventListener('click', clore);
  q('[data-v-prec]', v)?.addEventListener('click', () => montrer(actuel - 1));
  q('[data-v-suiv]', v)?.addEventListener('click', () => montrer(actuel + 1));
  v.addEventListener('click', (e) => { if (e.target === v || (e.target as HTMLElement).tagName === 'FIGURE') clore(); });
  document.addEventListener('keydown', (e) => {
    if (v.hidden) return;
    if (e.key === 'Escape') clore();
    if (e.key === 'ArrowLeft') montrer(actuel - 1);
    if (e.key === 'ArrowRight') montrer(actuel + 1);
    if (e.key === 'Tab') {
      // le focus reste dans la visionneuse
      const f = qa<HTMLElement>('button', v);
      const i = f.indexOf(document.activeElement as HTMLElement);
      e.preventDefault();
      f[mod(i + (e.shiftKey ? -1 : 1), f.length)].focus();
    }
  });
  // balayer sur téléphone
  let x0 = 0, y0 = 0;
  v.addEventListener('pointerdown', (e) => { x0 = e.clientX; y0 = e.clientY; });
  v.addEventListener('pointerup', (e) => {
    const dx = e.clientX - x0, dy = e.clientY - y0;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) montrer(actuel + (dx < 0 ? 1 : -1));
  });
}

/* =================== contact =================== */
function copier() {
  qa<HTMLButtonElement>('[data-copier]').forEach((b) => {
    b.addEventListener('click', async () => {
      const t = q('[data-copier-texte]', b);
      try {
        await navigator.clipboard.writeText(b.dataset.copier || '');
        if (t) { const avant = t.textContent; t.textContent = 'Copiée ✓'; setTimeout(() => (t.textContent = avant), 2000); }
      } catch {
        location.href = `mailto:${b.dataset.copier}`;
      }
    });
  });
}

function formulaire() {
  const f = q<HTMLFormElement>('[data-formulaire]');
  if (!f) return;
  const etat = q('[data-etat]', f);
  const bouton = q<HTMLButtonElement>('button[type="submit"]', f);
  const debut = Date.now();
  const dire = (msg: string, type: 'ok' | 'erreur' | 'attente') => {
    if (!etat) return;
    etat.textContent = msg;
    etat.dataset.type = type;
  };
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!f.reportValidity()) return;
    const donnees = Object.fromEntries(new FormData(f).entries()) as Record<string, string>;
    donnees.duree = String(Date.now() - debut);
    bouton?.setAttribute('disabled', '');
    dire('Envoi en cours…', 'attente');
    try {
      const r = await fetch('/api/contact', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(donnees) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.erreur || 'Envoi impossible');
      f.reset();
      dire('Merci, votre message est bien parti. Je vous réponds par e-mail.', 'ok');
    } catch (err) {
      dire(`${(err as Error).message}. Vous pouvez aussi m’écrire directement sur WhatsApp ou par e-mail.`, 'erreur');
    } finally {
      bouton?.removeAttribute('disabled');
    }
  });
}

let demarre = false;
export function demarrer() {
  if (demarre) return;
  demarre = true;
  // chaque bloc est isolé : une erreur dans l'un n'empêche pas les autres (le menu surtout)
  for (const f of [menu, lumieres, horloge, curseur, poussiere, scene, visionneuse, infos, murProjet, copier, formulaire]) {
    try { f(); } catch (e) { console.error(e); }
  }
}
