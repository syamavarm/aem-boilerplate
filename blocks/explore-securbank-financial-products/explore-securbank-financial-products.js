const PREVIEW_RESULT = {
  arguments: {},
  records: [
    {
      id: 'explore-securbank-financial-products-1',
      name: 'Mortgage Loans',
      description: 'Get a SecurBank new mortgage offer to buy the home you dream of. Tailor-Made Mortgage Quote: home loans made personal.',
      features: [
        'Tailor-Made Mortgage Quote',
        'Home loans made personal',
      ],
      price: null,
      image_url: 'https://www.securbankdemo.com/media_19a6ae5fef014bd9efb0e85976cd863c9e5d5b2ba.jpeg?width=750&format=jpeg&optimize=medium',
      source_url: 'https://www.securbankdemo.com/loans',
      product_type: 'Mortgage',
      cta_label: 'Find Out More',
      cta_url: 'https://www.securbankdemo.com/loans/form',
    },
    {
      id: 'explore-securbank-financial-products-2',
      name: 'SecurBank Credit Cards',
      description: 'Maximize rewards with SecurBank credit cards. From cash back to travel perks, our credit cards offer low rates and big benefits.',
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
      product_type: 'Credit Card',
      cta_label: 'Apply for a card today.',
      cta_url: 'https://www.securbankdemo.com/creditcards',
    },
    {
      id: 'explore-securbank-financial-products-3',
      name: 'High-Yield Accounts',
      description: "Build a Strong Foundation. Our high-yield accounts offer great returns and special bonuses, ensuring your family's financial stability and growth.",
      features: [],
      price: null,
      image_url: 'https://www.securbankdemo.com/media_19ff4d30e8cb30c1fbde806798196dabe4f7cb614.jpg?width=750&format=jpg&optimize=medium',
      source_url: 'https://www.securbankdemo.com/accounts',
      product_type: 'Savings',
      cta_label: 'Learn More',
      cta_url: 'https://www.securbankdemo.com/accounts',
    },
    {
      id: 'explore-securbank-financial-products-4',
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
      source_url: 'https://www.securbankdemo.com/accounts',
      product_type: 'Investment',
      cta_label: 'Start the Process',
      cta_url: null,
    },
    {
      id: 'explore-securbank-financial-products-5',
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
      product_type: 'Vehicle Insurance',
      cta_label: 'Start the Process',
      cta_url: 'https://www.securbankdemo.com/insurance/form',
    },
    {
      id: 'explore-securbank-financial-products-6',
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
      product_type: 'Health Insurance',
      cta_label: 'Start Your Coverage Today',
      cta_url: null,
    },
  ],
};

const SVG_NS = 'http://www.w3.org/2000/svg';
const JOURNEY_PRODUCT_TYPE = 'credit card';

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function str(value) {
  if (value === undefined || value === null) return '';
  return String(value).trim();
}

function safeHttps(value) {
  const raw = str(value);
  if (!raw) return '';
  try {
    const url = new URL(raw);
    return url.protocol === 'https:' ? url.href : '';
  } catch (e) {
    return '';
  }
}

function svgIcon(className, size, d) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('class', className);
  svg.setAttribute('viewBox', '0 0 16 16');
  svg.setAttribute('width', String(size));
  svg.setAttribute('height', String(size));
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  const path = document.createElementNS(SVG_NS, 'path');
  path.setAttribute('d', d);
  path.setAttribute('fill', 'none');
  path.setAttribute('stroke', 'currentColor');
  path.setAttribute('stroke-width', '1.6');
  path.setAttribute('stroke-linecap', 'round');
  path.setAttribute('stroke-linejoin', 'round');
  svg.append(path);
  return svg;
}

function featureList(record) {
  const { features } = record;
  if (Array.isArray(features)) return features.map(str).filter(Boolean);
  const single = str(features);
  return single ? [single] : [];
}

function connected(bridge) {
  return Boolean(bridge && bridge.isConnected);
}

function buildLink(record, bridge) {
  const ctaUrl = safeHttps(record.cta_url);
  const sourceUrl = safeHttps(record.source_url);
  const href = ctaUrl || sourceUrl;
  if (!href) return null;
  const label = (ctaUrl && str(record.cta_label)) || 'Visit page';
  const link = el('a', 'item-link', label);
  link.href = href;
  link.target = '_blank';
  link.rel = 'noopener';
  link.append(svgIcon('link-icon', 14, 'M6 3.5h6.5V10M12.25 3.75 4 12'));
  link.addEventListener('click', (event) => {
    if (!connected(bridge)) return;
    event.preventDefault();
    Promise.resolve(bridge.openLink(href)).catch(() => {});
  });
  return link;
}

function buildJourney(args, bridge, status) {
  const button = el('button', 'button-primary', 'Browse credit cards');
  button.type = 'button';
  button.dataset.journey = 'find-securbank-credit-cards';
  button.addEventListener('click', async () => {
    if (!connected(bridge)) return;
    const goal = str(args.financial_goal);
    const prompt = goal
      ? `Browse SecurBank credit cards for: ${goal}`
      : 'Browse SecurBank credit cards';
    status.textContent = '';
    status.hidden = true;
    let failed = false;
    try {
      const result = await bridge.sendMessage(prompt);
      failed = Boolean(result && result.isError === true);
    } catch (e) {
      failed = true;
    }
    if (failed) {
      status.textContent = 'Message not sent. Try again.';
      status.hidden = false;
    }
  });
  return button;
}

function buildCard(record, args, bridge) {
  const name = str(record.name);
  const type = str(record.product_type);
  const item = el('li', 'item');
  const id = str(record.id);
  if (id) item.id = id;
  item.setAttribute('aria-roledescription', 'slide');
  if (name) item.setAttribute('aria-label', name);

  const frame = el('div', 'image-frame');
  const src = safeHttps(record.image_url);
  if (src) {
    const img = el('img');
    img.src = src;
    img.alt = name;
    img.width = 750;
    img.height = 563;
    img.addEventListener('error', () => img.remove());
    frame.append(img);
  }
  item.append(frame);

  const badge = el('span', 'badge', type);
  if (!type) {
    badge.classList.add('is-empty');
    badge.setAttribute('aria-hidden', 'true');
  }
  item.append(badge);

  item.append(el('h3', 'item-name', name));
  const description = str(record.description);
  const desc = el('p', 'item-description', description);
  if (!description) desc.setAttribute('aria-hidden', 'true');
  item.append(desc);

  const features = featureList(record);
  if (features.length) {
    const details = el('details', 'features');
    const noun = features.length === 1 ? 'feature' : 'features';
    const summary = el('summary', null, `${features.length} ${noun}`);
    summary.append(svgIcon('chevron', 16, 'm4.5 6.25 3.5 3.5 3.5-3.5'));
    const list = el('ul', 'feature-list');
    list.tabIndex = 0;
    list.setAttribute('aria-label', name ? `Features of ${name}` : 'Features');
    features.forEach((feature) => list.append(el('li', null, feature)));
    details.append(summary, list);
    item.append(details);
  } else {
    const blank = el('div', 'features');
    blank.setAttribute('aria-hidden', 'true');
    item.append(blank);
  }

  const actions = el('div', 'item-actions');
  const status = el('p', 'journey-status');
  status.setAttribute('role', 'status');
  status.hidden = true;
  const hasJourney = type.toLowerCase() === JOURNEY_PRODUCT_TYPE;
  if (hasJourney) actions.append(buildJourney(args, bridge, status));
  const link = buildLink(record, bridge);
  if (link) actions.append(link);
  item.append(actions);
  if (hasJourney) item.append(status);
  return item;
}

function render(block, result, bridge) {
  const data = result && typeof result === 'object' ? result : {};
  const records = Array.isArray(data.records)
    ? data.records.filter((r) => r && typeof r === 'object')
    : [];
  const args = data.arguments && typeof data.arguments === 'object' ? data.arguments : {};

  const widget = el('div', 'widget');
  const header = el('header', 'widget-header');
  header.append(el('h2', 'widget-title', 'SecurBank product families'));
  widget.append(header);

  if (!records.length) {
    header.append(el('p', 'widget-count', 'No SecurBank product families matched. Try another goal or product type in the chat.'));
    block.replaceChildren(widget);
    return;
  }

  const count = records.length;
  const noun = count === 1 ? 'product family' : 'product families';
  header.append(el('p', 'widget-count', `${count} ${noun}`));

  const carousel = el('ul', 'carousel');
  carousel.tabIndex = 0;
  carousel.setAttribute('aria-roledescription', 'carousel');
  carousel.setAttribute('aria-label', 'SecurBank product families');

  const nav = el('nav', 'chip-nav');
  nav.setAttribute('aria-label', 'Jump to a product family');
  const chips = el('ul', 'chip-row');

  records.forEach((record) => {
    const card = buildCard(record, args, bridge);
    carousel.append(card);
    const label = str(record.product_type) || str(record.name);
    if (!label) return;
    const chipItem = el('li');
    const chip = el('a', 'chip', label);
    if (card.id) chip.href = `#${card.id}`;
    chip.addEventListener('click', (event) => {
      event.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const offset = card.offsetLeft - carousel.offsetLeft - carousel.clientLeft;
      carousel.scrollTo({ left: offset, behavior: reduce ? 'auto' : 'smooth' });
    });
    chipItem.append(chip);
    chips.append(chipItem);
  });

  if (chips.children.length) {
    nav.append(chips);
    widget.append(nav);
  }
  widget.append(carousel);
  block.replaceChildren(widget);
}

function applyTheme(block, context) {
  const theme = context && context.theme;
  if (theme === 'dark' || theme === 'light') block.dataset.theme = theme;
}

export default async function decorate(block, bridge) {
  const live = connected(bridge) && !(bridge.hostContext && bridge.hostContext.preview === true);
  let result = PREVIEW_RESULT;
  if (live) {
    try {
      const toolResult = await bridge.toolResult;
      result = (toolResult && toolResult.structuredContent) || { arguments: {}, records: [] };
    } catch (e) {
      result = { arguments: {}, records: [] };
    }
  }
  render(block, result, bridge);
  if (connected(bridge)) {
    applyTheme(block, bridge.hostContext);
    bridge.onContextChange((context) => applyTheme(block, context));
    bridge.autoResize(block);
  }
}
