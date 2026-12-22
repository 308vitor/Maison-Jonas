(() => {
  // aparelhos com pouca memória não desfocam o cabeçalho
  if (navigator.deviceMemory && navigator.deviceMemory <= 4) document.documentElement.classList.add('lite');

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const products = window.PRODUCTS || [];
  const PAGE = { perfumaria: 'perfumes.html', cosmeticos: 'cosmeticos.html', casa: 'casa.html' };
  const FILES = ['index.html', 'perfumes.html', 'cosmeticos.html', 'casa.html'];
  const GROUP = { masc: 'Masculino', fem: 'Feminino' };
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches || !Element.prototype.animate;
  const EASE = 'cubic-bezier(.32,.72,0,1)', SOFT = 'cubic-bezier(.22,1,.36,1)';

  const wa = text => `https://wa.me/${window.WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]));
  const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const thumb = (img, size) => img.replace(/^assets\/(.+)\.[a-z]+$/i, `assets/thumbs/$1-${size}.webp`);
  const kind = p => p.tipo || GROUP[p.cat[0]];
  const meta = p => [kind(p), p.variants && !p.vol ? p.variants.map(v => v.label).join(' ou ') : p.vol]
    .filter(Boolean).join(', ').replace(/(\d) (ml|g|discos)\b/g, '$1\u00a0$2');
  const fileOf = url => {
    const f = new URL(url, location.href).pathname.split('/').pop() || 'index.html';
    return /\.html$/.test(f) ? f : `${f}.html`;
  };
  const productAt = hash => products.find(p => `#${p.id}` === hash);

  // se ainda não existir miniatura, usa a foto original
  function setImage(el, src, alt) {
    el.onerror = () => { el.onerror = null; el.removeAttribute('srcset'); el.src = src; };
    el.srcset = `${thumb(src, 360)} 360w, ${thumb(src, 720)} 720w`;
    el.src = thumb(src, 360);
    el.alt = alt;
  }

  function card(p, eager) {
    const a = document.createElement('a');
    a.className = 'item';
    a.href = `${PAGE[p.dept]}#${p.id}`;
    const more = p.variants && p.vol ? `, ${p.variants.map(v => v.label).join(' ou ')}` : '';
    a.innerHTML = `<img width="360" height="360" sizes="(min-width:1000px) 240px,(min-width:700px) 31vw,45vw" decoding="async" loading="${eager ? 'eager' : 'lazy'}" alt=""><b>${esc(p.name)}</b><span>${esc(meta(p) + more)}</span>`;
    setImage($('img', a), p.img, '');
    return a;
  }

  // indicador que desliza entre as opções, como no iOS
  function slideThumb(box, animate) {
    let t = $('.thumb', box);
    if (!t) { t = document.createElement('span'); t.className = 'thumb'; box.prepend(t); }
    const b = $('[aria-pressed="true"]', box);
    if (!b || !b.offsetWidth) return;
    t.classList.toggle('move', !!animate && !still);
    t.style.width = `${b.offsetWidth}px`;
    t.style.transform = `translateX(${b.offsetLeft}px)`;
  }
  const thumbs = () => $$('.segmented').forEach(b => slideThumb(b));
  addEventListener('resize', thumbs);

  /* ---------- monta uma página (a aberta agora ou uma guardada na memória) ---------- */
  function mount(main, dept) {
    $$('[data-wa]', main).forEach(a => { a.href = wa(a.dataset.wa); });
    const news = $('#news', main);
    if (news) news.append(...products.filter(p => p.novo).map(p => card(p)));

    const grid = $('#grid', main);
    if (!grid) return;
    const list = products.filter(p => p.dept === dept);
    const cards = list.map((p, i) => ({ p, el: card(p, i < 4), text: plain([p.name, p.full, p.tipo].filter(Boolean).join(' ')) }));
    grid.append(...cards.map(c => c.el));
    const count = $('#count', main), empty = $('#empty', main), search = $('#search', main), filters = $('#filters', main);
    let filter = 'all';

    function update() {
      const q = plain(search ? search.value.trim() : '');
      let n = 0;
      cards.forEach(({ p, el, text }) => {
        const show = (filter === 'all' || p.cat.includes(filter)) && text.includes(q);
        if (el.hidden === show) el.hidden = !show;
        if (show) n++;
      });
      if (count) count.textContent = `${n} ${n === 1 ? 'produto' : 'produtos'}`;
      if (empty) empty.hidden = n > 0;
    }

    // quem fica desliza para o lugar novo; quem entra aparece. Só anima o que está na tela.
    function apply() {
      if (still) return update();
      const seen = r => r.bottom > -80 && r.top < innerHeight + 80;
      const before = new Map();
      cards.forEach(({ el }) => { if (!el.hidden) before.set(el, el.getBoundingClientRect()); });
      cards.forEach(({ el }) => { if (el._move) { el._move.cancel(); el._move = null; } });
      update();
      const moves = cards.filter(c => !c.el.hidden).map(({ el }) => [el, before.get(el), el.getBoundingClientRect()]);
      let i = 0;
      moves.forEach(([el, a, b]) => {
        if (!seen(b)) return;
        if (a && seen(a)) {
          const x = a.left - b.left, y = a.top - b.top;
          if (x || y) el._move = el.animate([{ transform: `translate(${x}px,${y}px)` }, { transform: 'none' }], { duration: 340, easing: EASE });
        } else {
          el._move = el.animate([{ opacity: 0, transform: 'scale(.92)' }, { opacity: 1, transform: 'none' }], { duration: 280, delay: Math.min(i++, 5) * 20, easing: SOFT, fill: 'backwards' });
        }
      });
    }
    if (search) search.addEventListener('input', apply);
    if (filters) filters.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b || b.dataset.f === filter) return;
      filter = b.dataset.f;
      $$('button', filters).forEach(x => x.setAttribute('aria-pressed', x === b));
      slideThumb(filters, true);
      if (filters.scrollWidth > filters.clientWidth) filters.scrollTo({ left: b.offsetLeft - (filters.clientWidth - b.offsetWidth) / 2, behavior: still ? 'auto' : 'smooth' });
      apply();
    });
    update();
  }

  /* ---------- detalhe do produto ---------- */
  const sheet = document.createElement('dialog');
  sheet.className = 'sheet'; sheet.id = 'sheet'; sheet.setAttribute('aria-labelledby', 's-name');
  sheet.innerHTML = `
    <div class="sheet__scrim" id="s-scrim"></div>
    <div class="sheet__panel" id="s-panel" tabindex="-1">
      <button class="sheet__close" id="s-close" type="button" aria-label="Fechar"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button>
      <div class="sheet__media" id="s-drag"><img id="s-img" width="720" height="720" sizes="(min-width:760px) 400px, 80vw" alt="" draggable="false"></div>
      <div class="sheet__body" id="s-body">
        <h2 id="s-name"></h2>
        <p class="sheet__meta" id="s-meta"></p>
        <div class="segmented" id="s-options" role="group" aria-label="Opções" hidden></div>
        <p class="sheet__desc" id="s-desc"></p>
        <a class="btn" id="s-wa" target="_blank" rel="noopener">Consultar no WhatsApp</a>
        <p class="sheet__pay">6x no cartão de crédito ou 8% de desconto à vista.</p>
      </div>
    </div>`;
  document.body.append(sheet);
  const modal = !!sheet.showModal;
  const panel = $('#s-panel'), scrim = $('#s-scrim'), photo = $('#s-img'), body = $('#s-body'), opts = $('#s-options'), closeBtn = $('#s-close');
  const wide = matchMedia('(min-width:760px)');
  let shown = null, source = null, running = [], fly = null;

  function show(p, index = 0) {
    const v = { ...p, ...(p.variants ? p.variants[index] : {}) };
    const full = v.full || v.name;
    const vol = v.vol ? ` (${v.vol})` : '';
    const where = p.dept === 'cosmeticos' ? 'a aba de Cosméticos' : 'o catálogo';
    setImage(photo, v.img, `${full} ${v.vol || ''}`.trim());
    $('#s-name').textContent = v.name;
    $('#s-meta').textContent = [kind(v), v.vol].filter(Boolean).join(', ');
    $('#s-desc').textContent = v.desc;
    $('#s-wa').href = wa(`Olá, Jonas! Vi ${where} da Maison Jonas e gostaria de informações sobre o ${full}${vol}.`);
  }

  function options(p) {
    opts.hidden = !p.variants;
    opts.innerHTML = (p.variants || []).map((x, i) => `<button type="button" data-i="${i}" aria-pressed="${!i}">${esc(x.label)}</button>`).join('');
    // deixa as outras fotos prontas para a troca não piscar
    (p.variants || []).forEach(v => { if (v.img) new Image().src = thumb(v.img, 720); });
  }
  opts.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || !shown || b.getAttribute('aria-pressed') === 'true') return;
    const i = Number(b.dataset.i);
    $$('button', opts).forEach(x => x.setAttribute('aria-pressed', x === b));
    slideThumb(opts, true);
    show(shown, i);
    if (still) return;
    const t = { duration: 260, easing: SOFT };
    if (shown.variants.some(v => v.img)) photo.animate([{ opacity: 0, transform: `translateX(${i ? 18 : -18}px) scale(.97)` }, { opacity: 1, transform: 'none' }], t);
    [$('#s-name'), $('#s-meta'), $('#s-desc')].forEach(el => el.animate([{ opacity: 0 }, { opacity: 1 }], t));
  });

  const run = (el, frames, o) => { const a = el.animate(frames, { fill: 'both', ...o }); running.push(a); return a; };
  function settle() {
    running.forEach(a => a.cancel()); running = [];
    if (fly) { fly.remove(); fly = null; }
    photo.style.visibility = '';
    if (source) source.style.visibility = '';
  }
  const lock = on => {
    const bar = innerWidth - document.documentElement.clientWidth;
    document.body.style.paddingRight = on && bar > 0 ? `${bar}px` : '';
    document.documentElement.classList.toggle('locked', on);
  };
  const onScreen = r => r.width > 0 && r.bottom > 90 && r.top < innerHeight;
  const place = (r, base) => `translate(${r.left}px,${r.top}px) scale(${r.width / base})`;

  // a foto viaja entre o card e o painel
  function travel(from, to, o) {
    fly = new Image();
    fly.src = source.currentSrc || source.src;
    fly.className = 'fly'; fly.alt = '';
    fly.style.width = fly.style.height = `${to.width}px`;
    sheet.append(fly);
    source.style.visibility = photo.style.visibility = 'hidden';
    return run(fly, [{ transform: place(from, to.width) }, { transform: place(to, to.width) }], o);
  }

  function reveal(p, img) {
    settle();
    source = img || null; shown = p;
    panel.style.transform = scrim.style.opacity = '';
    const from = source && source.getBoundingClientRect();
    show(p); options(p);
    if (!sheet.open) { lock(true); sheet.showModal(); panel.focus({ preventScroll: true }); }
    panel.scrollTop = 0;
    if (p.variants) slideThumb(opts);
    if (still) return;
    const o = { duration: 380, easing: EASE }, to = photo.getBoundingClientRect(), flies = from && onScreen(from);
    run(scrim, [{ opacity: 0 }, { opacity: 1 }], { duration: 220, easing: 'ease-out' });
    run(panel, wide.matches ? [{ opacity: 0, transform: 'scale(.95)' }, { opacity: 1, transform: 'none' }] : [{ transform: 'translateY(100%)' }, { transform: 'none' }], o);
    run(body, [{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }], { duration: 320, delay: 70, easing: SOFT });
    // o botão de fechar entra depois, para a foto não passar por cima dele
    run(closeBtn, [{ opacity: 0 }, { opacity: 1 }], { duration: 180, delay: flies ? 330 : 120, easing: SOFT });
    if (flies) {
      const mine = travel(from, to, o), clone = fly;
      const ready = photo.decode ? photo.decode().catch(() => {}) : Promise.resolve();
      Promise.all([mine.finished, Promise.race([ready, new Promise(k => setTimeout(k, 1500))])]).then(() => {
        if (fly !== clone) return;
        photo.style.visibility = ''; source.style.visibility = '';
        clone.remove(); fly = null;
      }, () => {});
    }
  }

  function finish() {
    settle(); shown = null; source = null;
    panel.style.transform = scrim.style.opacity = '';
    if (sheet.open) sheet.close();
    lock(false);
  }
  function hide(offset = 0) {
    if (still || !sheet.open) return finish();
    const from = photo.getBoundingClientRect();
    settle();
    shown = null;
    const to = source && source.isConnected && source.getBoundingClientRect();
    const o = { duration: 280, easing: EASE };
    run(scrim, [{ opacity: 1 - Math.min(offset / 700, .6) }, { opacity: 0 }], { duration: 240, easing: 'ease-out' });
    run(closeBtn, [{ opacity: 0 }, { opacity: 0 }], o);
    const down = run(panel, wide.matches ? [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(.96)' }] : [{ transform: `translateY(${offset}px)` }, { transform: 'translateY(100%)' }], o);
    if (to && onScreen(to) && panel.scrollTop < 40) travel(from, to, o);
    down.finished.then(finish, () => {});
  }

  /* ---------- navegação: responde no toque e acerta o histórico depois ---------- */
  let here = fileOf(location.href), returning = false, queued = null;
  const pages = new Map(), scrolls = new Map();
  pages.set(here, { main: $('main'), title: document.title, dept: document.body.dataset.dept || '' });
  mount($('main'), document.body.dataset.dept);
  $$('.nav [data-wa]').forEach(a => { a.href = wa(a.dataset.wa); });
  $('#year').textContent = new Date().getFullYear();

  // fecha já; a volta no histórico acontece por trás
  function requestClose(offset) {
    if (!shown) return;
    hide(offset);
    if (history.state && history.state.sheet) { returning = true; history.back(); }
    else history.replaceState(null, '', here);
  }
  function openProduct(p, img) {
    if (!modal) { show(p); location.href = $('#s-wa').href; return; }
    reveal(p, img);
    if (returning) queued = p;
    else history.pushState({ sheet: true }, '', `${here}#${p.id}`);
  }

  // leva a linha da aba atual até a nova
  function markTab(file) {
    const old = $('.nav__tabs [aria-current]'), next = $(`.nav__tabs a[href="${file}"]`);
    const a = old && $('i', old), from = a && a.getBoundingClientRect();
    if (old) { old.removeAttribute('aria-current'); if (a) a.remove(); }
    if (!next) return;
    next.setAttribute('aria-current', 'page');
    const line = document.createElement('i'); next.append(line);
    if (still || !from) return;
    const to = line.getBoundingClientRect();
    line.style.transformOrigin = '0 50%';
    line.animate([{ transform: `translateX(${from.left - to.left}px) scaleX(${from.width / to.width})` }, { transform: 'none' }], { duration: 320, easing: EASE });
  }

  function go(file, { hash = '', back = false } = {}) {
    const page = pages.get(file), old = pages.get(here);
    if (sheet.open) finish();
    const tile = here === 'index.html' ? $(`.dept[data-page="${file}"] h2`) : null;
    const start = !back && tile && tile.getBoundingClientRect();
    scrolls.set(here, scrollY);
    const dir = FILES.indexOf(file) < FILES.indexOf(here) ? -1 : 1;
    if (!back) history.pushState(null, '', file + hash);
    history.scrollRestoration = 'manual';
    here = file;
    document.documentElement.classList.add('seen');
    old.main.replaceWith(page.main);
    document.title = page.title;
    document.body.dataset.dept = page.dept;
    markTab(file);
    scrollTo(0, back ? scrolls.get(file) || 0 : 0);
    thumbs();
    if (still) return;
    const title = start && onScreen(start) && $('.head h1', page.main);
    if (title) {
      // o nome do departamento viaja do bloco até o topo da página
      const end = title.getBoundingClientRect(), k = start.height / end.height;
      const r = document.createRange(); r.selectNodeContents(tile.isConnected ? tile : title);
      title.style.transformOrigin = '0 0';
      title.animate([{ transform: `translate(${start.left + start.width / 2 - r.getBoundingClientRect().width * k / 2 - end.left}px,${start.top - end.top}px) scale(${k})` }, { transform: 'none' }], { duration: 380, easing: EASE });
      $$('.head > :not(h1), .wrap > :not(.head)', page.main).forEach(el => el.animate([{ opacity: 0, transform: 'translateY(22px)' }, { opacity: 1, transform: 'none' }], { duration: 300, delay: 50, easing: SOFT, fill: 'backwards' }));
    } else {
      page.main.animate([{ opacity: 0, transform: `translateX(${dir * 32}px)` }, { opacity: 1, transform: 'none' }], { duration: 300, easing: SOFT });
    }
  }

  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === '_blank') return;
    const file = fileOf(a.href), hash = new URL(a.href).hash, p = productAt(hash);
    if (!FILES.includes(file)) return;
    if (file === here) {
      e.preventDefault();
      if (p) openProduct(p, a.classList.contains('item') ? $('img', a) : null);
      else scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' });
    } else if (pages.has(file)) {
      e.preventDefault();
      go(file, { hash });
      if (p && modal) reveal(p);
    }
  });

  addEventListener('popstate', () => {
    if (returning) {
      returning = false;
      if (queued) { history.pushState({ sheet: true }, '', `${here}#${queued.id}`); queued = null; }
      return;
    }
    const file = fileOf(location.href), p = productAt(location.hash);
    if (file !== here) {
      if (!pages.has(file)) return location.reload();
      go(file, { back: true });
    }
    if (p && modal) { if (p !== shown) reveal(p); }
    else if (shown) hide();
  });

  sheet.addEventListener('cancel', e => { e.preventDefault(); requestClose(); });
  sheet.addEventListener('close', () => { if (shown) { finish(); history.replaceState(null, '', here); } });
  closeBtn.addEventListener('click', () => requestClose());
  scrim.addEventListener('click', () => requestClose());

  // arrastar para baixo também fecha (celular)
  const handle = $('#s-drag');
  let start = null, dragged = 0;
  handle.addEventListener('pointerdown', e => {
    if (wide.matches || still || !shown || e.button) return;
    start = { y: e.clientY, t: e.timeStamp }; dragged = 0; handle.setPointerCapture(e.pointerId);
  });
  handle.addEventListener('pointermove', e => {
    if (!start) return;
    if (running.length) settle();
    const d = e.clientY - start.y;
    dragged = Math.max(0, d);
    panel.style.transform = `translateY(${d > 0 ? d : d / 8}px)`;
    scrim.style.opacity = 1 - Math.min(dragged / 700, .6);
  });
  const release = e => {
    if (!start) return;
    const speed = dragged / Math.max(1, e.timeStamp - start.t), y = e.clientY - start.y;
    start = null;
    if (e.type === 'pointerup' && (dragged > 120 || (speed > .5 && dragged > 30))) return requestClose(dragged);
    panel.style.transform = scrim.style.opacity = '';
    if (y) panel.animate([{ transform: `translateY(${y > 0 ? y : y / 8}px)` }, { transform: 'none' }], { duration: 300, easing: SOFT });
  };
  handle.addEventListener('pointerup', release);
  handle.addEventListener('pointercancel', release);

  /* ---------- resposta visual assim que o dedo encosta ---------- */
  let pressed = null;
  const unpress = () => { if (pressed) { const el = pressed; pressed = null; setTimeout(() => el.classList.remove('press'), 80); } };
  addEventListener('pointerdown', e => {
    if (e.button) return;
    pressed = e.target.closest && e.target.closest('a,button');
    if (!pressed) return;
    pressed.classList.add('press');
    // adianta a foto grande enquanto o dedo ainda está na tela
    const p = pressed.classList.contains('item') && productAt(pressed.hash);
    if (p) new Image().src = thumb(p.img, devicePixelRatio > 1 ? 720 : 360);
  }, { passive: true });
  ['pointerup', 'pointercancel'].forEach(t => addEventListener(t, unpress, { passive: true }));

  /* ---------- começo ---------- */
  thumbs();
  const first = productAt(location.hash);
  if (first && first.dept === document.body.dataset.dept && modal) reveal(first);

  // guarda as outras páginas prontas; se a rede falhar, os links funcionam do jeito normal
  const idle = window.requestIdleCallback ? f => requestIdleCallback(f, { timeout: 1200 }) : f => setTimeout(f, 200);
  const prepare = () => FILES.filter(f => !pages.has(f)).forEach(f => fetch(f).then(r => {
    if (!r.ok) throw r.status;
    return r.text();
  }).then(html => idle(() => {
    const doc = new DOMParser().parseFromString(html, 'text/html'), main = document.adoptNode($('main', doc));
    const dept = doc.body.dataset.dept || '';
    mount(main, dept);
    pages.set(f, { main, title: doc.title, dept });
    if (dept && !(navigator.connection && navigator.connection.saveData)) products.filter(p => p.dept === dept).slice(0, 4).forEach(p => { new Image().src = thumb(p.img, 360); });
  })).catch(() => {}));
  if (document.readyState === 'complete') idle(prepare); else addEventListener('load', () => idle(prepare));
})();
