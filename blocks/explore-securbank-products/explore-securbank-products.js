const PREVIEW_RESULT = {
  arguments: {},
  records: [
    {
      id: 'explore-securbank-products-1',
      name: 'Mortgage Loans',
      description: 'Get a SecurBank new mortgage offer to buy the home you dream of. Write down your email to get our special offer!',
      features: [
        'Tailor-Made Mortgage Quote',
        'Home loans made personal',
      ],
      price: null,
      image_url: 'https://www.securbankdemo.com/media_17ef831417d99c30cd6aebb7a279c8ac4dea83097.jpg?width=750&format=jpg&optimize=medium',
      source_url: 'https://www.securbankdemo.com/loans',
      product_family: 'Loans',
      listed_products: [],
    },
    {
      id: 'explore-securbank-products-2',
      name: 'Credit Cards',
      description: 'Maximize rewards with SecurBank credit cards. From cash back to travel perks, our credit cards offer low rates and big benefits. Apply today and start saving.',
      features: [],
      price: null,
      image_url: 'https://www.securbankdemo.com/media_1fbbd77cf30cc4c33ebb312eae92e0ac2df97295a.png?width=750&format=png&optimize=medium',
      source_url: 'https://www.securbankdemo.com/creditcards',
      product_family: 'Credit Cards',
      listed_products: [
        'Apex Credit Card',
        'Travel Vlogger Credit Card',
        'Rewards Card',
        'Low Rate Card',
        'Low Fee Card',
        'The Ultimate Card',
      ],
    },
    {
      id: 'explore-securbank-products-3',
      name: 'Customized Bank Account',
      description: "Build a Strong Foundation. Our high-yield accounts offer great returns and special bonuses, ensuring your family's financial stability and growth.",
      features: [],
      price: null,
      image_url: 'https://www.securbankdemo.com/media_1f6cdaf8a153b05392da33224af495c6841186e70.jpg?width=750&format=jpg&optimize=medium',
      source_url: 'https://www.securbankdemo.com/accounts',
      product_family: 'Accounts',
      listed_products: [],
    },
    {
      id: 'explore-securbank-products-4',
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
      product_family: 'Accounts',
      listed_products: [],
    },
    {
      id: 'explore-securbank-products-5',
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
      product_family: 'Insurance',
      listed_products: [],
    },
    {
      id: 'explore-securbank-products-6',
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
      product_family: 'Insurance',
      listed_products: [],
    },
    {
      id: 'explore-securbank-products-7',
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
      product_family: 'Insurance',
      listed_products: [],
    },
    {
      id: 'explore-securbank-products-8',
      name: 'Cost of living support',
      description: 'Discover tools and tips to help you with the everyday cost of living',
      features: [],
      price: null,
      image_url: 'https://www.securbankdemo.com/media_16ed05a0eb2f4bf548638db78d493a1d187412b34.jpg?width=750&format=jpg&optimize=medium',
      source_url: null,
      product_family: 'Cost of living support',
      listed_products: [],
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

function svgIcon(className, pathD, strokeWidth) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  if (className) svg.setAttribute('class', className);
  svg.setAttribute('viewBox', '0 0 16 16');
  svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(SVG_NS, 'path');
  path.setAttribute('d', pathD);
  path.setAttribute('fill', 'none');
  path.setAttribute('stroke', 'currentColor');
  path.setAttribute('stroke-width', strokeWidth);
  path.setAttribute('stroke-linecap', 'round');
  path.setAttribute('stroke-linejoin', 'round');
  svg.append(path);
  return svg;
}

function hasText(value) {
  return typeof value === 'string' ? value.trim() !== '' : value !== null && value !== undefined && value !== '';
}

function textList(value) {
  if (!Array.isArray(value)) return [];
  return value.filter((item) => hasText(item)).map((item) => String(item));
}

function safeUrl(value, schemes) {
  if (!hasText(value)) return null;
  try {
    const url = new URL(String(value).trim());
    return schemes.includes(url.protocol) ? url.href : null;
  } catch (e) {
    return null;
  }
}

function plural(count, one, many) {
  return `${count} ${count === 1 ? one : many}`;
}

function familyKey(value) {
  return hasText(value) ? String(value).trim().toLowerCase() : '';
}

function connected(bridge) {
  return Boolean(bridge && bridge.isConnected);
}

function send(bridge, prompt, notice) {
  if (!connected(bridge)) return;
  notice.textContent = '';
  const fail = () => { notice.textContent = 'The message could not be sent. Try again.'; };
  Promise.resolve(bridge.sendMessage(prompt))
    .then((res) => { if (res && res.isError === true) fail(); })
    .catch(fail);
}

function buildCard(record, index, total, familyInfo, bridge) {
  const name = hasText(record.name) ? String(record.name) : '';
  const family = hasText(record.product_family) ? String(record.product_family) : '';

  const item = el('li', 'item');
  item.setAttribute('aria-roledescription', 'slide');
  item.setAttribute('aria-label', name ? `${index + 1} of ${total}: ${name}` : `${index + 1} of ${total}`);

  const head = el('div', 'item-head');
  const frame = el('div', 'item-image');
  const src = safeUrl(record.image_url, ['https:']);
  if (src) {
    const img = el('img');
    img.src = src;
    img.alt = name;
    img.width = 72;
    img.height = 72;
    img.addEventListener('error', () => img.remove());
    frame.append(img);
  }
  head.append(frame);

  const meta = el('div', 'item-meta');
  const badge = el('span', 'badge', family);
  const position = el('span', 'family-position');
  if (family) {
    const info = familyInfo.get(record);
    position.textContent = `${info.position} of ${info.count} in ${family}`;
  } else {
    badge.classList.add('is-blank');
    position.classList.add('is-blank');
    badge.setAttribute('aria-hidden', 'true');
    position.setAttribute('aria-hidden', 'true');
  }
  meta.append(badge, position);
  head.append(meta);
  item.append(head);

  const text = el('div', 'item-text');
  if (name) text.append(el('h3', 'item-name', name));
  if (hasText(record.description)) text.append(el('p', 'item-description', String(record.description)));
  item.append(text);

  const features = textList(record.features);
  const listed = textList(record.listed_products);
  let entries = [];
  let label = '';
  if (features.length) {
    entries = features;
    label = plural(features.length, 'feature', 'features');
  } else if (listed.length) {
    entries = listed;
    label = plural(listed.length, 'card listed', 'cards listed');
  }
  const details = el('div', 'item-details');
  if (entries.length) {
    const labelId = `${record.id ? String(record.id).replace(/[^a-zA-Z0-9_-]/g, '-') : 'item'}-list-${index + 1}`;
    details.setAttribute('role', 'region');
    details.setAttribute('aria-labelledby', labelId);
    details.tabIndex = 0;
    const labelNode = el('p', 'details-label', label);
    labelNode.id = labelId;
    const list = el('ul', 'details-list');
    entries.forEach((entry) => list.append(el('li', null, entry)));
    details.append(labelNode, list);
  } else {
    details.classList.add('is-empty');
    details.setAttribute('aria-hidden', 'true');
  }
  item.append(details);

  const action = el('div', 'item-action');
  const href = safeUrl(record.source_url, ['https:']);
  if (href) {
    const link = el('a', 'item-link', 'Visit page');
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener';
    link.append(el('span', 'visually-hidden', name ? ` for ${name} (opens in a new tab)` : ' (opens in a new tab)'));
    link.append(svgIcon('link-icon', 'M6 3.5h6.5V10M12.5 3.5 4 12', '1.5'));
    link.addEventListener('click', (event) => {
      if (!connected(bridge)) return;
      event.preventDefault();
      Promise.resolve(bridge.openLink(href)).catch(() => {});
    });
    action.append(link);
  }
  item.append(action);
  return item;
}

function wireCarousel(track, status, prev, next, total) {
  const cards = () => Array.from(track.children);
  const currentIndex = () => {
    const list = cards();
    const left = track.scrollLeft;
    let best = 0;
    let bestDist = Infinity;
    list.forEach((card, i) => {
      const dist = Math.abs(card.offsetLeft - list[0].offsetLeft - left);
      if (dist < bestDist) {
        bestDist = dist;
        best = i;
      }
    });
    return best;
  };
  const update = () => {
    const i = currentIndex();
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
    const shown = atEnd ? total : i + 1;
    status.textContent = `Showing ${shown} of ${total}`;
    prev.disabled = track.scrollLeft <= 2;
    next.disabled = atEnd;
  };
  const go = (delta) => {
    const list = cards();
    const target = Math.min(Math.max(currentIndex() + delta, 0), list.length - 1);
    track.scrollTo({ left: list[target].offsetLeft - list[0].offsetLeft, behavior: 'smooth' });
  };
  prev.addEventListener('click', () => go(-1));
  next.addEventListener('click', () => go(1));
  let frame = 0;
  track.addEventListener('scroll', () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(update);
  }, { passive: true });
  requestAnimationFrame(update);
  if (typeof ResizeObserver === 'function') {
    new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    }).observe(track);
  }
}

function render(block, result, bridge) {
  const records = Array.isArray(result?.records)
    ? result.records.filter((r) => r && typeof r === 'object')
    : [];

  const root = el('div', 'products');
  const header = el('header', 'products-header');
  header.append(el('h2', 'products-title', 'SecurBank products'));
  root.append(header);

  if (!records.length) {
    root.append(el('p', 'empty-message', 'No SecurBank products matched. Try another product family in the chat.'));
    block.replaceChildren(root);
    return;
  }

  const counts = new Map();
  const familyInfo = new Map();
  records.forEach((record) => {
    const key = familyKey(record.product_family);
    if (!key) return;
    counts.set(key, (counts.get(key) || 0) + 1);
    familyInfo.set(record, { key, position: counts.get(key) });
  });
  familyInfo.forEach((info) => { info.count = counts.get(info.key); });

  const total = records.length;
  let summary = plural(total, 'offering', 'offerings');
  if (counts.size) summary += ` across ${plural(counts.size, 'product family', 'product families')}`;
  header.append(el('p', 'products-summary', summary));

  const carousel = el('section', 'carousel');
  carousel.setAttribute('aria-roledescription', 'carousel');
  carousel.setAttribute('aria-label', 'SecurBank products');
  const track = el('ul', 'carousel-track');
  track.tabIndex = 0;
  track.setAttribute('aria-label', 'Products, scroll horizontally');
  records.forEach((record, i) => track.append(buildCard(record, i, total, familyInfo, bridge)));
  carousel.append(track);

  const nav = el('div', 'carousel-nav');
  const status = el('p', 'carousel-status', `Showing 1 of ${total}`);
  status.setAttribute('aria-live', 'polite');
  const buttons = el('div', 'carousel-buttons');
  const prev = el('button', 'nav-button');
  prev.type = 'button';
  prev.setAttribute('aria-label', 'Previous product');
  prev.disabled = true;
  prev.append(svgIcon(null, 'M10 3.5 5.5 8l4.5 4.5', '1.75'));
  const next = el('button', 'nav-button');
  next.type = 'button';
  next.setAttribute('aria-label', 'Next product');
  next.append(svgIcon(null, 'M6 3.5 10.5 8 6 12.5', '1.75'));
  buttons.append(prev, next);
  if (total < 2) buttons.hidden = true;
  nav.append(status, buttons);
  carousel.append(nav);
  root.append(carousel);

  const notice = el('p', 'send-notice');
  notice.setAttribute('role', 'status');
  const actions = el('footer', 'actions');
  const primary = el('button', 'action-button action-primary', 'Find credit cards');
  primary.type = 'button';
  primary.addEventListener('click', () => send(bridge, 'Find SecurBank credit cards', notice));
  const secondary = el('button', 'action-button action-secondary', 'Register interest');
  secondary.type = 'button';
  secondary.addEventListener('click', () => send(bridge, 'Register interest in a SecurBank account', notice));
  actions.append(primary, secondary);
  root.append(actions, notice);

  block.replaceChildren(root);
  if (total > 1) wireCarousel(track, status, prev, next, total);
}

function applyTheme(block, context) {
  const theme = context?.theme;
  if (theme === 'light' || theme === 'dark') block.dataset.theme = theme;
}

export default async function decorate(block, bridge) {
  const live = connected(bridge) && bridge.hostContext?.preview !== true;
  let result = PREVIEW_RESULT;
  if (live) {
    try {
      const toolResult = await bridge.toolResult;
      result = toolResult?.structuredContent || { arguments: {}, records: [] };
    } catch (e) {
      result = { arguments: {}, records: [] };
    }
  }

  if (connected(bridge)) {
    applyTheme(block, bridge.hostContext);
    if (typeof bridge.onContextChange === 'function') {
      bridge.onContextChange((context) => {
        applyTheme(block, { theme: context?.theme ?? bridge.hostContext?.theme });
      });
    }
  }

  render(block, result, bridge);

  if (connected(bridge) && typeof bridge.autoResize === 'function') {
    bridge.autoResize(block);
  }
}
