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
      annual_fee: '$97',
      annual_fee_conditions: '$97 annual fee if you spend less than $40,000 a year on eligible purchases; no ongoing annual fee if you spend $40,000 a year or more on eligible purchases (less refunds or reversals.)',
      purchase_rate: '21.99% p.a.',
      headline_offer: null,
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
      apply_url: 'https://www.securbankdemo.com/content/forms/af/securebank/credit-card',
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
const EMPTY_TITLE = 'SecurBank credit card';
const EMPTY_LINE = 'No card matched that identifier. Ask in the chat to browse SecurBank cards.';

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function hasValue(value) {
  if (value === undefined || value === null) return false;
  if (Array.isArray(value)) return value.some(hasValue);
  return String(value).trim() !== '';
}

function listOf(value) {
  if (!Array.isArray(value)) return hasValue(value) ? [value] : [];
  return value.filter(hasValue);
}

function safeHref(value) {
  if (!hasValue(value)) return null;
  try {
    const url = new URL(String(value));
    return url.protocol === 'https:' || url.protocol === 'tel:' ? url.href : null;
  } catch (e) {
    return null;
  }
}

function svgIcon(className, shapes, attrs = {}) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  if (className) svg.setAttribute('class', className);
  svg.setAttribute('viewBox', '0 0 16 16');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '1.6');
  svg.setAttribute('stroke-linecap', 'round');
  if (attrs.join) svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');
  shapes.forEach(([tag, shapeAttrs]) => {
    const shape = document.createElementNS(SVG_NS, tag);
    Object.entries(shapeAttrs).forEach(([k, v]) => shape.setAttribute(k, v));
    svg.append(shape);
  });
  return svg;
}

const chevron = () => svgIcon('chevron', [['path', { d: 'M4 6l4 4 4-4' }]], { join: true });
const ICONS = {
  benefits: () => svgIcon('', [['path', { d: 'M3.5 8.5l3 3 6-7' }]], { join: true }),
  considerations: () => svgIcon('', [['circle', { cx: '8', cy: '8', r: '6' }], ['path', { d: 'M8 5v3.5M8 11v.01' }]]),
  features: () => svgIcon('', [['path', { d: 'M5 8h6' }]]),
};

function connected(bridge) {
  return Boolean(bridge?.isConnected);
}

async function send(bridge, prompt, status) {
  if (!connected(bridge)) return;
  const showFailure = (failed) => {
    if (!status) return;
    status.textContent = failed ? 'The message could not be sent. Try again.' : '';
    status.hidden = !failed;
  };
  try {
    const result = await bridge.sendMessage(prompt);
    showFailure(result?.isError === true);
  } catch (e) {
    showFailure(true);
  }
}

function disclosure(kind, className, label, items) {
  const details = el('details', className);
  details.setAttribute('name', 'card-more');
  const summary = el('summary');
  const labelSpan = el('span', 'summary-label', `${label} `);
  labelSpan.append(el('span', 'summary-count', String(items.length)));
  summary.append(labelSpan, chevron());
  const body = el('div', 'disclosure-body');
  body.tabIndex = 0;
  body.setAttribute('role', 'region');
  body.setAttribute('aria-label', label);
  const list = el('ul', `fact-list fact-list-${kind}`);
  items.forEach((item) => {
    const li = el('li');
    li.append(ICONS[kind](), el('span', '', String(item)));
    list.append(li);
  });
  body.append(list);
  details.append(summary, body);
  return details;
}

function termRow(label, value, note) {
  const row = el('div', 'term-row');
  row.append(el('dt', '', label), el('dd', 'term-value', String(value)));
  if (hasValue(note)) row.append(el('dd', 'term-note', String(note)));
  return row;
}

function renderEmpty(article) {
  const head = el('header', 'card-head card-head-empty');
  const group = el('div', 'card-title-group');
  const title = el('h1', 'card-name', EMPTY_TITLE);
  title.id = 'card-name';
  group.append(title);
  head.append(group);
  article.append(head, el('p', 'empty-state', EMPTY_LINE));
}

function renderCard(article, record, compareOptions, bridge) {
  const name = hasValue(record.name) ? String(record.name) : '';
  const cardId = hasValue(record.credit_card_id) ? String(record.credit_card_id) : '';

  // Header
  const head = el('header', 'card-head');
  const figure = el('figure', 'card-art');
  const imageSrc = safeHref(record.image_url);
  if (imageSrc && imageSrc.startsWith('https:')) {
    const img = el('img');
    img.alt = name;
    img.loading = 'eager';
    img.addEventListener('error', () => img.remove());
    img.src = imageSrc;
    figure.append(img);
  }
  const group = el('div', 'card-title-group');
  if (name) {
    const title = el('h1', 'card-name', name);
    title.id = 'card-name';
    group.append(title);
  }
  const badges = el('div', 'badge-row');
  if (hasValue(record.category)) badges.append(el('span', 'badge', String(record.category)));
  if (hasValue(record.headline_offer)) badges.append(el('span', 'badge badge-highlight', 'Offer'));
  if (badges.childElementCount) group.append(badges);
  if (hasValue(record.description)) group.append(el('p', 'card-description', String(record.description)));
  const sourceHref = safeHref(record.source_url);
  if (sourceHref && sourceHref.startsWith('https:')) {
    const link = el('a', 'source-link', 'View card on SecurBank');
    link.href = sourceHref;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.addEventListener('click', (event) => {
      if (!connected(bridge)) return;
      event.preventDefault();
      bridge.openLink(sourceHref);
    });
    group.append(link);
  }
  head.append(figure, group);
  article.append(head);

  // Term ledger
  const terms = el('dl', 'terms');
  if (hasValue(record.annual_fee)) {
    terms.append(termRow('Annual fee', record.annual_fee, record.annual_fee_conditions));
  } else if (hasValue(record.annual_fee_conditions)) {
    const row = el('div', 'term-row');
    row.append(el('dt', '', 'Annual fee'), el('dd', 'term-note', String(record.annual_fee_conditions)));
    terms.append(row);
  }
  if (hasValue(record.purchase_rate)) terms.append(termRow('Purchase rate', record.purchase_rate));
  if (hasValue(record.credit_limit)) terms.append(termRow('Credit limit', record.credit_limit));
  if (hasValue(record.headline_offer)) terms.append(termRow('Offer', record.headline_offer));
  if (terms.childElementCount) article.append(terms);

  // Disclosures
  const benefits = listOf(record.benefits);
  const considerations = listOf(record.considerations);
  const features = listOf(record.features);
  const more = el('div', 'more');
  if (benefits.length) more.append(disclosure('benefits', 'pair-benefits', 'Benefits', benefits));
  if (considerations.length) {
    more.append(disclosure('considerations', 'pair-considerations', 'Things to consider', considerations));
  }
  if (!benefits.length || !considerations.length) more.classList.add('more-unpaired');
  if (features.length) more.append(disclosure('features', 'features', 'Features', features));
  if (more.childElementCount) article.append(more);

  // Actions
  const actions = el('footer', 'actions');
  const status = el('p', 'delivery-status');
  status.setAttribute('role', 'status');
  status.hidden = true;
  const options = Array.isArray(compareOptions)
    ? compareOptions.filter((o) => o && hasValue(o.name)) : [];
  if (options.length) {
    const compare = el('div', 'compare');
    const label = el('label', '', 'Compare with');
    label.htmlFor = 'compare-with';
    const select = el('select', 'compare-select');
    select.id = 'compare-with';
    select.name = 'compare-with';
    const placeholder = el('option', '', 'Choose a card');
    placeholder.value = '';
    placeholder.selected = true;
    select.append(placeholder);
    options.forEach((option, index) => {
      const opt = el('option', '', String(option.name));
      opt.value = String(index);
      select.append(opt);
    });
    const button = el('button', 'button button-secondary', 'Compare');
    button.type = 'button';
    button.disabled = true;
    select.addEventListener('change', () => { button.disabled = select.value === ''; });
    button.addEventListener('click', () => {
      const option = options[Number(select.value)];
      if (!option) return;
      const field = Object.keys(option).find((k) => k !== 'id' && k !== 'name');
      const ids = [field ? record[field] : null, field ? option[field] : null].filter(hasValue);
      const idText = ids.length ? ` (${ids.join(', ')})` : '';
      send(bridge, `Compare ${name} and ${option.name}${idText}`, status);
    });
    compare.append(label, select, button);
    actions.append(compare);
  }
  const apply = el('button', 'button button-primary', name ? `Apply for ${name}` : 'Apply for this card');
  apply.type = 'button';
  apply.addEventListener('click', () => {
    send(bridge, `Apply for the ${name || 'selected SecurBank card'}${cardId ? ` (${cardId})` : ''}`, status);
  });
  actions.append(apply, status);
  article.append(actions);
}

function render(block, result, bridge) {
  const records = Array.isArray(result?.records) ? result.records : [];
  const article = el('article', 'card-detail');
  article.setAttribute('aria-labelledby', 'card-name');
  const record = records.find((r) => r && typeof r === 'object');
  if (record) renderCard(article, record, result?.compare_options, bridge);
  else renderEmpty(article);
  block.replaceChildren(article);
}

function applyTheme(block, bridge) {
  const theme = bridge?.hostContext?.theme;
  if (theme === 'dark' || theme === 'light') block.dataset.theme = theme;
}

export default async function decorate(block, bridge) {
  let result = PREVIEW_RESULT;
  if (connected(bridge) && bridge.hostContext?.preview !== true) {
    try {
      result = (await bridge.toolResult)?.structuredContent ?? { records: [] };
    } catch (e) {
      result = { records: [] };
    }
  }
  render(block, result, bridge);
  if (connected(bridge)) {
    applyTheme(block, bridge);
    if (typeof bridge.onContextChange === 'function') {
      bridge.onContextChange(() => applyTheme(block, bridge));
    }
    bridge.autoResize(block);
  }
}
