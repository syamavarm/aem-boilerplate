const PREVIEW_RESULT = {
  arguments: {
    portfolio: 'Design (EDA)',
  },
  records: [
    {
      id: 'synopsys-products-1',
      name: 'Fusion Compiler',
      description: 'Fusion Compiler features a unique RTL-to-GDSII architecture that delivers superior levels of power, performance and area out-of-the-box, along with industry-best turnaround time.',
      features: [
        'Maximize PPA: Unified RTL-to-GDSII engines unlock top performance, power & area results',
        'Single Shell: Single, integrated data model architecture for unmatched capacity, scalability, & productivity',
        'Golden Signoff: Built-in signoff timing, parasitic extraction, & power analysis eliminate design iterations',
      ],
      price: null,
      image_url: 'https://images.synopsys.com/is/image/synopsys/fusion-compiler-hero?qlt=82&ts=1762538930389&$responsive$&fit=constrain&dpr=off&wid=400',
      source_url: 'https://www.synopsys.com/implementation-and-signoff/physical-implementation/fusion-compiler.html',
      product_id: 'fusion-compiler',
      portfolio: 'Design (EDA)',
      category: 'Physical Implementation',
      summary: 'Achieve Your Simply Better PPA™',
    },
    {
      id: 'synopsys-products-2',
      name: 'Synopsys IC Compiler II',
      description: 'Synopsys IC Compiler II is the industry leading place and route solution that delivers best-in-class quality-of-results (QoR) for next generation designs across all market verticals and process technologies.',
      features: [
        'Best-in-class QoR: Efficient engines, ML tech & parallel optimization tackle PPA & TTM pressures for top designs',
        'Rapid Advanced Nodes: Top foundry certification & support for rapid adoption of new advanced nodes',
        'Golden Signoff: Native signoff timing, extraction & power analysis accelerate design closure',
        'Flat and hierarchical design planning, early design exploration, congestion aware placement and optimization, clock tree synthesis',
        'Signoff IR drop driven optimization, PrimeTime delay calculation, exhaustive path based analysis (PBA) and signoff ECO within place and route',
      ],
      price: null,
      image_url: 'https://images.synopsys.com/is/image/synopsys/ic-compiler-ii-hero-banner?qlt=82&ts=1762557960870&$responsive$&fit=constrain&dpr=off&wid=400',
      source_url: 'https://www.synopsys.com/implementation-and-signoff/physical-implementation/ic-compiler.html',
      product_id: 'ic-compiler',
      portfolio: 'Design (EDA)',
      category: 'Physical Implementation',
      summary: 'The Leader in Place and Route',
    },
    {
      id: 'synopsys-products-3',
      name: 'PrimeTime Static Timing Analysis',
      description: "The PrimeTime Suite, enabled with Synopsys Multiphysics Fusion capabilities, is the industry's trusted golden signoff solution, providing comprehensive timing, signal integrity, power, and variation-aware analysis for advanced SoC and multi-die designs.",
      features: [
        'Fast & Memory-Efficient: rapid, memory-efficient computing using scalar, distributed and multicore processing',
        'Golden Signoff Solution: reliable signoff for timing, signal integrity, power, variations and multiphysics effects',
        'Scalable & Distributed Analysis: handles large chip designs with distributed, scalable analysis architecture',
        'Crosstalk delay and signal integrity analysis',
        'Parametric on-chip variation (POCV)',
        'Hierarchical analysis',
        'Distributed multi-scenario analysis',
        'IR-aware, thermal-aware and stress-aware timing analysis',
        'Aging-aware STA',
      ],
      price: null,
      image_url: 'https://images.synopsys.com/is/image/synopsys/signoff-product-fig6?qlt=82&ts=1728943144859&$responsive$&fit=constrain&dpr=off&wid=400',
      source_url: 'https://www.synopsys.com/implementation-and-signoff/signoff/primetime.html',
      product_id: 'primetime',
      portfolio: 'Design (EDA)',
      category: 'Signoff',
      summary: 'The Golden Signoff Solution',
    },
    {
      id: 'synopsys-products-4',
      name: 'PrimePower: RTL to Signoff Power Analysis',
      description: 'The Synopsys PrimePower product family enables accurate power analysis for block-level and full-chip designs starting from RTL, through the different stages of implementation, and leading to power signoff.',
      features: [
        'PrimePower RTL: RTL power estimation leveraging the Predictive Engine from RTL Architect',
        'RTL average, peak, glitch, clock, dynamic, leakage, and multi-voltage power analysis & reporting',
        'Vectorless average and target power what-if analysis',
        'Gate-level average, peak, glitch, clock, dynamic, leakage, and multi-voltage power analysis & reporting',
        'Glitch-aware SAIF file generation for implementation power recovery and ECO signoff',
        'Efficient IPF, STA, & glitch-aware FSDB file generation for use in Ansys RedHawk IR-drop analysis',
        'Advanced node analysis and signoff including Cell-EM, context-aware leakage, and CCS support',
        'Graphical debug and waveform visualization',
      ],
      price: null,
      image_url: 'https://images.synopsys.com/is/image/synopsys/signoff-product-fig4?qlt=82&ts=1729273294173&$responsive$&fit=constrain&dpr=off&wid=400',
      source_url: 'https://www.synopsys.com/implementation-and-signoff/signoff/primepower.html',
      product_id: 'primepower',
      portfolio: 'Design (EDA)',
      category: 'Signoff',
      summary: 'The Synopsys PrimePower product family enables accurate power analysis for block-level and full-chip designs starting from RTL, through the different stages of implementation, and leading to power signoff.',
    },
    {
      id: 'synopsys-products-5',
      name: 'Synopsys RedHawk-SC',
      description: 'Synopsys RedHawk-SC, power integrity signoff solution, delivers comprehensive voltage drop and electromigration analysis for full-chip and multi-die designs.',
      features: [
        'Certified Signoff Accuracy: trusted voltage drop and electromigration signoff',
        'Fast Full-Chip Analysis: cloud-optimized architecture enables fast, scalable signoff',
        'Comprehensive Coverage: identify power integrity issues across activity scenarios and noise sources',
        'Multiphysics Fusion: precise root-cause analytics and what-if analysis',
        'Cloud-Optimized Elastic Compute Architecture',
        'Root-Cause Analytics, Comprehensive Coverage with SigmaDVD and SigmaAV',
        'Thermal-Aware Electromigration Analysis',
        'Chip-Package-System Analysis',
        'Multi-die EMIR Analysis',
        'AI-Driven Agentic Design',
      ],
      price: null,
      image_url: 'https://images.synopsys.com/is/image/synopsys/rhsc-power-integrity?qlt=82&ts=1764090019224&$responsive$&fit=constrain&dpr=off&wid=400',
      source_url: 'https://www.synopsys.com/implementation-and-signoff/signoff/redhawk-sc.html',
      product_id: 'redhawk-sc',
      portfolio: 'Design (EDA)',
      category: 'Signoff',
      summary: 'Power Integrity and Reliability Signoff',
    },
    {
      id: 'synopsys-products-6',
      name: 'Synopsys StarRC',
      description: "Synopsys StarRC is the EDA industry's gold standard for parasitic extraction, providing a silicon accurate and high-performance extraction solution for SoC, custom digital, analog/mixed-signal, memory IC and 3DIC designs.",
      features: [
        "Superior Performance: StarRC's algorithms & distributed processing enable faster runtimes & better scalability",
        'Improved Accuracy: Accurate prediction of resistance, capacitance, & inductance optimizes design performance',
        'Ecosystem Support: Supports standard file formats & integrates with design tools for a faster time-to-market',
        'In-built field solver Rapid3D',
        '2.5D and 3DIC extraction support',
      ],
      price: null,
      image_url: 'https://images.synopsys.com/is/image/synopsys/silicon-microchip-hero?qlt=82&ts=1762558303764&$responsive$&fit=constrain&dpr=off&wid=400',
      source_url: 'https://www.synopsys.com/implementation-and-signoff/signoff/starrc.html',
      product_id: 'starrc',
      portfolio: 'Design (EDA)',
      category: 'Signoff',
      summary: 'Golden Signoff Parasitic Extraction',
    },
    {
      id: 'synopsys-products-16',
      name: 'PrimeSim HSPICE',
      description: "PrimeSim HSPICE is the industry's gold standard for accurate circuit simulation and offers foundry-certified MOS device models with state-of-the-art simulation and analysis algorithms.",
      features: [
        'Foundry-certified MOS device models',
        'Chip/package/board/backplane signal integrity simulation',
        'Cell and memory characterization',
        'Analog mixed signal IC design',
      ],
      price: null,
      image_url: null,
      source_url: 'https://www.synopsys.com/implementation-and-signoff/ams-simulation/primesim-hspice.html',
      product_id: 'primesim-hspice',
      portfolio: 'Design (EDA)',
      category: 'AMS Simulation',
      summary: 'The Gold Standard for Accurate Circuit Simulation',
    },
    {
      id: 'synopsys-products-17',
      name: 'PrimeSim XA',
      description: 'PrimeSim XA simulator is the leading FastSPICE for SRAM, Custom Digital and mixed-signal verification, delivering superior performance and capacity while maintaining SPICE accuracy.',
      features: [
        'Advanced simulation intelligence automatically recognizes devices, topologies and hierarchies',
        'Fully integrated with PrimeWave design environment and waveform viewer',
        'Key engine inside PrimeSim Reliability Analysis (Fault simulation, Static Circuit Check, IR/EM, Variation)',
      ],
      price: null,
      image_url: null,
      source_url: 'https://www.synopsys.com/implementation-and-signoff/ams-simulation/primesim-xa.html',
      product_id: 'primesim-xa',
      portfolio: 'Design (EDA)',
      category: 'AMS Simulation',
      summary: 'Performance and Capacity for SRAM, Custom Digital, and Mixed-signal Verification',
    },
    {
      id: 'synopsys-products-18',
      name: 'Custom Compiler',
      description: 'Synopsys Custom Compiler, enabled with Synopsys Multiphysics Fusion capabilities, is a modern design environment for full-custom analog, custom digital, RF, and mixed-signal IC design.',
      features: [
        'Mixed-signal design entry, design debug, simulation management, analysis, and reporting',
        'Fast, user-friendly polygon editing and visually assisted automation that delivers 2-10X higher productivity',
        'Built-in verification capabilities, including design rule checking, electromigration analysis, and parasitic extraction',
        'Integrated multiphysics HFSS-IC analysis',
        'Support for templates, early parasitic simulation, and multiphysics-aware analysis',
      ],
      price: null,
      image_url: null,
      source_url: 'https://www.synopsys.com/implementation-and-signoff/custom-design-platform/custom-compiler.html',
      product_id: 'custom-compiler',
      portfolio: 'Design (EDA)',
      category: 'Custom Design Family',
      summary: 'Best-in-Class Technology for Custom Design',
    },
    {
      id: 'synopsys-products-19',
      name: '3DIC Compiler',
      description: 'The Synopsys 3DIC Compiler platform enables efficient multi-die/advanced package co-design and optimization for 2.5D and 3D multi-die designs.',
      features: [
        'Seamless, in-design, signoff-quality multiphysics solvers for thermal, power integrity, signal integrity, and stress analysis',
        'Automated high-speed die-to-die routing for UCIe and HBM',
        'Support for advanced packaging technologies including silicon interposer, organic interposer, LSI bridge, fanout, and system-on-wafer',
        'Support for major foundries including TSMC, Samsung, Intel Foundry, GlobalFoundries, Rapidus, and UMC',
        'Integration with silicon-proven Synopsys IP',
        'Combination with Synopsys TestMAX and Silicon Lifecycle Management solutions enables test, repair, & analytics functions',
      ],
      price: null,
      image_url: 'https://images.synopsys.com/is/image/synopsys/3dic-compiler-fig1-1?qlt=82&ts=1759774074176&$responsive$&fit=constrain&dpr=off&wid=400',
      source_url: 'https://www.synopsys.com/implementation-and-signoff/3dic-design.html',
      product_id: '3dic-design',
      portfolio: 'Design (EDA)',
      category: 'Multi-die Design',
      summary: 'The Industry’s Only Unified Exploration-to-Signoff Platform for 2.5D and 3D Multi-Die Designs',
    },
  ],
};

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = String(text);
  return node;
}

function str(value) {
  if (value === undefined || value === null) return '';
  return String(value).trim();
}

function safeHref(value) {
  const url = str(value);
  if (!url) return '';
  try {
    const parsed = new URL(url);
    if (parsed.protocol === 'https:' || parsed.protocol === 'tel:') return parsed.href;
  } catch (e) {
    return '';
  }
  return '';
}

function safeImage(value) {
  const url = str(value);
  if (!url) return '';
  try {
    const parsed = new URL(url);
    if (parsed.protocol === 'https:') return parsed.href;
    if (parsed.protocol === 'data:' && /^data:image\//i.test(url)) return url;
  } catch (e) {
    return '';
  }
  return '';
}

function anchorId(record, index) {
  const key = str(record.product_id) || str(record.id) || String(index + 1);
  return `product-${key.toLowerCase().replace(/[^a-z0-9_-]+/g, '-')}`;
}

function buildTitle(args) {
  const parts = [str(args.portfolio), str(args.category)].filter(Boolean);
  return parts.length ? `${parts.join(' · ')} products` : 'Synopsys products';
}

function countLabel(n) {
  return n === 1 ? '1 product' : `${n} products`;
}

function visuallyHidden(text) {
  return el('span', 'visually-hidden', text);
}

function blankSlot(node) {
  node.classList.add('slot-empty');
  node.setAttribute('aria-hidden', 'true');
  return node;
}

function missingImage() {
  return el('span', 'image-missing', 'No product image');
}

function renderImage(record, name) {
  const frame = el('div', 'image-frame');
  const src = safeImage(record.image_url);
  if (!src) {
    frame.append(missingImage());
    return frame;
  }
  const img = document.createElement('img');
  img.alt = name;
  img.width = 96;
  img.height = 72;
  img.decoding = 'async';
  img.addEventListener('error', () => {
    frame.replaceChildren(missingImage());
  }, { once: true });
  img.src = src;
  frame.append(img);
  return frame;
}

function renderCard(record, index, total, ctx) {
  const name = str(record.name);
  const productId = str(record.product_id);
  const card = el('li', 'product-card');
  card.id = anchorId(record, index);
  card.setAttribute('aria-label', `${index + 1} of ${total}${name ? `: ${name}` : ''}`);

  const head = el('div', 'card-head');
  head.append(renderImage(record, name));
  const title = el('h3', 'item-name', name);
  if (!name) blankSlot(title);
  head.append(title);
  card.append(head);

  const category = str(record.category);
  const badge = el('span', 'badge', category || '\u00a0');
  if (!category) blankSlot(badge);
  card.append(badge);

  const summary = str(record.summary);
  const summaryNode = el('p', 'item-summary', summary);
  if (!summary) blankSlot(summaryNode);
  card.append(summaryNode);

  const description = str(record.description);
  const showDescription = description && description !== summary;
  const descNode = el('p', 'item-description', showDescription ? description : '');
  if (!showDescription) blankSlot(descNode);
  card.append(descNode);

  const features = Array.isArray(record.features)
    ? record.features.map(str).filter(Boolean)
    : [];
  const featureBox = el('div', 'item-features');
  const featureCount = el(
    'p',
    'features-count',
    features.length === 1 ? '1 key feature' : `${features.length} key features`,
  );
  if (!features.length) blankSlot(featureCount);
  featureBox.append(featureCount);
  const list = el('ul', 'features-list');
  for (let i = 0; i < 2; i += 1) {
    const item = el('li', '', features[i] || '');
    if (!features[i]) blankSlot(item);
    list.append(item);
  }
  featureBox.append(list);
  card.append(featureBox);

  const href = safeHref(record.source_url);
  if (href) {
    const link = el('a', 'item-link', 'Product page');
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.append(visuallyHidden(`: ${name || 'product'} (opens in a new tab)`));
    link.addEventListener('click', (event) => {
      if (ctx.bridge?.isConnected && href.startsWith('https:')) {
        event.preventDefault();
        Promise.resolve(ctx.bridge.openLink(href)).catch(() => {});
      }
    });
    card.append(link);
  } else {
    card.append(blankSlot(el('span', 'item-link', 'Product page')));
  }

  const actions = el('div', 'card-actions');
  const pick = el('label', 'compare-pick');
  const box = document.createElement('input');
  box.type = 'checkbox';
  box.name = 'compare';
  box.value = productId;
  if (!productId) box.disabled = true;
  pick.append(box, document.createTextNode(' '), el('span', '', 'Compare'));
  actions.append(pick);

  const view = el('button', 'button-primary', 'View details');
  view.type = 'button';
  if (productId) view.dataset.productId = productId;
  if (name) view.append(visuallyHidden(` for ${name}`));
  view.addEventListener('click', () => {
    const label = name || productId;
    if (!label) return;
    ctx.send(productId ? `Show details for ${label} (${productId})` : `Show details for ${label}`);
  });
  actions.append(view);
  card.append(actions);

  ctx.picks.push({ box, name: name || productId, productId });
  box.addEventListener('change', () => ctx.updateSelection());
  return card;
}

function renderHeader(titleText, countText) {
  const header = el('header', 'browser-header');
  header.append(el('h2', 'browser-title', titleText));
  if (countText) header.append(el('p', 'browser-count', countText));
  return header;
}

function renderChips(records, carousel) {
  const groups = [];
  const seen = new Map();
  records.forEach((record, index) => {
    const category = str(record.category);
    if (!category) return;
    if (!seen.has(category)) {
      const group = { category, count: 0, target: anchorId(record, index) };
      seen.set(category, group);
      groups.push(group);
    }
    seen.get(category).count += 1;
  });
  if (groups.length < 2) return null;
  const nav = el('nav', 'category-index');
  nav.setAttribute('aria-label', 'Jump to category');
  const list = el('ul', 'chip-list');
  groups.forEach((group) => {
    const item = el('li');
    const chip = el('a', 'chip', group.category);
    chip.href = `#${group.target}`;
    chip.append(document.createTextNode(' '), el('span', 'chip-count', group.count));
    chip.addEventListener('click', (event) => {
      event.preventDefault();
      const card = carousel.querySelector(`#${group.target}`);
      if (!card) return;
      carousel.scrollTo({ left: Math.max(0, card.offsetLeft - 16) });
      card.focus({ preventScroll: true });
    });
    item.append(chip);
    list.append(item);
  });
  nav.append(list);
  return nav;
}

function renderBrowser(root, data, bridge) {
  const result = data && typeof data === 'object' ? data : {};
  const args = result.arguments && typeof result.arguments === 'object' ? result.arguments : {};
  const records = Array.isArray(result.records)
    ? result.records.filter((r) => r && typeof r === 'object')
    : [];

  const browser = el('div', 'product-browser');
  const notice = el('p', 'send-error');
  notice.setAttribute('role', 'status');
  notice.hidden = true;

  if (!records.length) {
    browser.append(renderHeader('Synopsys products'));
    browser.append(el('p', 'state-line', 'No products matched. Try a different portfolio, category or product name in the chat.'));
    root.replaceChildren(browser);
    return;
  }

  const ctx = {
    bridge,
    picks: [],
    async send(prompt) {
      if (!bridge?.isConnected) return;
      notice.hidden = true;
      try {
        const res = await bridge.sendMessage(prompt);
        if (res?.isError === true) throw new Error('delivery failed');
      } catch (e) {
        notice.textContent = 'The message could not be sent. Try again.';
        notice.hidden = false;
      }
    },
    updateSelection() {},
  };

  browser.append(renderHeader(buildTitle(args), countLabel(records.length)));

  const carousel = el('section', 'carousel');
  carousel.setAttribute('role', 'region');
  carousel.setAttribute('aria-roledescription', 'carousel');
  carousel.setAttribute('aria-label', 'Products');
  carousel.tabIndex = 0;
  const track = el('ul', 'card-track');
  records.forEach((record, index) => {
    const card = renderCard(record, index, records.length, ctx);
    card.tabIndex = -1;
    track.append(card);
  });
  carousel.append(track);

  const chips = renderChips(records, carousel);
  if (chips) browser.append(chips);
  browser.append(carousel);

  if (records.length >= 2) {
    const bar = el('div', 'compare-bar');
    const status = el('p', 'compare-status', 'Select two products to compare');
    status.setAttribute('aria-live', 'polite');
    const compare = el('button', 'button-secondary', 'Compare');
    compare.type = 'button';
    compare.disabled = true;
    bar.append(status, compare);
    browser.append(bar);

    const selected = () => ctx.picks.filter((p) => p.box.checked);
    ctx.updateSelection = () => {
      const chosen = selected();
      ctx.picks.forEach((p) => {
        if (!p.box.checked) p.box.disabled = !p.productId || chosen.length >= 2;
      });
      if (chosen.length === 0) status.textContent = 'Select two products to compare';
      else if (chosen.length === 1) status.textContent = '1 of 2 selected';
      else status.textContent = '2 selected';
      compare.disabled = chosen.length !== 2;
    };
    compare.addEventListener('click', () => {
      const chosen = selected();
      if (chosen.length !== 2) return;
      const [a, b] = chosen;
      ctx.send(`Compare ${a.name} and ${b.name} (${a.productId}, ${b.productId})`);
    });
  } else {
    ctx.picks.forEach((p) => { p.box.closest('.compare-pick').classList.add('slot-empty'); });
  }

  browser.append(notice);
  root.replaceChildren(browser);
}

function renderLoading(root) {
  const browser = el('div', 'product-browser');
  browser.setAttribute('aria-busy', 'true');
  browser.append(renderHeader('Synopsys products', 'Loading products…'));
  const carousel = el('div', 'carousel');
  const track = el('ul', 'card-track');
  for (let i = 0; i < 3; i += 1) {
    const card = el('li', 'product-card skeleton-card');
    card.setAttribute('aria-hidden', 'true');
    track.append(card);
  }
  carousel.append(track);
  browser.append(carousel);
  root.replaceChildren(browser);
}

function renderError(root) {
  const browser = el('div', 'product-browser');
  browser.append(renderHeader('Synopsys products'));
  browser.append(el('p', 'state-line', 'Products could not be loaded. Ask again in the chat.'));
  root.replaceChildren(browser);
}

function applyTheme(block, context) {
  const theme = context?.theme;
  if (theme === 'dark' || theme === 'light') block.dataset.theme = theme;
}

export default async function decorate(block, bridge) {
  const connected = Boolean(bridge?.isConnected);
  const live = connected && bridge.hostContext?.preview !== true;

  if (connected) {
    applyTheme(block, bridge.hostContext);
    bridge.onContextChange((context) => applyTheme(block, context));
  }

  if (!live) {
    renderBrowser(block, PREVIEW_RESULT, bridge);
    if (connected) bridge.autoResize(block);
    return;
  }

  renderLoading(block);
  bridge.autoResize(block);
  try {
    const result = await bridge.toolResult;
    const content = result?.structuredContent;
    if (!content || typeof content !== 'object' || !Array.isArray(content.records)) {
      renderError(block);
    } else {
      renderBrowser(block, content, bridge);
    }
  } catch (e) {
    renderError(block);
  }
}
