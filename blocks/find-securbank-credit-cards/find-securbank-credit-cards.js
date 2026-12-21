const PREVIEW_RESULT = {
  arguments: {},
  records: [
    {
      id: 'credit-cards-1',
      name: 'Apex Credit Card',
      description: 'Earn premium rewards tailored for the driven professional on the move.',
      features: [
        '$97 annual fee if you spend less than $40,000 a year on eligible purchases',
        '21.99% p.a. interest rate on purchases',
        '$8,000 minimum credit limit and you expect you will be able to repay all or most of the closing balance each month',
        'No ongoing annual fee if you spend $40,000 a year or more on eligible purchases (less refunds or reversals.)',
      ],
      price: null,
      image_url: 'https://www.securbankdemo.com/media_17286a01f0231f613f4df00f087253507b8a8c919.png?width=750&format=png&optimize=medium',
      source_url: 'https://www.securbankdemo.com/creditcards/apex-card?category=business',
      card_id: 'apex-card',
      card_category: 'business',
      offer: null,
      annual_fee: '$97',
      purchase_interest_rate: '21.99% p.a.',
    },
    {
      id: 'credit-cards-2',
      name: 'Travel Vlogger Credit Card',
      description: 'Offering rewards on travel spends, airline miles, and exclusive travel perks for content creators on the go.',
      features: [
        '$97 annual fee if you spend less than $40,000 a year on eligible purchases',
        '21.99% p.a. interest rate on purchases',
        '$8,000 minimum credit limit and you expect you will be able to repay all or most of the closing balance each month',
        'No ongoing annual fee if you spend $40,000 a year or more on eligible purchases (less refunds or reversals.)',
      ],
      price: null,
      image_url: 'https://www.securbankdemo.com/media_1edeaab7228e02bb1dbf2934d2b9355a924884853.png?width=750&format=png&optimize=medium',
      source_url: 'https://www.securbankdemo.com/creditcards/frequent-flyer-credit-card?category=travel',
      card_id: 'frequent-flyer-credit-card',
      card_category: 'travel',
      offer: null,
      annual_fee: '$97',
      purchase_interest_rate: '21.99% p.a.',
    },
    {
      id: 'credit-cards-3',
      name: 'Rewards Card',
      description: 'I want rewards points, complimentary insurances and added cardholder perks.',
      features: [
        '$97 annual fee if you spend less than $40,000 a year on eligible purchases',
        '21.99% p.a. interest rate on purchases',
        '$8,000 minimum credit limit and you expect you will be able to repay all or most of the closing balance each month',
        'No ongoing annual fee if you spend $40,000 a year or more on eligible purchases (less refunds or reversals.)',
      ],
      price: null,
      image_url: 'https://www.securbankdemo.com/media_13cc593d6edcea7835c4cc83d8d7e3d0ae280d387.png?width=750&format=png&optimize=medium',
      source_url: 'https://www.securbankdemo.com/creditcards/rewards-card',
      card_id: 'rewards-card',
      card_category: null,
      offer: '$500 back to your new card when you spend $2000 on eligible purchases in the first 3 months from approval.',
      annual_fee: '$97',
      purchase_interest_rate: '21.99% p.a.',
    },
    {
      id: 'credit-cards-4',
      name: 'Low Rate Card',
      description: "I want a low rate as I'm not likely to pay off my balance in full each month.",
      features: [
        '$97 annual fee if you spend less than $40,000 a year on eligible purchases',
        '21.99% p.a. interest rate on purchases',
        '$8,000 minimum credit limit and you expect you will be able to repay all or most of the closing balance each month',
        'No ongoing annual fee if you spend $40,000 a year or more on eligible purchases (less refunds or reversals.)',
      ],
      price: null,
      image_url: 'https://www.securbankdemo.com/media_14a66e4aed2af419a97edf8675a70c5e7e49a7f59.png?width=750&format=png&optimize=medium',
      source_url: 'https://www.securbankdemo.com/creditcards/low-rate-card',
      card_id: 'low-rate-card',
      card_category: null,
      offer: '$500 back to your new card when you spend $2000 on eligible purchases in the first 3 months from approval.',
      annual_fee: '$97',
      purchase_interest_rate: '21.99% p.a.',
    },
    {
      id: 'credit-cards-5',
      name: 'Low Fee Card',
      description: 'I want to save on card fees and plan to pay my balance off in full each month.',
      features: [
        '$97 annual fee if you spend less than $40,000 a year on eligible purchases',
        '21.99% p.a. interest rate on purchases',
        '$8,000 minimum credit limit and you expect you will be able to repay all or most of the closing balance each month',
        'No ongoing annual fee if you spend $40,000 a year or more on eligible purchases (less refunds or reversals.)',
      ],
      price: null,
      image_url: 'https://www.securbankdemo.com/media_1baa1ad0fe10e99f8ba327e09367cfefc61cce374.png?width=750&format=png&optimize=medium',
      source_url: 'https://www.securbankdemo.com/creditcards/low-fee-card',
      card_id: 'low-fee-card',
      card_category: null,
      offer: '$500 back to your new card when you spend $2000 on eligible purchases in the first 3 months from approval.',
      annual_fee: '$97',
      purchase_interest_rate: '21.99% p.a.',
    },
    {
      id: 'credit-cards-6',
      name: 'The Ultimate Card',
      description: "I want a 0% interest card where I'll only pay a fee if I have a balance owing.",
      features: [
        '$97 annual fee if you spend less than $40,000 a year on eligible purchases',
        '21.99% p.a. interest rate on purchases',
        '$8,000 minimum credit limit and you expect you will be able to repay all or most of the closing balance each month',
        'No ongoing annual fee if you spend $40,000 a year or more on eligible purchases (less refunds or reversals.)',
      ],
      price: null,
      image_url: 'https://www.securbankdemo.com/media_1be99368085d1dfc0a4dce9f1291b72abb2928933.png?width=750&format=png&optimize=medium',
      source_url: 'https://www.securbankdemo.com/creditcards/the-ultimate-card',
      card_id: 'the-ultimate-card',
      card_category: null,
      offer: '$500 back to your new card when you spend $2000 on eligible purchases in the first 3 months from approval.',
      annual_fee: '$97',
      purchase_interest_rate: '21.99% p.a.',
    },
  ],
};

const SVG_NS = 'http://www.w3.org/2000/svg';
let instanceCount = 0;
const TITLE = 'SecurBank credit cards';
const EMPTY_LINE = 'No cards matched. Try asking in the chat for a different card type or feature.';
const ERROR_LINE = 'Cards couldn\u2019t be loaded. Ask again in the chat.';
const LOADING_LINE = 'Finding cards\u2026';
const SEND_FAILED = 'Couldn\u2019t send. Try again.';

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function hasText(value) {
  return typeof value === 'string' ? value.trim() !== '' : value !== null && value !== undefined;
}

function safeUrl(value, schemes) {
  if (typeof value !== 'string' || value.trim() === '') return null;
  try {
    const url = new URL(value.trim());
    return schemes.includes(url.protocol) ? url.href : null;
  } catch (e) {
    return null;
  }
}

function safeImage(value) {
  if (typeof value === 'string' && /^data:image\//i.test(value.trim())) return value.trim();
  return safeUrl(value, ['https:']);
}

function icon(className, d) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  if (className) svg.setAttribute('class', className);
  svg.setAttribute('viewBox', '0 0 16 16');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(SVG_NS, 'path');
  path.setAttribute('d', d);
  path.setAttribute('stroke', 'currentColor');
  path.setAttribute('stroke-width', '1.75');
  path.setAttribute('stroke-linecap', 'round');
  path.setAttribute('stroke-linejoin', 'round');
  svg.append(path);
  return svg;
}

function hidden(text) {
  return el('span', 'visually-hidden', text);
}

function sameList(a, b) {
  if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
  return a.every((item, i) => item === b[i]);
}

function sharedTerms(records) {
  if (records.length < 2) return null;
  const [first] = records;
  const features = Array.isArray(first.features) ? first.features.filter(hasText) : [];
  if (!features.length) return null;
  const same = records.every((r) => sameList(r.features, first.features)
    && (r.annual_fee ?? null) === (first.annual_fee ?? null)
    && (r.purchase_interest_rate ?? null) === (first.purchase_interest_rate ?? null));
  if (!same) return null;
  return { features, fee: first.annual_fee, rate: first.purchase_interest_rate };
}

function shell(block) {
  block.textContent = '';
  const root = el('section', 'card-finder');
  root.setAttribute('aria-labelledby', `finder-title-${block.dataset.instance}`);
  const header = el('header', 'finder-header');
  const heading = el('div', 'finder-heading');
  const title = el('h2', 'finder-title', TITLE);
  title.id = `finder-title-${block.dataset.instance}`;
  heading.append(title);
  header.append(heading);
  root.append(header);
  block.append(root);
  return { root, header, heading };
}

function renderMessage(block, text) {
  const { root } = shell(block);
  root.append(el('p', 'finder-message', text));
}

function bindLink(link, bridge) {
  link.addEventListener('click', (event) => {
    if (!bridge?.isConnected) return;
    event.preventDefault();
    bridge.openLink(link.href);
  });
}

async function send(bridge, prompt) {
  if (!bridge?.isConnected) return true;
  try {
    const result = await bridge.sendMessage(prompt);
    return result?.isError !== true;
  } catch (e) {
    return false;
  }
}

function renderResult(block, data, bridge) {
  const records = Array.isArray(data?.records)
    ? data.records.filter((r) => r && typeof r === 'object')
    : [];
  if (!records.length) {
    renderMessage(block, EMPTY_LINE);
    return;
  }

  const { root, header, heading } = shell(block);
  const total = records.length;
  heading.append(el('p', 'finder-count', `${total} ${total === 1 ? 'card' : 'cards'}`));

  const many = total > 1;
  let prev;
  let next;
  if (many) {
    const nav = el('div', 'carousel-nav');
    prev = el('button', 'nav-button nav-prev');
    prev.type = 'button';
    prev.setAttribute('aria-label', 'Previous card');
    prev.setAttribute('aria-controls', `card-carousel-${block.dataset.instance}`);
    prev.disabled = true;
    prev.append(icon(null, 'M10 3 5 8l5 5'));
    next = el('button', 'nav-button nav-next');
    next.type = 'button';
    next.setAttribute('aria-label', 'Next card');
    next.setAttribute('aria-controls', `card-carousel-${block.dataset.instance}`);
    next.append(icon(null, 'm6 3 5 5-5 5'));
    nav.append(prev, next);
    header.append(nav);
  }

  const shared = sharedTerms(records);
  if (shared) {
    const details = el('details', 'shared-terms');
    const summary = el('summary');
    const text = el('span', 'terms-text');
    text.append(el('span', 'terms-label', `All ${total} cards:`));
    if (hasText(shared.fee)) text.append(el('span', 'terms-values', `${shared.fee} annual fee`));
    if (hasText(shared.rate)) text.append(el('span', 'terms-values', `${shared.rate} purchase rate`));
    summary.append(text, icon('terms-chevron', 'm4 6 4 4 4-4'));
    const list = el('ul', 'terms-list');
    shared.features.forEach((f) => list.append(el('li', null, f)));
    details.append(summary, list);
    root.append(details);
  }

  const showStats = !shared && records.some(
    (r) => hasText(r.annual_fee) || hasText(r.purchase_interest_rate),
  );
  const comparable = many && records.filter((r) => hasText(r.card_id)).length >= 2;

  const carousel = el('ul', 'carousel');
  carousel.id = `card-carousel-${block.dataset.instance}`;
  carousel.tabIndex = 0;
  carousel.setAttribute('aria-label', `${TITLE}, scroll for more`);
  if (showStats) carousel.classList.add('has-stats');

  const status = el('p', 'compare-status', 'Select two cards to compare');
  status.setAttribute('aria-live', 'polite');
  const compareButton = el('button', 'button-secondary compare-button', 'Compare');
  compareButton.type = 'button';
  compareButton.disabled = true;
  const inputs = [];

  const updateCompare = () => {
    const chosen = inputs.filter((i) => i.checked);
    inputs.forEach((i) => { i.disabled = !i.checked && chosen.length >= 2; });
    compareButton.disabled = chosen.length !== 2;
    status.textContent = chosen.length ? `${chosen.length} of 2 selected` : 'Select two cards to compare';
  };

  records.forEach((record, index) => {
    const name = hasText(record.name) ? String(record.name) : '';
    const item = el('li', 'card');
    item.setAttribute('aria-label', `${name}, ${index + 1} of ${total}`);

    const media = el('div', 'card-media');
    const src = safeImage(record.image_url);
    if (src) {
      const img = el('img');
      img.alt = name;
      img.decoding = 'async';
      img.addEventListener('error', () => img.remove());
      img.src = src;
      media.append(img);
    }
    const badges = el('div', 'media-badges');
    if (hasText(record.card_category)) badges.append(el('span', 'badge', String(record.card_category)));
    media.append(badges);

    const offer = el('p', 'card-offer');
    if (hasText(record.offer)) {
      offer.append(el('span', 'badge-highlight', 'Offer'), ' ', el('span', 'offer-text', String(record.offer)));
    }

    item.append(
      media,
      el('h3', 'card-name', name),
      el('p', 'card-desc', hasText(record.description) ? String(record.description) : ''),
      offer,
    );

    if (showStats) {
      const stats = el('dl', 'card-stats');
      [['Annual fee', record.annual_fee], ['Purchase rate', record.purchase_interest_rate]]
        .forEach(([label, value]) => {
          if (!hasText(value)) return;
          const pair = el('div', 'stat');
          pair.append(el('dt', null, label), el('dd', null, String(value)));
          stats.append(pair);
        });
      item.append(stats);
    }

    const row = el('div', 'card-row');
    const href = safeUrl(record.source_url, ['https:']);
    if (href) {
      const link = el('a', 'card-link', 'Card page');
      link.href = href;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.append(hidden(` for ${name} (opens in a new tab)`));
      bindLink(link, bridge);
      row.append(link);
    } else {
      row.append(el('span'));
    }
    const cardId = hasText(record.card_id) ? String(record.card_id) : '';
    if (comparable && cardId) {
      const toggle = el('label', 'compare-toggle');
      const input = el('input', 'compare-input');
      input.type = 'checkbox';
      input.name = 'compare';
      input.value = cardId;
      input.dataset.name = name;
      input.addEventListener('change', updateCompare);
      inputs.push(input);
      toggle.append(input, el('span', null, 'Compare'));
      row.append(toggle);
    }
    item.append(row);

    if (cardId) {
      const view = el('button', 'button-primary view-button', 'View details');
      view.type = 'button';
      view.dataset.cardId = cardId;
      view.append(hidden(` for ${name}`));
      view.addEventListener('click', async () => {
        if (!bridge?.isConnected) return;
        const ok = await send(bridge, `Show details for ${name} (${cardId})`);
        if (!ok && comparable) status.textContent = SEND_FAILED;
      });
      item.append(view);
    } else {
      item.append(el('div', 'view-slot'));
    }
    carousel.append(item);
  });
  root.append(carousel);

  if (comparable) {
    compareButton.addEventListener('click', async () => {
      const chosen = inputs.filter((i) => i.checked);
      if (chosen.length !== 2 || !bridge?.isConnected) return;
      const [a, b] = chosen;
      const prompt = `Compare ${a.dataset.name} and ${b.dataset.name} (${a.value}, ${b.value})`;
      const ok = await send(bridge, prompt);
      if (!ok) status.textContent = SEND_FAILED;
    });
    const footer = el('footer', 'finder-footer');
    footer.append(status, compareButton);
    root.append(footer);
  }

  if (many) {
    const step = () => {
      const card = carousel.querySelector('.card');
      const gap = parseFloat(getComputedStyle(carousel).columnGap) || 0;
      return card ? card.getBoundingClientRect().width + gap : carousel.clientWidth;
    };
    const syncNav = () => {
      const max = carousel.scrollWidth - carousel.clientWidth;
      prev.disabled = carousel.scrollLeft <= 1;
      next.disabled = carousel.scrollLeft >= max - 1;
    };
    prev.addEventListener('click', () => carousel.scrollBy({ left: -step(), behavior: 'smooth' }));
    next.addEventListener('click', () => carousel.scrollBy({ left: step(), behavior: 'smooth' }));
    carousel.addEventListener('scroll', syncNav, { passive: true });
    requestAnimationFrame(syncNav);
    if (typeof ResizeObserver === 'function') {
      const observer = new ResizeObserver(syncNav);
      observer.observe(carousel);
      carousel.querySelectorAll('.card').forEach((card) => observer.observe(card));
    }
  }
}

function applyTheme(block, theme) {
  if (theme === 'light' || theme === 'dark') block.dataset.theme = theme;
}

export default async function decorate(block, bridge) {
  instanceCount += 1;
  block.dataset.instance = String(instanceCount);
  const live = Boolean(bridge?.isConnected) && bridge.hostContext?.preview !== true;

  if (bridge?.isConnected) {
    applyTheme(block, bridge.hostContext?.theme);
    bridge.onContextChange?.((context) => {
      applyTheme(block, context?.theme ?? bridge.hostContext?.theme);
    });
  }

  if (!live) {
    renderResult(block, PREVIEW_RESULT, bridge);
    if (bridge?.isConnected) bridge.autoResize(block);
    return;
  }

  renderMessage(block, LOADING_LINE);
  bridge.autoResize(block);
  try {
    const result = await bridge.toolResult;
    const data = result?.structuredContent;
    if (result?.isError === true || !data || typeof data !== 'object') {
      renderMessage(block, ERROR_LINE);
    } else {
      renderResult(block, data, bridge);
    }
  } catch (e) {
    renderMessage(block, ERROR_LINE);
  }
}
