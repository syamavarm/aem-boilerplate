const PREVIEW_RESULT = {
  arguments: {
    purchase_price: 650000,
    down_payment: 130000,
    desired_term_years: 30,
    additional_context: 'This would be our first home, and we would like to know what the quote form will ask us for.',
  },
  records: [
    {
      id: 'prepare-mortgage-quote-1',
      name: 'Tailor-Made Mortgage Quote',
      description: 'Home loans made personal. With a range of flexible loans at competitive interest rates, plus helpful calculators, tools and guides, we can help you find the best home loan for you.',
      features: [
        'We Made it Simple',
        'Home loans made personal',
      ],
      price: null,
      image_url: 'https://www.securbankdemo.com/media_19a6ae5fef014bd9efb0e85976cd863c9e5d5b2ba.jpeg?width=1200&format=pjpg&optimize=medium',
      source_url: 'https://www.securbankdemo.com/loans',
    },
  ],
};

const SVG_NS = 'http://www.w3.org/2000/svg';
const NUMBER_FORMAT = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 });

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = String(text);
  return node;
}

function isPresent(value) {
  if (value === undefined || value === null) return false;
  if (typeof value === 'string') return value.trim() !== '';
  if (Array.isArray(value)) return value.length > 0;
  return true;
}

function toNumber(value) {
  if (typeof value === 'number') return Number.isFinite(value) ? value : null;
  if (typeof value === 'string' && value.trim() !== '') {
    const parsed = Number(value.replace(/,/g, ''));
    return Number.isFinite(parsed) ? parsed : null;
  }
  return null;
}

function formatAmount(value) {
  const number = toNumber(value);
  return number === null ? String(value) : NUMBER_FORMAT.format(number);
}

function safeHref(url) {
  if (typeof url !== 'string' || url.trim() === '') return null;
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'tel:' ? parsed.href : null;
  } catch (e) {
    return null;
  }
}

function safeImage(url) {
  if (typeof url !== 'string' || url.trim() === '') return null;
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === 'https:' ? parsed.href : null;
  } catch (e) {
    return null;
  }
}

function arrowIcon() {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('width', '16');
  svg.setAttribute('height', '16');
  svg.setAttribute('viewBox', '0 0 16 16');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(SVG_NS, 'path');
  path.setAttribute('d', 'M6 3h7v7M13 3 4 12');
  path.setAttribute('stroke', 'currentColor');
  path.setAttribute('stroke-width', '1.5');
  path.setAttribute('stroke-linecap', 'round');
  path.setAttribute('stroke-linejoin', 'round');
  svg.append(path);
  return svg;
}

function computeEstimate(args) {
  const price = toNumber(args.purchase_price);
  const down = toNumber(args.down_payment);
  if (price === null || down === null || price <= 0 || down <= 0) {
    return { status: 'missing' };
  }
  if (down >= price) return { status: 'covered' };
  const loan = price - down;
  const downShare = (down / price) * 100;
  return {
    status: 'ok',
    price,
    down,
    loan,
    downShare,
    downPct: Math.round(downShare),
    loanPct: 100 - Math.round(downShare),
  };
}

function renderHeader(uid) {
  const head = el('header', 'quote-head');
  const title = el('h1', 'quote-title', 'Your mortgage quote, organized');
  title.id = `${uid}-title`;
  head.append(title, el('p', 'quote-sub', 'From the figures you shared'));
  return head;
}

function renderEstimate(args) {
  const estimate = computeEstimate(args);
  const section = el('section', 'estimate');
  section.setAttribute('aria-label', 'Estimated loan amount');

  if (estimate.status !== 'ok') {
    const message = estimate.status === 'covered'
      ? 'Your down payment covers the purchase price, so there is no loan amount to estimate.'
      : 'Share your purchase price and down payment in the chat to estimate the loan amount.';
    section.append(el('p', 'estimate-note', message));
    return section;
  }

  const answer = el('p', 'estimate-answer');
  const math = el('span', 'estimate-math');
  math.append(
    el('span', 'num', NUMBER_FORMAT.format(estimate.price)),
    document.createTextNode(' price minus '),
    el('span', 'num', NUMBER_FORMAT.format(estimate.down)),
    document.createTextNode(' down payment'),
  );
  answer.append(
    el('span', 'estimate-label', 'Estimated loan amount'),
    el('strong', 'estimate-value', NUMBER_FORMAT.format(estimate.loan)),
    math,
  );

  const bar = el('div', 'split-bar');
  bar.setAttribute('role', 'img');
  bar.setAttribute(
    'aria-label',
    `Down payment ${estimate.downPct}% of the purchase price, estimated loan ${estimate.loanPct}%`,
  );
  const downSeg = el('span', 'split-down');
  downSeg.style.flex = `0 0 ${estimate.downShare}%`;
  const loanSeg = el('span', 'split-loan');
  loanSeg.style.flex = '1 1 auto';
  bar.append(downSeg, loanSeg);

  const legend = el('ul', 'split-legend');
  [
    ['swatch-down', 'Down payment', estimate.downPct],
    ['swatch-loan', 'Loan', estimate.loanPct],
  ].forEach(([swatchClass, label, pct]) => {
    const item = el('li', 'legend-item');
    const swatch = el('span', `swatch ${swatchClass}`);
    swatch.setAttribute('aria-hidden', 'true');
    const text = el('span');
    text.append(document.createTextNode(`${label} `), el('span', 'legend-share', `${pct}%`));
    item.append(swatch, text);
    legend.append(item);
  });

  section.append(answer, bar, legend);
  return section;
}

function renderFigures(args) {
  const rows = [];
  if (isPresent(args.purchase_price)) rows.push(['Purchase price', formatAmount(args.purchase_price)]);
  if (isPresent(args.down_payment)) rows.push(['Down payment', formatAmount(args.down_payment)]);
  if (isPresent(args.desired_term_years)) {
    const years = toNumber(args.desired_term_years);
    const label = years === 1 ? 'year' : 'years';
    rows.push(['Preferred term', `${years === null ? args.desired_term_years : NUMBER_FORMAT.format(years)} ${label}`]);
  }
  if (!rows.length) return null;
  const list = el('dl', 'figures');
  rows.forEach(([term, value]) => {
    const row = el('div', 'figure-row');
    row.append(el('dt', '', term), el('dd', '', value));
    list.append(row);
  });
  return list;
}

function renderCarry(args, uid) {
  if (!isPresent(args.additional_context)) return null;
  const section = el('section', 'carry');
  const label = el('p', 'carry-label', 'To carry into your quote');
  label.id = `${uid}-carry`;
  section.setAttribute('aria-labelledby', label.id);
  section.append(label, el('p', 'carry-text', args.additional_context));
  return section;
}

function renderOffering(record, index, uid) {
  const article = el('article', 'offering');
  const media = el('figure', 'offering-media');
  const src = safeImage(record.image_url);
  if (src) {
    const img = el('img');
    img.src = src;
    img.alt = isPresent(record.name) ? String(record.name) : '';
    img.width = 1200;
    img.height = 900;
    img.loading = 'lazy';
    img.addEventListener('error', () => img.remove());
    media.append(img);
  }
  article.append(media);

  const head = el('div', 'offering-head');
  const name = el('h2', 'offering-name', isPresent(record.name) ? record.name : '');
  name.id = `${uid}-offering-${index}`;
  if (isPresent(record.name)) article.setAttribute('aria-labelledby', name.id);
  head.append(name);
  const features = Array.isArray(record.features) ? record.features.filter(isPresent) : [];
  const badges = el('ul', 'badges');
  if (features.length) {
    badges.setAttribute('aria-label', 'Features');
    features.forEach((feature) => badges.append(el('li', 'badge', feature)));
  }
  head.append(badges);
  article.append(head);
  const desc = el('p', 'offering-desc');
  if (isPresent(record.description)) desc.textContent = String(record.description);
  article.append(desc);
  return article;
}

function renderAction(records, bridge) {
  const href = records.map((record) => safeHref(record.source_url)).find(Boolean);
  if (!href) return null;
  const actions = el('div', 'actions');
  const link = el('a', 'button-primary');
  link.href = href;
  if (href.startsWith('https:')) {
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.addEventListener('click', (event) => {
      if (bridge?.isConnected) {
        event.preventDefault();
        bridge.openLink(href);
      }
    });
  }
  link.append(document.createTextNode('Continue to SecurBank home loans'), arrowIcon());
  actions.append(link);
  return actions;
}

function render(block, result, bridge) {
  const data = result && typeof result === 'object' ? result : {};
  const args = data.arguments && typeof data.arguments === 'object' ? data.arguments : {};
  const records = Array.isArray(data.records)
    ? data.records.filter((record) => record && typeof record === 'object')
    : [];
  const uid = `mq${Math.random().toString(36).slice(2, 8)}`;

  const widget = el('section', 'quote-widget');
  widget.setAttribute('aria-labelledby', `${uid}-title`);
  widget.append(renderHeader(uid));

  if (!records.length) {
    widget.append(el('p', 'empty-state', "We couldn't find SecurBank's mortgage quote offering. Try asking again in the chat."));
    block.replaceChildren(widget);
    return;
  }

  widget.append(renderEstimate(args));
  [renderFigures(args), renderCarry(args, uid)].forEach((part) => {
    if (part) widget.append(part);
  });
  const offerings = el('div', 'offerings');
  const list = el('div', 'offerings-list');
  records.forEach((record, index) => list.append(renderOffering(record, index, uid)));
  offerings.append(list);
  widget.append(offerings);
  widget.append(el('p', 'fine-print', "An estimate from your figures only. It isn't a rate, repayment or approval estimate."));
  const action = renderAction(records, bridge);
  if (action) widget.append(action);

  block.replaceChildren(widget);
}

function applyTheme(block, context) {
  const theme = context?.theme;
  if (theme === 'light' || theme === 'dark') block.dataset.theme = theme;
}

export default async function decorate(block, bridge) {
  const connected = Boolean(bridge?.isConnected);
  const live = connected && bridge.hostContext?.preview !== true;
  let result = PREVIEW_RESULT;
  if (live) {
    const toolResult = await bridge.toolResult;
    result = toolResult?.structuredContent ?? { arguments: {}, records: [] };
  }

  if (connected) {
    applyTheme(block, bridge.hostContext);
    bridge.onContextChange((context) => applyTheme(block, context ?? bridge.hostContext));
  }

  render(block, result, bridge);

  if (connected) bridge.autoResize(block);
}
