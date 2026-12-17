const PREVIEW_RESULT = {
  arguments: {
    credit_card_id: 'apex-card',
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
      price: null,
      image_url: 'https://www.securbankdemo.com/media_17286a01f0231f613f4df00f087253507b8a8c919.png?width=750&format=png&optimize=medium',
      source_url: 'https://www.securbankdemo.com/creditcards/apex-card?category=business',
      credit_card_id: 'apex-card',
      category: 'business',
      headline_offer: null,
      annual_fee: '$97 annual fee if you spend less than $40,000 a year on eligible purchases; no ongoing annual fee if you spend $40,000 a year or more on eligible purchases (less refunds or reversals.)',
      purchase_rate: '21.99% p.a. interest rate on purchases',
      credit_limit: '$8,000 minimum credit limit',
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
      apply_url: 'https://www.securbankdemo.com/creditcards/apex-card?category=business',
    },
  ],
  compare_options: [
    {
      id: 'credit-cards-2',
      name: 'Travel Vlogger Credit Card',
      credit_card_id: 'frequent-flyer-credit-card',
    },
    {
      id: 'credit-cards-3',
      name: 'Rewards Card',
      credit_card_id: 'rewards-card',
    },
    {
      id: 'credit-cards-4',
      name: 'Low Rate Card',
      credit_card_id: 'low-rate-card',
    },
    {
      id: 'credit-cards-5',
      name: 'Low Fee Card',
      credit_card_id: 'low-fee-card',
    },
    {
      id: 'credit-cards-6',
      name: 'The Ultimate Card',
      credit_card_id: 'the-ultimate-card',
    },
  ],
};

const SVG_NS = 'http://www.w3.org/2000/svg';
let instanceCount = 0;

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = String(text);
  return node;
}

function hasValue(value) {
  if (value === undefined || value === null) return false;
  if (Array.isArray(value)) return value.some((item) => hasValue(item));
  return String(value).trim() !== '';
}

function listValues(value) {
  if (!Array.isArray(value)) return hasValue(value) ? [value] : [];
  return value.filter((item) => hasValue(item));
}

function safeUrl(value, protocols) {
  if (!hasValue(value)) return null;
  try {
    const url = new URL(String(value).trim());
    return protocols.includes(url.protocol) ? url.href : null;
  } catch (e) {
    return null;
  }
}

function chevron(className) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('class', className);
  svg.setAttribute('viewBox', '0 0 16 16');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '1.5');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(SVG_NS, 'path');
  path.setAttribute('d', 'M4 6l4 4 4-4');
  svg.append(path);
  return svg;
}

function connected(bridge) {
  return Boolean(bridge && bridge.isConnected);
}

function send(bridge, prompt) {
  if (!connected(bridge) || !prompt) return;
  Promise.resolve(bridge.sendMessage(prompt)).catch(() => {});
}

function renderState(block, line) {
  const wrap = el('div', 'card-detail card-detail-empty');
  wrap.append(el('h2', 'card-name', 'SecurBank credit card'));
  wrap.append(el('p', 'card-description', line));
  block.replaceChildren(wrap);
}

function buildTerms(record) {
  const rows = [
    ['Annual fee', record.annual_fee, true],
    ['Purchase rate', record.purchase_rate, false],
    ['Credit limit', record.credit_limit, false],
  ].filter(([, value]) => hasValue(value));
  if (!rows.length) return null;
  const halves = rows.filter(([, , wide]) => !wide).length;
  const dl = el('dl', 'key-terms');
  rows.forEach(([label, value, wide], index) => {
    const term = el('div', 'term');
    if (wide) term.classList.add('term-wide');
    else if (halves === 1) term.classList.add('term-wide');
    else if (index > 0 && !rows[index - 1][2]) term.classList.add('term-right');
    if (index < rows.length - 1 && (wide || halves === 1)) term.classList.add('term-ruled');
    term.append(el('dt', '', label), el('dd', '', value));
    dl.append(term);
  });
  return dl;
}

// Cap an opened panel so the whole widget stays within the inline height budget.
const HEIGHT_BUDGET = 800;
const PANEL_MAX = 132;
const PANEL_MIN = 60;

function fitPanel(details) {
  const panel = details.querySelector('.panel');
  const article = details.closest('.card-detail');
  if (!panel || !article) return;
  panel.style.removeProperty('--panel-max');
  const rest = article.getBoundingClientRect().height - panel.getBoundingClientRect().height;
  const room = Math.floor(HEIGHT_BUDGET - rest - 2);
  const cap = Math.max(PANEL_MIN, Math.min(PANEL_MAX, room));
  if (cap < PANEL_MAX) panel.style.setProperty('--panel-max', `${cap}px`);
}

function buildDisclosures(record, groupName) {
  const groups = [
    ['Benefits', listValues(record.benefits)],
    ['Things to consider', listValues(record.considerations)],
    ['Card features', listValues(record.features)],
  ].filter(([, items]) => items.length);
  if (!groups.length) return null;
  const more = el('div', 'more');
  groups.forEach(([label, items]) => {
    const details = el('details', 'disclosure');
    details.setAttribute('name', groupName);
    const summary = el('summary', 'disclosure-summary');
    const title = el('span', '', `${label} `);
    title.append(el('span', 'count', `(${items.length})`));
    summary.append(title, chevron('chevron'));
    const panel = el('ul', 'panel');
    panel.tabIndex = 0;
    items.forEach((item) => panel.append(el('li', '', item)));
    details.append(summary, panel);
    details.addEventListener('toggle', () => {
      if (!details.open) return;
      more.querySelectorAll('details[open]').forEach((other) => {
        if (other !== details) other.removeAttribute('open');
      });
      fitPanel(details);
    });
    more.append(details);
  });
  return more;
}

function buildCompare(record, options, bridge, uid, name) {
  const choices = (Array.isArray(options) ? options : [])
    .filter((option) => option && hasValue(option.name) && hasValue(option.credit_card_id));
  if (!choices.length || !hasValue(record.credit_card_id)) return null;
  const row = el('div', 'compare-row');
  const selectId = `${uid}-compare`;
  const label = el('label', 'visually-hidden', 'Compare with');
  label.htmlFor = selectId;
  const field = el('div', 'compare-field');
  const select = el('select', 'compare-select');
  select.id = selectId;
  const placeholder = el('option', '', 'Compare with…');
  placeholder.value = '';
  placeholder.selected = true;
  select.append(placeholder);
  choices.forEach((option) => {
    const opt = el('option', '', option.name);
    opt.value = String(option.credit_card_id);
    select.append(opt);
  });
  field.append(select, chevron('select-chevron'));
  const compare = el('button', 'action-button action-secondary', 'Compare');
  compare.type = 'button';
  compare.disabled = true;
  select.addEventListener('change', () => {
    compare.disabled = !select.value;
  });
  compare.addEventListener('click', () => {
    const chosen = choices.find((option) => String(option.credit_card_id) === select.value);
    if (!chosen) return;
    const viewed = name || String(record.credit_card_id);
    send(bridge, `Compare ${viewed} and ${chosen.name} (${record.credit_card_id}, ${chosen.credit_card_id})`);
  });
  row.append(label, field, compare);
  return row;
}

function buildActions(record, options, bridge, uid) {
  const actions = el('div', 'actions');
  const name = hasValue(record.name) ? String(record.name) : '';
  const apply = el('button', 'action-button action-primary', name ? `Apply for ${name}` : 'Apply for this card');
  apply.type = 'button';
  apply.addEventListener('click', () => {
    send(bridge, name ? `Apply for the ${name}` : 'Apply for this SecurBank credit card');
  });
  actions.append(apply);
  const compare = buildCompare(record, options, bridge, uid, name);
  if (compare) actions.append(compare);
  return actions;
}

function buildHead(record, bridge, nameId) {
  const head = el('div', 'card-head');
  const art = el('div', 'card-art');
  const src = safeUrl(record.image_url, ['https:']);
  if (src) {
    const img = el('img');
    img.src = src;
    img.alt = hasValue(record.name) ? String(record.name) : '';
    img.width = 750;
    img.height = 473;
    img.addEventListener('error', () => img.remove());
    art.append(img);
  }
  const id = el('div', 'card-id');
  if (hasValue(record.category)) id.append(el('span', 'badge', record.category));
  const title = el('h2', 'card-name', hasValue(record.name) ? record.name : '');
  title.id = nameId;
  id.append(title);
  const href = safeUrl(record.source_url, ['https:']);
  if (href) {
    const link = el('a', 'source-link', 'View card page');
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.addEventListener('click', (event) => {
      if (!connected(bridge)) return;
      event.preventDefault();
      Promise.resolve(bridge.openLink(href)).catch(() => {});
    });
    id.append(link);
  }
  head.append(art, id);
  return head;
}

function renderCard(block, result, bridge, uid) {
  const record = result.records[0];
  const article = el('article', 'card-detail');
  const nameId = `${uid}-name`;
  article.setAttribute('aria-labelledby', nameId);
  article.append(buildHead(record, bridge, nameId));

  if (hasValue(record.description)) article.append(el('p', 'card-description', record.description));

  if (hasValue(record.headline_offer)) {
    article.classList.add('has-offer');
    const offer = el('div', 'offer');
    offer.append(el('span', 'badge badge-highlight', 'Offer'), el('p', 'offer-text', record.headline_offer));
    article.append(offer);
  }

  const terms = buildTerms(record);
  if (terms) article.append(terms);
  const more = buildDisclosures(record, `${uid}-detail`);
  if (more) article.append(more);
  article.append(buildActions(record, result.compare_options, bridge, uid));
  block.replaceChildren(article);
  window.addEventListener('resize', () => {
    article.querySelectorAll('details[open]').forEach((details) => fitPanel(details));
  });
}

function render(block, result, bridge, uid) {
  const records = result && Array.isArray(result.records)
    ? result.records.filter((record) => record && typeof record === 'object')
    : [];
  if (!records.length) {
    renderState(block, 'No card matched that ID. Ask in the chat to find a SecurBank card.');
    return;
  }
  renderCard(block, { ...result, records }, bridge, uid);
}

function applyTheme(block, context) {
  const theme = context && context.theme;
  if (theme === 'light' || theme === 'dark') block.dataset.theme = theme;
}

export default async function decorate(block, bridge) {
  instanceCount += 1;
  const uid = `view-securbank-credit-card-${instanceCount}`;
  const isConnected = connected(bridge);
  const live = isConnected && bridge.hostContext?.preview !== true;
  if (isConnected) {
    applyTheme(block, bridge.hostContext);
    bridge.onContextChange((context) => applyTheme(block, context));
  }
  let result = PREVIEW_RESULT;
  if (live) {
    renderState(block, 'Loading card…');
    try {
      result = (await bridge.toolResult)?.structuredContent;
    } catch (e) {
      result = null;
    }
  }
  render(block, result, bridge, uid);
  if (isConnected) bridge.autoResize(block);
}
