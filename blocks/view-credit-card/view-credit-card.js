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
      price: '$97 annual fee',
      image_url: 'https://www.securbankdemo.com/media_17286a01f0231f613f4df00f087253507b8a8c919.png?width=750&format=png&optimize=medium',
      source_url: 'https://www.securbankdemo.com/creditcards/apex-card?category=business',
      credit_card_id: 'apex-card',
      category: 'business',
      offer: null,
      annual_fee: '$97 annual fee if you spend less than $40,000 a year on eligible purchases; no ongoing annual fee if you spend $40,000 a year or more on eligible purchases (less refunds or reversals.)',
      purchase_rate: '21.99% p.a.',
      minimum_credit_limit: '$8,000',
      benefits: [
        'Save on annual fees: Reduce ongoing card costs with our lowest annual card fee',
        'Complimentary purchase protection insurance: or loss or theft of, or accidental damage to new personal items purchased with your card anywhere in the world, for 90 days from when you get your item',
        'Fraud protection: We proactively detects fraudulent transactions, so you can enjoy 100% peace of mind with all purchases.',
        'Digital wallet payments: Tap and pay with the smartphones and wearables you already own and use everyday.',
      ],
      digital_wallets: [
        'Tap and pay with the smartphones and wearables you already own and use everyday.',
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

const EMPTY_TITLE = 'Card details';
const EMPTY_TEXT = 'No SecurBank card matched. Ask in the chat to see the card list and pick one.';

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = String(text);
  return node;
}

function hasValue(value) {
  if (value === null || value === undefined) return false;
  if (Array.isArray(value)) return value.some((item) => hasValue(item));
  return String(value).trim() !== '';
}

function listOf(value) {
  if (!Array.isArray(value)) return hasValue(value) ? [value] : [];
  return value.filter((item) => hasValue(item));
}

function safeUrl(value, schemes) {
  if (!hasValue(value)) return null;
  try {
    const url = new URL(String(value));
    return schemes.includes(url.protocol) ? url.href : null;
  } catch (e) {
    return null;
  }
}

function connected(bridge) {
  return Boolean(bridge && bridge.isConnected);
}

function send(bridge, prompt, status) {
  if (!connected(bridge)) return;
  const report = (message) => {
    if (status) status.textContent = message;
  };
  report('');
  Promise.resolve(bridge.sendMessage(prompt)).then((result) => {
    if (result && result.isError === true) report('Message not sent. Try again.');
  }).catch(() => report('Message not sent. Try again.'));
}

function renderEmpty() {
  const root = el('article', 'card-detail card-empty');
  const head = el('header', 'empty-head');
  head.append(el('h1', 'card-name', EMPTY_TITLE));
  root.append(head, el('p', 'card-description empty-text', EMPTY_TEXT));
  return root;
}

function renderHeader(record, bridge, uid) {
  const head = el('header', 'card-head');

  const art = el('figure', 'card-art');
  const src = safeUrl(record.image_url, ['https:']);
  if (src) {
    const img = el('img');
    img.alt = hasValue(record.name) ? String(record.name) : '';
    img.width = 750;
    img.height = 469;
    img.loading = 'eager';
    img.addEventListener('error', () => img.remove());
    img.src = src;
    art.append(img);
  }
  head.append(art);

  const heading = el('div', 'card-heading');
  const titleRow = el('div', 'card-title-row');
  if (hasValue(record.name)) {
    const name = el('h1', 'card-name', record.name);
    name.id = `${uid}-name`;
    titleRow.append(name);
  }
  if (hasValue(record.category)) titleRow.append(el('span', 'badge', record.category));
  heading.append(titleRow);

  const href = safeUrl(record.source_url, ['https:']);
  if (href) {
    const link = el('a', 'source-link', 'View card on SecurBank');
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.addEventListener('click', (event) => {
      if (!connected(bridge)) return;
      event.preventDefault();
      bridge.openLink(href);
    });
    heading.append(link);
  }
  head.append(heading);

  if (hasValue(record.description)) head.append(el('p', 'card-description', record.description));
  return head;
}

function termRow(label, className) {
  const row = el('div', `term-row${className ? ` ${className}` : ''}`);
  row.append(el('dt', 'term-label', label));
  const value = el('dd', 'term-value');
  row.append(value);
  return { row, value };
}

function renderTerms(record) {
  const terms = el('dl', 'terms');
  terms.setAttribute('aria-label', 'Published terms');

  if (hasValue(record.offer)) {
    const { row, value } = termRow('', 'term-offer');
    const label = row.querySelector('dt');
    label.append(el('span', 'badge badge-highlight', 'Offer'));
    value.append(el('span', 'term-offer-text', record.offer));
    terms.append(row);
  }

  if (hasValue(record.price) || hasValue(record.annual_fee)) {
    const { row, value } = termRow('Annual fee', 'term-fee');
    if (hasValue(record.price)) value.append(el('span', 'term-figure', record.price));
    if (hasValue(record.annual_fee)) value.append(el('span', 'term-condition', record.annual_fee));
    terms.append(row);
  }

  const halves = [
    ['Purchase rate', record.purchase_rate],
    ['Minimum credit limit', record.minimum_credit_limit],
  ].filter(([, v]) => hasValue(v));
  halves.forEach(([label, v], index) => {
    let cls = '';
    if (halves.length === 2) cls = index === 0 ? 'term-half' : 'term-half term-half-end';
    const { row, value } = termRow(label, cls);
    value.append(el('span', 'term-figure', v));
    terms.append(row);
  });

  const wallets = listOf(record.digital_wallets);
  if (wallets.length) {
    const { row, value } = termRow('Digital wallets');
    const list = el('ul', 'wallet-list');
    wallets.forEach((item) => list.append(el('li', '', item)));
    value.append(list);
    terms.append(row);
  }

  return terms.children.length ? terms : null;
}

function renderDisclosures(record, uid) {
  const sections = [
    ['Things to consider', listOf(record.considerations)],
    ['Benefits', listOf(record.benefits)],
    ['Card features', listOf(record.features)],
  ].filter(([, items]) => items.length);
  if (!sections.length) return null;

  const group = el('div', 'details-group');
  sections.forEach(([title, items], index) => {
    const details = el('details', 'disclosure');
    details.setAttribute('name', `${uid}-details`);
    if (index === 0) details.open = true;
    const summary = el('summary');
    summary.append(document.createTextNode(`${title} `));
    summary.append(el('span', 'summary-count', items.length));
    const chevron = el('span', 'chevron');
    chevron.setAttribute('aria-hidden', 'true');
    summary.append(chevron);

    const panel = el('div', 'disclosure-panel');
    panel.tabIndex = 0;
    panel.setAttribute('role', 'region');
    panel.setAttribute('aria-label', title);
    const list = el('ul', 'disclosure-list');
    items.forEach((item) => list.append(el('li', '', item)));
    panel.append(list);

    details.append(summary, panel);
    group.append(details);
  });
  return group;
}

function renderActions(record, options, bridge, uid) {
  const actions = el('div', 'actions');
  const status = el('p', 'action-status');
  status.setAttribute('role', 'status');
  const name = hasValue(record.name) ? String(record.name) : 'this card';

  const apply = el('button', 'action-button action-primary', 'Apply now');
  apply.type = 'button';
  apply.setAttribute('aria-label', `Apply now for the ${name}`);
  apply.addEventListener('click', () => send(bridge, `Apply for the ${name}`, status));
  actions.append(apply);

  const choices = (Array.isArray(options) ? options : [])
    .filter((option) => option && hasValue(option.credit_card_id) && hasValue(option.name));
  if (choices.length && hasValue(record.credit_card_id)) {
    const compare = el('div', 'compare');
    const selectId = `${uid}-compare`;
    const label = el('label', 'compare-label', `Compare ${name} with`);
    label.htmlFor = selectId;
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
    const button = el('button', 'action-button action-secondary', 'Compare');
    button.type = 'button';
    button.disabled = true;
    select.addEventListener('change', () => {
      button.disabled = select.value === '';
    });
    button.addEventListener('click', () => {
      const chosen = choices.find((option) => String(option.credit_card_id) === select.value);
      if (!chosen) return;
      send(bridge, `Compare ${name} and ${chosen.name} (${record.credit_card_id}, ${chosen.credit_card_id})`, status);
    });
    compare.append(label, select, button);
    actions.append(compare);
  }
  actions.append(status);
  return actions;
}

let blockCount = 0;

function render(block, result, bridge) {
  blockCount += 1;
  const uid = `vcc-${blockCount}`;
  const records = Array.isArray(result?.records) ? result.records : [];
  const record = records.find((item) => item && typeof item === 'object');
  if (!record) {
    block.replaceChildren(renderEmpty());
    return;
  }
  const root = el('article', 'card-detail');
  root.setAttribute('aria-labelledby', `${uid}-name`);
  root.append(renderHeader(record, bridge, uid));
  const terms = renderTerms(record);
  if (terms) root.append(terms);
  const disclosures = renderDisclosures(record, uid);
  if (disclosures) root.append(disclosures);
  root.append(renderActions(record, result?.compare_options, bridge, uid));
  block.replaceChildren(root);
}

// Inline budget: keep the widget within 800px with any one disclosure open.
const HEIGHT_LIMIT = 796;
const FIT_TIERS = [[], ['fit-tight'], ['fit-tight', 'fit-tighter']];

function fitHeight(block) {
  const root = block.querySelector('.card-detail');
  const group = root && root.querySelector('.details-group');
  if (!root || !group) return;
  const details = [...group.querySelectorAll('details')];
  const wasOpen = details.findIndex((item) => item.open);
  const preferred = wasOpen >= 0 ? wasOpen : 0;
  const measure = () => root.getBoundingClientRect().height;
  if (measure() === 0) return;
  const openOnly = (index) => details.forEach((item, i) => { item.open = i === index; });

  let chosen = null;
  FIT_TIERS.some((tier) => {
    FIT_TIERS.flat().forEach((cls) => root.classList.toggle(cls, tier.includes(cls)));
    const heights = details.map((item, i) => {
      openOnly(i);
      return measure();
    });
    if (Math.max(...heights) <= HEIGHT_LIMIT) {
      chosen = preferred;
      return true;
    }
    return false;
  });
  if (chosen === null) {
    // Even the tightest tier is too tall with a panel open: start collapsed.
    openOnly(-1);
    return;
  }
  openOnly(wasOpen === -1 && details.length ? -1 : chosen);
}

function watchFit(block) {
  fitHeight(block);
  if (typeof ResizeObserver === 'undefined') return;
  let { width: lastWidth } = block.getBoundingClientRect();
  const observer = new ResizeObserver(() => {
    const { width } = block.getBoundingClientRect();
    if (width === lastWidth) return;
    lastWidth = width;
    fitHeight(block);
  });
  observer.observe(block);
}

function applyTheme(block, context) {
  const theme = context?.theme;
  if (theme === 'light' || theme === 'dark') block.dataset.theme = theme;
}

export default async function decorate(block, bridge) {
  let result = PREVIEW_RESULT;
  const isConnected = connected(bridge);
  if (isConnected && bridge.hostContext?.preview !== true) {
    const toolResult = await bridge.toolResult;
    const content = toolResult?.structuredContent;
    result = content && typeof content === 'object' ? content : { arguments: {}, records: [] };
  }
  render(block, result, bridge);
  watchFit(block);

  if (isConnected) {
    applyTheme(block, bridge.hostContext);
    bridge.onContextChange((context) => applyTheme(block, context));
    bridge.autoResize(block);
  }
}
