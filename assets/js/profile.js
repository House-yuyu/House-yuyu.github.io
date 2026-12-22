(() => {
  'use strict';
  const root = document.documentElement;
  const $ = selector => document.querySelector(selector);
  const $$ = selector => Array.from(document.querySelectorAll(selector));
  const chinese = () => root.dataset.lang === 'zh';
  const dark = () => root.dataset.theme === 'dark';
  const store = (key, value) => {
    try { localStorage.setItem('profile-' + key, value); } catch (_) {}
  };

  // Move the same illustration into the byline when there is no side margin.
  const narrow = matchMedia('(max-width: 1099px)');
  const cat = $('.sitting');
  const placeCat = () => (narrow.matches ? $('.cat-perch') : $('.margin-art')).append(cat);
  placeCat();
  narrow.addEventListener('change', placeCat);

  const theme = $('#theme-toggle');
  const language = $('#lang-toggle');
  function labelControls() {
    root.lang = chinese() ? 'zh-CN' : 'en';
    theme.setAttribute('aria-pressed', String(dark()));
    theme.setAttribute('aria-label', chinese() ? '深色模式' : 'Dark mode');
    language.setAttribute('aria-label', chinese() ? 'Switch to English' : '切换为中文');
    $('meta[name="theme-color"]').content = dark() ? '#13161a' : '#ffffff';
  }
  theme.addEventListener('click', () => {
    root.dataset.theme = dark() ? 'light' : 'dark';
    store('theme', root.dataset.theme);
    labelControls();
  });
  language.addEventListener('click', () => {
    root.dataset.lang = chinese() ? 'en' : 'zh';
    store('lang', root.dataset.lang);
    labelControls();
    updateNavigation();
  });
  labelControls();

  const message = $('.notice');
  let timer;
  for (const button of $$('[data-copy]')) {
    button.addEventListener('click', async () => {
      const value = button.dataset.copy;
      try {
        await navigator.clipboard.writeText(value);
        message.textContent = (chinese() ? '已复制 ' : 'Copied ') + value;
      } catch (_) {
        message.textContent = value;
      }
      clearTimeout(timer);
      timer = setTimeout(() => { message.textContent = ''; }, 2300);
    });
  }

  const news = $('#news-toggle');
  if (news) {
    const older = $$('.news-timeline__item').slice(5);
    const showNews = expanded => {
      news.setAttribute('aria-expanded', String(expanded));
      older.forEach(item => { item.hidden = !expanded; });
    };
    showNews(false);
    news.hidden = false;
    news.addEventListener('click', () => showNews(news.getAttribute('aria-expanded') !== 'true'));
  }

  const filters = $$('.filters button');
  const papers = $$('.paper-box');
  for (const button of filters) {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      papers.forEach(paper => { paper.hidden = filter !== 'all' && paper.dataset.kind !== filter; });
      updateNavigation();
    });
  }
  $('.filters').hidden = false;

  // Leave the original image link functional when native dialogs are unavailable.
  if ('HTMLDialogElement' in window) {
    const viewer = document.createElement('dialog');
    viewer.className = 'figure-dialog';
    viewer.innerHTML = '<button type="button" aria-label="Close">×</button><img alt="">';
    document.body.append(viewer);
    viewer.addEventListener('click', () => viewer.close());
    $('.paper-list').addEventListener('click', event => {
      const link = event.target.closest('.figure');
      if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const img = link.querySelector('img');
      const large = viewer.querySelector('img');
      large.src = img.src;
      large.alt = img.alt;
      viewer.setAttribute('aria-label', img.alt);
      viewer.showModal();
    });
  }

  // Allow the visitor counter to load while the map is collapsed.
  // The PNG supplies its own dimensions independently of the collapsed layout.
  const visitorMap = $('#visitor-map');
  if (visitorMap) {
    const image = visitorMap.querySelector('img');
    const status = visitorMap.querySelector('.map-status');
    const loading = status.querySelector('.map-loading');
    const error = status.querySelector('.map-error');
    const mapUrl = image.src;
    let timeout;
    function mapState(state) {
      clearTimeout(timeout);
      image.hidden = state !== 'ready';
      status.hidden = state === 'ready';
      loading.hidden = state !== 'loading';
      error.hidden = state !== 'error';
      if (state === 'loading') timeout = setTimeout(() => mapState('error'), 15000);
    }
    function checkMap() {
      mapState(image.naturalWidth > 1 && image.naturalHeight > 1 ? 'ready' : 'error');
    }
    image.addEventListener('load', checkMap);
    image.addEventListener('error', () => mapState('error'));
    error.querySelector('button').addEventListener('click', () => {
      mapState('loading');
      const retry = new URL(mapUrl);
      retry.searchParams.set('retry', Date.now());
      image.src = retry.href;
    });
    if (image.complete) checkMap();
    else mapState('loading');
  }

  const top = $('.to-top');
  const nav = $('.section-nav');
  const links = $$('.section-nav a');
  const toggle = $('.nav-toggle');
  const sectionName = $('.current-section');
  function closeMenu() {
    toggle.setAttribute('aria-expanded', 'false');
  }
  toggle.addEventListener('click', () => {
    toggle.setAttribute('aria-expanded', String(toggle.getAttribute('aria-expanded') !== 'true'));
  });
  document.addEventListener('click', event => {
    if (!toggle.contains(event.target)) closeMenu();
  });
  document.addEventListener('focusin', event => {
    if (!nav.contains(event.target)) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      toggle.focus();
    }
  });
  const sections = links.map(link => document.getElementById(link.hash.slice(1)));
  function updateNavigation() {
    const limit = Math.max(108, innerHeight * .2);
    const atEnd = innerHeight + scrollY >= root.scrollHeight - 3;
    let current = 0;
    sections.forEach((section, i) => {
      if (section && section.getBoundingClientRect().top <= limit) current = i;
    });
    // Short sections can share the last viewport. Respect a clicked anchor.
    if (atEnd) {
      const selected = links.findIndex(link => link.hash === location.hash);
      current = selected > 0 && sections[selected]?.getBoundingClientRect().top >= 0
        ? selected : links.length - 1;
    }
    links.forEach((link, i) => {
      if (i === current) {
        if (!link.hasAttribute('aria-current')) link.setAttribute('aria-current', 'location');
      } else link.removeAttribute('aria-current');
    });
    const label = links[current].querySelector('.lang-' + root.dataset.lang).textContent;
    if (sectionName.textContent !== label) sectionName.textContent = label;
    top.hidden = scrollY < 430;
  }
  let pending = false;
  function queueNavigation() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => {
      updateNavigation();
      pending = false;
    });
  }
  ['scroll', 'resize', 'load', 'hashchange'].forEach(name =>
    window.addEventListener(name, queueNavigation, { passive: true })
  );
  updateNavigation();
})();
