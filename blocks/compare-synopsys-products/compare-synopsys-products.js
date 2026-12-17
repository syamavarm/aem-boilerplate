const PREVIEW_RESULT = {
  arguments: {
    product_ids: 'fusion-compiler,ic-compiler',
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
      capabilities: [
        'Maximize PPA: Unified RTL-to-GDSII engines unlock top performance, power & area results',
        'Single Shell: Single, integrated data model architecture for unmatched capacity, scalability, & productivity',
        'Golden Signoff: Built-in signoff timing, parasitic extraction, & power analysis eliminate design iterations',
      ],
      use_cases: [],
      integrations: [
        'Synopsys DSO.ai',
      ],
      positioning: 'Achieve Your Simply Better PPA™',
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
      ip_type: null,
      capabilities: [
        'Flat and hierarchical design planning',
        'Early design exploration',
        'Congestion aware placement and optimization',
        'Clock tree synthesis',
        'Advanced node routing convergence',
        'Manufacturing compliance',
        'Signoff closure',
      ],
      use_cases: [],
      integrations: [],
      positioning: 'The Leader in Place and Route',
    },
  ],
};

const SVG_NS = 'http://www.w3.org/2000/svg';
let instanceCount = 0;
// Longer integration lists move into a bounded disclosure to keep the inline height budget.
const SHORT_LIST_MAX = 2;
// Inline widgets stay within this height with any one disclosure open.
const HEIGHT_BUDGET = 800;

function tallestOpenHeight(block) {
  const details = [...block.querySelectorAll('details')];
  if (!details.length) return block.getBoundingClientRect().height;
  const wasOpen = details.find((d) => d.open);
  details.forEach((d) => { d.open = false; });
  const closed = block.getBoundingClientRect().height;
  let tallest = 0;
  details.forEach((d) => {
    d.open = true;
    const panel = d.querySelector('.panel');
    tallest = Math.max(tallest, panel ? panel.getBoundingClientRect().height + 12 : 0);
    d.open = false;
  });
  if (wasOpen) wasOpen.open = true;
  return closed + tallest;
}

function el(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content !== undefined && content !== null) node.textContent = content;
  return node;
}

function svg(className, viewBox, d) {
  const icon = document.createElementNS(SVG_NS, 'svg');
  icon.setAttribute('class', className);
  icon.setAttribute('viewBox', viewBox);
  icon.setAttribute('fill', 'none');
  icon.setAttribute('stroke', 'currentColor');
  icon.setAttribute('stroke-width', '1.5');
  icon.setAttribute('stroke-linecap', 'round');
  icon.setAttribute('stroke-linejoin', 'round');
  icon.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(SVG_NS, 'path');
  path.setAttribute('d', d);
  icon.append(path);
  return icon;
}

function text(value) {
  if (value === null || value === undefined) return '';
  if (typeof value === 'string') return value.trim() ? value : '';
  if (typeof value === 'number' || typeof value === 'boolean') return String(value);
  return '';
}

function list(value) {
  if (Array.isArray(value)) return value.map(text).filter(Boolean);
  const single = text(value);
  return single ? [single] : [];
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

function sameValue(a, b) {
  if (Array.isArray(a) && Array.isArray(b)) {
    return a.length > 0 && a.length === b.length && a.every((item, i) => item === b[i]);
  }
  return typeof a === 'string' && a !== '' && a === b;
}

function pair(cells) {
  const wrap = el('div', 'pair');
  cells.forEach((content) => {
    const cell = el('div', 'cell');
    cell.append(content);
    wrap.append(cell);
  });
  return wrap;
}

function valueNode(value, missingLabel) {
  if (Array.isArray(value)) {
    if (!value.length) return el('p', 'value value-missing', missingLabel);
    const ul = el('ul', 'value-list');
    value.forEach((item) => ul.append(el('li', '', item)));
    return ul;
  }
  if (!value) return el('p', 'value value-missing', missingLabel);
  return el('p', 'value', value);
}

function shortRow(label, values, missingLabel) {
  const row = el('div', 'row');
  const heading = el('p', 'row-label', label);
  if (sameValue(values[0], values[1])) {
    heading.append(' ');
    heading.append(el('span', 'badge', 'Same'));
  }
  row.append(heading, pair(values.map((v) => valueNode(v, missingLabel))));
  return row;
}

function disclosure(label, count, content, groupName, open) {
  const details = el('details', 'detail-row');
  details.setAttribute('name', groupName);
  if (open) details.open = true;
  const summary = el('summary');
  summary.append(el('span', 'summary-title', label));
  if (count) summary.append(el('span', 'summary-count', count));
  summary.append(svg('chevron', '0 0 16 16', 'm4 6 4 4 4-4'));
  const panel = el('div', 'panel');
  panel.tabIndex = 0;
  panel.setAttribute('role', 'region');
  panel.setAttribute('aria-label', label);
  panel.append(content);
  details.append(summary, panel);
  return details;
}

function detailRow(label, values, missingLabel, groupName, open) {
  const count = Array.isArray(values[0]) ? `${values[0].length} and ${values[1].length}` : '';
  const content = pair(values.map((v) => valueNode(v, missingLabel)));
  return disclosure(label, count, content, groupName, open);
}

function imageFrame(record, name) {
  const frame = el('div', 'image-frame');
  const placeholder = () => {
    frame.replaceChildren(el('span', 'no-image', 'No product image'));
  };
  const src = safeUrl(record.image_url, ['https:']);
  if (!src) {
    placeholder();
    return frame;
  }
  const img = el('img');
  img.alt = name;
  img.width = 400;
  img.height = 225;
  img.addEventListener('error', placeholder, { once: true });
  img.src = src;
  frame.append(img);
  return frame;
}

function renderBlock(block, result, bridge, compact = false) {
  const connected = Boolean(bridge?.isConnected);
  const data = result && typeof result === 'object' ? result : {};
  const records = (Array.isArray(data.records) ? data.records : [])
    .filter((r) => r && typeof r === 'object')
    .slice(0, 2);

  const status = el('p', 'status-line');
  status.setAttribute('role', 'status');
  status.hidden = true;

  const send = async (prompt) => {
    if (!connected) return;
    status.hidden = true;
    status.textContent = '';
    try {
      const res = await bridge.sendMessage(prompt);
      if (res?.isError === true) throw new Error('delivery failed');
    } catch (e) {
      status.textContent = 'That message could not be sent. Try again.';
      status.hidden = false;
    }
  };

  instanceCount += 1;
  const titleId = `compare-title-${instanceCount}`;
  block.setAttribute('role', 'region');
  block.setAttribute('aria-labelledby', titleId);

  if (records.length < 2) {
    const title = el('h2', 'empty-title', 'Compare Synopsys products');
    title.id = titleId;
    block.replaceChildren(
      title,
      el('p', 'empty-line', 'Choose two Synopsys products to compare. Name them in the chat.'),
    );
    return;
  }

  const names = records.map((r) => text(r.name) || text(r.product_id) || 'Unnamed product');
  const title = el('h2', 'visually-hidden', `${names[0]} vs ${names[1]}`);
  title.id = titleId;

  const heads = el('div', 'pair heads');
  const vs = el('span', 'vs-mark', 'vs');
  vs.setAttribute('aria-hidden', 'true');
  heads.append(vs);
  records.forEach((record, i) => {
    const name = names[i];
    const article = el('article', 'cell');
    article.setAttribute('aria-label', name);
    article.append(imageFrame(record, name));

    const heading = el('h3', 'item-name');
    const href = safeUrl(record.source_url, ['https:']);
    if (href) {
      const link = el('a', '', name);
      link.href = href;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.append(svg('link-icon', '0 0 12 12', 'M4.5 2.5h5v5M9.5 2.5 3 9'));
      link.addEventListener('click', (event) => {
        if (!connected) return;
        event.preventDefault();
        bridge.openLink(href);
      });
      heading.append(link);
    } else {
      heading.textContent = name;
    }
    article.append(heading);

    const positioning = text(record.positioning);
    article.append(el('p', positioning ? 'positioning' : 'positioning value-missing', positioning || 'Not listed'));

    const productId = text(record.product_id);
    const action = el('div', 'head-action');
    if (productId) {
      const button = el('button', 'button button-secondary', 'View details');
      button.type = 'button';
      button.addEventListener('click', () => send(`Show details for ${name} (${productId})`));
      action.append(button);
    }
    article.append(action);
    heads.append(article);
  });

  const rows = el('div', 'rows');
  const shortRows = [];
  const area = records.map((r) => [text(r.portfolio_area), text(r.category)].filter(Boolean).join(' · '));
  shortRows.push(shortRow('Portfolio area · Category', area, 'Not listed'));
  const integrations = records.map((r) => list(r.integrations));
  const longIntegrations = !compact && integrations.some((v) => v.length > SHORT_LIST_MAX);
  if (!longIntegrations) shortRows.push(shortRow('Integrations', integrations, 'None listed'));
  const family = records.map((r) => text(r.product_family));
  if (family.some(Boolean)) shortRows.push(shortRow('Product family', family, 'Not listed'));
  const ipType = records.map((r) => text(r.ip_type));
  if (ipType.some(Boolean)) shortRows.push(shortRow('IP type', ipType, 'Not listed'));
  if (!compact) rows.append(...shortRows);

  const groupName = `compare-detail-${instanceCount}`;
  const hasText = (values) => values.some(Boolean);
  const hasItems = (values) => values.some((v) => v.length > 0);
  const details = [
    ['Overview', records.map((r) => text(r.description)), 'Not listed', hasText],
    ['Key features', records.map((r) => list(r.features)), 'None listed', hasItems],
    ['Capabilities', records.map((r) => list(r.capabilities)), 'None listed', hasItems],
    ['Use cases', records.map((r) => list(r.use_cases)), 'None listed', hasItems],
    ['Integrations', longIntegrations ? integrations : [[], []], 'None listed', hasItems],
  ].filter(([, values, , has]) => has(values));
  details.forEach(([label, values, missing], i) => {
    rows.append(detailRow(label, values, missing, groupName, i === 0));
  });
  if (compact) {
    const more = el('div', 'more-rows');
    more.append(...shortRows);
    rows.append(disclosure('More details', '', more, groupName, details.length === 0));
  }

  const actions = el('div', 'actions');
  const contact = el('button', 'button button-primary', 'Contact Synopsys sales');
  contact.type = 'button';
  contact.addEventListener('click', () => send(`Contact Synopsys sales about ${names[0]} and ${names[1]}`));
  actions.append(contact, status);

  block.replaceChildren(title, heads, rows, actions);
}

export default async function decorate(block, bridge) {
  const live = Boolean(bridge?.isConnected) && bridge.hostContext?.preview !== true;
  let result = PREVIEW_RESULT;
  if (live) {
    const toolResult = await bridge.toolResult;
    result = toolResult?.structuredContent ?? { records: [] };
  }

  if (bridge?.isConnected) {
    const applyTheme = (ctx) => {
      if (ctx?.theme === 'dark' || ctx?.theme === 'light') block.dataset.theme = ctx.theme;
    };
    applyTheme(bridge.hostContext);
    bridge.onContextChange(applyTheme);
  }

  renderBlock(block, result, bridge);
  if (block.isConnected && tallestOpenHeight(block) > HEIGHT_BUDGET) {
    renderBlock(block, result, bridge, true);
  }

  if (bridge?.isConnected) bridge.autoResize(block);
}
