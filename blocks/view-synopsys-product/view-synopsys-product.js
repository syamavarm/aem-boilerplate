const PREVIEW_RESULT = {
  arguments: {
    product_id: 'fusion-compiler',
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
      summary: 'Achieve Your Simply Better PPA™',
      capabilities: [
        'Maximize PPA: Unified RTL-to-GDSII engines unlock top performance, power & area results',
        'Single Shell: Single, integrated data model architecture for unmatched capacity, scalability, & productivity',
        'Golden Signoff: Built-in signoff timing, parasitic extraction, & power analysis eliminate design iterations',
      ],
      related_workflows: [
        {
          name: 'Synopsys DSO.ai',
          url: 'https://www.synopsys.com/ai/ai-powered-eda/dso-ai.html',
        },
      ],
      resources: [
        {
          type: 'Datasheet',
          title: 'Fusion Compiler Datasheet',
          url: 'https://www.synopsys.com/content/dam/synopsys/implementation&signoff/datasheets/fusion-compiler-ds.pdf',
        },
        {
          type: 'Blog',
          title: 'Using AI to Accelerate Chip Design: Dynamic, Adaptive Flows',
          url: 'https://www.synopsys.com/blogs/chip-design/ai-chip-design-adaptive-flows.html',
        },
        {
          type: 'Blog',
          title: 'Beyond Human Reach: Meeting Design Targets Faster With AI-Driven Optimization',
          url: 'https://semiengineering.com/beyond-human-reach-meeting-design-targets-faster-with-ai-driven-optimization/',
        },
        {
          type: 'News Release',
          title: 'AI-designed Chips Reach Scale with First 100 Commercial Tape-outs Using Synopsys Technology',
          url: 'https://news.synopsys.com/2023-02-07-AI-designed-Chips-Reach-Scale-with-First-100-Commercial-Tape-outs-Using-Synopsys-Technology',
        },
        {
          type: 'News',
          title: 'SiFive and Synopsys Collaborate to Accelerate SoC Design',
          url: 'https://www.businesswire.com/news/home/20221025005151/en/SiFive-and-Synopsys-Collaborate-to-Accelerate-SoC-Design',
        },
      ],
    },
  ],
  compare_options: [
    {
      id: 'synopsys-products-2',
      name: 'Synopsys IC Compiler II',
      product_id: 'ic-compiler',
    },
    {
      id: 'synopsys-products-3',
      name: 'PrimeTime Static Timing Analysis',
      product_id: 'primetime',
    },
    {
      id: 'synopsys-products-4',
      name: 'PrimePower: RTL to Signoff Power Analysis',
      product_id: 'primepower',
    },
    {
      id: 'synopsys-products-5',
      name: 'Synopsys RedHawk-SC',
      product_id: 'redhawk-sc',
    },
    {
      id: 'synopsys-products-6',
      name: 'Synopsys StarRC',
      product_id: 'starrc',
    },
    {
      id: 'synopsys-products-7',
      name: 'VCS: Functional Verification Solution',
      product_id: 'vcs',
    },
    {
      id: 'synopsys-products-8',
      name: 'Verdi',
      product_id: 'verdi',
    },
    {
      id: 'synopsys-products-9',
      name: 'VC Formal',
      product_id: 'vc-formal',
    },
    {
      id: 'synopsys-products-10',
      name: 'ZeBu Server 5',
      product_id: 'zebu-server',
    },
    {
      id: 'synopsys-products-11',
      name: 'ZeBu-200',
      product_id: 'zebu-200',
    },
    {
      id: 'synopsys-products-12',
      name: 'HAPS-200',
      product_id: 'haps-200',
    },
    {
      id: 'synopsys-products-13',
      name: 'HAPS-100',
      product_id: 'haps-100',
    },
    {
      id: 'synopsys-products-14',
      name: 'Platform Architect',
      product_id: 'platform-architect',
    },
    {
      id: 'synopsys-products-15',
      name: 'Virtualizer',
      product_id: 'virtualizer',
    },
    {
      id: 'synopsys-products-16',
      name: 'PrimeSim HSPICE',
      product_id: 'primesim-hspice',
    },
    {
      id: 'synopsys-products-17',
      name: 'PrimeSim XA',
      product_id: 'primesim-xa',
    },
    {
      id: 'synopsys-products-18',
      name: 'Custom Compiler',
      product_id: 'custom-compiler',
    },
    {
      id: 'synopsys-products-19',
      name: '3DIC Compiler',
      product_id: '3dic-design',
    },
    {
      id: 'synopsys-products-20',
      name: 'Synopsys Complete IP Solution for PCI Express 7.0',
      product_id: 'pci-express-7',
    },
    {
      id: 'synopsys-products-21',
      name: 'Synopsys IP for PCI Express (PCIe) 6.x',
      product_id: 'pci-express-6',
    },
    {
      id: 'synopsys-products-22',
      name: 'Ansys HFSS',
      product_id: 'ansys-hfss',
    },
    {
      id: 'synopsys-products-23',
      name: 'Ansys Icepak',
      product_id: 'ansys-icepak',
    },
  ],
};

const SVG_NS = 'http://www.w3.org/2000/svg';
// Inline widget height budget and the smallest capability region kept visible.
const HEIGHT_BUDGET = 800;
const CAPABILITY_FLOOR = 48;
// Summaries longer than this run full width under the image row.
const LONG_SUMMARY = 100;
const EMPTY_LINE = 'No product matched. Ask in the chat with a product name from Find Synopsys products.';

function isPresent(value) {
  if (value === null || value === undefined) return false;
  if (typeof value === 'string') return value.trim() !== '';
  if (Array.isArray(value)) return value.length > 0;
  return true;
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = String(text);
  return node;
}

function svgIcon(viewBox, strokeWidth, paths) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', viewBox);
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', strokeWidth);
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');
  paths.forEach((d) => {
    const path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute('d', d);
    svg.append(path);
  });
  return svg;
}

function parseUrl(url, protocols) {
  if (typeof url !== 'string' || !url.trim()) return null;
  try {
    const parsed = new URL(url.trim());
    return protocols.includes(parsed.protocol) ? parsed.href : null;
  } catch (e) {
    return null;
  }
}

function isConnected(bridge) {
  return Boolean(bridge && bridge.isConnected);
}

async function send(bridge, prompt, button) {
  if (!isConnected(bridge) || typeof bridge.sendMessage !== 'function') return;
  const control = button;
  control.disabled = true;
  try {
    const result = await bridge.sendMessage(prompt);
    control.dataset.status = result && result.isError === true ? 'error' : 'sent';
  } catch (e) {
    control.dataset.status = 'error';
  } finally {
    control.disabled = false;
  }
}

function sectionTitle(id, label, count) {
  const title = el('h2', 'section-title', label);
  title.id = id;
  if (count !== undefined) {
    title.append(' ');
    title.append(el('span', 'section-count', count));
  }
  return title;
}

function renderEmpty(view) {
  const header = el('header', 'identity');
  const text = el('div', 'identity-text');
  const name = el('h1', 'product-name', 'Synopsys product');
  name.id = 'product-name';
  text.append(name);
  header.append(text);
  view.append(header, el('p', 'product-summary', EMPTY_LINE));
}

function renderTrail(record) {
  const parts = [
    ['portfolio', ''],
    ['category', ''],
    ['product_family', 'trail-family'],
  ].filter(([key]) => isPresent(record[key]));
  if (!parts.length) return null;
  const trail = el('ol', 'trail');
  trail.setAttribute('aria-label', 'Product family');
  parts.forEach(([key, cls]) => trail.append(el('li', cls, record[key])));
  return trail;
}

function renderIdentity(record, inlineSummary) {
  const header = el('header', 'identity');
  const src = parseUrl(record.image_url, ['https:']);
  if (src) {
    const frame = el('div', 'media-frame');
    const img = el('img');
    img.src = src;
    img.alt = isPresent(record.name) ? String(record.name) : '';
    img.width = 112;
    img.height = 84;
    img.loading = 'eager';
    img.addEventListener('error', () => img.remove(), { once: true });
    frame.append(img);
    header.append(frame);
  }
  const text = el('div', 'identity-text');
  const name = el('h1', 'product-name', isPresent(record.name) ? record.name : '');
  name.id = 'product-name';
  text.append(name);
  if (inlineSummary && isPresent(record.summary)) {
    text.append(el('p', 'product-summary', record.summary));
  }
  const href = parseUrl(record.source_url, ['https:']);
  if (href) {
    const link = el('a', 'source-link', 'Product page');
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.append(svgIcon('0 0 12 12', '1.5', ['M4.5 2.5h5v5', 'M9.5 2.5 3 9']));
    link.append(el('span', 'visually-hidden', ' (opens in a new tab)'));
    text.append(link);
  }
  header.append(text);
  return header;
}

function renderCapabilities(record) {
  const items = (Array.isArray(record.capabilities) ? record.capabilities : []).filter(isPresent);
  if (!items.length) return null;
  const section = el('section', 'product-section');
  section.setAttribute('aria-labelledby', 'capabilities-title');
  section.append(sectionTitle('capabilities-title', 'Capabilities', items.length));
  const list = el('ul', 'capability-list');
  list.tabIndex = 0;
  list.setAttribute('aria-labelledby', 'capabilities-title');
  items.forEach((item) => {
    const li = el('li');
    li.append(svgIcon('0 0 16 16', '1.75', ['M3.5 8.5 6.5 11.5 12.5 4.5']), el('span', '', item));
    list.append(li);
  });
  section.append(list);
  return section;
}

// A related workflow becomes an in-chat follow-up only when it names another
// product present in this result (records or compare_options).
function findRelated(name, result, record) {
  if (!isPresent(name)) return null;
  const key = String(name).trim().toLowerCase();
  const pool = [
    ...(Array.isArray(result.compare_options) ? result.compare_options : []),
    ...(Array.isArray(result.records) ? result.records : []),
  ];
  return pool.find((item) => item && isPresent(item.product_id)
    && item.product_id !== record.product_id
    && isPresent(item.name) && String(item.name).trim().toLowerCase() === key) || null;
}

function chipButton(label, prompt, bridge) {
  const button = el('button', 'chip chip-action', label);
  button.type = 'button';
  button.addEventListener('click', () => send(bridge, prompt, button));
  return button;
}

function renderWorkflows(record, result, bridge) {
  const items = (Array.isArray(record.related_workflows) ? record.related_workflows : [])
    .filter((w) => w && isPresent(w.name));
  if (!items.length) return null;
  const section = el('section', 'product-section section-inline');
  section.setAttribute('aria-labelledby', 'workflows-title');
  section.append(sectionTitle('workflows-title', 'Related workflows'));
  const row = el('ul', 'chip-row');
  row.tabIndex = 0;
  row.setAttribute('aria-labelledby', 'workflows-title');
  items.forEach((workflow) => {
    const li = el('li', 'chip-item');
    const match = findRelated(workflow.name, result, record);
    if (match) {
      li.append(chipButton(workflow.name, `Show ${workflow.name} details (${match.product_id})`, bridge));
    } else {
      li.append(el('span', 'chip', workflow.name));
    }
    row.append(li);
  });
  section.append(row);
  return section;
}

function renderResources(record) {
  const items = (Array.isArray(record.resources) ? record.resources : [])
    .filter((r) => r && (isPresent(r.title) || isPresent(r.type)));
  if (!items.length) return null;
  const section = el('section', 'product-section');
  section.setAttribute('aria-labelledby', 'resources-title');
  section.append(sectionTitle('resources-title', 'Resources', items.length));
  const track = el('ul', 'resource-track');
  track.tabIndex = 0;
  track.setAttribute('aria-labelledby', 'resources-title');
  items.forEach((resource) => {
    const card = el('li', 'resource-card');
    if (isPresent(resource.type)) card.append(el('span', 'badge', resource.type));
    const title = el('p', 'resource-title', isPresent(resource.title) ? resource.title : '');
    if (isPresent(resource.title)) title.title = String(resource.title);
    card.append(title);
    track.append(card);
  });
  section.append(track);
  return section;
}

// Extra records (a comma-separated product_id) become follow-up chips that open
// their own detail view, keeping this widget a single-product detail.
function renderOthers(records, bridge) {
  const others = records.filter((r) => isPresent(r.name) && isPresent(r.product_id));
  if (!others.length) return null;
  const section = el('section', 'product-section section-inline');
  section.setAttribute('aria-labelledby', 'others-title');
  section.append(sectionTitle('others-title', 'Also matched'));
  const row = el('ul', 'chip-row');
  row.tabIndex = 0;
  row.setAttribute('aria-labelledby', 'others-title');
  others.forEach((other) => {
    const li = el('li', 'chip-item');
    li.append(chipButton(other.name, `Show ${other.name} details (${other.product_id})`, bridge));
    row.append(li);
  });
  section.append(row);
  return section;
}

function renderCompare(record, result, bridge) {
  const options = (Array.isArray(result.compare_options) ? result.compare_options : [])
    .filter((o) => o && isPresent(o.product_id) && isPresent(o.name)
      && o.product_id !== record.product_id);
  if (!options.length || !isPresent(record.product_id)) return null;
  const viewedName = isPresent(record.name) ? record.name : record.product_id;
  const compare = el('div', 'compare');
  const label = el('label', 'visually-hidden', `Compare ${viewedName} with`);
  label.htmlFor = 'compare-with';
  const select = el('select', 'compare-select');
  select.id = 'compare-with';
  select.name = 'compare-with';
  const placeholder = el('option', '', 'Compare with…');
  placeholder.value = '';
  placeholder.selected = true;
  select.append(placeholder);
  options.forEach((o) => {
    const option = el('option', '', o.name);
    option.value = String(o.product_id);
    select.append(option);
  });
  const button = el('button', 'product-button button-secondary', 'Compare');
  button.type = 'button';
  button.dataset.journey = 'compare-synopsys-products';
  button.disabled = true;
  select.addEventListener('change', () => {
    button.disabled = !select.value;
  });
  button.addEventListener('click', async () => {
    const chosen = options.find((o) => String(o.product_id) === select.value);
    if (!chosen) return;
    await send(bridge, `Compare ${viewedName} and ${chosen.name} (${record.product_id}, ${chosen.product_id})`, button);
    button.disabled = !select.value;
  });
  compare.append(label, select, button);
  return compare;
}

function renderActions(record, result, bridge) {
  const footer = el('footer', 'actions');
  const compare = renderCompare(record, result, bridge);
  if (compare) footer.append(compare);
  const contact = el('button', 'product-button button-primary', 'Contact Synopsys sales');
  contact.type = 'button';
  contact.dataset.journey = 'contact-synopsys-sales';
  const prompt = isPresent(record.name) ? `Contact Synopsys sales about ${record.name}` : 'Contact Synopsys sales';
  contact.addEventListener('click', () => send(bridge, prompt, contact));
  footer.append(contact);
  return footer;
}

// Keeps the inline widget within the height budget: the capability list is the
// bounded, internally scrolling region, so only its max height is reduced.
function fitBudget(block) {
  const list = block.querySelector('.capability-list');
  if (!list) return;
  list.style.removeProperty('--capability-max');
  const overflow = Math.ceil(block.getBoundingClientRect().height) - HEIGHT_BUDGET;
  if (overflow <= 0) return;
  const height = Math.floor(list.getBoundingClientRect().height);
  const max = Math.max(CAPABILITY_FLOOR, height - overflow);
  list.style.setProperty('--capability-max', `${max}px`);
}

function watchBudget(block) {
  if (typeof ResizeObserver !== 'function') return;
  let width = 0;
  const observer = new ResizeObserver(([entry]) => {
    const next = Math.round(entry.contentRect.width);
    if (next === width && block.dataset.fitted === 'true') return;
    width = next;
    fitBudget(block);
    // eslint-disable-next-line no-param-reassign -- block state flag
    block.dataset.fitted = 'true';
  });
  observer.observe(block);
}

function render(block, result, bridge) {
  const data = result && typeof result === 'object' ? result : {};
  const records = (Array.isArray(data.records) ? data.records : [])
    .filter((r) => r && typeof r === 'object');
  const view = el('div', 'product-view');
  view.setAttribute('aria-labelledby', 'product-name');
  if (!records.length) {
    renderEmpty(view);
  } else {
    const [record, ...rest] = records;
    const longSummary = isPresent(record.summary) && String(record.summary).length > LONG_SUMMARY;
    if (isPresent(record.id)) view.dataset.recordId = String(record.id);
    [
      renderTrail(record),
      renderIdentity(record, !longSummary),
      longSummary ? el('p', 'product-summary product-summary-lead', record.summary) : null,
      isPresent(record.description) ? el('p', 'product-description', record.description) : null,
      renderCapabilities(record),
      renderWorkflows(record, data, bridge),
      renderResources(record),
      renderOthers(rest, bridge),
      renderActions(record, data, bridge),
    ].filter(Boolean).forEach((node) => view.append(node));
  }
  block.replaceChildren(view);
  // eslint-disable-next-line no-param-reassign -- block state flag
  block.dataset.fitted = 'false';
  fitBudget(block);
}

function applyTheme(block, bridge) {
  const theme = bridge && bridge.hostContext ? bridge.hostContext.theme : undefined;
  if (theme === 'light' || theme === 'dark') {
    block.dataset.theme = theme;
  }
}

export default async function decorate(block, bridge) {
  const connected = isConnected(bridge);
  const preview = connected && bridge.hostContext && bridge.hostContext.preview === true;
  let result = PREVIEW_RESULT;
  if (connected && !preview) {
    const toolResult = await bridge.toolResult;
    result = toolResult && toolResult.structuredContent
      ? toolResult.structuredContent
      : { arguments: {}, records: [] };
  }
  if (connected) {
    applyTheme(block, bridge);
    if (typeof bridge.onContextChange === 'function') {
      bridge.onContextChange(() => applyTheme(block, bridge));
    }
  }
  render(block, result, bridge);
  watchBudget(block);
  block.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="https:"]');
    if (!link || !isConnected(bridge) || typeof bridge.openLink !== 'function') return;
    event.preventDefault();
    bridge.openLink(link.href);
  });
  if (connected && typeof bridge.autoResize === 'function') {
    bridge.autoResize(block);
  }
}
