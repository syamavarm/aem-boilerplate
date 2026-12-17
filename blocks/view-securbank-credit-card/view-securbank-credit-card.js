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
      price: null,
      image_url: 'https://www.securbankdemo.com/media_17286a01f0231f613f4df00f087253507b8a8c919.png?width=750&format=png&optimize=medium',
      source_url: 'https://www.securbankdemo.com/creditcards/apex-card?category=business',
      card_id: 'apex-card',
      category: 'business',
      annual_fee: '$97 annual fee if you spend less than $40,000 a year on eligible purchases',
      purchase_apr: '21.99% p.a. interest rate on purchases',
      cash_advance_apr: null,
      balance_transfer_apr: null,
      interest_free_days: null,
      credit_limit: '$8,000 minimum credit limit',
      fees: [
        '$97 annual fee if you spend less than $40,000 a year on eligible purchases',
      ],
      rewards_summary: 'Earn premium rewards tailored for the driven professional on the move.',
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
      eligibility: null,
      apply_url: 'https://www.securbankdemo.com/creditcards/apex-card?category=business',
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
let instanceCount = 0;

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function svgIcon(className, size, strokeWidth, shapes, round = true) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  if (className) svg.setAttribute('class', className);
  svg.setAttribute('width', String(size));
  svg.setAttribute('height', String(size));
  svg.setAttribute('viewBox', `0 0 ${size} ${size}`);
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', String(strokeWidth));
  svg.setAttribute('stroke-linecap', 'round');
  if (round) svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');
  shapes.forEach(([tag, attrs]) => {
    const shape = document.createElementNS(SVG_NS, tag);
    Object.entries(attrs).forEach(([k, v]) => shape.setAttribute(k, v));
    svg.append(shape);
  });
  return svg;
}

const ICONS = {
  external: () => svgIcon('', 12, 1.4, [['path', { d: 'M4.5 2.5h5v5M9.5 2.5l-7 7' }]]),
  chevron: () => svgIcon('disclosure-chevron', 16, 1.6, [['path', { d: 'M4 6l4 4 4-4' }]]),
  condition: () => svgIcon('condition-mark', 16, 1.4, [
    ['circle', { cx: '8', cy: '8', r: '6' }],
    ['path', { d: 'M8 7.25v3.5M8 5.2v.01' }],
  ], false),
  benefit: () => svgIcon('benefit-mark', 16, 1.6, [['path', { d: 'M3.5 8.5l3 3 6-7' }]]),
  consider: () => svgIcon('consider-mark', 16, 1.6, [['path', { d: 'M4 8h8' }]], false),
};

function hasText(value) {
  return typeof value === 'string' && value.trim() !== '';
}

function textList(value) {
  if (!Array.isArray(value)) return [];
  return value.filter(hasText);
}

function safeHttps(url) {
  if (!hasText(url)) return null;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' ? parsed.href : null;
  } catch (e) {
    return null;
  }
}

function conditionsOf(record) {
  const shown = [record.annual_fee, record.purchase_apr, record.credit_limit].filter(hasText);
  const fees = textList(record.fees);
  const out = [];
  textList(record.features).forEach((item) => {
    if (!shown.includes(item) && !fees.includes(item) && !out.includes(item)) out.push(item);
  });
  fees.forEach((item) => {
    if (item !== record.annual_fee && !out.includes(item)) out.push(item);
  });
  return out;
}

const INLINE_MAX_HEIGHT = 800;
const MIN_PANEL_HEIGHT = 96;

// Keep the inline widget within the host's 800px budget when a panel opens:
// the open list scrolls internally instead of growing the widget.
function fitPanel(block, details) {
  if (!details.open) return;
  const list = details.querySelector('.disclosure-list');
  if (!list) return;
  list.style.maxHeight = '';
  const overshoot = Math.ceil(block.getBoundingClientRect().height) - INLINE_MAX_HEIGHT;
  if (overshoot > 0) {
    const fitted = Math.max(MIN_PANEL_HEIGHT, list.clientHeight - overshoot);
    list.style.maxHeight = `${fitted}px`;
  }
}

function makeDisclosure(title, items, noun, icon, groupName, extraClass) {
  const details = el('details', extraClass ? `disclosure ${extraClass}` : 'disclosure');
  details.setAttribute('name', groupName);
  const summary = el('summary', 'disclosure-summary');
  summary.append(el('span', 'disclosure-title', title));
  const count = el('span', 'disclosure-count', String(items.length));
  count.append(el('span', 'sr-only', ` ${noun}`));
  summary.append(count, ICONS.chevron());
  const list = el('ul', 'disclosure-list');
  items.forEach((item) => {
    const li = el('li');
    li.append(icon(), el('span', '', item));
    list.append(li);
  });
  details.append(summary, list);
  return details;
}

function renderMessage(article, title, line) {
  const head = el('header', 'card-head card-head-empty');
  const id = el('div', 'card-id');
  id.append(el('h2', 'card-name', title));
  head.append(id);
  article.append(head, el('p', 'card-lead', line));
}

function render(block, bridge, result, uid) {
  const article = el('article', 'card-detail');
  const records = Array.isArray(result?.records) ? result.records : null;
  const record = records && records.length ? records[0] : null;

  if (!records) {
    renderMessage(article, 'SecurBank card', 'This card couldn\u2019t be loaded. Try asking again in the chat.');
    block.replaceChildren(article);
    return;
  }
  if (!record || typeof record !== 'object') {
    renderMessage(article, 'SecurBank card', 'No SecurBank card matched that ID. Ask in the chat to see the card list.');
    block.replaceChildren(article);
    return;
  }

  const nameId = `card-name-${uid}`;
  const name = hasText(record.name) ? record.name : '';
  article.setAttribute('aria-labelledby', nameId);

  // Header
  const head = el('header', 'card-head');
  const figure = el('figure', 'card-image');
  const imageUrl = safeHttps(record.image_url);
  if (imageUrl) {
    const img = el('img');
    img.alt = name;
    img.width = 160;
    img.height = 90;
    img.addEventListener('error', () => img.remove());
    img.src = imageUrl;
    figure.append(img);
  }
  const idBox = el('div', 'card-id');
  const title = el('h2', 'card-name', name);
  title.id = nameId;
  idBox.append(title);
  const meta = el('div', 'card-meta');
  if (hasText(record.category)) meta.append(el('span', 'badge', record.category));
  const sourceUrl = safeHttps(record.source_url);
  if (sourceUrl) {
    const link = el('a', 'source-link', 'SecurBank page');
    link.href = sourceUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.append(ICONS.external());
    link.addEventListener('click', (event) => {
      if (bridge?.isConnected) {
        event.preventDefault();
        bridge.openLink(sourceUrl);
      }
    });
    meta.append(link);
  }
  if (meta.childElementCount) idBox.append(meta);
  head.append(figure, idBox);
  article.append(head);

  if (hasText(record.description)) article.append(el('p', 'card-lead', record.description));

  // Terms
  const rows = [
    ['Annual fee', record.annual_fee],
    ['Purchase rate', record.purchase_apr],
    ['Credit limit', record.credit_limit],
  ];
  const reward = hasText(record.rewards_summary) && record.rewards_summary !== record.description
    ? record.rewards_summary : null;
  if (reward) rows.push(['Rewards', reward, 'term-row-reward']);
  const visibleRows = rows.filter(([, value]) => hasText(value));
  if (visibleRows.length) {
    const termsId = `terms-title-${uid}`;
    const section = el('section', 'terms');
    section.setAttribute('aria-labelledby', termsId);
    const heading = el('h3', 'group-title', 'What are the terms?');
    heading.id = termsId;
    const dl = el('dl', 'term-sheet');
    visibleRows.forEach(([label, value, extra]) => {
      const row = el('div', extra ? `term-row ${extra}` : 'term-row');
      row.append(el('dt', 'term-label', label), el('dd', 'term-value', value));
      dl.append(row);
    });
    section.append(heading, dl);
    article.append(section);
  }

  // Disclosures
  const groupName = `card-more-${uid}`;
  const disclosures = el('div', 'disclosures');
  const conditions = conditionsOf(record);
  const benefits = textList(record.benefits);
  const considerations = textList(record.considerations);
  if (reward) {
    // Below 600px the reward offer moves into a collapsed disclosure to keep the 800px budget.
    disclosures.append(makeDisclosure('What\u2019s the reward offer?', [reward], 'offer', ICONS.benefit, groupName, 'disclosure-reward'));
  }
  if (conditions.length) {
    disclosures.append(makeDisclosure('What conditions apply?', conditions, conditions.length === 1 ? 'condition' : 'conditions', ICONS.condition, groupName));
  }
  if (benefits.length) {
    disclosures.append(makeDisclosure('What do I get?', benefits, benefits.length === 1 ? 'benefit' : 'benefits', ICONS.benefit, groupName));
  }
  if (considerations.length) {
    disclosures.append(makeDisclosure('What should I consider?', considerations, considerations.length === 1 ? 'consideration' : 'considerations', ICONS.consider, groupName));
  }
  if (disclosures.childElementCount) {
    disclosures.querySelectorAll('details').forEach((details) => {
      details.addEventListener('toggle', () => fitPanel(block, details));
    });
    article.append(disclosures);
  }

  // Actions
  const footer = el('footer', 'card-actions');
  const options = (Array.isArray(result.compare_options) ? result.compare_options : [])
    .filter((o) => o && hasText(o.name) && hasText(o.card_id));
  if (options.length && hasText(record.card_id)) {
    const picker = el('div', 'compare-picker');
    const selectId = `compare-with-${uid}`;
    const label = el('label', 'compare-label sr-only', 'Compare with');
    label.htmlFor = selectId;
    const select = el('select', 'compare-select');
    select.id = selectId;
    select.name = 'compare-with';
    const placeholder = el('option', '', 'Compare with\u2026');
    placeholder.value = '';
    placeholder.selected = true;
    select.append(placeholder);
    options.forEach((o) => {
      const opt = el('option', '', o.name);
      opt.value = o.card_id;
      select.append(opt);
    });
    const compare = el('button', 'button button-secondary', 'Compare');
    compare.type = 'button';
    compare.disabled = true;
    select.addEventListener('change', () => {
      compare.disabled = select.value === '';
    });
    compare.addEventListener('click', () => {
      const chosen = options.find((o) => o.card_id === select.value);
      if (!chosen || !bridge?.isConnected) return;
      bridge.sendMessage(`Compare ${name} and ${chosen.name} (${record.card_id}, ${chosen.card_id})`);
    });
    picker.append(label, select, compare);
    footer.append(picker);
  }
  if (name) {
    const apply = el('button', 'button button-primary', `Apply for ${name}`);
    apply.type = 'button';
    apply.addEventListener('click', () => {
      if (!bridge?.isConnected) return;
      const idPart = hasText(record.card_id) ? ` (${record.card_id})` : '';
      bridge.sendMessage(`Apply for the ${name}${idPart}`);
    });
    footer.append(apply);
  }
  if (footer.childElementCount) article.append(footer);

  block.replaceChildren(article);
}

function applyTheme(block, theme) {
  if (theme === 'light' || theme === 'dark') block.dataset.theme = theme;
}

export default async function decorate(block, bridge) {
  instanceCount += 1;
  const uid = instanceCount;
  const live = Boolean(bridge?.isConnected) && bridge.hostContext?.preview !== true;

  let result = PREVIEW_RESULT;
  if (live) {
    try {
      const toolResult = await bridge.toolResult;
      result = toolResult?.isError ? null : (toolResult?.structuredContent ?? null);
    } catch (e) {
      result = null;
    }
  }

  render(block, bridge, result, uid);

  if (bridge?.isConnected) {
    applyTheme(block, bridge.hostContext?.theme);
    bridge.onContextChange((ctx) => applyTheme(block, ctx?.theme ?? bridge.hostContext?.theme));
    bridge.autoResize(block);
  }
}
