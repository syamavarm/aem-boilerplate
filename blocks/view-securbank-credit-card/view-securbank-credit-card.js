const PREVIEW_RESULT = {
  arguments: {
    card_id: 'apex-card',
  },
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
      price: '$97',
      image_url: 'https://www.securbankdemo.com/media_17286a01f0231f613f4df00f087253507b8a8c919.png?width=750&format=png&optimize=medium',
      source_url: 'https://www.securbankdemo.com/creditcards/apex-card?category=business',
      card_id: 'apex-card',
      card_goal: 'business',
      headline_offer: null,
      annual_fee: '$97',
      fee_conditions: '$97 annual fee if you spend less than $40,000 a year on eligible purchases; No ongoing annual fee if you spend $40,000 a year or more on eligible purchases (less refunds or reversals.)',
      purchase_rate: '21.99% p.a.',
      minimum_credit_limit: '$8,000',
      benefits: [
        'Save on annual fees: Reduce ongoing card costs with our lowest annual card fee',
        'Complimentary purchase protection insurance: or loss or theft of, or accidental damage to new personal items purchased with your card anywhere in the world, for 90 days from when you get your item',
        'Fraud protection: We proactively detects fraudulent transactions, so you can enjoy 100% peace of mind with all purchases.',
        'Digital wallet payments: Tap and pay with the smartphones and wearables you already own and use everyday.',
      ],
      considerations: [
        'No SecurBank Reward or Frequent Flyer Points benefits',
        'A higher interest rate on purchases compared to the SecurBank Low Rate card',
        'A higher Annual Fee compared to the SecurBank First card',
      ],
    },
  ],
  compare_options: [
    {
      id: 'credit-cards-2',
      name: 'Travel Vlogger Credit Card',
      card_id: 'frequent-flyer-credit-card',
    },
    {
      id: 'credit-cards-3',
      name: 'Rewards Card',
      card_id: 'rewards-card',
    },
    {
      id: 'credit-cards-4',
      name: 'Low Rate Card',
      card_id: 'low-rate-card',
    },
    {
      id: 'credit-cards-5',
      name: 'Low Fee Card',
      card_id: 'low-fee-card',
    },
    {
      id: 'credit-cards-6',
      name: 'The Ultimate Card',
      card_id: 'the-ultimate-card',
    },
  ],
};

const SVG_NS = 'http://www.w3.org/2000/svg';
let instance = 0;

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = String(text);
  return node;
}

function hasValue(value) {
  if (value === null || value === undefined) return false;
  if (Array.isArray(value)) return value.some(hasValue);
  return String(value).trim() !== '';
}

function listOf(value) {
  if (!Array.isArray(value)) return hasValue(value) ? [value] : [];
  return value.filter(hasValue);
}

function safeHref(value, schemes = ['https:']) {
  if (!hasValue(value)) return '';
  try {
    const url = new URL(String(value));
    return schemes.includes(url.protocol) ? url.href : '';
  } catch (e) {
    return '';
  }
}

function chevron() {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 12 12');
  svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(SVG_NS, 'path');
  path.setAttribute('d', 'M2.5 4.5 6 8l3.5-3.5');
  path.setAttribute('fill', 'none');
  path.setAttribute('stroke', 'currentColor');
  path.setAttribute('stroke-width', '1.5');
  path.setAttribute('stroke-linecap', 'round');
  path.setAttribute('stroke-linejoin', 'round');
  svg.append(path);
  return svg;
}

function connected(bridge) {
  return Boolean(bridge && bridge.isConnected);
}

function makeStatus() {
  const status = el('p', 'card-status');
  status.setAttribute('role', 'status');
  status.hidden = true;
  return status;
}

async function send(bridge, prompt, status) {
  if (!connected(bridge)) return;
  status.hidden = true;
  status.textContent = '';
  try {
    const result = await bridge.sendMessage(prompt);
    if (result && result.isError === true) throw new Error('delivery failed');
  } catch (e) {
    status.textContent = 'That message couldn\u2019t be sent. Try again in the chat.';
    status.hidden = false;
  }
}

function renderMessage(title, line) {
  const view = el('article', 'card-view card-empty');
  const head = el('header', 'card-head card-head-plain');
  const titleBox = el('div', 'card-title');
  titleBox.append(el('h2', 'card-name', title));
  titleBox.append(el('p', 'card-desc', line));
  head.append(titleBox);
  view.append(head);
  return view;
}

function renderCard(record, result, bridge) {
  instance += 1;
  const nameId = `card-name-${instance}`;
  const view = el('article', 'card-view');
  const status = makeStatus();

  // Header
  const head = el('header', 'card-head');
  const imageSrc = safeHref(record.image_url);
  if (imageSrc) {
    const face = el('figure', 'card-face');
    const img = el('img');
    img.src = imageSrc;
    img.alt = hasValue(record.name) ? String(record.name) : '';
    img.width = 750;
    img.height = 422;
    img.addEventListener('error', () => img.remove());
    face.append(img);
    head.append(face);
  } else {
    head.classList.add('card-head-plain');
  }

  const titleBox = el('div', 'card-title');
  if (hasValue(record.name)) {
    const name = el('h2', 'card-name', record.name);
    name.id = nameId;
    titleBox.append(name);
    view.setAttribute('aria-labelledby', nameId);
  }
  if (hasValue(record.card_goal)) titleBox.append(el('span', 'badge', record.card_goal));
  if (hasValue(record.description)) titleBox.append(el('p', 'card-desc', record.description));
  head.append(titleBox);

  if (hasValue(record.headline_offer)) {
    const offer = el('p', 'card-offer');
    offer.append(el('span', 'badge badge-highlight', 'Offer'));
    offer.append(el('span', null, record.headline_offer));
    head.append(offer);
  }
  view.append(head);

  // Terms strip
  const terms = [
    ['Annual fee', record.annual_fee],
    ['Purchase rate', record.purchase_rate],
    ['Minimum credit limit', record.minimum_credit_limit],
  ].filter(([, value]) => hasValue(value));
  if (terms.length) {
    const dl = el('dl', `terms terms-count-${terms.length}`);
    terms.forEach(([label, value]) => {
      const term = el('div', 'term');
      term.append(el('dt', null, label), el('dd', null, value));
      dl.append(term);
    });
    view.append(dl);
  }

  // Ledger rail
  const panels = [
    ['Fees and limits', listOf(record.features), ''],
    ['What you get', listOf(record.benefits), 'is-gain'],
    ['Things to consider', listOf(record.considerations), 'is-weigh'],
  ].filter(([, items]) => items.length);
  if (panels.length) {
    const ledger = el('ul', 'ledger');
    ledger.tabIndex = 0;
    ledger.setAttribute('role', 'region');
    const names = panels.map(([label]) => label.toLowerCase()).join(', ');
    ledger.setAttribute('aria-label', `Card details: ${names}. Scroll sideways for more.`);
    panels.forEach(([label, items, tone], index) => {
      const panel = el('li', tone ? `ledger-panel ${tone}` : 'ledger-panel');
      const h3 = el('h3', 'ledger-heading', label);
      if (panels.length > 1) {
        h3.append(' ', el('span', 'ledger-count', `${index + 1} of ${panels.length}`));
      }
      const ul = el('ul', 'ledger-list');
      items.forEach((item) => ul.append(el('li', null, item)));
      panel.append(h3, ul);
      ledger.append(panel);
    });
    view.append(ledger);
  }

  // Actions
  const actions = el('footer', 'card-actions');
  const options = Array.isArray(result.compare_options)
    ? result.compare_options.filter((opt) => opt && hasValue(opt.card_id) && hasValue(opt.name))
    : [];
  if (options.length && hasValue(record.card_id)) {
    const form = el('form', 'compare');
    form.setAttribute('aria-label', hasValue(record.name)
      ? `Compare ${record.name} with another card`
      : 'Compare with another card');
    const pick = el('label', 'compare-pick');
    pick.append(el('span', 'visually-hidden', 'Compare with'));
    const select = el('select');
    select.name = 'compare_with';
    const placeholder = el('option', null, 'Compare with\u2026');
    placeholder.value = '';
    placeholder.selected = true;
    select.append(placeholder);
    options.forEach((opt) => {
      const option = el('option', null, opt.name);
      option.value = String(opt.card_id);
      select.append(option);
    });
    pick.append(select, chevron());
    const compareBtn = el('button', 'card-btn card-btn-secondary', 'Compare');
    compareBtn.type = 'button';
    compareBtn.disabled = true;
    select.addEventListener('change', () => { compareBtn.disabled = select.value === ''; });
    form.addEventListener('submit', (event) => event.preventDefault());
    compareBtn.addEventListener('click', () => {
      const chosen = options.find((opt) => String(opt.card_id) === select.value);
      if (!chosen) return;
      const viewedName = hasValue(record.name) ? record.name : record.card_id;
      send(bridge, `Compare ${viewedName} and ${chosen.name} (${record.card_id}, ${chosen.card_id})`, status);
    });
    form.append(pick, compareBtn);
    actions.append(form);
  }

  const go = el('div', 'card-go');
  const href = safeHref(record.source_url);
  if (href) {
    const link = el('a', 'source-link', 'View on SecurBank');
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener';
    link.addEventListener('click', (event) => {
      if (!connected(bridge)) return;
      event.preventDefault();
      bridge.openLink(href);
    });
    go.append(link);
  }
  const apply = el('button', 'card-btn card-btn-primary', 'Apply for a credit card');
  apply.type = 'button';
  apply.addEventListener('click', () => {
    const prompt = hasValue(record.name)
      ? `Apply for a SecurBank credit card (${record.name})`
      : 'Apply for a SecurBank credit card';
    send(bridge, prompt, status);
  });
  go.append(apply);
  actions.append(go);
  view.append(actions, status);
  return view;
}

function render(block, result, bridge) {
  let view;
  if (!result || typeof result !== 'object' || !Array.isArray(result.records)) {
    view = renderMessage('SecurBank credit card', 'This card couldn\u2019t be loaded. Try asking again in the chat.');
  } else if (!result.records.length || !result.records[0] || typeof result.records[0] !== 'object') {
    view = renderMessage('SecurBank credit card', 'No card matched. Ask in the chat to see SecurBank\u2019s credit cards and pick one.');
  } else {
    view = renderCard(result.records[0], result, bridge);
  }
  block.replaceChildren(view);
}

function applyTheme(block, theme) {
  if (theme === 'light' || theme === 'dark') block.dataset.theme = theme;
}

export default async function decorate(block, bridge) {
  const live = connected(bridge) && !(bridge.hostContext && bridge.hostContext.preview === true);
  if (connected(bridge)) {
    applyTheme(block, bridge.hostContext && bridge.hostContext.theme);
    if (typeof bridge.onContextChange === 'function') {
      bridge.onContextChange((ctx) => applyTheme(block, ctx && ctx.theme));
    }
  }
  if (!live) {
    render(block, PREVIEW_RESULT, bridge);
  } else {
    const view = el('article', 'card-view card-loading');
    view.append(el('div', 'card-face card-skeleton'));
    block.replaceChildren(view);
    let result = null;
    try {
      const toolResult = await bridge.toolResult;
      result = toolResult ? toolResult.structuredContent : null;
    } catch (e) {
      result = null;
    }
    render(block, result, bridge);
  }
  if (connected(bridge) && typeof bridge.autoResize === 'function') bridge.autoResize(block);
}
