const PREVIEW_RESULT = {
  arguments: {
    query: 'chip implementation and signoff',
    portfolio_area: 'EDA',
  },
  records: [
    {
      id: 'synopsys-products-1',
      name: 'Fusion Compiler',
      description: 'Fusion Compiler features a unique RTL-to-GDSII architecture that enables customers to reimagine what is possible from their designs and take the fast path to achieving maximum differentiation. It delivers superior levels of power, performance and area out-of-the-box, along with industry-best turnaround time.',
      features: [
        'Maximize PPA',
        'Single Shell',
        'Golden Signoff',
      ],
      price: null,
      image_url: 'https://images.synopsys.com/is/image/synopsys/fusion-compiler-hero?qlt=82&ts=1762538930389&$responsive$&fit=constrain&dpr=off&wid=400',
      source_url: 'https://www.synopsys.com/implementation-and-signoff/physical-implementation/fusion-compiler.html',
      product_id: 'fusion-compiler',
      portfolio_area: 'EDA',
      product_category: 'Synthesis & Implementation',
    },
    {
      id: 'synopsys-products-2',
      name: 'Custom Compiler',
      description: 'Synopsys Custom Compiler, enabled with Synopsys Multiphysics Fusion capabilities, is a modern design environment for full-custom analog, custom digital, RF, and mixed-signal IC design.',
      features: [
        'Mixed-signal design entry, design debug, simulation management, analysis, and reporting',
        'Fast, user-friendly polygon editing and visually assisted automation that delivers 2-10X higher productivity',
        'Built-in design rule checking, electromigration analysis, and parasitic extraction',
        'Integrated multiphysics HFSS-IC analysis',
      ],
      price: null,
      image_url: null,
      source_url: 'https://www.synopsys.com/implementation-and-signoff/custom-design-platform/custom-compiler.html',
      product_id: 'custom-compiler',
      portfolio_area: 'EDA',
      product_category: 'Analog & Custom IC Design',
    },
    {
      id: 'synopsys-products-3',
      name: '3DIC Compiler',
      description: 'The Synopsys 3DIC Compiler platform enables efficient multi-die/advanced package co-design and optimization for 2.5D and 3D multi-die designs.',
      features: [
        "The Industry's Only Unified Exploration-to-Signoff Platform for 2.5D and 3D Multi-Die Designs",
      ],
      price: null,
      image_url: 'https://images.synopsys.com/is/image/synopsys/3dic-compiler-fig1-1?qlt=82&ts=1759774074176&$responsive$&fit=constrain&dpr=off&wid=400',
      source_url: 'https://www.synopsys.com/implementation-and-signoff/3dic-design.html',
      product_id: '3dic-design',
      portfolio_area: 'EDA',
      product_category: 'Multi-die Design',
    },
    {
      id: 'synopsys-products-4',
      name: 'PrimeTime',
      description: 'The PrimeTime Suite, enabled with Synopsys Multiphysics Fusion capabilities, delivers fast, memory-efficient scalar, distributed, and multicore computing, along with distributed multi-scenario analysis for advanced SoC and multi-die designs.',
      features: [
        'Fast & Memory-Efficient',
        'Golden Signoff Solution',
        'Scalable & Distributed Analysis',
      ],
      price: null,
      image_url: 'https://images.synopsys.com/is/image/synopsys/signoff-product-fig6?qlt=82&ts=1728943144859&$responsive$&fit=constrain&dpr=off&wid=400',
      source_url: 'https://www.synopsys.com/implementation-and-signoff/signoff/primetime.html',
      product_id: 'primetime',
      portfolio_area: 'EDA',
      product_category: 'Design Signoff',
    },
    {
      id: 'synopsys-products-5',
      name: 'VCS',
      description: "The Synopsys VCS functional verification solution is the primary verification solution used by a majority of the world's top semiconductor companies. VCS provides the industry's highest performance simulation and constraint solver engines.",
      features: [
        'Industry-Leading Performance & Capacity',
        'Advanced Simulation Technologies',
        'Planning, Coverage & Execution Management Native Integration',
      ],
      price: null,
      image_url: 'https://images.synopsys.com/is/image/synopsys/vcs-diagram?qlt=82&ts=1795120532238&$responsive$&fit=constrain&dpr=off&wid=400',
      source_url: 'https://www.synopsys.com/verification/simulation/vcs.html',
      product_id: 'vcs',
      portfolio_area: 'EDA',
      product_category: 'Logic Simulation',
    },
    {
      id: 'synopsys-products-6',
      name: 'IC Validator',
      description: "Synopsys IC Validator physical verification high-performance signoff solution improves productivity for customers at all process nodes, from mature to advanced. Synopsys IC Validator offers the industry's best distributed processing scalability to over 4,000 CPU cores.",
      features: [
        'Improved Accuracy',
        'Increased Productivity',
        'Interoperability',
      ],
      price: null,
      image_url: null,
      source_url: 'https://www.synopsys.com/implementation-and-signoff/physical-verification.html',
      product_id: 'physical-verification',
      portfolio_area: 'EDA',
      product_category: 'Physical Verification',
    },
  ],
};

const SVG_NS = 'http://www.w3.org/2000/svg';
const JOURNEY = 'view-synopsys-product';
const EMPTY_TEXT = 'No Synopsys products matched. Try a different product name, protocol or portfolio area in the chat.';

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = String(text);
  return node;
}

function svg(tag, attrs) {
  const node = document.createElementNS(SVG_NS, tag);
  Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, value));
  return node;
}

function hasValue(value) {
  if (value === null || value === undefined) return false;
  if (Array.isArray(value)) return value.some(hasValue);
  return String(value).trim() !== '';
}

function safeHttps(url) {
  if (!hasValue(url)) return '';
  try {
    const parsed = new URL(String(url));
    return parsed.protocol === 'https:' ? parsed.href : '';
  } catch (e) {
    return '';
  }
}

function linkIcon() {
  const icon = svg('svg', {
    class: 'link-icon',
    viewBox: '0 0 16 16',
    width: '14',
    height: '14',
    'aria-hidden': 'true',
    focusable: 'false',
  });
  icon.append(svg('path', {
    d: 'M6 3.5H3.5v9h9V10M9 3h4v4M13 3 7.5 8.5',
    fill: 'none',
    stroke: 'currentColor',
    'stroke-width': '1.5',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
  }));
  return icon;
}

function chipIcon() {
  const icon = svg('svg', {
    class: 'media-icon',
    viewBox: '0 0 32 32',
    width: '32',
    height: '32',
    'aria-hidden': 'true',
    focusable: 'false',
  });
  const stroke = { fill: 'none', stroke: 'currentColor', 'stroke-width': '1.5' };
  icon.append(
    svg('rect', {
      x: '9', y: '9', width: '14', height: '14', rx: '2', ...stroke,
    }),
    svg('rect', {
      x: '13', y: '13', width: '6', height: '6', rx: '1', ...stroke,
    }),
    svg('path', {
      d: 'M13 9V5M19 9V5M13 27v-4M19 27v-4M9 13H5M9 19H5M27 13h-4M27 19h-4',
      'stroke-linecap': 'round',
      ...stroke,
    }),
  );
  return icon;
}

function emptyMedia(frame) {
  frame.replaceChildren(chipIcon(), el('span', 'media-note', 'No product image'));
  frame.classList.add('media-empty');
}

function buildMedia(record) {
  const frame = el('div', 'media');
  const src = safeHttps(record.image_url);
  if (!src) {
    emptyMedia(frame);
    return frame;
  }
  const img = document.createElement('img');
  img.alt = hasValue(record.name) ? String(record.name) : '';
  img.decoding = 'async';
  img.addEventListener('error', () => emptyMedia(frame), { once: true });
  img.src = src;
  frame.append(img);
  return frame;
}

function cardDomId(record, index) {
  const key = String(record.product_id || record.id || index).toLowerCase().replace(/[^a-z0-9-]+/g, '-');
  return `discover-synopsys-products-${key}-${index}`;
}

function buildCard(record, index, total, bridge) {
  const name = hasValue(record.name) ? String(record.name) : '';
  const card = el('li', 'product-card');
  card.id = cardDomId(record, index);
  card.setAttribute('aria-label', `${name || 'Product'}, ${index + 1} of ${total}`);

  card.append(buildMedia(record));

  const meta = el('div', 'meta');
  if (hasValue(record.portfolio_area)) meta.append(el('span', 'badge', record.portfolio_area));
  if (hasValue(record.product_category)) meta.append(el('span', 'category', record.product_category));
  card.append(meta);

  card.append(el('h3', 'item-name', name));

  const body = el('div', 'card-body');
  body.tabIndex = 0;
  body.setAttribute('role', 'region');
  body.setAttribute('aria-label', `${name || 'Product'} capabilities and description`);
  const features = Array.isArray(record.features) ? record.features.filter(hasValue) : [];
  if (features.length) {
    body.append(el('h4', 'body-label', 'Key capabilities'));
    const list = el('ul', 'capability-list');
    features.forEach((feature) => list.append(el('li', '', feature)));
    body.append(list);
  }
  if (hasValue(record.description)) body.append(el('p', 'description', record.description));
  card.append(body);

  const actions = el('div', 'card-actions');
  if (hasValue(record.product_id)) {
    const button = el('button', 'button-primary', 'View details');
    button.type = 'button';
    button.dataset.action = JOURNEY;
    button.dataset.productId = String(record.product_id);
    button.setAttribute('aria-label', `View details for ${name || record.product_id}`);
    button.addEventListener('click', async () => {
      if (!bridge?.isConnected) return;
      const label = name ? `${name} (product_id: ${record.product_id})` : `product_id ${record.product_id}`;
      try {
        const result = await bridge.sendMessage(`View details for the Synopsys product ${label}`);
        if (result?.isError === true) button.setAttribute('aria-invalid', 'true');
      } catch (e) {
        button.setAttribute('aria-invalid', 'true');
      }
    });
    actions.append(button);
  }
  const href = safeHttps(record.source_url);
  if (href) {
    const link = el('a', 'product-link', 'Product page');
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.setAttribute('aria-label', `${name || 'Product'} product page (opens in a new tab)`);
    link.append(linkIcon());
    link.addEventListener('click', (event) => {
      if (!bridge?.isConnected) return;
      event.preventDefault();
      bridge.openLink(href);
    });
    actions.append(link);
  }
  card.append(actions);
  return card;
}

function render(block, data, bridge) {
  const result = data && typeof data === 'object' ? data : {};
  const args = result.arguments && typeof result.arguments === 'object' ? result.arguments : {};
  const records = Array.isArray(result.records)
    ? result.records.filter((r) => r && typeof r === 'object')
    : [];

  const root = el('div', 'product-results');
  const header = el('header', 'results-header');
  const title = el('h2', 'results-title');
  title.id = 'discover-synopsys-products-title';
  title.textContent = hasValue(args.portfolio_area)
    ? `Synopsys ${String(args.portfolio_area)} products`
    : 'Synopsys products';
  root.setAttribute('role', 'region');
  root.setAttribute('aria-labelledby', title.id);
  header.append(title);
  root.append(header);

  if (!records.length) {
    root.append(el('p', 'empty-note', EMPTY_TEXT));
    block.replaceChildren(root);
    return;
  }

  header.append(el('p', 'results-count', `${records.length} ${records.length === 1 ? 'product' : 'products'}`));

  const track = el('ul', 'card-track');
  track.tabIndex = 0;
  track.setAttribute('aria-label', 'Products, scroll sideways for more');
  const cards = records.map((record, i) => buildCard(record, i, records.length, bridge));
  track.append(...cards);

  const nav = el('nav', 'jump-row');
  nav.setAttribute('aria-label', 'Jump to a product');
  const jumpList = el('ul', 'jump-list');
  records.forEach((record, i) => {
    const item = document.createElement('li');
    const chip = el('a', 'jump-chip', hasValue(record.name) ? record.name : `Product ${i + 1}`);
    chip.href = `#${cards[i].id}`;
    chip.addEventListener('click', (event) => {
      event.preventDefault();
      const card = cards[i];
      const pad = parseFloat(getComputedStyle(track).paddingLeft) || 0;
      track.scrollTo({ left: card.offsetLeft - track.offsetLeft - pad, behavior: 'smooth' });
    });
    item.append(chip);
    jumpList.append(item);
  });
  nav.append(jumpList);

  const carousel = el('section', 'carousel');
  carousel.setAttribute('aria-roledescription', 'carousel');
  carousel.setAttribute('aria-label', 'Product results');
  carousel.append(track);

  root.append(nav, carousel);
  block.replaceChildren(root);
}

function applyTheme(block, context) {
  const theme = context?.theme;
  if (theme === 'dark' || theme === 'light') block.dataset.theme = theme;
}

export default async function decorate(block, bridge) {
  const connected = bridge?.isConnected === true;
  const live = connected && bridge.hostContext?.preview !== true;

  if (connected) {
    applyTheme(block, bridge.hostContext);
    bridge.onContextChange?.((context) => applyTheme(block, context || bridge.hostContext));
  }

  let data = PREVIEW_RESULT;
  if (live) {
    const toolResult = await bridge.toolResult;
    data = toolResult?.structuredContent ?? { arguments: {}, records: [] };
  }
  render(block, data, bridge);

  if (connected) bridge.autoResize(block);
}
