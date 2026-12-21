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
        '$8,000 minimum credit limit',
        'No ongoing annual fee if you spend $40,000 a year or more on eligible purchases',
      ],
      price: null,
      image_url: 'https://www.securbankdemo.com/media_17286a01f0231f613f4df00f087253507b8a8c919.png?width=750&format=png&optimize=medium',
      source_url: 'https://www.securbankdemo.com/creditcards/apex-card?category=business',
      card_id: 'apex-card',
      category: 'business',
      annual_fee: '$97 annual fee',
      annual_fee_conditions: [
        '$97 annual fee if you spend less than $40,000 a year on eligible purchases',
        'No ongoing annual fee if you spend $40,000 a year or more on eligible purchases (less refunds or reversals.)',
      ],
      interest_rate: '21.99% p.a. interest rate on purchases',
      credit_limit: '$8,000 minimum credit limit and you expect you will be able to repay all or most of the closing balance each month',
      rewards_summary: 'Earn premium rewards tailored for the driven professional on the move.',
      benefits: [
        'Save on annual fees: Reduce ongoing card costs with our lowest annual card fee',
        'Complimentary purchase protection insurance: or loss or theft of, or accidental damage to new personal items purchased with your card anywhere in the world, for 90 days from when you get your item',
        'Fraud protection: We proactively detects fraudulent transactions, so you can enjoy 100% peace of mind with all purchases.',
        'Digital wallet payments: Tap and pay with the smartphones and wearables you already own and use everyday.',
      ],
      offers: [],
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
    {
      id: 'credit-cards-7',
      name: 'Titanium',
      card_id: 'Titanium',
    },
    {
      id: 'credit-cards-8',
      name: 'Gold',
      card_id: 'Gold',
    },
    {
      id: 'credit-cards-9',
      name: 'Emerald',
      card_id: 'Emerald',
    },
    {
      id: 'credit-cards-10',
      name: 'Obsidian',
      card_id: 'Obsidian',
    },
  ],
};

const SVG_NS = 'http://www.w3.org/2000/svg';
const COMPARE_FIELD = 'card_id';

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = String(text);
  return node;
}

function hasText(value) {
  return typeof value === 'string' ? value.trim() !== '' : value !== undefined && value !== null;
}

function textList(value) {
  if (!Array.isArray(value)) return hasText(value) ? [String(value)] : [];
  return value.filter(hasText).map(String);
}

function safeUrl(value, schemes) {
  if (!hasText(value)) return null;
  try {
    const url = new URL(String(value));
    return schemes.includes(url.protocol) ? url.href : null;
  } catch (e) {
    return null;
  }
}

function svgIcon(className, pathD, strokeWidth) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  if (className) svg.setAttribute('class', className);
  svg.setAttribute('width', '12');
  svg.setAttribute('height', '12');
  svg.setAttribute('viewBox', '0 0 12 12');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(SVG_NS, 'path');
  path.setAttribute('d', pathD);
  path.setAttribute('stroke', 'currentColor');
  path.setAttribute('stroke-width', strokeWidth);
  path.setAttribute('stroke-linecap', 'round');
  path.setAttribute('stroke-linejoin', 'round');
  svg.append(path);
  return svg;
}

function bulletList(items) {
  const ul = el('ul', 'term-list');
  items.forEach((item) => ul.append(el('li', null, item)));
  return ul;
}

function termRow(label, content) {
  const row = el('div', 'term-row');
  const dd = el('dd', 'term-value');
  if (typeof content === 'string') dd.textContent = content;
  else dd.append(...content);
  row.append(el('dt', 'term-label', label), dd);
  return row;
}

function send(bridge, prompt) {
  if (!bridge?.isConnected) return;
  Promise.resolve(bridge.sendMessage(prompt)).catch(() => {});
}

function renderHeader(record, bridge) {
  const head = el('header', 'card-head');
  const imageUrl = safeUrl(record.image_url, ['https:']);
  if (imageUrl) {
    const figure = el('figure', 'card-art');
    const img = el('img');
    img.src = imageUrl;
    img.alt = hasText(record.name) ? String(record.name) : '';
    img.width = 144;
    img.height = 90;
    img.addEventListener('error', () => figure.remove());
    figure.append(img);
    head.append(figure);
  }

  const identity = el('div', 'card-identity');
  const titleRow = el('div', 'card-title-row');
  if (hasText(record.name)) {
    const title = el('h1', 'card-name', record.name);
    title.id = 'card-name';
    titleRow.append(title);
  }
  if (hasText(record.category)) titleRow.append(el('span', 'badge', record.category));
  if (titleRow.childElementCount) identity.append(titleRow);
  if (hasText(record.description)) identity.append(el('p', 'card-description', record.description));

  const sourceUrl = safeUrl(record.source_url, ['https:']);
  if (sourceUrl) {
    const link = el('a', 'source-link', 'Card page on SecurBank');
    link.href = sourceUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.append(
      svgIcon(null, 'M4.5 2.5h5v5M9.5 2.5 3 9', '1.4'),
      el('span', 'visually-hidden', ' (opens in a new tab)'),
    );
    link.addEventListener('click', (event) => {
      if (!bridge?.isConnected) return;
      event.preventDefault();
      Promise.resolve(bridge.openLink(sourceUrl)).catch(() => {});
    });
    identity.append(link);
  }
  head.append(identity);
  return head;
}

function renderTerms(record) {
  const dl = el('dl', 'terms');
  const fee = hasText(record.annual_fee) ? String(record.annual_fee) : null;
  const conditions = textList(record.annual_fee_conditions);
  if (fee || conditions.length) {
    const parts = [];
    if (fee) parts.push(el('span', 'term-lead', fee));
    if (conditions.length) parts.push(bulletList(conditions));
    dl.append(termRow('Annual fee', parts));
  }
  if (hasText(record.interest_rate)) dl.append(termRow('Purchase rate', String(record.interest_rate)));
  if (hasText(record.credit_limit)) dl.append(termRow('Credit limit', String(record.credit_limit)));
  const rewards = hasText(record.rewards_summary) ? String(record.rewards_summary) : null;
  const description = hasText(record.description) ? String(record.description).trim() : '';
  if (rewards && rewards.trim() !== description) dl.append(termRow('Rewards', rewards));
  const offers = textList(record.offers);
  if (offers.length) {
    const offerList = el('ul', 'term-list offer-list');
    offers.forEach((offer) => {
      const li = el('li', 'offer-item');
      li.append(el('span', 'badge badge-highlight', 'Offer'), el('span', 'offer-text', offer));
      offerList.append(li);
    });
    dl.append(termRow('New card offer', [offerList]));
  }
  return dl.childElementCount ? dl : null;
}

function weighItem(label, items) {
  const details = el('details', 'weigh-item');
  details.setAttribute('name', 'weigh');
  const summary = el('summary');
  const name = el('span', 'weigh-name', label);
  name.append(' ', el('span', 'weigh-count', items.length));
  summary.append(name, svgIcon('chevron', 'm3 4.5 3 3 3-3', '1.5'));
  const panel = el('div', 'weigh-panel');
  panel.append(bulletList(items));
  details.append(summary, panel);
  return details;
}

function renderWeigh(record) {
  const benefits = textList(record.benefits);
  const considerations = textList(record.considerations);
  if (!benefits.length && !considerations.length) return null;
  const section = el('section', 'weigh');
  section.setAttribute('aria-label', 'Benefits and things to consider');
  if (benefits.length) section.append(weighItem('Benefits', benefits));
  if (considerations.length) section.append(weighItem('Things to consider', considerations));
  if (section.childElementCount === 1) section.classList.add('weigh-single');
  return section;
}

function renderActions(record, options, bridge) {
  const actions = el('div', 'actions');
  const viewedId = hasText(record[COMPARE_FIELD]) ? String(record[COMPARE_FIELD]) : null;
  const choices = (Array.isArray(options) ? options : [])
    .filter((option) => option && hasText(option[COMPARE_FIELD]) && hasText(option.name));

  if (viewedId && choices.length) {
    const compare = el('div', 'compare');
    const label = el('label', 'visually-hidden', hasText(record.name) ? `Compare ${record.name} with` : 'Compare with');
    label.htmlFor = 'compare-with';
    const select = el('select', 'compare-select');
    select.id = 'compare-with';
    select.name = 'compare-with';
    const placeholder = el('option', null, 'Compare with…');
    placeholder.value = '';
    placeholder.selected = true;
    select.append(placeholder);
    choices.forEach((option) => {
      const opt = el('option', null, option.name);
      opt.value = String(option[COMPARE_FIELD]);
      select.append(opt);
    });
    const button = el('button', 'action-button action-secondary', 'Compare');
    button.type = 'button';
    button.disabled = true;
    button.setAttribute('aria-disabled', 'true');
    select.addEventListener('change', () => {
      button.disabled = !select.value;
      button.setAttribute('aria-disabled', String(!select.value));
    });
    button.addEventListener('click', () => {
      const chosen = choices.find((option) => String(option[COMPARE_FIELD]) === select.value);
      if (!chosen) return;
      const viewedName = hasText(record.name) ? String(record.name) : viewedId;
      send(bridge, `Compare ${viewedName} and ${chosen.name} (${viewedId}, ${chosen[COMPARE_FIELD]})`);
    });
    compare.append(label, select, button);
    actions.append(compare);
  }

  const apply = el('button', 'action-button action-primary', 'Apply for a credit card');
  apply.type = 'button';
  apply.addEventListener('click', () => {
    const name = hasText(record.name) ? ` ${record.name}` : ' credit card';
    send(bridge, `Open the SecurBank application form to apply for the${name}`);
  });
  actions.append(apply);
  return actions;
}

function renderMessage(title, line) {
  const root = el('div', 'card-detail card-state');
  const head = el('header', 'card-head');
  const identity = el('div', 'card-identity');
  identity.append(el('h1', 'card-name', title), el('p', 'card-description', line));
  head.append(identity);
  root.append(head);
  return root;
}

function renderLoading() {
  const root = el('div', 'card-detail card-loading');
  root.setAttribute('aria-busy', 'true');
  root.append(el('span', 'visually-hidden', 'Loading card details'));
  const head = el('div', 'card-head');
  const identity = el('div', 'card-identity skeleton-stack');
  identity.append(el('span', 'skeleton skeleton-title'), el('span', 'skeleton skeleton-line'));
  head.append(el('span', 'skeleton skeleton-art'), identity);
  const terms = el('div', 'terms');
  for (let i = 0; i < 3; i += 1) {
    const row = el('div', 'term-row');
    row.append(el('span', 'skeleton skeleton-line'), el('span', 'skeleton skeleton-line'));
    terms.append(row);
  }
  root.append(head, terms);
  return root;
}

function renderResult(result, bridge) {
  const records = Array.isArray(result?.records) ? result.records : [];
  const record = records.find((item) => item && typeof item === 'object');
  if (!record) {
    return renderMessage('No card found', 'Nothing matched that card. Ask in the chat to browse SecurBank credit cards.');
  }
  const root = el('div', 'card-detail');
  if (hasText(record.name)) root.setAttribute('aria-labelledby', 'card-name');
  root.append(renderHeader(record, bridge));
  const body = el('div', 'detail-body');
  const terms = renderTerms(record);
  const weigh = renderWeigh(record);
  if (terms) body.append(terms);
  if (weigh) body.append(weigh);
  if (body.childElementCount) root.append(body);
  root.append(renderActions(record, result?.compare_options, bridge));
  return root;
}

function applyTheme(block, theme) {
  if (theme === 'light' || theme === 'dark') block.dataset.theme = theme;
}

export default async function decorate(block, bridge) {
  const connected = Boolean(bridge?.isConnected);
  const live = connected && bridge.hostContext?.preview !== true;

  if (connected) {
    applyTheme(block, bridge.hostContext?.theme);
    bridge.onContextChange?.((context) => {
      applyTheme(block, context?.theme ?? bridge.hostContext?.theme);
    });
  }

  let view;
  if (live) {
    block.replaceChildren(renderLoading());
    try {
      const toolResult = await bridge.toolResult;
      const content = toolResult?.structuredContent;
      view = content && typeof content === 'object'
        ? renderResult(content, bridge)
        : renderMessage('Card unavailable', "Couldn't load this card. Ask again in the chat.");
    } catch (e) {
      view = renderMessage('Card unavailable', "Couldn't load this card. Ask again in the chat.");
    }
  } else {
    view = renderResult(PREVIEW_RESULT, bridge);
  }
  block.replaceChildren(view);

  if (connected) bridge.autoResize?.(block);
}
