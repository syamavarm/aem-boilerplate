const PREVIEW_RESULT = {
  arguments: {},
  records: [
    {
      id: 'discover-financial-products-1',
      name: 'Mortgage Loans',
      description: 'Get a SecurBank new mortgage offer to buy the home you dream of. Tailor-Made Mortgage Quote: home loans made personal.',
      features: [],
      price: null,
      image_url: 'https://www.securbankdemo.com/media_17ef831417d99c30cd6aebb7a279c8ac4dea83097.jpg?width=750&format=jpg&optimize=medium',
      source_url: 'https://www.securbankdemo.com/loans',
      category: 'Loans',
    },
    {
      id: 'discover-financial-products-2',
      name: 'SecurBank Credit Cards',
      description: 'From cash back to travel perks, our credit cards offer low rates and big benefits. Apply today and start saving.',
      features: [
        'Apex Credit Card',
        'Travel Vlogger Credit Card',
        'Rewards Card',
        'Low Rate Card',
        'Low Fee Card',
        'The Ultimate Card',
      ],
      price: null,
      image_url: 'https://www.securbankdemo.com/media_1fbbd77cf30cc4c33ebb312eae92e0ac2df97295a.png?width=750&format=png&optimize=medium',
      source_url: 'https://www.securbankdemo.com/creditcards',
      category: 'Credit Cards',
    },
    {
      id: 'discover-financial-products-3',
      name: 'High-Yield Accounts',
      description: "Build a Strong Foundation. Our high-yield accounts offer great returns and special bonuses, ensuring your family's financial stability and growth.",
      features: [],
      price: null,
      image_url: 'https://www.securbankdemo.com/media_19ff4d30e8cb30c1fbde806798196dabe4f7cb614.jpg?width=750&format=jpg&optimize=medium',
      source_url: 'https://www.securbankdemo.com/accounts',
      category: 'Accounts',
    },
    {
      id: 'discover-financial-products-4',
      name: 'Investment Account',
      description: 'Invest today, secure tomorrow.',
      features: [
        'Diversification: Spread risk across various assets.',
        'Compounded Growth: Maximize returns over time.',
        'Tax Benefits: Enjoy potential tax savings.',
        'Liquidity: Easy access to funds when needed.',
        'Professional Management: Expert portfolio guidance.',
        'Retirement Planning: Secure your financial future.',
      ],
      price: null,
      image_url: 'https://www.securbankdemo.com/media_10fae3dfa73b58b0b073189e6d27643a6a3cb309c.jpg?width=750&format=jpg&optimize=medium',
      source_url: 'https://www.securbankdemo.com/accounts#investment-account',
      category: 'Accounts',
    },
    {
      id: 'discover-financial-products-5',
      name: 'Vehicle Insurance',
      description: 'Enjoy complete and hassle-free coverage.',
      features: [
        'Zero Dep Coverage Available',
        'Online Purchases & renewals at competitive rates',
        'Cashless claim settlement',
        'Avail 24x7 Roadside Assistance with your Car Insurance Policy',
      ],
      price: null,
      image_url: 'https://www.securbankdemo.com/media_1c22d918cc754efc0484e5ba5bcffcfd21f31aeb3.jpeg?width=750&format=jpeg&optimize=medium',
      source_url: 'https://www.securbankdemo.com/insurance',
      category: 'Insurance',
    },
    {
      id: 'discover-financial-products-6',
      name: 'Protect Your Health & Well-being',
      description: 'Discover comprehensive coverage options tailored for you and your family.',
      features: [
        'Our plans offer extensive benefits to ensure peace of mind.',
        'Coverage includes medical expenses, accident protection, and more.',
        'Enjoy access to a wide network of healthcare providers.',
        'Get the support you need when it matters most.',
      ],
      price: null,
      image_url: 'https://www.securbankdemo.com/media_19ff4d30e8cb30c1fbde806798196dabe4f7cb614.jpeg?width=750&format=jpeg&optimize=medium',
      source_url: 'https://www.securbankdemo.com/insurance',
      category: 'Insurance',
    },
    {
      id: 'discover-financial-products-7',
      name: 'SecurBank Travel Card',
      description: 'Pay back whenever you can.',
      features: [
        'No Foreign Transaction Fee',
        'Late Fee Waiver',
        'No Penalty APR',
        'Cash back in case of robbery',
      ],
      price: null,
      image_url: 'https://www.securbankdemo.com/media_1b47517053f0aa790ecd4813f52c50d95b1a52b2f.jpeg?width=750&format=jpeg&optimize=medium',
      source_url: 'https://www.securbankdemo.com/insurance',
      category: 'Insurance',
    },
  ],
};

const SVG_NS = 'http://www.w3.org/2000/svg';
const TITLE = 'SecurBank offerings';
const EMPTY_LINE = 'No SecurBank offerings matched. Try describing your goal differently in the chat.';
const ERROR_LINE = 'Offerings couldn\u2019t load. Ask again in the chat.';
const SEND_ERROR = 'That request couldn\u2019t be sent. Try again.';
const JOURNEYS = [
  {
    label: 'Browse credit cards',
    variant: 'btn-primary',
    prompt: () => 'Browse SecurBank credit cards.',
  },
  {
    label: 'Estimate a mortgage payment',
    variant: 'btn-secondary',
    prompt: () => 'Estimate a SecurBank mortgage payment.',
  },
];

let instanceCount = 0;

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function isFilled(value) {
  if (value === null || value === undefined) return false;
  if (typeof value === 'string') return value.trim() !== '';
  if (Array.isArray(value)) return value.some(isFilled);
  return true;
}

function textOf(value) {
  if (!isFilled(value)) return '';
  return typeof value === 'string' ? value : String(value);
}

function safeHref(value) {
  if (typeof value !== 'string' || !value.trim()) return '';
  try {
    const url = new URL(value.trim());
    return url.protocol === 'https:' ? url.href : '';
  } catch (e) {
    return '';
  }
}

function plural(count, one, many) {
  return `${count} ${count === 1 ? one : many}`;
}

function externalIcon() {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('viewBox', '0 0 16 16');
  svg.setAttribute('width', '14');
  svg.setAttribute('height', '14');
  const path = document.createElementNS(SVG_NS, 'path');
  path.setAttribute('d', 'M6 3.5h6.5V10M12.25 3.75 4 12');
  path.setAttribute('fill', 'none');
  path.setAttribute('stroke', 'currentColor');
  path.setAttribute('stroke-width', '1.6');
  path.setAttribute('stroke-linecap', 'round');
  path.setAttribute('stroke-linejoin', 'round');
  svg.append(path);
  return svg;
}

function isLive(bridge) {
  return Boolean(bridge?.isConnected) && bridge?.hostContext?.preview !== true;
}

function buildHead(prefix, metaText) {
  const head = el('header', 'offerings-head');
  const title = el('h2', 'offerings-title', TITLE);
  title.id = `${prefix}-title`;
  head.append(title);
  if (metaText) head.append(el('p', 'offerings-meta', metaText));
  return head;
}

function groupRecords(records) {
  const groups = [];
  const byKey = new Map();
  records.forEach((record) => {
    const category = textOf(record?.category);
    const key = category.toLowerCase();
    if (!byKey.has(key)) {
      const group = { category, records: [] };
      byKey.set(key, group);
      groups.push(group);
    }
    byKey.get(key).records.push(record);
  });
  return groups;
}

function buildCard(record, cardId, bridge) {
  const card = el('li', 'offer-card');
  if (isFilled(record?.id)) card.dataset.recordId = textOf(record.id);
  const name = textOf(record?.name);

  const frame = el('div', 'image-frame');
  const src = safeHref(record?.image_url);
  if (src) {
    const img = el('img');
    img.alt = name;
    img.width = 750;
    img.height = 422;
    img.decoding = 'async';
    img.addEventListener('error', () => img.remove(), { once: true });
    img.src = src;
    frame.append(img);
  }
  card.append(frame);

  const title = el('h4', 'offer-name', name);
  title.id = `${cardId}-name`;
  card.append(title);
  card.append(el('p', 'offer-desc', textOf(record?.description)));

  const includes = el('div', 'includes');
  let features = [];
  if (Array.isArray(record?.features)) features = record.features.filter(isFilled);
  else if (isFilled(record?.features)) features = [record.features];
  if (features.length) {
    const label = el('p', 'includes-label', 'Includes');
    label.id = `${cardId}-inc`;
    const scroller = el('div', 'includes-scroll');
    scroller.tabIndex = 0;
    scroller.setAttribute('role', 'region');
    scroller.setAttribute('aria-labelledby', `${cardId}-inc ${cardId}-name`);
    const list = el('ul', 'includes-list');
    features.forEach((feature) => list.append(el('li', '', textOf(feature))));
    scroller.append(list);
    includes.append(label, scroller);
  }
  card.append(includes);

  const href = safeHref(record?.source_url);
  if (href) {
    const link = el('a', 'offer-link', 'View on SecurBank');
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.append(externalIcon(), el('span', 'visually-hidden', ' (opens in a new tab)'));
    link.addEventListener('click', (event) => {
      if (!bridge?.isConnected) return;
      event.preventDefault();
      bridge.openLink(href);
    });
    card.append(link);
  } else {
    const placeholder = el('span', 'offer-link offer-link-empty');
    placeholder.setAttribute('aria-hidden', 'true');
    card.append(placeholder);
  }
  return card;
}

function buildActions(bridge) {
  const actions = el('footer', 'offerings-actions');
  const status = el('p', 'action-status');
  status.setAttribute('role', 'status');
  status.hidden = true;
  JOURNEYS.forEach((journey) => {
    const button = el('button', `btn ${journey.variant}`, journey.label);
    button.type = 'button';
    button.addEventListener('click', async () => {
      if (!bridge?.isConnected) return;
      status.hidden = true;
      status.textContent = '';
      try {
        const result = await bridge.sendMessage(journey.prompt());
        if (result?.isError === true) throw new Error('delivery failed');
      } catch (e) {
        status.textContent = SEND_ERROR;
        status.hidden = false;
      }
    });
    actions.append(button);
  });
  return { actions, status };
}

function renderLine(block, prefix, line) {
  const article = el('article', 'offerings');
  article.setAttribute('aria-labelledby', `${prefix}-title`);
  article.append(buildHead(prefix), el('p', 'empty-line', line));
  block.replaceChildren(article);
}

function renderLoading(block, prefix) {
  const article = el('article', 'offerings');
  article.setAttribute('aria-labelledby', `${prefix}-title`);
  article.setAttribute('aria-busy', 'true');
  const head = buildHead(prefix);
  const skeleton = el('div', 'skeleton-line');
  skeleton.setAttribute('aria-hidden', 'true');
  head.append(skeleton);
  article.append(head);
  block.replaceChildren(article);
}

function render(block, result, bridge, prefix) {
  const records = Array.isArray(result?.records)
    ? result.records.filter((r) => r && typeof r === 'object')
    : null;
  if (!records) {
    renderLine(block, prefix, ERROR_LINE);
    return;
  }
  if (!records.length) {
    renderLine(block, prefix, EMPTY_LINE);
    return;
  }

  const groups = groupRecords(records);
  const article = el('article', 'offerings');
  article.setAttribute('aria-labelledby', `${prefix}-title`);
  const meta = `${plural(records.length, 'offering', 'offerings')} in ${plural(groups.length, 'category', 'categories')}`;
  article.append(buildHead(prefix, meta));

  const rail = el('nav', 'cat-rail');
  rail.setAttribute('aria-label', 'Jump to category');
  const railList = el('ul');
  rail.append(railList);

  const track = el('div', 'track');
  track.tabIndex = 0;
  track.setAttribute('role', 'region');
  track.setAttribute('aria-label', 'SecurBank offerings carousel, scroll sideways');

  let cardIndex = 0;
  groups.forEach((group, groupIndex) => {
    const groupId = `${prefix}-group-${groupIndex}`;
    const label = group.category || 'Other';
    const count = String(group.records.length);

    const section = el('section', 'cat-group');
    section.id = groupId;
    section.setAttribute('aria-label', label);
    const heading = el('h3', 'group-label');
    heading.append(el('span', '', label), document.createTextNode(' '), el('span', 'group-count', count));
    const cards = el('ul', 'group-cards');
    group.records.forEach((record) => {
      cardIndex += 1;
      cards.append(buildCard(record, `${prefix}-card-${cardIndex}`, bridge));
    });
    section.append(heading, cards);
    track.append(section);

    const chipItem = el('li');
    const chip = el('a', 'cat-chip');
    chip.href = `#${groupId}`;
    chip.append(document.createTextNode(`${label} `), el('span', 'chip-count', count));
    chip.addEventListener('click', (event) => {
      event.preventDefault();
      const pad = parseFloat(getComputedStyle(track).paddingLeft) || 0;
      const left = section.getBoundingClientRect().left - track.getBoundingClientRect().left
        + track.scrollLeft - pad;
      track.scrollTo({ left: Math.max(0, left) });
    });
    chipItem.append(chip);
    railList.append(chipItem);
  });

  const { actions, status } = buildActions(bridge);
  article.append(rail, track, actions, status);
  block.replaceChildren(article);
}

function applyTheme(block, context) {
  const theme = context?.theme;
  if (theme === 'dark' || theme === 'light') block.dataset.theme = theme;
}

export default async function decorate(block, bridge) {
  instanceCount += 1;
  const prefix = `dfp${instanceCount}`;

  if (bridge?.isConnected) {
    applyTheme(block, bridge.hostContext);
    bridge.onContextChange?.((context) => applyTheme(block, context ?? bridge.hostContext));
  }

  if (!isLive(bridge)) {
    render(block, PREVIEW_RESULT, bridge, prefix);
  } else {
    renderLoading(block, prefix);
    try {
      const toolResult = await bridge.toolResult;
      render(block, toolResult?.structuredContent, bridge, prefix);
    } catch (e) {
      renderLine(block, prefix, ERROR_LINE);
    }
  }

  if (bridge?.isConnected) bridge.autoResize?.(block);
}
