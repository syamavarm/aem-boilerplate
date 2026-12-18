const PREVIEW_RESULT = {
  arguments: {
    product_id: 'fusion-compiler',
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
      ip_category: null,
      interface_or_standard: null,
      target_markets: [],
      process_nodes: [],
      capabilities: [
        'Unified RTL-to-GDSII engines unlock top performance, power & area results',
        'Single, integrated data model architecture for unmatched capacity, scalability, & productivity',
        'Built-in signoff timing, parasitic extraction, & power analysis eliminate design iterations',
      ],
      applications: [],
      related_resources: [
        {
          title: 'Using AI to Accelerate Chip Design: Dynamic, Adaptive Flows',
          type: 'Blog',
          url: 'https://www.synopsys.com/blogs/chip-design/ai-chip-design-adaptive-flows.html',
        },
        {
          title: 'Beyond Human Reach: Meeting Design Targets Faster With AI-Driven Optimization',
          type: 'Blog',
          url: 'https://semiengineering.com/beyond-human-reach-meeting-design-targets-faster-with-ai-driven-optimization/',
        },
        {
          title: 'AI-designed Chips Reach Scale with First 100 Commercial Tape-outs Using Synopsys Technology',
          type: 'News Release',
          url: 'https://news.synopsys.com/2023-02-07-AI-designed-Chips-Reach-Scale-with-First-100-Commercial-Tape-outs-Using-Synopsys-Technology',
        },
        {
          title: 'SiFive and Synopsys Collaborate to Accelerate SoC Design',
          type: 'News',
          url: 'https://www.businesswire.com/news/home/20221025005151/en/SiFive-and-Synopsys-Collaborate-to-Accelerate-SoC-Design',
        },
        {
          title: 'PPA(V): Performance-Per-Watt Optimization with Variable Operating Voltage',
          type: 'White Paper',
          url: 'https://www.synopsys.com/content/dam/synopsys/implementation&signoff/white-papers/voltage-optimization-wp.pdf',
        },
        {
          title: 'Getting Better Results Faster with the Singular RTL-to-GDSII Product',
          type: 'Blog',
          url: 'https://www.synopsys.com/blogs/chip-design/improving-results-quickly-with-singular-rtl-to-gdsii-product.html',
        },
      ],
      next_steps: [
        {
          label: 'Datasheet',
          url: 'https://www.synopsys.com/content/dam/synopsys/implementation&signoff/datasheets/fusion-compiler-ds.pdf',
        },
        {
          label: 'Explore Videos',
          url: 'https://www.synopsys.com/implementation-and-signoff/physical-implementation/fusion-compiler/videos.html',
        },
        {
          label: 'Get Started',
          url: 'https://www.synopsys.com/contact-sales.html',
        },
      ],
    },
  ],
};

const ACTION_NAME = 'view-synopsys-product';
const SALES_ROUTE = 'https://www.synopsys.com/contact-sales.html';
const SVG_NS = 'http://www.w3.org/2000/svg';
const VISIBLE_CAPABILITIES = 4;
const INLINE_BUDGET = 800;
const EXPAND_RESERVE = 100;
let idCounter = 0;

function nextId(prefix) {
  idCounter += 1;
  return `${prefix}-${idCounter}`;
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function hasText(value) {
  return typeof value === 'string' && value.trim() !== '';
}

function textList(value) {
  if (Array.isArray(value)) return value.filter(hasText);
  return hasText(value) ? [value] : [];
}

function safeHttps(url) {
  if (!hasText(url)) return null;
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === 'https:' ? parsed.href : null;
  } catch (e) {
    return null;
  }
}

function sameUrl(a, b) {
  const norm = (u) => u.trim().toLowerCase().replace(/\/+$/, '');
  return hasText(a) && hasText(b) && norm(a) === norm(b);
}

function svgIcon(className, pathD, strokeWidth) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('class', className);
  svg.setAttribute('viewBox', '0 0 16 16');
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

function mediaFrame(src, alt, extraClass) {
  const figure = el('figure', extraClass ? `media-frame ${extraClass}` : 'media-frame');
  const img = el('img');
  img.src = src;
  img.alt = alt || '';
  img.width = 400;
  img.height = 225;
  img.loading = 'eager';
  img.addEventListener('error', () => figure.remove());
  figure.append(img);
  return figure;
}

function isConnected(bridge) {
  return Boolean(bridge && bridge.isConnected);
}

function capabilityItem(text) {
  const li = el('li', 'capability-item');
  li.append(svgIcon('capability-tick', 'M3.5 8.5l3 3 6-7', '1.75'), el('span', null, text));
  return li;
}

/*
 * A collapsed disclosure whose body is a bounded scroll region. Only one
 * disclosure in the block is open at a time, and the open body never grows
 * the widget past the inline height budget.
 */
function disclosure(article, body, closedLabel) {
  body.id = nextId('more');
  body.hidden = true;
  body.tabIndex = 0;
  body.classList.add('bounded-more');
  const toggle = el('button', 'disclosure-toggle', closedLabel);
  toggle.type = 'button';
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-controls', body.id);
  toggle.addEventListener('click', () => {
    if (toggle.getAttribute('aria-expanded') === 'true') {
      toggle.setAttribute('aria-expanded', 'false');
      body.hidden = true;
      body.style.removeProperty('max-height');
      toggle.textContent = closedLabel;
      return;
    }
    article.querySelectorAll('.disclosure-toggle[aria-expanded="true"]')
      .forEach((other) => other.click());
    const collapsed = Math.ceil(article.getBoundingClientRect().height);
    const room = Math.max(INLINE_BUDGET - collapsed, 72);
    body.style.maxHeight = `${Math.min(room, 240)}px`;
    toggle.setAttribute('aria-expanded', 'true');
    body.hidden = false;
    toggle.textContent = 'Show fewer';
    // Gaps and margins around the opened body also count against the budget.
    const over = Math.ceil(article.getBoundingClientRect().height) - INLINE_BUDGET;
    if (over > 0) {
      const current = body.getBoundingClientRect().height;
      body.style.maxHeight = `${Math.max(Math.floor(current - over), 48)}px`;
    }
  });
  return toggle;
}

function renderState(article, title, line) {
  const head = el('header', 'product-head');
  const headText = el('div', 'head-text');
  const h1 = el('h1', 'product-name', title);
  h1.id = nextId('product-name');
  article.setAttribute('aria-labelledby', h1.id);
  headText.append(h1);
  head.append(headText);
  article.append(head, el('p', 'product-empty', line));
}

function ledgerRows(record) {
  const rows = [];
  const features = textList(record.features);
  if (features.length) rows.push(['Highlights', features.join(' · ')]);
  const apps = textList(record.applications);
  if (apps.length) rows.push(['Applications', apps.join(' · ')]);
  if (hasText(record.interface_or_standard)) rows.push(['Interface', record.interface_or_standard]);
  const markets = textList(record.target_markets);
  if (markets.length) rows.push(['Markets', markets.join(' · ')]);
  const nodes = textList(record.process_nodes);
  if (nodes.length) rows.push(['Process nodes', nodes.join(' · ')]);
  const steps = (Array.isArray(record.next_steps) ? record.next_steps : [])
    .filter((s) => s && hasText(s.label) && !sameUrl(s.url, SALES_ROUTE))
    .map((s) => s.label);
  if (steps.length) rows.push(['On product page', steps.join(' · ')]);
  return rows;
}

function ledgerList(rows, className) {
  const dl = el('dl', className);
  rows.forEach(([label, value]) => {
    const row = el('div', 'spec-row');
    row.append(el('dt', null, label), el('dd', null, value));
    dl.append(row);
  });
  return dl;
}

function buildLedger(article, rows, visible) {
  if (!rows.length) return [];
  const shown = rows.slice(0, visible);
  const rest = rows.slice(visible);
  const parts = [];
  if (shown.length) parts.push(ledgerList(shown, 'spec-ledger'));
  if (rest.length) {
    const more = ledgerList(rest, shown.length ? 'spec-ledger spec-more' : 'spec-ledger');
    more.setAttribute('aria-label', 'More product details');
    const label = shown.length
      ? `Show ${rest.length} more details`
      : `Show ${rest.length} product details`;
    parts.push(more, disclosure(article, more, label));
  }
  return parts;
}

function buildCapabilities(article, caps, visible) {
  if (!caps.length) return null;
  const section = el('section', 'capabilities');
  const h2 = el('h2', 'section-title', 'Capabilities');
  h2.id = nextId('capabilities-title');
  section.setAttribute('aria-labelledby', h2.id);
  section.append(h2);
  const shown = caps.slice(0, visible);
  if (shown.length) {
    const list = el('ul', 'capability-list');
    shown.forEach((c) => list.append(capabilityItem(c)));
    section.append(list);
  }
  const rest = caps.slice(visible);
  if (rest.length) {
    const more = el('ul', shown.length ? 'capability-list capability-more' : 'capability-list');
    more.setAttribute('aria-label', 'More capabilities');
    rest.forEach((c) => more.append(capabilityItem(c)));
    const label = shown.length ? `Show ${rest.length} more` : `Show ${rest.length} capabilities`;
    section.append(more, disclosure(article, more, label));
  }
  return section;
}

function buildResources(record, bridge, rerender) {
  const resources = (Array.isArray(record.related_resources) ? record.related_resources : [])
    .filter((r) => r && hasText(r.title));
  if (!resources.length) return null;
  const section = el('section', 'resources');
  const h2 = el('h2', 'section-title');
  h2.id = nextId('resources-title');
  section.setAttribute('aria-labelledby', h2.id);
  h2.append(
    document.createTextNode('Related resources '),
    el('span', 'section-count', String(resources.length)),
  );
  const scroller = el('ul', 'resource-scroller');
  scroller.tabIndex = 0;
  scroller.setAttribute('aria-label', 'Related resources, scroll horizontally');
  resources.forEach((res) => {
    const card = el('li', 'resource-card');
    card.append(
      el('span', 'resource-type', hasText(res.type) ? res.type : ''),
      el('span', 'resource-title', res.title),
    );
    if (hasText(res.product_id) && res.product_id !== record.product_id) {
      const view = el('button', 'button button-secondary resource-view', `View ${res.title}`);
      view.type = 'button';
      view.addEventListener('click', async () => {
        if (!isConnected(bridge)) return;
        try {
          const out = await bridge.callTool(ACTION_NAME, { product_id: res.product_id });
          if (out && out.structuredContent) rerender(out.structuredContent, Boolean(out.isError));
        } catch (e) {
          // Keep the current view when the call fails.
        }
      });
      card.append(view);
    }
    scroller.append(card);
  });
  section.append(h2, scroller);
  return section;
}

function buildActions(record, bridge) {
  const footer = el('footer', 'product-actions');
  const status = el('p', 'action-status');
  status.setAttribute('role', 'status');
  status.hidden = true;
  const primary = el('button', 'button button-primary');
  primary.type = 'button';
  const label = el('span', 'button-label', 'Contact sales');
  if (hasText(record.name)) label.append(el('span', 'label-extra', ` about ${record.name}`));
  primary.append(label);
  primary.addEventListener('click', async () => {
    if (!isConnected(bridge)) return;
    const prompt = hasText(record.name)
      ? `Contact Synopsys sales about ${record.name}`
      : 'Contact Synopsys sales';
    status.hidden = true;
    try {
      const out = await bridge.sendMessage(prompt);
      if (out && out.isError === true) throw new Error('delivery');
    } catch (e) {
      status.textContent = 'The message could not be sent. Try again.';
      status.hidden = false;
    }
  });
  footer.append(primary);
  const href = safeHttps(record.source_url);
  if (href) {
    const link = el('a', 'button button-secondary', 'Product page');
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.append(svgIcon('button-icon', 'M6 3.5H3.5v9h9V10M9 3.5h3.5V7M12.5 3.5L7 9', '1.5'));
    link.addEventListener('click', (event) => {
      if (!isConnected(bridge)) return;
      event.preventDefault();
      bridge.openLink(href);
    });
    footer.append(link);
  }
  return [footer, status];
}

function renderRecord(article, record, bridge, rerender, layout) {
  const head = el('header', 'product-head');
  const img = safeHttps(record.image_url);
  if (img) head.append(mediaFrame(img, record.name, 'thumb'));
  const headText = el('div', 'head-text');
  const badges = [record.portfolio_area, record.product_category, record.ip_category]
    .filter(hasText);
  if (badges.length) {
    const row = el('ul', 'badge-row');
    row.setAttribute('aria-label', 'Portfolio');
    badges.forEach((b) => row.append(el('li', 'badge', b)));
    headText.append(row);
  }
  const h1 = el('h1', 'product-name', hasText(record.name) ? record.name : 'Synopsys product');
  h1.id = nextId('product-name');
  article.setAttribute('aria-labelledby', h1.id);
  headText.append(h1);
  head.append(headText);
  article.append(head);

  const body = el('div', 'product-body');
  const aside = el('aside', 'product-aside');
  if (img) aside.append(mediaFrame(img, record.name));
  aside.append(...buildLedger(article, ledgerRows(record), layout.ledger));
  const main = el('div', 'product-main');
  if (hasText(record.description)) {
    const desc = el('p', 'product-description', record.description);
    if (layout.boundDescription) {
      desc.classList.add('is-bounded');
      desc.tabIndex = 0;
    }
    main.append(desc);
  }
  const caps = buildCapabilities(article, textList(record.capabilities), layout.caps);
  if (caps) main.append(caps);
  if (aside.childElementCount) body.append(aside);
  if (main.childElementCount) body.append(main);
  if (body.childElementCount) article.append(body);

  const resources = buildResources(record, bridge, rerender);
  if (resources) article.append(resources);
  article.append(...buildActions(record, bridge));
}

/*
 * Layouts from most open to most collapsed. Each step folds more secondary
 * detail behind a disclosure; no text is removed or shortened.
 */
function layouts(record) {
  const rows = ledgerRows(record).length;
  let c = Math.min(textList(record.capabilities).length, VISIBLE_CAPABILITIES);
  let l = rows;
  const steps = [{ caps: c, ledger: l, boundDescription: false }];
  while (c > 1) {
    c -= 1;
    steps.push({ caps: c, ledger: l, boundDescription: false });
  }
  while (l > 1) {
    l -= 1;
    steps.push({ caps: c, ledger: l, boundDescription: false });
  }
  if (c > 0) {
    c = 0;
    steps.push({ caps: c, ledger: l, boundDescription: false });
  }
  if (l > 0) {
    l = 0;
    steps.push({ caps: c, ledger: l, boundDescription: false });
  }
  steps.push({ caps: c, ledger: l, boundDescription: true });
  return steps;
}

function render(block, result, bridge, isError, rerender) {
  const records = result && Array.isArray(result.records) ? result.records : [];
  const record = records.length ? records[0] : null;
  if (!record) {
    const article = el('article', 'product-view');
    const line = isError
      ? 'This product could not be loaded. Ask again in the chat.'
      : 'No product matched. Try asking for a product by name in the chat.';
    renderState(article, 'Synopsys product', line);
    block.replaceChildren(article);
    return;
  }
  const steps = layouts(record);
  for (let i = 0; i < steps.length; i += 1) {
    const article = el('article', 'product-view');
    renderRecord(article, record, bridge, rerender, steps[i]);
    block.replaceChildren(article);
    const { height } = block.getBoundingClientRect();
    const folded = article.querySelector('.disclosure-toggle') !== null;
    const target = folded ? INLINE_BUDGET - EXPAND_RESERVE : INLINE_BUDGET;
    // A zero height means the block is not laid out yet; the resize observer refits it.
    if (height === 0 || height <= target) break;
  }
}

function applyTheme(block, ctx) {
  const theme = ctx && ctx.theme;
  if (theme === 'light' || theme === 'dark') block.dataset.theme = theme;
}

export default async function decorate(block, bridge) {
  const connected = isConnected(bridge);
  const preview = connected && bridge.hostContext && bridge.hostContext.preview === true;
  const state = { result: PREVIEW_RESULT, isError: false };
  if (connected && !preview) {
    try {
      const toolResult = await bridge.toolResult;
      state.result = (toolResult && toolResult.structuredContent) || { arguments: {}, records: [] };
      state.isError = Boolean(toolResult && toolResult.isError);
    } catch (e) {
      state.result = { arguments: {}, records: [] };
      state.isError = true;
    }
  }
  if (connected) applyTheme(block, bridge.hostContext);
  const draw = (next, err) => {
    state.result = next;
    state.isError = err;
    render(block, next, bridge, err, draw);
  };
  draw(state.result, state.isError);
  // Refit the inline height budget when the available width changes.
  if (typeof ResizeObserver === 'function') {
    let lastWidth = Math.round(block.getBoundingClientRect().width);
    const observer = new ResizeObserver(() => {
      const width = Math.round(block.getBoundingClientRect().width);
      if (width === lastWidth) return;
      lastWidth = width;
      draw(state.result, state.isError);
    });
    observer.observe(block);
  }
  if (connected) {
    if (typeof bridge.onContextChange === 'function') {
      bridge.onContextChange((ctx) => applyTheme(block, ctx || bridge.hostContext));
    }
    if (typeof bridge.autoResize === 'function') bridge.autoResize(block);
  }
}
