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
      source_url: 'https://www.securbankdemo.com/creditcards/apex-card',
      credit_card_id: 'apex-card',
      category: 'business',
      offer: null,
      annual_fee: '$97',
      purchase_rate: '21.99% p.a.',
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
      source_url: 'https://www.securbankdemo.com/creditcards/frequent-flyer-credit-card',
      credit_card_id: 'frequent-flyer-credit-card',
      category: 'travel',
      offer: null,
      annual_fee: '$97',
      purchase_rate: '21.99% p.a.',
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
      credit_card_id: 'rewards-card',
      category: null,
      offer: '$500 back to your new card when you spend $2000 on eligible purchases in the first 3 months from approval.',
      annual_fee: '$97',
      purchase_rate: '21.99% p.a.',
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
      credit_card_id: 'low-rate-card',
      category: null,
      offer: '$500 back to your new card when you spend $2000 on eligible purchases in the first 3 months from approval.',
      annual_fee: '$97',
      purchase_rate: '21.99% p.a.',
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
      credit_card_id: 'low-fee-card',
      category: null,
      offer: '$500 back to your new card when you spend $2000 on eligible purchases in the first 3 months from approval.',
      annual_fee: '$97',
      purchase_rate: '21.99% p.a.',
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
      credit_card_id: 'the-ultimate-card',
      category: null,
      offer: '$500 back to your new card when you spend $2000 on eligible purchases in the first 3 months from approval.',
      annual_fee: '$97',
      purchase_rate: '21.99% p.a.',
    },
  ],
};

const SVG_NS = 'http://www.w3.org/2000/svg';
const MAX_SELECTED = 2;

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function svgIcon(className, size, paths, strokeWidth = '1.6') {
  const svg = document.createElementNS(SVG_NS, 'svg');
  if (className) svg.setAttribute('class', className);
  svg.setAttribute('viewBox', '0 0 16 16');
  svg.setAttribute('width', String(size));
  svg.setAttribute('height', String(size));
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  paths.forEach((d) => {
    const path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute('d', d);
    path.setAttribute('fill', 'none');
    path.setAttribute('stroke', 'currentColor');
    path.setAttribute('stroke-width', strokeWidth);
    path.setAttribute('stroke-linecap', 'round');
    path.setAttribute('stroke-linejoin', 'round');
    svg.append(path);
  });
  return svg;
}

const chevron = (className) => svgIcon(className, 16, ['M6 3.5 10.5 8 6 12.5']);

function hasText(value) {
  return typeof value === 'string' ? value.trim() !== '' : value !== null && value !== undefined;
}

function textOf(value) {
  return hasText(value) ? String(value) : '';
}

function safeUrl(value, schemes) {
  if (typeof value !== 'string' || !value.trim()) return '';
  try {
    const url = new URL(value.trim());
    return schemes.includes(url.protocol) ? url.href : '';
  } catch (e) {
    return '';
  }
}

function connected(bridge) {
  return Boolean(bridge && bridge.isConnected);
}

async function send(bridge, prompt, status) {
  if (!connected(bridge)) return;
  status.hidden = true;
  try {
    const result = await bridge.sendMessage(prompt);
    if (result && result.isError === true) status.hidden = false;
  } catch (e) {
    status.hidden = false;
  }
}

function buildCard(record, index, total, ctx) {
  const name = textOf(record.name);
  const cardId = textOf(record.credit_card_id);
  const nameId = `${ctx.idPrefix}-name-${index}`;

  const slide = el('li', 'slide');
  slide.setAttribute('aria-roledescription', 'slide');
  slide.setAttribute('aria-label', `${index + 1} of ${total}`);

  const card = el('article', 'card');
  card.setAttribute('aria-labelledby', nameId);

  // head: image, badge, name
  const head = el('div', 'card-head');
  const frame = el('div', 'image-frame');
  const src = safeUrl(record.image_url, ['https:']);
  if (src) {
    const img = el('img');
    img.alt = name;
    img.width = 750;
    img.height = 480;
    img.decoding = 'async';
    img.addEventListener('error', () => img.remove());
    img.src = src;
    frame.append(img);
  }
  const titleWrap = el('div', 'card-title');
  const badgeSlot = el('div', 'badge-slot');
  if (hasText(record.category)) badgeSlot.append(el('span', 'badge', textOf(record.category)));
  const title = el('h3', 'card-name', name);
  title.id = nameId;
  titleWrap.append(badgeSlot, title);
  head.append(frame, titleWrap);

  const goal = el('p', 'card-goal', textOf(record.description));

  // facts
  const facts = el('dl', 'facts');
  [['Annual fee', record.annual_fee], ['Purchase rate', record.purchase_rate]].forEach(([label, value]) => {
    const fact = el('div', 'fact');
    if (hasText(value)) {
      fact.append(el('dt', '', label), el('dd', '', textOf(value)));
    } else {
      fact.classList.add('is-empty');
    }
    facts.append(fact);
  });

  // offer
  const offer = el('div', 'offer-slot');
  if (hasText(record.offer)) {
    offer.append(el('span', 'badge-highlight', 'New-card offer'), el('p', 'offer-text', textOf(record.offer)));
  }

  // fees and conditions
  const features = Array.isArray(record.features) ? record.features.filter(hasText) : [];
  const terms = el('details', 'terms');
  if (features.length) {
    const summary = el('summary');
    summary.append(chevron('terms-icon'), document.createTextNode('Fees and conditions'));
    const list = el('ul', 'terms-list');
    list.tabIndex = 0;
    list.setAttribute('aria-label', name ? `Fees and conditions for ${name}` : 'Fees and conditions');
    features.forEach((item) => list.append(el('li', '', textOf(item))));
    terms.append(summary, list);
  } else {
    terms.classList.add('is-empty');
  }

  // compare pill and link
  const row = el('div', 'card-row');
  const pick = el('label', 'pick');
  const input = el('input', 'pick-input');
  input.type = 'checkbox';
  input.name = 'compare';
  input.value = cardId;
  input.setAttribute('aria-label', `Select ${name || 'this card'} to compare`);
  if (!cardId) input.disabled = true;
  const box = el('span', 'pick-box');
  box.setAttribute('aria-hidden', 'true');
  box.append(svgIcon('', 12, ['M3.5 8.5 6.5 11.5 12.5 4.5'], '2'));
  pick.append(input, box, el('span', 'pick-label', 'Compare'));
  input.addEventListener('change', () => ctx.onPick(index, input.checked));
  ctx.inputs[index] = input;

  const href = safeUrl(record.source_url, ['https:', 'tel:']);
  const link = el('a', 'card-link');
  if (href) {
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.append(document.createTextNode('Card page'));
    link.append(svgIcon('', 14, ['M6 3.5h6.5V10M12.5 3.5 4 12']));
    const hiddenText = name ? ` for ${name} (opens in a new tab)` : ' (opens in a new tab)';
    link.append(el('span', 'visually-hidden', hiddenText));
    link.addEventListener('click', (event) => {
      if (connected(ctx.bridge) && href.startsWith('https:')) {
        event.preventDefault();
        ctx.bridge.openLink(href);
      }
    });
  } else {
    link.classList.add('is-empty');
    link.setAttribute('aria-hidden', 'true');
  }
  row.append(pick, link);

  const view = el('button', 'button-primary', 'View details');
  view.type = 'button';
  view.setAttribute('aria-label', name ? `View details for ${name}` : 'View details');
  view.addEventListener('click', () => {
    const subject = name || cardId;
    const prompt = cardId && name ? `Show details for ${name} (${cardId})` : `Show details for ${subject}`;
    send(ctx.bridge, prompt, ctx.status);
  });

  card.append(head, goal, facts, offer, terms, row, view);
  slide.append(card);
  return slide;
}

function render(block, result, bridge) {
  const records = Array.isArray(result && result.records)
    ? result.records.filter((r) => r && typeof r === 'object')
    : [];
  const idPrefix = `${block.className.split(' ')[0] || 'cards'}-${Math.random().toString(36).slice(2, 8)}`;

  const root = el('section', 'card-browser');
  const headingId = `${idPrefix}-title`;
  root.setAttribute('aria-labelledby', headingId);

  const head = el('header', 'browser-head');
  const titleWrap = el('div');
  const heading = el('h2', 'browser-title', 'SecurBank credit cards');
  heading.id = headingId;
  titleWrap.append(heading);
  head.append(titleWrap);
  root.append(head);

  if (!result || !records.length) {
    const note = result
      ? 'No SecurBank cards matched. Try a different goal or feature in the chat.'
      : 'Cards could not be loaded. Ask again in the chat.';
    root.append(el('p', 'empty-note', note));
    block.replaceChildren(root);
    return;
  }

  const count = records.length;
  titleWrap.append(el('p', 'browser-meta', `${count} ${count === 1 ? 'card' : 'cards'}. Pick two to compare.`));

  const trackId = `${idPrefix}-track`;
  const nav = el('div', 'nav');
  const prev = el('button', 'nav-button nav-prev');
  prev.type = 'button';
  prev.setAttribute('aria-label', 'Previous card');
  prev.setAttribute('aria-controls', trackId);
  prev.append(chevron(''));
  const next = el('button', 'nav-button nav-next');
  next.type = 'button';
  next.setAttribute('aria-label', 'Next card');
  next.setAttribute('aria-controls', trackId);
  next.append(chevron(''));
  nav.append(prev, next);
  head.append(nav);

  const status = el('p', 'status-note', 'That message could not be sent. Try again.');
  status.setAttribute('role', 'status');
  status.hidden = true;

  const track = el('ul', 'track');
  track.id = trackId;
  track.tabIndex = 0;
  track.setAttribute('aria-roledescription', 'carousel');
  track.setAttribute('aria-label', 'SecurBank credit cards');

  // compare tray
  const tray = el('div', 'tray');
  tray.setAttribute('role', 'group');
  tray.setAttribute('aria-label', 'Compare two cards');
  const slots = el('ol', 'tray-slots');
  slots.setAttribute('aria-live', 'polite');
  const slotNames = ['First card', 'Second card'].map((placeholder, i) => {
    const slot = el('li', 'tray-slot');
    const idx = el('span', 'tray-slot-index', String(i + 1));
    idx.setAttribute('aria-hidden', 'true');
    const label = el('span', 'tray-slot-name', placeholder);
    slot.append(idx, label);
    slots.append(slot);
    return { slot, label, placeholder };
  });
  const clear = el('button', 'tray-clear', 'Clear');
  clear.type = 'button';
  clear.hidden = true;
  const compare = el('button', 'button-secondary', 'Compare');
  compare.type = 'button';
  compare.disabled = true;
  tray.append(slots, clear, compare);

  const selected = [];
  const ctx = {
    bridge,
    status,
    idPrefix,
    inputs: [],
    onPick: () => {},
  };

  const syncSelection = () => {
    slotNames.forEach(({ slot, label, placeholder }, i) => {
      const pickIndex = selected[i];
      const filled = pickIndex !== undefined;
      slot.classList.toggle('is-filled', filled);
      const picked = filled ? records[pickIndex] : null;
      label.textContent = picked
        ? textOf(picked.name) || textOf(picked.credit_card_id)
        : placeholder;
    });
    const full = selected.length >= MAX_SELECTED;
    ctx.inputs.forEach((input, i) => {
      const noId = !textOf(records[i].credit_card_id);
      input.checked = selected.includes(i);
      input.disabled = noId || (full && !input.checked);
    });
    compare.disabled = selected.length !== MAX_SELECTED;
    clear.hidden = selected.length === 0;
  };

  ctx.onPick = (index, checked) => {
    const at = selected.indexOf(index);
    if (checked && at === -1 && selected.length < MAX_SELECTED) selected.push(index);
    if (!checked && at !== -1) selected.splice(at, 1);
    syncSelection();
  };

  records.forEach((record, i) => track.append(buildCard(record, i, count, ctx)));

  clear.addEventListener('click', () => {
    selected.splice(0, selected.length);
    syncSelection();
  });
  compare.addEventListener('click', () => {
    if (selected.length !== MAX_SELECTED) return;
    const [a, b] = selected.map((i) => records[i]);
    const prompt = `Compare ${textOf(a.name)} and ${textOf(b.name)} (${textOf(a.credit_card_id)}, ${textOf(b.credit_card_id)})`;
    send(bridge, prompt, status);
  });

  // carousel navigation
  const step = () => {
    const first = track.querySelector('.slide');
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return first ? first.getBoundingClientRect().width + gap : track.clientWidth;
  };
  const updateNav = () => {
    const max = track.scrollWidth - track.clientWidth;
    prev.disabled = track.scrollLeft <= 1;
    next.disabled = track.scrollLeft >= max - 1;
  };
  prev.addEventListener('click', () => track.scrollBy({ left: -step() }));
  next.addEventListener('click', () => track.scrollBy({ left: step() }));
  track.addEventListener('scroll', updateNav, { passive: true });
  track.addEventListener('keydown', (event) => {
    if (event.target !== track) return;
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      track.scrollBy({ left: step() });
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      track.scrollBy({ left: -step() });
    }
  });

  root.append(status, track, tray);
  block.replaceChildren(root);
  syncSelection();
  updateNav();
  if (typeof ResizeObserver === 'function') new ResizeObserver(updateNav).observe(track);
}

function applyTheme(block, context) {
  const theme = context && context.theme;
  if (theme === 'light' || theme === 'dark') block.dataset.theme = theme;
}

export default async function decorate(block, bridge) {
  const live = connected(bridge) && !(bridge.hostContext && bridge.hostContext.preview === true);
  let result = PREVIEW_RESULT;
  if (live) {
    try {
      const toolResult = await bridge.toolResult;
      const content = toolResult && toolResult.structuredContent;
      result = content && typeof content === 'object' ? content : null;
    } catch (e) {
      result = null;
    }
  }
  render(block, result, bridge);

  if (connected(bridge)) {
    applyTheme(block, bridge.hostContext);
    bridge.onContextChange((context) => applyTheme(block, context));
    bridge.autoResize(block);
  }
}
