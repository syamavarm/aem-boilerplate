const PREVIEW_RESULT = {
  arguments: {
    query: 'chip design and implementation tools',
    portfolio_area: 'Design',
  },
  records: [
    {
      id: 'synopsys-products-1',
      name: 'Fusion Compiler',
      description: 'Fusion Compiler features a unique RTL-to-GDSII architecture that enables customers to reimagine what is possible from their designs and take the fast path to achieving maximum differentiation. It delivers superior levels of power, performance and area out-of-the-box, along with industry-best turnaround time.',
      features: [
        'Maximize PPA: Unified RTL-to-GDSII engines unlock top performance, power & area results',
        'Single Shell: Single, integrated data model architecture for unmatched capacity, scalability, & productivity',
        'Golden Signoff: Built-in signoff timing, parasitic extraction, & power analysis eliminate design iterations',
      ],
      price: null,
      image_url: 'https://images.synopsys.com/is/image/synopsys/fusion-compiler-hero?qlt=82&ts=1762538930389&$responsive$&fit=constrain&dpr=off&wid=400',
      source_url: 'https://www.synopsys.com/implementation-and-signoff/physical-implementation/fusion-compiler.html',
      product_id: 'fusion-compiler',
      portfolio_area: 'Design',
      category: 'Physical Implementation',
      product_family: null,
      purpose: 'Synthesis & Implementation',
    },
    {
      id: 'synopsys-products-2',
      name: 'Synopsys IC Compiler II',
      description: 'Synopsys IC Compiler™ II is the industry leading place and route solution that delivers best-in-class quality-of-results (QoR) for next generation designs across all market verticals and process technologies, while enabling unprecedented productivity.',
      features: [
        'Best-in-class QoR: Efficient engines, ML tech & parallel optimization tackle PPA & TTM pressures for top designs',
        'Rapid Advanced Nodes: Top foundry certification & support for rapid adoption of new advanced nodes',
        'Golden Signoff: Native signoff timing, extraction & power analysis accelerate design closure',
      ],
      price: null,
      image_url: 'https://images.synopsys.com/is/image/synopsys/ic-compiler-ii-hero-banner?qlt=82&ts=1762557960870&$responsive$&fit=constrain&dpr=off&wid=400',
      source_url: 'https://www.synopsys.com/implementation-and-signoff/physical-implementation/ic-compiler.html',
      product_id: 'ic-compiler',
      portfolio_area: 'Design',
      category: 'Physical Implementation',
      product_family: null,
      purpose: 'The Leader in Place and Route',
    },
    {
      id: 'synopsys-products-3',
      name: 'Synopsys Design Compiler NXT',
      description: 'Synopsys Design Compiler® NXT is the latest innovation in the Synopsys Design Compiler family of RTL Synthesis products, extending the market-leading synthesis position of Synopsys Design Compiler Graphical.',
      features: [
        '2X Faster Runtime: New optimization & intelligent multi-threading technologies for better scalability.',
        'Improved QoR: 12% lower power & 10% smaller area with advanced optimizations & CCD technology.',
        'Cloud-Ready: Synopsys Cloud Digital Instance provides pre-configured, simplified, automated synthesis flows.',
      ],
      price: null,
      image_url: 'https://images.synopsys.com/is/image/synopsys/design-compiler-nxt?qlt=82&ts=1762557538305&$responsive$&fit=constrain&dpr=off&wid=400',
      source_url: 'https://www.synopsys.com/implementation-and-signoff/rtl-synthesis-test/design-compiler-nxt.html',
      product_id: 'design-compiler-nxt',
      portfolio_area: 'Design',
      category: 'RTL Design and Synthesis',
      product_family: 'Design Compiler',
      purpose: 'Next-Gen RTL Synthesis',
    },
    {
      id: 'synopsys-products-4',
      name: 'PrimeTime Static Timing Analysis',
      description: "As the industry's trusted golden signoff solution, PrimeTime provides comprehensive timing, signal integrity, power, and variation-aware analysis while incorporating real-world physics effects directly into timing signoff.",
      features: [
        'Fast & Memory-Efficient: Offers rapid, memory-efficient computing using scalar, distributed and multicore processing',
        'Golden Signoff Solution: Provides a reliable signoff for timing, signal integrity, power, variations and multiphysics effects',
        'Scalable & Distributed Analysis: Handles large chip designs with distributed, scalable analysis architecture',
      ],
      price: null,
      image_url: 'https://images.synopsys.com/is/image/synopsys/signoff-product-fig6?qlt=82&ts=1728943144859&$responsive$&fit=constrain&dpr=off&wid=400',
      source_url: 'https://www.synopsys.com/implementation-and-signoff/signoff/primetime.html',
      product_id: 'primetime',
      portfolio_area: 'Design',
      category: 'Signoff',
      product_family: 'PrimeTime Suite',
      purpose: 'Design Signoff',
    },
    {
      id: 'synopsys-products-10',
      name: 'Custom Compiler',
      description: 'Synopsys Custom Compiler™, enabled with Synopsys Multiphysics Fusion™ capabilities, is a modern design environment for full-custom analog, custom digital, RF, and mixed-signal IC design.',
      features: [
        'Mixed-signal design entry, design debug, simulation management, analysis, and reporting',
        'Visually assisted layout automation that delivers 2-10X higher productivity, especially for advanced-node FinFET designs',
        'Built-in verification capabilities, including design rule checking, electromigration analysis, and parasitic extraction',
        'Integrated multiphysics HFSS-IC analysis',
      ],
      price: null,
      image_url: null,
      source_url: 'https://www.synopsys.com/implementation-and-signoff/custom-design-platform/custom-compiler.html',
      product_id: 'custom-compiler',
      portfolio_area: 'Design',
      category: 'Custom Design Family',
      product_family: 'Synopsys Custom Design Family',
      purpose: 'Analog & Custom IC Design',
    },
    {
      id: 'synopsys-products-11',
      name: 'PrimeSim HSPICE',
      description: 'PrimeSim HSPICE is the industry’s ‘gold standard’ for accurate circuit simulation and offers foundry-certified MOS device models with state-of-the-art simulation and analysis algorithms.',
      features: [
        'Foundry-certified MOS device models',
        'State-of-the-art simulation and analysis algorithms',
        'Seamlessly integrated with and empowered by other simulation engines in the PrimeSim continuum',
      ],
      price: null,
      image_url: null,
      source_url: 'https://www.synopsys.com/implementation-and-signoff/ams-simulation/primesim-hspice.html',
      product_id: 'primesim-hspice',
      portfolio_area: 'Design',
      category: 'AMS Simulation',
      product_family: 'PrimeSim',
      purpose: 'The Gold Standard for Accurate Circuit Simulation',
    },
    {
      id: 'synopsys-products-12',
      name: '3DIC Compiler',
      description: 'The Synopsys 3DIC Compiler platform enables efficient multi-die/advanced package co-design and optimization for 2.5D and 3D multi-die designs.',
      features: [
        'Seamless, in-design, signoff-quality multiphysics solvers for thermal, power integrity, signal integrity, and stress analysis, enabled by Synopsys Multiphysics Fusion capabilities',
        'Automated high-speed die-to-die routing for UCIe and HBM improves efficiency, signal integrity, and scalability.',
        'Support for a wide range of advanced packaging technologies, including interposer-based designs, silicon interposer, organic interposer, LSI bridge, fanout, and system-on-wafer, provides flexibility.',
        'Support for major foundries including TSMC, Samsung, Intel Foundry, GlobalFoundries, Rapidus, and UMC.',
        'Integration with silicon-proven Synopsys IP streamlines implementation and IP integration.',
        'Combination of 3DIC Compiler, Synopsys TestMAX and Silicon Lifecycle Management solutions enables test, repair, & analytics functions.',
      ],
      price: null,
      image_url: 'https://images.synopsys.com/is/image/synopsys/3dic-compiler-fig1-1?qlt=82&ts=1759774074176&$responsive$&fit=constrain&dpr=off&wid=400',
      source_url: 'https://www.synopsys.com/implementation-and-signoff/3dic-design.html',
      product_id: '3dic-design',
      portfolio_area: 'Design',
      category: null,
      product_family: null,
      purpose: 'Multi-die Design',
    },
    {
      id: 'synopsys-products-13',
      name: 'TestMAX ATPG',
      description: 'Synopsys TestMAX™ ATPG is Synopsys’ state-of-the-art pattern generation solution that enables design teams to meet their test quality and cost goals with unprecedented speed.',
      features: [
        'Generates high-coverage test patterns in hours instead of days',
        'Lowers test time and cost with fewer patterns than existing solutions',
        'Enables highly efficient utilization of hardware resources for ATPG',
        'Ensures easy, risk-free deployment into design and test flows',
      ],
      price: null,
      image_url: null,
      source_url: 'https://www.synopsys.com/implementation-and-signoff/test-automation/testmax-atpg.html',
      product_id: 'testmax-atpg',
      portfolio_area: 'Design',
      category: 'Test Automation',
      product_family: 'TestMAX',
      purpose: 'Advanced Pattern Generation',
    },
  ],
};

const SVG_NS = 'http://www.w3.org/2000/svg';
let instanceCount = 0;

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function svg(viewBox, size, className, shapes) {
  const root = document.createElementNS(SVG_NS, 'svg');
  root.setAttribute('viewBox', viewBox);
  root.setAttribute('width', String(size));
  root.setAttribute('height', String(size));
  root.setAttribute('aria-hidden', 'true');
  root.setAttribute('focusable', 'false');
  if (className) root.setAttribute('class', className);
  shapes.forEach(([tag, attrs]) => {
    const shape = document.createElementNS(SVG_NS, tag);
    Object.entries(attrs).forEach(([k, v]) => shape.setAttribute(k, v));
    root.append(shape);
  });
  return root;
}

const STROKE = {
  fill: 'none', stroke: 'currentColor', 'stroke-linecap': 'round', 'stroke-linejoin': 'round',
};

function chevron(d) {
  return svg('0 0 16 16', 16, '', [['path', { ...STROKE, d, 'stroke-width': '1.6' }]]);
}

function linkIcon() {
  return svg('0 0 16 16', 14, 'link-icon', [['path', {
    ...STROKE, d: 'M6 3.5H3.5v9h9V10M9 3.5h3.5V7M12.5 3.5 7 9', 'stroke-width': '1.5',
  }]]);
}

function chipIcon() {
  return svg('0 0 24 24', 28, 'fallback-icon', [
    ['rect', {
      x: '6', y: '6', width: '12', height: '12', rx: '2', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.5',
    }],
    ['path', {
      d: 'M9 3v3M12 3v3M15 3v3M9 18v3M12 18v3M15 18v3M3 9h3M3 12h3M3 15h3M18 9h3M18 12h3M18 15h3',
      stroke: 'currentColor',
      'stroke-width': '1.5',
      'stroke-linecap': 'round',
    }],
  ]);
}

function str(value) {
  if (value === undefined || value === null) return '';
  if (typeof value === 'string') return value.trim();
  if (typeof value === 'number' || typeof value === 'boolean') return String(value);
  return '';
}

function safeUrl(value, schemes) {
  const raw = str(value);
  if (!raw) return '';
  try {
    const url = new URL(raw);
    return schemes.includes(url.protocol) ? url.href : '';
  } catch (e) {
    return '';
  }
}

function imageFallback() {
  const box = el('div', 'image-fallback');
  box.append(chipIcon(), el('span', 'fallback-label', 'No product image'));
  return box;
}

function titleFor(args, hasRecords) {
  if (!hasRecords) return 'Synopsys products';
  const area = str(args.portfolio_area);
  if (area) return `${area} products`;
  const category = str(args.category);
  if (category) return `${category} products`;
  return 'Synopsys products';
}

function render(block, data, bridge) {
  instanceCount += 1;
  const uid = `ssp${instanceCount}`;
  const result = data && typeof data === 'object' ? data : {};
  const args = result.arguments && typeof result.arguments === 'object' ? result.arguments : {};
  const records = (Array.isArray(result.records) ? result.records : [])
    .filter((r) => r && typeof r === 'object');

  const send = (text) => {
    if (!bridge?.isConnected) return;
    Promise.resolve(bridge.sendMessage(text)).catch(() => {});
  };

  const root = el('div', 'product-search');
  const header = el('header', 'results-header');
  const heading = el('div', 'results-heading');
  const title = titleFor(args, records.length > 0);
  heading.append(el('h2', 'results-title', title));
  header.append(heading);
  root.append(header);

  if (!records.length) {
    heading.append(el('p', 'results-count', 'No Synopsys products matched. Try a different product name, category or portfolio area in the chat.'));
    block.replaceChildren(root);
    return;
  }

  heading.append(el('p', 'results-count', `${records.length} ${records.length === 1 ? 'product' : 'products'}`));

  const trackId = `${uid}-carousel`;
  const hintId = `${uid}-compare-hint`;
  const multi = records.length > 1;

  const nav = el('div', 'carousel-nav');
  const prev = el('button', 'nav-button nav-prev');
  prev.type = 'button';
  prev.setAttribute('aria-label', 'Previous products');
  prev.setAttribute('aria-controls', trackId);
  prev.disabled = true;
  prev.append(chevron('M10 3.5 5.5 8l4.5 4.5'));
  const next = el('button', 'nav-button nav-next');
  next.type = 'button';
  next.setAttribute('aria-label', 'Next products');
  next.setAttribute('aria-controls', trackId);
  next.append(chevron('M6 3.5 10.5 8 6 12.5'));
  nav.append(prev, next);
  if (multi) header.append(nav);

  // Category index: one chip per category (or portfolio area when the category is empty).
  const groups = [];
  const groupMap = new Map();
  const itemIds = records.map((r, i) => `${uid}-item-${i}`);
  records.forEach((r, i) => {
    const label = str(r.category) || str(r.portfolio_area);
    if (!label) return;
    if (!groupMap.has(label)) {
      const group = { label, count: 0, first: i };
      groupMap.set(label, group);
      groups.push(group);
    }
    groupMap.get(label).count += 1;
  });

  const track = el('ul', 'carousel-track');
  track.id = trackId;
  track.tabIndex = 0;
  const items = [];

  const scrollToItem = (index) => {
    const item = items[index];
    if (!item) return;
    items.forEach((li) => li.classList.remove('is-target'));
    item.classList.add('is-target');
    const pad = parseFloat(getComputedStyle(track).paddingLeft || '0') || 0;
    track.scrollTo({ left: item.offsetLeft - track.offsetLeft - pad });
  };

  if (groups.length) {
    const catNav = el('nav', 'category-nav');
    catNav.setAttribute('aria-label', 'Jump to category');
    const list = el('ul', 'category-index');
    groups.forEach((g) => {
      const li = el('li');
      const chip = el('a', 'index-chip');
      chip.href = `#${itemIds[g.first]}`;
      chip.append(
        el('span', 'chip-label', g.label),
        document.createTextNode(' '),
        el('span', 'chip-count', String(g.count)),
      );
      chip.addEventListener('click', (event) => {
        event.preventDefault();
        scrollToItem(g.first);
      });
      li.append(chip);
      list.append(li);
    });
    catNav.append(list);
    root.append(catNav);
  }

  const section = el('section', 'carousel');
  section.setAttribute('aria-roledescription', 'carousel');
  section.setAttribute('aria-label', title);

  const selected = [];
  const checks = [];
  const compareButton = el('button', 'button-secondary compare-button', 'Compare');
  compareButton.type = 'button';
  compareButton.disabled = true;

  const syncCompare = () => {
    const full = selected.length >= 2;
    checks.forEach(({ input, record }) => {
      input.disabled = full && !selected.includes(record);
    });
    items.forEach((li, i) => li.classList.toggle('is-selected', selected.includes(records[i])));
    compareButton.disabled = selected.length !== 2;
  };

  records.forEach((record, i) => {
    const name = str(record.name);
    const productId = str(record.product_id);
    const li = el('li', 'carousel-item');
    li.id = itemIds[i];
    const article = el('article', 'item');
    article.setAttribute('aria-roledescription', 'slide');
    const nameId = `${uid}-name-${i}`;
    article.setAttribute('aria-labelledby', nameId);

    const path = el('p', 'item-path');
    const area = str(record.portfolio_area);
    const category = str(record.category);
    if (area) path.append(el('span', 'path-area', area));
    if (area && category) {
      const sep = el('span', 'path-sep', '›');
      sep.setAttribute('aria-hidden', 'true');
      path.append(sep);
    }
    if (category) path.append(el('span', 'path-category', category));
    article.append(path);

    const frame = el('div', 'image-frame');
    const src = safeUrl(record.image_url, ['https:']);
    if (src) {
      const img = el('img', 'item-image');
      img.alt = name;
      img.width = 400;
      img.height = 300;
      img.decoding = 'async';
      img.addEventListener('error', () => { img.replaceWith(imageFallback()); }, { once: true });
      img.src = src;
      frame.append(img);
    } else {
      frame.append(imageFallback());
    }
    article.append(frame);

    const body = el('div', 'item-body');
    const h3 = el('h3', 'item-name', name);
    h3.id = nameId;
    body.append(h3);
    body.append(el('p', 'item-purpose', str(record.purpose)));
    const badgeSlot = el('div', 'badge-slot');
    const family = str(record.product_family);
    if (family) badgeSlot.append(el('span', 'badge', family));
    body.append(badgeSlot);
    body.append(el('p', 'item-description', str(record.description)));
    const href = safeUrl(record.source_url, ['https:']);
    if (href) {
      const link = el('a', 'item-link', 'Product page');
      link.href = href;
      link.target = '_blank';
      link.rel = 'noopener';
      link.append(linkIcon());
      link.addEventListener('click', (event) => {
        if (!bridge?.isConnected) return;
        event.preventDefault();
        Promise.resolve(bridge.openLink(href)).catch(() => {});
      });
      body.append(link);
    } else {
      body.append(el('span', 'item-link link-slot'));
    }
    article.append(body);

    const actions = el('div', 'item-actions');
    const view = el('button', 'button-primary view-button', 'View details');
    view.type = 'button';
    if (productId) {
      view.dataset.productId = productId;
      view.addEventListener('click', () => {
        send(`Show details for ${name || productId} (${productId})`);
      });
    } else {
      view.classList.add('is-hidden');
      view.disabled = true;
    }
    actions.append(view);

    const toggle = el('label', 'compare-toggle');
    const input = el('input', 'compare-check');
    input.type = 'checkbox';
    input.value = productId;
    input.setAttribute('aria-describedby', hintId);
    toggle.append(input, el('span', '', 'Compare'));
    if (!productId || !multi) {
      toggle.classList.add('is-hidden');
      input.disabled = true;
    }
    input.addEventListener('change', () => {
      const at = selected.indexOf(record);
      if (input.checked && at < 0) {
        if (selected.length >= 2) {
          input.checked = false;
          return;
        }
        selected.push(record);
      } else if (!input.checked && at >= 0) {
        selected.splice(at, 1);
      }
      syncCompare();
    });
    if (productId && multi) checks.push({ input, record });
    actions.append(toggle);
    article.append(actions);

    li.append(article);
    items.push(li);
    track.append(li);
  });

  section.append(track);
  root.append(section);

  const updateNav = () => {
    const max = track.scrollWidth - track.clientWidth;
    prev.disabled = track.scrollLeft <= 1;
    next.disabled = track.scrollLeft >= max - 1;
  };
  const step = () => {
    const first = items[0];
    const gap = parseFloat(getComputedStyle(track).columnGap || '0') || 0;
    return first ? first.getBoundingClientRect().width + gap : track.clientWidth;
  };
  prev.addEventListener('click', () => track.scrollBy({ left: -step() }));
  next.addEventListener('click', () => track.scrollBy({ left: step() }));
  track.addEventListener('scroll', updateNav, { passive: true });

  if (multi && checks.length >= 2) {
    const bar = el('footer', 'compare-bar');
    const hint = el('p', 'compare-hint', 'Select two products to compare.');
    hint.id = hintId;
    compareButton.addEventListener('click', () => {
      if (selected.length !== 2) return;
      const [a, b] = selected;
      const nameA = str(a.name) || str(a.product_id);
      const nameB = str(b.name) || str(b.product_id);
      send(`Compare ${nameA} and ${nameB} (${str(a.product_id)}, ${str(b.product_id)})`);
    });
    bar.append(hint, compareButton);
    root.append(bar);
  }

  block.replaceChildren(root);
  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(updateNav).observe(track);
  } else {
    requestAnimationFrame(updateNav);
  }
}

export default async function decorate(block, bridge) {
  const live = Boolean(bridge?.isConnected) && bridge.hostContext?.preview !== true;

  if (bridge?.isConnected) {
    const applyTheme = (ctx) => {
      const theme = ctx?.theme;
      if (theme === 'light' || theme === 'dark') block.dataset.theme = theme;
    };
    applyTheme(bridge.hostContext);
    bridge.onContextChange((ctx) => applyTheme(ctx));
  }

  let data = PREVIEW_RESULT;
  if (live) {
    try {
      const result = await bridge.toolResult;
      const content = result?.structuredContent;
      data = content && typeof content === 'object' ? content : { arguments: {}, records: [] };
    } catch (e) {
      data = { arguments: {}, records: [] };
    }
  }

  render(block, data, bridge);

  if (bridge?.isConnected) bridge.autoResize(block);
}
