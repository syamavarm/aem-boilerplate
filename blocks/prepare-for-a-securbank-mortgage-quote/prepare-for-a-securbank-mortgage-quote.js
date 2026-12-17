const PREVIEW_RESULT = {
  arguments: {
    home_buying_goal: 'Buy a first home to live in with my partner',
    estimated_property_price: 650000,
    deposit_amount: 130000,
    property_location: 'Melbourne, Victoria',
    purchase_timeline: 'within six months',
  },
  records: [
    {
      id: 'prepare-mortgage-quote-1',
      name: 'Tailor-Made Mortgage Quote',
      description: 'We Made it Simple. Home loans made personal.',
      features: [
        'Home loans made personal',
      ],
      price: null,
      image_url: 'https://www.securbankdemo.com/media_19a6ae5fef014bd9efb0e85976cd863c9e5d5b2ba.jpeg?width=750&format=jpeg&optimize=medium',
      source_url: 'https://www.securbankdemo.com/loans',
      quote_link_url: 'https://www.securbankdemo.com/loans/form',
    },
    {
      id: 'prepare-mortgage-quote-2',
      name: 'Mortgage Loans',
      description: 'Get a SecurBank new mortgage offer to buy the home you dream of. Write down your email to get our special offer!',
      features: [],
      price: null,
      image_url: 'https://www.securbankdemo.com/media_17ef831417d99c30cd6aebb7a279c8ac4dea83097.jpg?width=750&format=jpg&optimize=medium',
      source_url: 'https://www.securbankdemo.com/loans',
      quote_link_url: null,
    },
    {
      id: 'prepare-mortgage-quote-3',
      name: 'We made it simple',
      description: '100% online application. Flexible terms based on your needs. No hidden fees. The best rate is waiting.',
      features: [
        '100% online application',
        'Flexible terms based on your needs',
        'No hidden fees',
      ],
      price: null,
      image_url: 'https://www.securbankdemo.com/media_18b073f78bff83bc21df5fbba24485c0d512d7304.jpg?width=750&format=jpg&optimize=medium',
      source_url: 'https://www.securbankdemo.com/',
      quote_link_url: null,
    },
  ],
};

const SVG_NS = 'http://www.w3.org/2000/svg';

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function svg(className, viewBox, d, strokeWidth) {
  const icon = document.createElementNS(SVG_NS, 'svg');
  icon.setAttribute('class', className);
  icon.setAttribute('viewBox', viewBox);
  icon.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(SVG_NS, 'path');
  path.setAttribute('d', d);
  path.setAttribute('fill', 'none');
  path.setAttribute('stroke', 'currentColor');
  path.setAttribute('stroke-width', strokeWidth);
  path.setAttribute('stroke-linecap', 'round');
  path.setAttribute('stroke-linejoin', 'round');
  icon.append(path);
  return icon;
}

const checkIcon = () => svg('badge-icon', '0 0 12 12', 'M2.5 6.2 5 8.6l4.5-5', '1.6');
const linkIcon = () => svg('link-icon', '0 0 14 14', 'M5.5 3.5h-2v7h7v-2M8 3.5h2.5V6M10.5 3.5 6.5 7.5', '1.4');

function hasText(value) {
  return typeof value === 'string' && value.trim() !== '';
}

function safeUrl(value) {
  if (!hasText(value)) return null;
  try {
    const url = new URL(value.trim());
    return url.protocol === 'https:' ? url.href : null;
  } catch (e) {
    return null;
  }
}

function hostLabel(href) {
  try {
    return new URL(href).hostname.replace(/^www\./, '');
  } catch (e) {
    return '';
  }
}

function toNumber(value) {
  return typeof value === 'number' && Number.isFinite(value) ? value : null;
}

const NUMBER_FORMAT = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 });

function formatAmount(value) {
  const n = toNumber(value);
  if (n !== null) return NUMBER_FORMAT.format(n);
  if (hasText(value)) return value;
  return null;
}

function externalLink(className, href, label, text, bridge) {
  const a = el('a', className, text);
  a.href = href;
  a.target = '_blank';
  a.rel = 'noopener';
  a.setAttribute('aria-label', label);
  a.addEventListener('click', (event) => {
    if (!bridge?.isConnected) return;
    event.preventDefault();
    bridge.openLink(href);
  });
  return a;
}

function scenarioItem(label, value, { goal = false, amount = false, note = '' } = {}) {
  const item = el('div', goal ? 'scenario-item is-goal' : 'scenario-item');
  const dt = el('dt', 'scenario-label', label);
  if (note) {
    dt.append(' ');
    dt.append(el('span', 'label-note', note));
  }
  const present = value !== null && value !== undefined && value !== '';
  const classes = ['scenario-value'];
  if (present && amount) classes.push('is-amount');
  if (!present) classes.push('is-missing');
  item.append(dt, el('dd', classes.join(' '), present ? value : 'Not shared yet'));
  return item;
}

function renderScenario(args) {
  const section = el('section', 'scenario');
  section.setAttribute('aria-label', 'Your scenario');
  const goal = hasText(args.home_buying_goal) ? args.home_buying_goal : null;
  const price = formatAmount(args.estimated_property_price);
  const deposit = formatAmount(args.deposit_amount);
  const location = hasText(args.property_location) ? args.property_location : null;
  const timeline = hasText(args.purchase_timeline) ? args.purchase_timeline : null;

  if (!goal && !price && !deposit && !location && !timeline) {
    section.append(el('p', 'scenario-empty', 'Share your goal, price, deposit, location and timing in the chat to build your summary.'));
    return section;
  }

  const priceN = toNumber(args.estimated_property_price);
  const depositN = toNumber(args.deposit_amount);
  const note = priceN !== null && depositN !== null && priceN > 0
    ? `· ${Math.round((depositN / priceN) * 100)}% of price`
    : '';

  const dl = el('dl', 'scenario-grid');
  dl.append(
    scenarioItem('Goal', goal, { goal: true }),
    scenarioItem('Property price', price, { amount: true }),
    scenarioItem('Deposit', deposit, { amount: true, note }),
    scenarioItem('Location', location),
    scenarioItem('Timeline', timeline),
  );
  section.append(dl);
  return section;
}

function renderCard(record, bridge) {
  const li = el('li', 'offer-card');
  const name = hasText(record.name) ? record.name : '';

  const media = el('figure', 'offer-media');
  const src = safeUrl(record.image_url);
  if (src) {
    const img = el('img');
    img.src = src;
    img.alt = name;
    img.width = 750;
    img.height = 563;
    img.loading = 'lazy';
    img.addEventListener('error', () => img.remove());
    media.append(img);
  }
  li.append(media);

  li.append(el('h3', 'offer-name', name));
  li.append(el('p', 'offer-description', hasText(record.description) ? record.description : ''));

  const href = safeUrl(record.source_url);
  if (href) {
    const host = hostLabel(href);
    const label = `View ${name}${host ? ` on ${host}` : ''}, opens in a new tab`;
    const a = externalLink('offer-link', href, label, 'View page', bridge);
    a.append(linkIcon());
    li.append(a);
  } else {
    li.append(el('span', 'offer-link is-placeholder'));
  }
  return li;
}

function collectFeatures(records) {
  const seen = new Set();
  const features = [];
  records.forEach((r) => {
    (Array.isArray(r.features) ? r.features : []).forEach((f) => {
      if (hasText(f) && !seen.has(f)) {
        seen.add(f);
        features.push(f);
      }
    });
  });
  return features;
}

function render(block, result, bridge) {
  const data = result && typeof result === 'object' ? result : {};
  const args = data.arguments && typeof data.arguments === 'object' ? data.arguments : {};
  const records = Array.isArray(data.records)
    ? data.records.filter((r) => r && typeof r === 'object')
    : [];

  const root = el('div', 'quote-widget');
  root.append(el('h1', 'widget-title', 'Your mortgage quote summary'));

  if (records.length === 0) {
    root.append(el('p', 'empty-state', 'No SecurBank mortgage offers matched. Try asking again in the chat.'));
    block.replaceChildren(root);
    return;
  }

  root.append(renderScenario(args));

  const offers = el('section', 'offers');
  const headingId = `${block.className.split(' ')[0] || 'quote'}-promises-label`;
  offers.setAttribute('aria-labelledby', headingId);
  const promises = el('div', 'promises');
  const count = records.length;
  const heading = el('h2', 'promises-label', `From SecurBank's ${count} mortgage ${count === 1 ? 'offer' : 'offers'}`);
  heading.id = headingId;
  promises.append(heading);

  const features = collectFeatures(records);
  if (features.length) {
    const list = el('ul', 'promise-list');
    list.setAttribute('aria-label', 'Features these offers advertise');
    features.forEach((f) => {
      const li = el('li', 'promise');
      const span = el('span', 'promise-text');
      span.append(checkIcon(), document.createTextNode(f));
      li.append(span);
      list.append(li, ' ');
    });
    promises.append(list);
  }
  offers.append(promises);

  const carousel = el('ul', 'carousel');
  carousel.tabIndex = 0;
  carousel.setAttribute('aria-label', 'Mortgage offers, scroll sideways');
  records.forEach((r) => carousel.append(renderCard(r, bridge)));
  offers.append(carousel);
  root.append(offers);

  const footer = el('footer', 'widget-footer');
  footer.append(el('p', 'fine-print', "This summary doesn't estimate approval or a rate."));
  const quoteRecord = records.find((r) => safeUrl(r.quote_link_url));
  if (quoteRecord) {
    const href = safeUrl(quoteRecord.quote_link_url);
    const host = hostLabel(href);
    const text = hasText(quoteRecord.name) ? `Request a ${quoteRecord.name}` : 'Request a quote';
    const label = `${text}${host ? ` on ${host}` : ''}, opens in a new tab`;
    footer.append(externalLink('button-primary', href, label, text, bridge));
  }
  root.append(footer);

  block.replaceChildren(root);
}

function applyTheme(block, context) {
  const theme = context?.theme;
  if (theme === 'light' || theme === 'dark') block.dataset.theme = theme;
}

export default async function decorate(block, bridge) {
  const connected = Boolean(bridge?.isConnected);
  const live = connected && bridge.hostContext?.preview !== true;
  if (connected) {
    applyTheme(block, bridge.hostContext);
    bridge.onContextChange((ctx) => applyTheme(block, ctx || bridge.hostContext));
  }

  let result = PREVIEW_RESULT;
  if (live) {
    const toolResult = await bridge.toolResult;
    result = toolResult?.structuredContent || { arguments: {}, records: [] };
  }
  render(block, result, bridge);

  if (connected) bridge.autoResize(block);
}
