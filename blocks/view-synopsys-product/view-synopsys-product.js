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
      ip_type: null,
      interface_standards: [],
      capabilities: [
        'Maximize PPA: Unified RTL-to-GDSII engines unlock top performance, power & area results',
        'Single Shell: Single, integrated data model architecture for unmatched capacity, scalability, & productivity',
        'Golden Signoff: Built-in signoff timing, parasitic extraction, & power analysis eliminate design iterations',
      ],
      use_cases: [],
      target_applications: [],
      foundry_or_process: null,
      related_products: [
        'DSO.ai',
      ],
      resources: [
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
        {
          title: 'An Automated Method for Adding Resiliency to Mission-Critical SoC Designs',
          type: 'White Paper',
          url: 'https://www.synopsys.com/resources/automated-method-soc-designs.html',
        },
        {
          title: 'Fusion Compiler Parametric Scenario Extension: Scaling Design Scenarios Without Scaling Risk',
          type: 'Blog',
          url: 'https://www.synopsys.com/blogs/chip-design/fusion-compiler-scaling-design.html',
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
  compare_options: [
    {
      id: 'synopsys-products-2',
      name: 'Synopsys IC Compiler II',
      product_id: 'ic-compiler',
    },
    {
      id: 'synopsys-products-3',
      name: 'Synopsys Design Compiler NXT',
      product_id: 'design-compiler-nxt',
    },
    {
      id: 'synopsys-products-4',
      name: 'PrimeTime Static Timing Analysis',
      product_id: 'primetime',
    },
    {
      id: 'synopsys-products-5',
      name: 'VCS: Functional Verification Solution',
      product_id: 'vcs',
    },
    {
      id: 'synopsys-products-6',
      name: 'Verdi',
      product_id: 'verdi',
    },
    {
      id: 'synopsys-products-7',
      name: 'VC Formal',
      product_id: 'vc-formal',
    },
    {
      id: 'synopsys-products-8',
      name: 'ZeBu Emulation',
      product_id: 'emulation',
    },
    {
      id: 'synopsys-products-9',
      name: 'HAPS Pre-Silicon Prototyping',
      product_id: 'prototyping',
    },
    {
      id: 'synopsys-products-10',
      name: 'Custom Compiler',
      product_id: 'custom-compiler',
    },
    {
      id: 'synopsys-products-11',
      name: 'PrimeSim HSPICE',
      product_id: 'primesim-hspice',
    },
    {
      id: 'synopsys-products-12',
      name: '3DIC Compiler',
      product_id: '3dic-design',
    },
    {
      id: 'synopsys-products-13',
      name: 'TestMAX ATPG',
      product_id: 'testmax-atpg',
    },
    {
      id: 'synopsys-products-14',
      name: 'Synopsys PCIe IP Solutions',
      product_id: 'pci-express',
    },
    {
      id: 'synopsys-products-15',
      name: 'Synopsys CXL IP Solutions',
      product_id: 'cxl',
    },
    {
      id: 'synopsys-products-16',
      name: 'Synopsys DDR IP Solutions',
      product_id: 'ddr',
    },
    {
      id: 'synopsys-products-17',
      name: 'Synopsys Die-to-Die IP Solutions',
      product_id: 'die-to-die',
    },
    {
      id: 'synopsys-products-18',
      name: 'Synopsys Ethernet IP Solutions',
      product_id: 'ethernet',
    },
    {
      id: 'synopsys-products-19',
      name: 'Synopsys USB IP Solutions',
      product_id: 'usb',
    },
    {
      id: 'synopsys-products-20',
      name: 'Synopsys tRoot Hardware Security Modules',
      product_id: 'root-of-trust',
    },
  ],
};

const SVG_NS = 'http://www.w3.org/2000/svg';
const DETAIL_GROUP = 'product-detail';
const RELATED_INLINE_MAX = 3;
const INLINE_BUDGET = 800;
const PANEL_MAX = 256;
const PANEL_MIN = 96;
const CONTACT_SALES_URL = 'https://www.synopsys.com/contact-sales.html';

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = String(text);
  return node;
}

function icon(className, paths) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  if (className) svg.setAttribute('class', className);
  svg.setAttribute('viewBox', '0 0 16 16');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('aria-hidden', 'true');
  paths.forEach((d) => {
    const path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute('d', d);
    path.setAttribute('stroke', 'currentColor');
    path.setAttribute('stroke-width', '1.5');
    path.setAttribute('stroke-linecap', 'round');
    path.setAttribute('stroke-linejoin', 'round');
    svg.append(path);
  });
  return svg;
}

const chevron = () => icon('chevron', ['M3.5 6 8 10.5 12.5 6']);

function hasText(value) {
  if (typeof value === 'string') return value.trim() !== '';
  return typeof value === 'number' && Number.isFinite(value);
}

function textList(value) {
  if (!Array.isArray(value)) return [];
  return value.filter((item) => typeof item === 'string' && item.trim() !== '');
}

function safeUrl(value) {
  if (typeof value !== 'string' || value.trim() === '') return null;
  try {
    const url = new URL(value.trim());
    return url.protocol === 'https:' ? url.href : null;
  } catch {
    return null;
  }
}

function sameList(a, b) {
  return a.length === b.length && a.every((item, index) => item === b[index]);
}

function disclosure(label, count, panelContent) {
  const details = el('details', 'spec-row spec-disclosure');
  details.setAttribute('name', DETAIL_GROUP);
  const summary = el('summary');
  summary.append(el('span', 'spec-label', label), el('span', 'spec-count', count), chevron());
  const panel = el('div', 'spec-panel');
  panel.append(panelContent);
  details.append(summary, panel);
  return details;
}

function bulletList(items) {
  const list = el('ul', 'capability-list');
  items.forEach((item) => list.append(el('li', '', item)));
  return list;
}

function listDisclosure(label, items) {
  const details = disclosure(label, items.length, bulletList(items));
  details.classList.add('spec-list');
  details.dataset.label = label;
  details.dataset.count = String(items.length);
  return details;
}

function resourceTrack(resources, name) {
  const track = el('ul', 'resource-track');
  track.tabIndex = 0;
  track.setAttribute('aria-label', name ? `${name} resources, scroll sideways` : 'Resources, scroll sideways');
  resources.forEach((resource) => {
    const card = el('li', 'resource-card');
    if (hasText(resource.type)) card.append(el('span', 'resource-type', resource.type));
    card.append(el('p', 'resource-title', resource.title));
    track.append(card);
  });
  return track;
}

function factRow(label, value, foldable = false) {
  const dl = el('dl', foldable ? 'spec-row spec-fact spec-foldable' : 'spec-row spec-fact');
  const dd = el('dd', 'spec-value');
  if (typeof value === 'string') dd.textContent = value;
  else dd.append(...value);
  dl.append(el('dt', 'spec-label', label), dd);
  return dl;
}

function joined(items) {
  const nodes = [];
  items.forEach((item, index) => {
    if (index > 0) {
      const sep = el('span', 'value-sep', '·');
      sep.setAttribute('aria-hidden', 'true');
      nodes.push(sep);
    }
    nodes.push(el('span', '', item));
  });
  return nodes;
}

function wireLink(anchor, bridge) {
  anchor.addEventListener('click', (event) => {
    if (!bridge?.isConnected) return;
    event.preventDefault();
    bridge.openLink(anchor.href);
  });
}

function makeSender(bridge, status) {
  return async (prompt) => {
    if (!bridge?.isConnected) return;
    status.textContent = '';
    status.hidden = true;
    let failed = false;
    try {
      const result = await bridge.sendMessage(prompt);
      failed = result?.isError === true;
    } catch {
      failed = true;
    }
    if (failed) {
      status.textContent = 'The message could not be sent. Try again.';
      status.hidden = false;
    }
  };
}

function renderEmpty(root) {
  const head = el('div', 'product-head');
  const identity = el('div', 'product-identity');
  const title = el('h2', 'product-name', 'Synopsys product');
  title.id = 'product-name';
  identity.append(title);
  head.append(identity);
  root.append(
    head,
    el('p', 'product-summary', 'No Synopsys product matched. Ask in the chat for a product name or browse products first.'),
  );
}

function renderHead(root, record, name) {
  const head = el('div', 'product-head');
  const imageUrl = safeUrl(record.image_url);
  if (imageUrl) {
    const figure = el('figure', 'product-thumb');
    const img = el('img');
    img.alt = name;
    img.width = 128;
    img.height = 96;
    img.addEventListener('error', () => figure.remove());
    img.src = imageUrl;
    figure.append(img);
    head.append(figure);
  }
  const identity = el('div', 'product-identity');
  if (name) {
    const title = el('h2', 'product-name', name);
    title.id = 'product-name';
    identity.append(title);
  }
  const pathParts = [record.portfolio_area, record.category].filter(hasText);
  if (pathParts.length) {
    const path = el('p', 'product-path');
    path.setAttribute('aria-label', 'Portfolio');
    pathParts.forEach((part, index) => {
      if (index > 0) path.append(icon('path-sep', ['M6 3.5 10.5 8 6 12.5']));
      path.append(el('span', '', part));
    });
    identity.append(path);
  }
  head.append(identity);
  root.append(head);
}

function renderSheet(root, record, name, bridge) {
  const sheet = el('section', 'spec-sheet');
  sheet.setAttribute('aria-label', 'Product details');

  const capabilities = textList(record.capabilities);
  const features = textList(record.features);
  const lists = [
    ['Capabilities', capabilities],
    ['Highlights', sameList(features, capabilities) ? [] : features],
    ['Use cases', textList(record.use_cases)],
    ['Target applications', textList(record.target_applications)],
    ['Interface standards', textList(record.interface_standards)],
  ];
  const disclosures = [];
  lists.forEach(([label, items]) => {
    if (items.length) disclosures.push(listDisclosure(label, items));
  });
  const resources = Array.isArray(record.resources)
    ? record.resources.filter((item) => item && hasText(item.title))
    : [];
  if (resources.length) {
    disclosures.push(disclosure('Resources', resources.length, resourceTrack(resources, name)));
  }
  const related = textList(record.related_products);
  if (related.length > RELATED_INLINE_MAX) {
    disclosures.push(listDisclosure('Related', related));
  }
  if (disclosures.length) disclosures[0].open = true;
  sheet.append(...disclosures);

  [
    ['Product family', record.product_family],
    ['IP type', record.ip_type],
    ['Foundry / process', record.foundry_or_process],
  ].forEach(([label, value]) => {
    if (hasText(value)) sheet.append(factRow(label, String(value), true));
  });
  if (related.length && related.length <= RELATED_INLINE_MAX) {
    sheet.append(factRow('Related', joined(related), true));
  }

  const steps = Array.isArray(record.next_steps)
    ? record.next_steps
      .filter((step) => step && hasText(step.label) && step.url !== CONTACT_SALES_URL)
      .map((step) => step.label)
    : [];
  const pageNodes = joined(steps);
  const sourceUrl = safeUrl(record.source_url);
  if (sourceUrl) {
    const link = el('a', 'source-link', 'Open on synopsys.com');
    link.href = sourceUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.append(icon('', ['M6.5 3.5h-3v9h9v-3M9 3.5h3.5V7M12.5 3.5 7.5 8.5']));
    wireLink(link, bridge);
    pageNodes.push(link);
  }
  if (pageNodes.length) sheet.append(factRow('Product page', pageNodes));
  if (sheet.childElementCount) root.append(sheet);
}

function renderActions(root, record, name, options, bridge) {
  const actions = el('div', 'product-actions');
  const status = el('p', 'action-status');
  status.setAttribute('role', 'status');
  status.hidden = true;
  const send = makeSender(bridge, status);
  const viewedValue = record.product_id;

  const choices = Array.isArray(options)
    ? options.filter((option) => option && hasText(option.name) && hasText(option.product_id))
    : [];
  if (choices.length && hasText(viewedValue)) {
    const form = el('form', 'compare-picker');
    form.setAttribute('aria-label', name ? `Compare ${name}` : 'Compare');
    const label = el('label', 'compare-label', name ? `Compare ${name} with` : 'Compare with');
    label.htmlFor = 'compare-with';
    const wrap = el('span', 'compare-select-wrap');
    const select = el('select', 'compare-select');
    select.id = 'compare-with';
    select.name = 'product_id';
    const placeholder = el('option', '', 'Compare with…');
    placeholder.value = '';
    placeholder.selected = true;
    select.append(placeholder);
    choices.forEach((option) => {
      const item = el('option', '', option.name);
      item.value = String(option.product_id);
      select.append(item);
    });
    wrap.append(select, icon('chevron select-chevron', ['M3.5 6 8 10.5 12.5 6']));
    const compare = el('button', 'action-button action-secondary', 'Compare');
    compare.type = 'button';
    compare.disabled = true;
    select.addEventListener('change', () => {
      compare.disabled = select.value === '';
    });
    form.addEventListener('submit', (event) => event.preventDefault());
    compare.addEventListener('click', () => {
      const chosen = choices.find((option) => String(option.product_id) === select.value);
      if (!chosen) return;
      send(`Compare ${name} and ${chosen.name} (${viewedValue}, ${chosen.product_id})`);
    });
    form.append(label, wrap, compare);
    actions.append(form);
  }

  const contact = el('button', 'action-button action-primary', name ? `Contact sales about ${name}` : 'Contact sales');
  contact.type = 'button';
  contact.addEventListener('click', () => {
    send(name ? `Contact Synopsys sales about ${name}` : 'Contact Synopsys sales');
  });
  actions.append(contact, status);
  root.append(actions);
}

function heightOf(node) {
  return node.getBoundingClientRect().height;
}

// Keep the inline widget within its height budget: one exclusive disclosure
// open at a time, panels scroll inside a bounded height, and on very rich
// records the fact rows fold into one "More facts" disclosure.
function moreGroup(label, count, content) {
  const group = el('div', 'more-group');
  const heading = el('p', 'more-heading');
  heading.append(el('span', '', label));
  if (count) heading.append(el('span', 'spec-count', count));
  group.append(heading, content);
  return group;
}

function fitHeight(root) {
  const sheet = root.querySelector('.spec-sheet');
  if (!sheet || heightOf(root) === 0) return;
  const all = [...sheet.querySelectorAll(':scope > details')];
  const first = all.find((item) => item.open);
  all.forEach((item) => { item.open = false; });
  let closed = heightOf(root);
  if (closed + PANEL_MIN > INLINE_BUDGET) {
    const lists = all.filter((item, index) => index > 0 && item.classList.contains('spec-list'));
    const facts = [...sheet.querySelectorAll(':scope > .spec-foldable')];
    if (lists.length + facts.length > 1) {
      const panel = el('div', 'more-list');
      lists.forEach((item) => {
        panel.append(moreGroup(item.dataset.label, item.dataset.count, item.querySelector('.capability-list')));
        item.remove();
      });
      panel.append(...facts);
      const fold = disclosure('More details', lists.length + facts.length, panel);
      const anchor = sheet.querySelector(':scope > .spec-fact:not(.spec-foldable)');
      if (anchor) anchor.before(fold);
      else sheet.append(fold);
      closed = heightOf(root);
    }
  }
  const room = Math.floor(INLINE_BUDGET - closed - 4);
  root.style.setProperty('--panel-max-height', `${Math.max(PANEL_MIN, Math.min(PANEL_MAX, room))}px`);
  if (first && first.isConnected && room >= PANEL_MIN) first.open = true;
}

function render(block, result, bridge) {
  const root = el('div', 'product-view');
  root.setAttribute('aria-labelledby', 'product-name');
  const records = Array.isArray(result?.records) ? result.records : [];
  const record = records.find((item) => item && typeof item === 'object');
  if (record) {
    const name = hasText(record.name) ? String(record.name) : '';
    renderHead(root, record, name);
    if (hasText(record.description)) root.append(el('p', 'product-summary', record.description));
    renderSheet(root, record, name, bridge);
    renderActions(root, record, name, result?.compare_options, bridge);
  } else {
    renderEmpty(root);
  }
  block.replaceChildren(root);
  fitHeight(root);
}

function applyTheme(block, context) {
  const theme = context?.theme;
  if (theme === 'light' || theme === 'dark') block.dataset.theme = theme;
}

export default async function decorate(block, bridge) {
  const live = Boolean(bridge?.isConnected) && bridge.hostContext?.preview !== true;
  let result = PREVIEW_RESULT;
  if (live) {
    const toolResult = await bridge.toolResult;
    result = toolResult?.structuredContent ?? { records: [] };
  }
  render(block, result, bridge);
  let lastWidth = Math.round(block.getBoundingClientRect().width);
  if (typeof ResizeObserver === 'function') {
    new ResizeObserver(() => {
      const width = Math.round(block.getBoundingClientRect().width);
      if (width === lastWidth || width === 0) return;
      lastWidth = width;
      render(block, result, bridge);
    }).observe(block);
  }
  if (bridge?.isConnected) {
    applyTheme(block, bridge.hostContext);
    bridge.onContextChange((context) => applyTheme(block, context));
    bridge.autoResize(block);
  }
}
