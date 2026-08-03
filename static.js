(() => {
  const siteRoot = new URL('.', document.currentScript?.src || location.href);
  const body = document.body;
  const overlays = [...document.querySelectorAll('.overlay')];
  const menu = document.querySelector('.menu-panel');
  const menuButton = document.querySelector('.menu-button');
  const cart = document.querySelector('.cart-drawer');
  const cartButton = document.querySelector('.cart-button');

  const closeMenu = () => {
    menu?.classList.remove('open');
    overlays[0]?.classList.remove('visible');
    menuButton?.setAttribute('aria-expanded', 'false');
    body.style.overflow = '';
  };
  const closeCart = () => {
    cart?.classList.remove('open');
    overlays[1]?.classList.remove('visible');
    body.style.overflow = '';
  };

  menuButton?.addEventListener('click', () => {
    const open = !menu?.classList.contains('open');
    menu?.classList.toggle('open', open);
    overlays[0]?.classList.toggle('visible', open);
    menuButton.setAttribute('aria-expanded', String(open));
    body.style.overflow = open ? 'hidden' : '';
  });
  menu?.querySelector('.menu-panel-top button')?.addEventListener('click', closeMenu);
  overlays[0]?.addEventListener('click', closeMenu);

  const openCart = () => {
    cart?.classList.add('open');
    overlays[1]?.classList.add('visible');
    body.style.overflow = 'hidden';
  };
  cartButton?.addEventListener('click', openCart);
  cart?.querySelector('.drawer-head button')?.addEventListener('click', closeCart);
  overlays[1]?.addEventListener('click', closeCart);

  let count = Number(localStorage.getItem('pinupgirl_cart_count') || 0);
  const updateCart = () => {
    const badge = cartButton?.querySelector('span');
    if (badge) badge.textContent = String(count);
    const empty = cart?.querySelector('.empty-cart');
    if (empty && count) empty.innerHTML = '<span>' + count + '</span><h3>Товары добавлены</h3><p>Выбрано изделий: ' + count + '. Размер и цвет можно уточнить перед оформлением.</p>';
  };
  updateCart();
  document.querySelectorAll('.product-buy button, .product-page-copy > .button.dark.wide').forEach((button) => {
    button.addEventListener('click', () => {
      count += 1;
      localStorage.setItem('pinupgirl_cart_count', String(count));
      updateCart();
      openCart();
    });
  });

  const cookie = document.createElement('div');
  cookie.className = 'cookie-shell';
  cookie.id = 'static-cookie';
  cookie.hidden = true;
  cookie.setAttribute('role', 'dialog');
  cookie.setAttribute('aria-modal', 'true');
  cookie.setAttribute('aria-labelledby', 'static-cookie-title');
  cookie.innerHTML = '<div class="cookie-card"><p class="eyebrow">Ваш выбор</p><h2 id="static-cookie-title">Cookie — только с вашего согласия</h2><p>Мы используем обязательные cookie для работы сайта. Аналитические и маркетинговые cookie включаем только после согласия — в соответствии с требованиями ЕС.</p><div class="cookie-actions"><button class="button dark" type="button" data-cookie-choice="all">Принять все</button><button class="button outline" type="button" data-cookie-choice="necessary">Только необходимые</button></div><a data-cookie-details>Подробнее о cookie</a></div>';
  cookie.querySelector('[data-cookie-details]').href = new URL('cookies/index.html', siteRoot).href;
  body.append(cookie);
  const showCookie = () => { cookie.hidden = false; body.style.overflow = 'hidden'; };
  const hideCookie = () => { cookie.hidden = true; body.style.overflow = ''; };
  if (!localStorage.getItem('pinupgirl_cookie_consent_v1')) showCookie();
  cookie.querySelectorAll('[data-cookie-choice]').forEach((button) => button.addEventListener('click', () => {
    localStorage.setItem('pinupgirl_cookie_consent_v1', JSON.stringify({ choice: button.dataset.cookieChoice, updated: new Date().toISOString() }));
    hideCookie();
  }));
  document.querySelector('.footer-link')?.addEventListener('click', showCookie);

  const cards = [...document.querySelectorAll('.catalog-products .product-card')];
  const chips = [...document.querySelectorAll('.filter-chips button')];
  const search = document.querySelector('.catalog-search input');
  const resultCount = document.querySelector('.result-count');
  let activeFilter = 'Все';
  const filterCatalog = () => {
    const query = (search?.value || '').trim().toLowerCase();
    let visible = 0;
    cards.forEach((card) => {
      const category = card.querySelector('.product-info p')?.textContent || '';
      const title = card.querySelector('.product-info h3')?.textContent?.toLowerCase() || '';
      const show = (activeFilter === 'Все' || category.includes(activeFilter)) && title.includes(query);
      card.hidden = !show;
      if (show) visible += 1;
    });
    if (resultCount) resultCount.textContent = visible + ' моделей';
  };
  chips.forEach((chip) => chip.addEventListener('click', () => {
    activeFilter = chip.textContent || 'Все';
    chips.forEach((item) => item.classList.toggle('active', item === chip));
    filterCatalog();
  }));
  search?.addEventListener('input', filterCatalog);

  document.querySelectorAll('form').forEach((form) => form.addEventListener('submit', (event) => {
    event.preventDefault();
    const button = form.querySelector('button[type="submit"]');
    if (button) button.textContent = 'Готово';
  }));
})();
