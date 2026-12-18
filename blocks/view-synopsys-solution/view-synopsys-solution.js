const PREVIEW_RESULT = {
  arguments: {
    solution_id: 'ai-chip-development',
  },
  records: [
    {
      id: 'synopsys-solutions-1',
      name: 'AI Infrastructure',
      description: 'Achieve first-pass silicon success wherever you are in your AI chip development journey.',
      features: [],
      price: null,
      image_url: 'https://images.synopsys.com/is/image/synopsys/ai-chips-thumbnail?qlt=82&ts=1784305437162&$responsive$&fit=constrain&dpr=off&wid=400',
      source_url: 'https://www.synopsys.com/ai/ai-chip-development.html',
      solution_id: 'ai-chip-development',
      industry: 'AI Infrastructure',
      technology: null,
      summary: 'Wherever you are in your AI chip development journey, trust Synopsys to help you achieve first-pass silicon success.',
      engineering_scope: [
        'Architecture Exploration',
        'Early Software Development',
        'Silicon Front and Back-End',
        'Advanced Packaging and Multi-Die Design',
        'Security IP Solutions',
        'Silicon Lifecycle Management',
      ],
      benefits: [],
      workflow_elements: [
        'Architecture Exploration',
        'Early Software Development',
        'Silicon Front-End',
        'Silicon Back-End',
        'Advanced Packaging and Multi-Die Design',
        'Security IP',
        'Silicon Lifecycle Management',
      ],
      related_products: [
        'Platform Architect',
        'Data Center IP Solutions',
        'Virtualizer',
        'ZeBu Cloud',
        'ZeBu',
        'HAPS',
        'Synopsys.ai',
        'VCS',
        'Verdi',
        'VC Spyglass',
        'VC Formal',
        'HBM IP',
        'DDR/LPDDR',
        'PCIe',
        'Ultra Ethernet IP',
        'Synopsys Cloud',
        'RTL Architect',
        'Design Compiler',
        'Fusion Compiler',
        'IC Compiler II',
        'DSO.ai',
        'PrimeTime',
        'PrimeShield',
        'PrimeClosure',
        'StarRC',
        'IC Validator',
        'NanoTime',
        'ESP',
        'Multi-Die',
        '3DIC Compiler',
        'Security IP',
        'Silicon Lifecycle Management',
      ],
      services: [],
      applicable_industries: [
        'AI Infrastructure',
      ],
    },
  ],
};

const SVG_NS = 'http://www.w3.org/2000/svg';
const VISIBLE_PRODUCTS = 12;
const DETAIL_GROUP = 'solution-detail';
const INLINE_LIMIT = 800;
const MIN_BODY_HEIGHT = 120;
const MIN_CHIPS_HEIGHT = 56;
const EMPTY_TITLE = 'Synopsys solution';
const EMPTY_TEXT = 'No Synopsys solution matched. Ask in the chat to explore solutions and pick one by name.';
const ERROR_TEXT = 'This solution could not be loaded. Ask in the chat to try again.';
const SEND_ERROR_TEXT = 'That request could not be sent. Try again.';
const FACT_FIELDS = [
  ['engineering_scope', 'Engineering scope'],
  ['workflow_elements', 'Workflow elements'],
  ['benefits', 'Benefits'],
  ['services', 'Services'],
  ['applicable_industries', 'Applicable industries'],
];

let instanceCount = 0;

function el(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content !== undefined && content !== null) node.textContent = content;
  return node;
}

function svg(className, size, paths, strokeWidth) {
  const icon = document.createElementNS(SVG_NS, 'svg');
  if (className) icon.setAttribute('class', className);
  icon.setAttribute('width', String(size));
  icon.setAttribute('height', String(size));
  icon.setAttribute('viewBox', `0 0 ${size} ${size}`);
  icon.setAttribute('fill', 'none');
  icon.setAttribute('aria-hidden', 'true');
  paths.forEach((d) => {
    const path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute('d', d);
    path.setAttribute('stroke', 'currentColor');
    path.setAttribute('stroke-width', strokeWidth);
    path.setAttribute('stroke-linecap', 'round');
    path.setAttribute('stroke-linejoin', 'round');
    icon.append(path);
  });
  return icon;
}

const chevron = () => svg('chevron', 16, ['m4 6 4 4 4-4'], '1.5');
const externalIcon = () => svg('', 12, ['M4.5 2.5h5v5M9.5 2.5 3 9'], '1.4');

function text(value) {
  if (typeof value === 'string') return value.trim() ? value : '';
  if (typeof value === 'number' && Number.isFinite(value)) return String(value);
  return '';
}

function list(value) {
  if (!Array.isArray(value)) return [];
  return value.map(text).filter(Boolean);
}

function safeUrl(value, schemes) {
  const raw = text(value);
  if (!raw) return '';
  try {
    const url = new URL(raw);
    return schemes.includes(url.protocol) ? url.href : '';
  } catch (e) {
    return '';
  }
}

function isConnected(bridge) {
  return Boolean(bridge && bridge.isConnected);
}

function wireLink(link, bridge) {
  link.addEventListener('click', (event) => {
    if (!isConnected(bridge) || !link.href.startsWith('https:')) return;
    event.preventDefault();
    bridge.openLink(link.href);
  });
}

function renderMessage(article, idBase, message) {
  const title = el('h1', 'solution-name', EMPTY_TITLE);
  title.id = `${idBase}-name`;
  article.setAttribute('aria-labelledby', title.id);
  article.append(title, el('p', 'solution-description', message));
}

function renderHead(record, idBase, bridge) {
  const head = el('header', 'solution-head');
  const media = el('div', 'solution-media');
  const figure = el('figure', 'solution-image');
  const imageUrl = safeUrl(record.image_url, ['https:']);
  if (imageUrl) {
    const img = el('img');
    img.alt = text(record.name);
    img.width = 400;
    img.height = 225;
    img.addEventListener('error', () => img.remove());
    img.src = imageUrl;
    figure.append(img);
  }
  media.append(figure);
  let kind = '';
  if (text(record.industry)) kind = 'Industry';
  else if (text(record.technology)) kind = 'Technology';
  if (kind) media.append(el('span', 'kind-badge', kind));

  const heading = el('div', 'solution-heading');
  const name = text(record.name);
  if (name) {
    const title = el('h1', 'solution-name', name);
    title.id = `${idBase}-name`;
    heading.append(title);
  }
  const description = text(record.description);
  if (description) heading.append(el('p', 'solution-description', description));
  const href = safeUrl(record.source_url, ['https:']);
  if (href) {
    const link = el('a', 'source-link', 'View on synopsys.com');
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.append(externalIcon());
    wireLink(link, bridge);
    heading.append(link);
  }
  head.append(media, heading);
  return head;
}

function chipList(values) {
  const ul = el('ul', 'chip-list');
  values.forEach((value) => ul.append(el('li', 'chip', value)));
  return ul;
}

function renderProducts(products, idBase) {
  const section = el('section', 'products');
  const heading = el('h2', 'section-heading', 'Related products ');
  heading.id = `${idBase}-products`;
  heading.append(el('span', 'count', String(products.length)));
  section.setAttribute('aria-labelledby', heading.id);
  section.append(heading, chipList(products.slice(0, VISIBLE_PRODUCTS)));
  const rest = products.slice(VISIBLE_PRODUCTS);
  if (rest.length) {
    const more = el('details', 'more-products');
    more.setAttribute('name', DETAIL_GROUP);
    const summary = el('summary', 'more-summary');
    summary.append(
      el('span', 'more-label', `Show ${rest.length} more`),
      el('span', 'less-label', 'Show fewer'),
    );
    more.append(summary, chipList(rest));
    section.append(more);
  }
  return section;
}

function disclosure(label, count, body) {
  const item = el('li', 'fact');
  const details = el('details', 'fact-details');
  details.setAttribute('name', DETAIL_GROUP);
  const summary = el('summary', 'fact-summary');
  const value = el('span', 'fact-value');
  if (count !== null) value.append(el('span', 'count', String(count)));
  value.append(chevron());
  summary.append(el('span', 'fact-label', label), value);
  details.append(summary, body);
  item.append(details);
  return item;
}

function renderFacts(record) {
  const facts = el('ul', 'facts');
  facts.setAttribute('aria-label', 'Solution details');
  const summary = text(record.summary);
  if (summary) facts.append(disclosure('Overview', null, el('p', 'fact-body', summary)));
  FACT_FIELDS.forEach(([field, label]) => {
    const values = list(record[field]);
    if (!values.length) return;
    if (values.length === 1) {
      const item = el('li', 'fact');
      const row = el('div', 'fact-row');
      row.append(el('span', 'fact-label', label), el('span', 'fact-value fact-single', values[0]));
      item.append(row);
      facts.append(item);
      return;
    }
    const ul = el('ul', 'fact-list');
    values.forEach((value) => ul.append(el('li', '', value)));
    facts.append(disclosure(label, values.length, ul));
  });
  return facts.children.length ? facts : null;
}

function buildMapPrompt(record) {
  const name = text(record.name);
  const industry = text(record.industry);
  const parts = [];
  if (industry) parts.push(`industry: ${industry}`);
  if (name) parts.push(`focus areas: ${name}`);
  const lead = name
    ? `Map my engineering project to the Synopsys portfolio for ${name}`
    : 'Map my engineering project to the Synopsys portfolio';
  return parts.length ? `${lead} (${parts.join('; ')}).` : `${lead}.`;
}

function buildSalesPrompt(record) {
  const name = text(record.name);
  return name ? `Contact Synopsys sales about ${name}.` : 'Contact Synopsys sales.';
}

function renderActions(record, bridge) {
  const wrap = el('div', 'actions');
  const status = el('p', 'send-status');
  status.setAttribute('role', 'status');
  status.hidden = true;

  const send = async (prompt) => {
    if (!isConnected(bridge)) return;
    status.hidden = true;
    status.textContent = '';
    try {
      const result = await bridge.sendMessage(prompt);
      if (result && result.isError === true) throw new Error('delivery failed');
    } catch (e) {
      status.textContent = SEND_ERROR_TEXT;
      status.hidden = false;
    }
  };

  const primary = el('button', 'action-button action-primary', 'Map a project');
  primary.type = 'button';
  const name = text(record.name);
  if (name) primary.setAttribute('aria-label', `Map a project to ${name}`);
  primary.addEventListener('click', () => send(buildMapPrompt(record)));

  const secondary = el('button', 'action-button action-secondary', 'Contact sales');
  secondary.type = 'button';
  secondary.addEventListener('click', () => send(buildSalesPrompt(record)));

  wrap.append(primary, secondary);
  return [wrap, status];
}

function render(block, result, bridge, failed) {
  instanceCount += 1;
  const idBase = `view-synopsys-solution-${instanceCount}`;
  const records = result && Array.isArray(result.records) ? result.records : [];
  const record = records.find((item) => item && typeof item === 'object');
  const article = el('article', 'solution');

  if (failed || !record) {
    renderMessage(article, idBase, failed ? ERROR_TEXT : EMPTY_TEXT);
    block.replaceChildren(article);
    return;
  }

  if (text(record.name)) article.setAttribute('aria-labelledby', `${idBase}-name`);
  article.append(renderHead(record, idBase, bridge));
  const products = list(record.related_products);
  if (products.length) article.append(renderProducts(products, idBase));
  const facts = renderFacts(record);
  if (facts) article.append(facts);
  article.append(...renderActions(record, bridge));
  block.replaceChildren(article);
}

function renderLoading(block) {
  const article = el('article', 'solution');
  article.setAttribute('aria-busy', 'true');
  article.append(el('div', 'skeleton-line'));
  block.replaceChildren(article);
}

/*
 * Keeps the inline widget within the host's height budget. When an open disclosure
 * would push the block past the limit, the open body, then the visible chip list,
 * becomes a bounded internal scroll region. Every value stays rendered in full.
 */
function fitHeight(block) {
  block.querySelectorAll('.fit-capped').forEach((node) => {
    node.classList.remove('fit-capped');
    node.style.removeProperty('--fit-max');
    node.removeAttribute('tabindex');
  });
  let excess = Math.ceil(block.getBoundingClientRect().height) - INLINE_LIMIT;
  if (excess <= 0) return;
  const targets = [
    ...block.querySelectorAll('details[open] > :not(summary)'),
    block.querySelector('.products > .chip-list'),
  ].filter(Boolean);
  targets.forEach((node) => {
    if (excess <= 0) return;
    const { height } = node.getBoundingClientRect();
    const floor = node.classList.contains('chip-list') ? MIN_CHIPS_HEIGHT : MIN_BODY_HEIGHT;
    const cap = Math.max(floor, Math.floor(height - excess));
    if (cap >= height) return;
    node.style.setProperty('--fit-max', `${cap}px`);
    node.classList.add('fit-capped');
    node.tabIndex = 0;
    excess -= height - cap;
  });
}

function watchHeight(block) {
  fitHeight(block);
  if (block.dataset.fitWatched) return;
  block.dataset.fitWatched = 'true';
  block.addEventListener('toggle', () => fitHeight(block), true);
  window.addEventListener('resize', () => fitHeight(block));
}

function applyTheme(block, context) {
  const theme = context && context.theme;
  if (theme === 'dark' || theme === 'light') block.dataset.theme = theme;
}

export default async function decorate(block, bridge) {
  block.classList.add('view-synopsys-solution');
  const connected = isConnected(bridge);
  const live = connected && !(bridge.hostContext && bridge.hostContext.preview === true);

  if (connected) {
    applyTheme(block, bridge.hostContext);
    if (typeof bridge.onContextChange === 'function') {
      bridge.onContextChange((context) => {
        applyTheme(block, context && context.theme ? context : bridge.hostContext);
      });
    }
  }

  if (!live) {
    render(block, PREVIEW_RESULT, bridge, false);
  } else {
    renderLoading(block);
    let toolResult = null;
    try {
      toolResult = await bridge.toolResult;
    } catch (e) {
      toolResult = null;
    }
    const content = toolResult && toolResult.structuredContent;
    const failed = !content || toolResult.isError === true;
    render(block, failed ? null : content, bridge, failed);
  }
  watchHeight(block);

  if (connected && typeof bridge.autoResize === 'function') {
    bridge.autoResize(block);
  }
}
