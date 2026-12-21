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
      card_category: 'business',
      offer: null,
      annual_fee: '$97',
      annual_fee_conditions: '$97 annual fee if you spend less than $40,000 a year on eligible purchases; no ongoing annual fee if you spend $40,000 a year or more on eligible purchases (less refunds or reversals.)',
      purchase_interest_rate: '21.99% p.a.',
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

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = String(text);
  return node;
}

function svg(className, size, viewBox, d) {
  const icon = document.createElementNS(SVG_NS, 'svg');
  if (className) icon.setAttribute('class', className);
  icon.setAttribute('width', String(size));
  icon.setAttribute('height', String(size));
  icon.setAttribute('viewBox', viewBox);
  icon.setAttribute('fill', 'none');
  icon.setAttribute('stroke', 'currentColor');
  icon.setAttribute('stroke-width', '1.5');
  icon.setAttribute('stroke-linecap', 'round');
  icon.setAttribute('stroke-linejoin', 'round');
  icon.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(SVG_NS, 'path');
  path.setAttribute('d', d);
  icon.append(path);
  return icon;
}

function hasText(value) {
  return value !== undefined && value !== null && String(value).trim() !== '';
}

function listItems(value) {
  if (Array.isArray(value)) return value.filter(hasText).map(String);
  return hasText(value) ? [String(value)] : [];
}

function safeHref(value, schemes) {
  if (!hasText(value)) return null;
  try {
    const url = new URL(String(value).trim());
    return schemes.includes(url.protocol) ? url.href : null;
  } catch (e) {
    return null;
  }
}

const SEND_FAILED = 'The message could not be sent. Please try again.';

async function sendPrompt(bridge, prompt, status) {
  if (!bridge || !bridge.isConnected) return;
  status.textContent = '';
  try {
    const result = await bridge.sendMessage(prompt);
    if (result && result.isError === true) status.textContent = SEND_FAILED;
  } catch (e) {
    status.textContent = SEND_FAILED;
  }
}

function termRow(label, value) {
  const row = el('div', 'term-row');
  row.append(el('dt', 'term-label', label), el('dd', 'term-value', value));
  return row;
}

function disclosure(label, items) {
  const details = el('details', 'detail');
  details.setAttribute('name', 'card-more');
  const summary = el('summary', null, `${label} `);
  summary.append(
    el('span', 'summary-count', items.length),
    svg('chevron', 16, '0 0 16 16', 'M4 6l4 4 4-4'),
  );
  const list = el('ul', 'detail-list');
  items.forEach((item) => list.append(el('li', null, item)));
  details.append(summary, list);
  return details;
}

function compareFieldOf(options) {
  const first = options.find((option) => option && typeof option === 'object');
  if (!first) return null;
  return Object.keys(first).find((key) => key !== 'id' && key !== 'name') || null;
}

function renderEmpty(root) {
  const article = el('article', 'card-detail card-empty');
  article.append(
    el('h1', 'card-name', 'No card matched that request'),
    el('p', 'empty', 'Try asking for one of the SecurBank cards by name in the chat.'),
  );
  root.append(article);
}

function renderHead(record, bridge) {
  const head = el('header', 'card-head');
  const art = el('figure', 'card-art');
  const imageSrc = safeHref(record.image_url, ['https:']);
  if (imageSrc) {
    const img = el('img');
    img.alt = hasText(record.name) ? String(record.name) : '';
    img.addEventListener('error', () => img.remove(), { once: true });
    img.src = imageSrc;
    art.append(img);
  }
  const ident = el('div', 'card-ident');
  if (hasText(record.name)) ident.append(el('h1', 'card-name', record.name));
  const meta = el('div', 'card-meta');
  if (hasText(record.card_category)) meta.append(el('span', 'badge', record.card_category));
  const href = safeHref(record.source_url, ['https:']);
  if (href) {
    const link = el('a', 'card-link', 'View card page');
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.append(svg(null, 12, '0 0 12 12', 'M4.5 2.5h5v5M9.5 2.5 3 9'));
    link.addEventListener('click', (event) => {
      if (!bridge || !bridge.isConnected) return;
      event.preventDefault();
      bridge.openLink(href);
    });
    meta.append(link);
  }
  if (meta.childElementCount) ident.append(meta);
  if (hasText(record.description)) ident.append(el('p', 'card-description', record.description));
  head.append(art, ident);
  return head;
}

function renderTerms(record) {
  const terms = el('dl', 'terms');
  if (hasText(record.annual_fee) || hasText(record.annual_fee_conditions)) {
    const fee = el('div', 'fee-block');
    if (hasText(record.annual_fee)) fee.append(termRow('Annual fee', record.annual_fee));
    else fee.append(el('dt', 'term-label', 'Annual fee'));
    if (hasText(record.annual_fee_conditions)) {
      fee.append(el('dd', 'fee-condition', record.annual_fee_conditions));
    }
    terms.append(fee);
  }
  const ledger = el('div', 'ledger');
  if (hasText(record.purchase_interest_rate)) {
    ledger.append(termRow('Purchase interest rate', record.purchase_interest_rate));
  }
  if (hasText(record.minimum_credit_limit)) {
    ledger.append(termRow('Minimum credit limit', record.minimum_credit_limit));
  }
  if (ledger.childElementCount) terms.append(ledger);
  return terms;
}

function renderActions(record, options, bridge, status) {
  const actions = el('div', 'actions');
  const field = compareFieldOf(options);
  const viewedValue = field ? record[field] : null;
  const choices = field
    ? options.filter((option) => option && hasText(option.name) && hasText(option[field]))
    : [];
  if (hasText(record.name) && hasText(viewedValue) && choices.length) {
    const form = el('form', 'compare');
    form.setAttribute('aria-label', 'Compare with another card');
    const selectId = `compare-with-${Math.random().toString(36).slice(2, 8)}`;
    const label = el('label', 'compare-label', 'Compare with');
    label.htmlFor = selectId;
    const select = el('select', 'compare-select');
    select.id = selectId;
    select.name = 'compare-with';
    select.required = true;
    const placeholder = el('option', null, 'Compare with…');
    placeholder.value = '';
    placeholder.selected = true;
    placeholder.disabled = true;
    placeholder.hidden = true;
    select.append(placeholder);
    choices.forEach((choice, index) => {
      const option = el('option', null, choice.name);
      option.value = String(index);
      select.append(option);
    });
    const compare = el('button', 'button button-secondary', 'Compare');
    compare.type = 'button';
    compare.disabled = true;
    select.addEventListener('change', () => {
      compare.disabled = select.value === '';
    });
    compare.addEventListener('click', () => {
      const choice = choices[Number(select.value)];
      if (!choice) return;
      sendPrompt(bridge, `Compare ${record.name} and ${choice.name} (${viewedValue}, ${choice[field]})`, status);
    });
    form.addEventListener('submit', (event) => event.preventDefault());
    form.append(label, select, compare);
    actions.append(form);
  }
  if (hasText(record.name)) {
    const apply = el('button', 'button button-primary', 'Apply for this card');
    apply.type = 'button';
    apply.addEventListener('click', () => sendPrompt(bridge, `Apply for the ${record.name}`, status));
    actions.append(apply);
  }
  return actions;
}

function renderCard(root, record, options, bridge) {
  const article = el('article', 'card-detail');
  const status = el('p', 'status');
  status.setAttribute('role', 'status');
  article.append(renderHead(record, bridge));

  if (hasText(record.offer)) {
    const offer = el('p', 'card-offer');
    offer.append(el('span', 'badge badge-highlight', 'Offer'), el('span', null, record.offer));
    article.append(offer);
  }

  const terms = renderTerms(record);
  if (terms.childElementCount) article.append(terms);

  const group = el('div', 'details-group');
  [
    ['Features', record.features],
    ['Benefits', record.benefits],
    ['Things to consider', record.considerations],
  ].forEach(([label, value]) => {
    const items = listItems(value);
    if (items.length) group.append(disclosure(label, items));
  });
  if (group.childElementCount) article.append(group);

  const actions = renderActions(record, options, bridge, status);
  if (actions.childElementCount) article.append(actions);
  article.append(status);
  root.append(article);
}

function render(block, result, bridge) {
  block.textContent = '';
  const data = result && typeof result === 'object' ? result : {};
  const records = Array.isArray(data.records)
    ? data.records.filter((record) => record && typeof record === 'object')
    : [];
  const options = Array.isArray(data.compare_options) ? data.compare_options : [];
  if (!records.length) renderEmpty(block);
  else renderCard(block, records[0], options, bridge);
}

function applyTheme(block, context) {
  const theme = context && context.theme;
  if (theme === 'light' || theme === 'dark') block.dataset.theme = theme;
}

export default async function decorate(block, bridge) {
  const connected = Boolean(bridge && bridge.isConnected);
  const live = connected && bridge.hostContext?.preview !== true;
  if (connected) {
    applyTheme(block, bridge.hostContext);
    bridge.onContextChange((context) => applyTheme(block, context));
  }
  let result = PREVIEW_RESULT;
  if (live) {
    const toolResult = await bridge.toolResult;
    result = toolResult?.structuredContent || { records: [] };
  }
  render(block, result, bridge);
  if (connected) bridge.autoResize(block);
}
