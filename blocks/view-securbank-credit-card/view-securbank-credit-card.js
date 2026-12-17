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
      source_url: 'https://www.securbankdemo.com/creditcards/apex-card',
      credit_card_id: 'apex-card',
      category: 'business',
      offer: null,
      annual_fee: '$97',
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
  if (Array.isArray(value)) return value.some(hasValue);
  return String(value).trim() !== '';
}

function listOf(value) {
  if (!Array.isArray(value)) return hasValue(value) ? [value] : [];
  return value.filter(hasValue);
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

function svgIcon(className, paths) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  if (className) svg.setAttribute('class', className);
  svg.setAttribute('viewBox', '0 0 16 16');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '1.5');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');
  paths.forEach((d) => {
    const path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute('d', d);
    svg.append(path);
  });
  return svg;
}

const chevron = () => svgIcon('chevron', ['M4 6l4 4 4-4']);
const externalIcon = () => svgIcon(null, ['M9.5 2.5h4v4M13.5 2.5 7 9M11.5 9.5v3a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1h3']);

function send(bridge, prompt) {
  if (!bridge?.isConnected || typeof bridge.sendMessage !== 'function') return;
  Promise.resolve(bridge.sendMessage(prompt)).catch(() => {});
}

function renderEmpty(article) {
  const head = el('header', 'card-head card-head-empty');
  const heading = el('div', 'card-heading');
  heading.append(el('h1', 'card-name', 'No SecurBank card matched.'));
  head.append(heading);
  article.append(head, el('p', 'empty-state', 'Ask in the chat to see SecurBank\'s credit cards and pick one.'));
}

function renderHeader(record, nameId, bridge) {
  const head = el('header', 'card-head');

  const figure = el('figure', 'card-art');
  const src = safeUrl(record.image_url, ['https:']);
  if (src) {
    const img = el('img');
    img.alt = hasValue(record.name) ? String(record.name) : '';
    img.width = 750;
    img.height = 422;
    img.addEventListener('error', () => img.remove());
    img.src = src;
    figure.append(img);
  }
  head.append(figure);

  const heading = el('div', 'card-heading');
  const titleRow = el('div', 'card-title-row');
  if (hasValue(record.name)) {
    const name = el('h1', 'card-name', record.name);
    name.id = nameId;
    titleRow.append(name);
  }
  if (hasValue(record.category)) titleRow.append(el('span', 'badge', record.category));
  if (titleRow.childElementCount) heading.append(titleRow);

  const href = safeUrl(record.source_url, ['https:']);
  if (href) {
    const link = el('a', 'source-link', 'View on securbankdemo.com');
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.append(externalIcon());
    link.addEventListener('click', (event) => {
      if (!bridge?.isConnected || typeof bridge.openLink !== 'function') return;
      event.preventDefault();
      Promise.resolve(bridge.openLink(href)).catch(() => {});
    });
    heading.append(link);
  }
  head.append(heading);

  if (hasValue(record.description)) head.append(el('p', 'card-description', record.description));
  return head;
}

function renderFigures(record) {
  const figures = [
    ['Annual fee', record.annual_fee],
    ['Purchase rate', record.purchase_rate],
    ['Minimum credit limit', record.minimum_credit_limit],
  ].filter(([, value]) => hasValue(value));
  const hasOffer = hasValue(record.offer);
  if (!figures.length && !hasOffer) return null;

  const dl = el('dl', 'key-figures');
  dl.setAttribute('aria-label', 'Published figures');
  figures.forEach(([label, value]) => {
    const item = el('div', 'figure');
    item.append(el('dt', null, label), el('dd', null, value));
    dl.append(item);
  });
  if (hasOffer) {
    const offer = el('div', 'figure figure-offer');
    offer.append(el('dt', 'badge badge-highlight', 'New-card offer'), el('dd', null, record.offer));
    dl.append(offer);
  }
  return dl;
}

function renderTerms(record, groupName) {
  const groups = [
    ['Fees, rate and limit', listOf(record.features)],
    ['Benefits', listOf(record.benefits)],
    ['Considerations', listOf(record.considerations)],
  ].filter(([, items]) => items.length);
  if (!groups.length) return null;

  const section = el('section', 'terms');
  section.setAttribute('aria-label', 'Card terms');
  groups.forEach(([label, items], index) => {
    const details = el('details', 'term-group');
    details.setAttribute('name', groupName);
    if (index === 0) details.open = true;
    const summary = el('summary');
    const summaryLabel = el('span', 'summary-label', label);
    summaryLabel.append(' ', el('span', 'summary-count', items.length));
    summary.append(summaryLabel, chevron());
    const ul = el('ul');
    items.forEach((item) => ul.append(el('li', null, item)));
    details.append(summary, ul);
    section.append(details);
  });
  return section;
}

function renderActions(record, options, bridge) {
  const footer = el('footer', 'actions');
  const name = hasValue(record.name) ? String(record.name) : '';
  const cardId = hasValue(record.credit_card_id) ? String(record.credit_card_id) : '';

  const choices = (Array.isArray(options) ? options : [])
    .filter((option) => option && hasValue(option.credit_card_id) && hasValue(option.name)
      && String(option.credit_card_id) !== cardId);
  if (choices.length && name && cardId) {
    const form = el('form', 'compare-picker');
    form.setAttribute('aria-label', `Compare ${name} with another card`);
    const select = el('select', 'compare-select');
    select.name = 'compare-with';
    select.required = true;
    select.setAttribute('aria-label', 'Compare with');
    select.append(Object.assign(el('option', null, 'Compare with…'), { value: '' }));
    choices.forEach((option) => {
      const opt = el('option', null, option.name);
      opt.value = String(option.credit_card_id);
      select.append(opt);
    });
    const button = el('button', 'button button-secondary compare-button', 'Compare');
    button.type = 'button';
    button.setAttribute('aria-disabled', 'true');
    select.addEventListener('change', () => {
      button.setAttribute('aria-disabled', select.value ? 'false' : 'true');
    });
    button.addEventListener('click', () => {
      const chosen = choices.find((option) => String(option.credit_card_id) === select.value);
      if (!chosen) return;
      send(bridge, `Compare ${name} and ${chosen.name} (${cardId}, ${chosen.credit_card_id})`);
    });
    form.addEventListener('submit', (event) => event.preventDefault());
    form.append(select, button);
    footer.append(form);
  }

  if (name) {
    const apply = el('button', 'button button-primary apply-button', `Apply for ${name}`);
    apply.type = 'button';
    apply.addEventListener('click', () => {
      send(bridge, cardId ? `Apply for the ${name} (${cardId})` : `Apply for the ${name}`);
    });
    footer.append(apply);
  }
  return footer.childElementCount ? footer : null;
}

function render(block, result, bridge) {
  instanceCount += 1;
  const nameId = `view-securbank-credit-card-name-${instanceCount}`;
  const records = Array.isArray(result?.records) ? result.records.filter((r) => r && typeof r === 'object') : [];
  const article = el('article', 'card-detail');

  if (!records.length) {
    renderEmpty(article);
  } else {
    const record = records[0];
    if (hasValue(record.name)) article.setAttribute('aria-labelledby', nameId);
    [
      renderHeader(record, nameId, bridge),
      renderFigures(record),
      renderTerms(record, `card-terms-${instanceCount}`),
      renderActions(record, result.compare_options, bridge),
    ].filter(Boolean).forEach((part) => article.append(part));
  }
  block.replaceChildren(article);
}

function applyTheme(block, context) {
  const theme = context?.theme;
  if (theme === 'light' || theme === 'dark') block.dataset.theme = theme;
}

export default async function decorate(block, bridge) {
  const live = Boolean(bridge?.isConnected) && bridge.hostContext?.preview !== true;
  let result = PREVIEW_RESULT;
  if (live) {
    try {
      const toolResult = await bridge.toolResult;
      result = toolResult?.structuredContent ?? { records: [] };
    } catch (e) {
      result = { records: [] };
    }
  }

  render(block, result, bridge);

  if (bridge?.isConnected) {
    applyTheme(block, bridge.hostContext);
    if (typeof bridge.onContextChange === 'function') {
      bridge.onContextChange((context) => applyTheme(block, context ?? bridge.hostContext));
    }
    if (typeof bridge.autoResize === 'function') bridge.autoResize(block);
  }
}
