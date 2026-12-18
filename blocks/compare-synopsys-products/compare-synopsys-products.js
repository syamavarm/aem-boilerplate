const PREVIEW_RESULT = {
  arguments: {
    product_ids: 'fusion-compiler,ic-compiler',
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
      product_family: 'Synopsys Digital Design Family',
      capabilities: [
        'Maximize PPA: Unified RTL-to-GDSII engines unlock top performance, power & area results',
        'Single Shell: Single, integrated data model architecture for unmatched capacity, scalability, & productivity',
        'Golden Signoff: Built-in signoff timing, parasitic extraction, & power analysis eliminate design iterations',
      ],
      distinctions: [
        'Unique RTL-to-GDSII architecture (synthesis and implementation in one product)',
        'Paired with Synopsys DSO.ai for higher productivity',
      ],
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
      product_family: 'Synopsys Digital Design Family',
      capabilities: [
        'Best-in-class QoR: Efficient engines, ML tech & parallel optimization tackle PPA & TTM pressures for top designs',
        'Rapid Advanced Nodes: Top foundry certification & support for rapid adoption of new advanced nodes',
        'Golden Signoff: Native signoff timing, extraction & power analysis accelerate design closure',
        'Flat and hierarchical design planning, early design exploration, congestion aware placement and optimization, clock tree synthesis',
        'Signoff IR drop driven optimization, PrimeTime delay calculation, exhaustive path based analysis (PBA) and signoff ECO within place and route',
      ],
      distinctions: [
        'Dedicated place and route solution',
        'Pervasively parallel optimization framework, multi-objective global placement and ML driven optimization',
      ],
    },
  ],
};

const SVG_NS = 'http://www.w3.org/2000/svg';
const SHARED_FIELDS = [
  { key: 'portfolio', label: 'Portfolio' },
  { key: 'category', label: 'Category' },
  { key: 'product_family', label: 'Family' },
];
const MISSING = 'Not listed';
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
  if (Array.isArray(value)) return value.some((item) => isFilled(item));
  return true;
}

function textOf(value) {
  if (!isFilled(value)) return '';
  return typeof value === 'string' ? value : String(value);
}

function listOf(value) {
  if (Array.isArray(value)) {
    return value.filter((item) => isFilled(item)).map((item) => textOf(item));
  }
  if (isFilled(value)) return [textOf(value)];
  return [];
}

function safeUrl(value, schemes) {
  if (typeof value !== 'string' || !value.trim()) return '';
  try {
    const url = new URL(value.trim());
    return schemes.includes(url.protocol) ? url.href : '';
  } catch (e) {
    return '';
  }
}

function safeImage(value) {
  if (typeof value !== 'string') return '';
  if (/^data:image\//i.test(value.trim())) return value.trim();
  return safeUrl(value, ['https:']);
}

function chevron() {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('class', 'more-chevron');
  svg.setAttribute('viewBox', '0 0 16 16');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(SVG_NS, 'path');
  path.setAttribute('d', 'M4 6l4 4 4-4');
  path.setAttribute('stroke', 'currentColor');
  path.setAttribute('stroke-width', '1.5');
  path.setAttribute('stroke-linecap', 'round');
  path.setAttribute('stroke-linejoin', 'round');
  svg.append(path);
  return svg;
}

function missingValue() {
  return el('span', 'value-missing', MISSING);
}

function valueList(items, extraClass) {
  const ul = el('ul', extraClass ? `value-list ${extraClass}` : 'value-list');
  items.forEach((item) => ul.append(el('li', '', item)));
  return ul;
}

function bridgeLive(bridge) {
  return Boolean(bridge && bridge.isConnected);
}

function buildMedia(record) {
  const media = el('div', 'item-media');
  const src = safeImage(record.image_url);
  const showEmpty = () => {
    media.textContent = '';
    media.append(el('span', 'item-media-empty', 'No product image'));
  };
  if (!src) {
    showEmpty();
    return media;
  }
  const img = el('img');
  img.alt = textOf(record.name);
  img.loading = 'eager';
  img.addEventListener('error', showEmpty);
  img.src = src;
  media.append(img);
  return media;
}

function buildItemHead(record, bridge) {
  const th = el('th', 'item-head');
  th.scope = 'col';
  th.append(buildMedia(record));
  th.append(el('h3', 'item-name', textOf(record.name)));
  const href = safeUrl(record.source_url, ['https:']);
  if (href) {
    const link = el('a', 'item-link', 'Product page');
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.addEventListener('click', (event) => {
      if (!bridgeLive(bridge)) return;
      event.preventDefault();
      bridge.openLink(href);
    });
    th.append(link);
  }
  return th;
}

function rowLabel(text) {
  const th = el('th', 'row-label', text);
  th.scope = 'row';
  return th;
}

function buildTable(records, bridge) {
  const table = el('table', 'compare-table');
  const thead = el('thead');
  const headRow = el('tr');
  records.forEach((record) => headRow.append(buildItemHead(record, bridge)));
  thead.append(headRow);
  table.append(thead);

  const tbody = el('tbody');
  const shared = [];
  const paired = [];
  SHARED_FIELDS.forEach((field) => {
    const values = records.map((record) => textOf(record[field.key]));
    if (values.every((value) => value === values[0])) shared.push({ ...field, value: values[0] });
    else paired.push({ ...field, values });
  });

  if (shared.length) {
    const caption = el('tr', 'row-shared-caption');
    const td = el('td');
    td.colSpan = records.length;
    td.append(el('span', 'badge', records.length === 2 ? 'Same for both' : 'Same for all'));
    caption.append(td);
    tbody.append(caption);
    shared.forEach((field) => {
      const tr = el('tr', 'row-shared');
      tr.append(rowLabel(field.label));
      const valueCell = el('td', 'row-value');
      valueCell.colSpan = records.length;
      if (field.value) valueCell.textContent = field.value;
      else valueCell.append(missingValue());
      tr.append(valueCell);
      tbody.append(tr);
    });
  }

  const addPaired = (label, fill) => {
    const tr = el('tr');
    tr.append(rowLabel(label));
    records.forEach((record) => {
      const td = el('td', 'row-value');
      fill(td, record);
      tr.append(td);
    });
    tbody.append(tr);
  };

  paired.forEach((field) => {
    addPaired(field.label, (td, record) => {
      const value = textOf(record[field.key]);
      if (value) td.textContent = value;
      else td.append(missingValue());
    });
  });

  if (records.some((record) => listOf(record.distinctions).length)) {
    addPaired('Distinctions', (td, record) => {
      const items = listOf(record.distinctions);
      if (items.length) td.append(valueList(items));
      else td.append(missingValue());
    });
  }

  if (records.some((record) => textOf(record.description))) {
    addPaired('Overview', (td, record) => {
      const value = textOf(record.description);
      if (value) td.textContent = value;
      else td.append(missingValue());
    });
  }

  table.append(tbody);
  return table;
}

function buildCapabilities(records) {
  if (!records.some((record) => listOf(record.capabilities).length)) return null;
  const details = el('details', 'more');
  const summary = el('summary', 'more-summary');
  summary.append(el('span', '', 'Capabilities'));
  const counts = records.map((record) => `${listOf(record.capabilities).length} listed`).join(' · ');
  summary.append(el('span', 'more-counts', counts));
  summary.append(chevron());
  details.append(summary);

  const grid = el('div', 'more-grid');
  records.forEach((record) => {
    const name = textOf(record.name);
    const section = el('section');
    section.setAttribute('aria-label', name ? `${name} capabilities` : 'Capabilities');
    section.append(el('h4', 'more-name', name));
    const items = listOf(record.capabilities);
    if (items.length) {
      section.append(valueList(items, 'row-value'));
    } else {
      const p = el('p', 'row-value');
      p.append(missingValue());
      section.append(p);
    }
    grid.append(section);
  });
  details.append(grid);
  return details;
}

function buildActions(records, bridge) {
  const actions = el('div', 'compare-actions');
  const button = el('button', 'button-primary', 'Contact Synopsys sales');
  button.type = 'button';
  const status = el('p', 'compare-status');
  status.setAttribute('role', 'status');
  status.hidden = true;
  button.addEventListener('click', async () => {
    if (!bridgeLive(bridge)) return;
    const names = records.map((record) => textOf(record.name)).filter(Boolean);
    const prompt = names.length
      ? `Contact Synopsys sales about ${names.join(' and ')}`
      : 'Contact Synopsys sales';
    status.hidden = true;
    try {
      const result = await bridge.sendMessage(prompt);
      if (result && result.isError === true) throw new Error('delivery failed');
    } catch (e) {
      status.textContent = 'The message could not be sent. Try again.';
      status.hidden = false;
    }
  });
  actions.append(button);
  return { actions, status };
}

function renderShell(block) {
  instanceCount += 1;
  const titleId = `compare-title-${instanceCount}`;
  const root = el('div', 'compare');
  root.setAttribute('role', 'region');
  root.setAttribute('aria-labelledby', titleId);
  const head = el('header', 'compare-head');
  const title = el('h2', 'compare-title', 'Product comparison');
  title.id = titleId;
  head.append(title);
  root.append(head);
  block.textContent = '';
  block.append(root);
  return { root, head };
}

function render(block, result, bridge) {
  const { root, head } = renderShell(block);
  if (!result || typeof result !== 'object' || !Array.isArray(result.records)) {
    root.append(el('p', 'compare-empty', 'This comparison could not be loaded. Ask again in the chat.'));
    return;
  }
  const records = result.records.filter((record) => record && typeof record === 'object');
  if (records.length < 2) {
    root.append(el('p', 'compare-empty', 'Name two Synopsys products in the chat to compare them side by side.'));
    return;
  }
  head.append(el('p', 'compare-count', `${records.length} products`));

  const body = el('div', 'compare-body');
  body.tabIndex = 0;
  body.setAttribute('role', 'region');
  const names = records.map((record) => textOf(record.name)).filter(Boolean);
  body.setAttribute('aria-label', names.length ? `Comparison of ${names.join(' and ')}` : 'Comparison');
  body.style.setProperty('--compare-columns', String(records.length));
  body.append(buildTable(records, bridge));
  const more = buildCapabilities(records);
  if (more) body.append(more);
  root.append(body);

  const { actions, status } = buildActions(records, bridge);
  root.append(actions);
  root.append(status);
}

function applyTheme(block, context) {
  const theme = context && context.theme;
  if (theme === 'light' || theme === 'dark') block.dataset.theme = theme;
}

export default async function decorate(block, bridge) {
  const connected = bridgeLive(bridge);
  const live = connected && !(bridge.hostContext && bridge.hostContext.preview === true);
  if (connected) {
    applyTheme(block, bridge.hostContext);
    if (typeof bridge.onContextChange === 'function') {
      bridge.onContextChange((context) => applyTheme(block, context || bridge.hostContext));
    }
  }
  if (live) {
    renderShell(block);
    if (typeof bridge.autoResize === 'function') bridge.autoResize(block);
    let result;
    try {
      const toolResult = await bridge.toolResult;
      result = toolResult ? toolResult.structuredContent : undefined;
    } catch (e) {
      result = undefined;
    }
    render(block, result, bridge);
  } else {
    render(block, PREVIEW_RESULT, bridge);
    if (connected && typeof bridge.autoResize === 'function') bridge.autoResize(block);
  }
}
