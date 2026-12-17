const PREVIEW_RESULT = {
  arguments: {
    user_scenario: 'I drive my two-year-old hatchback to work every day and want to know what help I would get after a breakdown or a minor accident.',
    coverage_priority: 'roadside help',
  },
  records: [
    {
      id: 'explain-vehicle-insurance-1',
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
      apply_url: 'https://www.securbankdemo.com/insurance/form',
    },
  ],
};

const SVG_NS = 'http://www.w3.org/2000/svg';
const EMPTY_TEXT = 'No published vehicle-insurance features were found. Try asking in the chat about SecurBank\'s insurance page.';
const ERROR_TEXT = 'The insurance details could not be loaded. Ask again in the chat.';
const BOUNDARY_TEXT = 'Published features only. This is not a quote or a coverage confirmation.';

function el(tag, className, value) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (value !== undefined && value !== null) node.textContent = String(value);
  return node;
}

function svg(className, viewBox, d, attrs) {
  const icon = document.createElementNS(SVG_NS, 'svg');
  if (className) icon.setAttribute('class', className);
  icon.setAttribute('viewBox', viewBox);
  icon.setAttribute('aria-hidden', 'true');
  icon.setAttribute('fill', 'none');
  icon.setAttribute('stroke', 'currentColor');
  icon.setAttribute('stroke-width', '1.6');
  Object.entries(attrs || {}).forEach(([k, v]) => icon.setAttribute(k, v));
  const path = document.createElementNS(SVG_NS, 'path');
  path.setAttribute('d', d);
  icon.append(path);
  return icon;
}

function shieldIcon() {
  return svg('feature-mark', '0 0 20 20', 'M10 2.5 4 4.75v4.5c0 3.9 2.6 6.9 6 8.25 3.4-1.35 6-4.35 6-8.25v-4.5L10 2.5Z', { 'stroke-linejoin': 'round' });
}

function externalIcon() {
  return svg('action-icon', '0 0 16 16', 'M6 3.5h6.5V10M12.5 3.5 4 12', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
}

function str(value) {
  if (value === undefined || value === null) return '';
  if (typeof value === 'string') return value.trim() ? value : '';
  if (typeof value === 'number' || typeof value === 'boolean') return String(value);
  return '';
}

function safeUrl(value) {
  const raw = str(value);
  if (!raw) return '';
  try {
    const url = new URL(raw);
    return url.protocol === 'https:' ? url.href : '';
  } catch (e) {
    return '';
  }
}

function connected(bridge) {
  return Boolean(bridge && bridge.isConnected);
}

function openExternal(bridge, href) {
  if (connected(bridge)) {
    Promise.resolve(bridge.openLink(href)).catch(() => {});
  } else {
    window.open(href, '_blank', 'noopener,noreferrer');
  }
}

function renderSituation(args) {
  const scenario = str(args.user_scenario);
  const priority = str(args.coverage_priority);
  if (!scenario && !priority) return null;
  const section = el('section', 'situation');
  section.setAttribute('aria-label', 'Your situation');
  section.append(el('p', 'situation-label', 'Your situation'));
  if (scenario) section.append(el('p', 'situation-text', scenario));
  if (priority) {
    const row = el('p', 'priority', 'Your priority ');
    row.append(el('span', 'badge', priority));
    section.append(row);
  }
  return section;
}

function renderProduct(record, index) {
  const article = el('article', 'product');
  const head = el('div', 'product-head');
  const frame = el('div', 'product-image');
  const src = safeUrl(record.image_url);
  if (src) {
    const img = el('img');
    img.alt = str(record.name);
    img.width = 750;
    img.height = 422;
    img.addEventListener('error', () => img.remove());
    img.src = src;
    frame.append(img);
  }
  head.append(frame);

  const body = el('div', 'product-text');
  const name = str(record.name);
  if (name) {
    const heading = el('h2', 'product-name', name);
    heading.id = `vehicle-insurance-product-${index}`;
    article.setAttribute('aria-labelledby', heading.id);
    body.append(heading);
  }
  const description = str(record.description);
  if (description) body.append(el('p', 'product-description', description));
  head.append(body);
  article.append(head);

  const features = (Array.isArray(record.features) ? record.features : []).map(str).filter(Boolean);
  if (features.length) {
    const label = `${features.length} published ${features.length === 1 ? 'feature' : 'features'}`;
    article.append(el('p', 'feature-count', label));
    const list = el('ul', 'feature-list');
    features.forEach((feature) => {
      const item = el('li', 'feature');
      item.append(shieldIcon(), el('span', '', feature));
      list.append(item);
    });
    article.append(list);
  }
  return article;
}

function renderActions(record, bridge) {
  const items = [
    { label: 'Start the Process', href: safeUrl(record.apply_url), kind: 'action-primary' },
    { label: 'View insurance page', href: safeUrl(record.source_url), kind: 'action-secondary' },
  ].filter((item) => item.href);
  if (!items.length) return null;
  const nav = el('nav', 'actions');
  nav.setAttribute('aria-label', 'Next steps');
  items.forEach((item, i) => {
    let control;
    if (i === 0) {
      // One real link per detail view; a further destination is a button that opens its page.
      control = el('a', `action ${item.kind}`, item.label);
      control.href = item.href;
      control.target = '_blank';
      control.rel = 'noopener noreferrer';
      control.addEventListener('click', (event) => {
        if (!connected(bridge)) return;
        event.preventDefault();
        Promise.resolve(bridge.openLink(item.href)).catch(() => {});
      });
    } else {
      control = el('button', `action ${item.kind}`, item.label);
      control.type = 'button';
      control.addEventListener('click', () => openExternal(bridge, item.href));
    }
    control.append(externalIcon());
    nav.append(control);
  });
  return nav;
}

function render(block, result, bridge) {
  const root = el('div', 'insurance-explainer');
  const valid = Boolean(result) && typeof result === 'object'
    && !result.isError && Array.isArray(result.records);
  const records = valid ? result.records.filter((r) => r && typeof r === 'object') : [];

  if (!records.length) {
    root.append(el('p', 'product-name', 'Vehicle insurance'));
    root.append(el('p', 'empty-line', valid ? EMPTY_TEXT : ERROR_TEXT));
  } else {
    const args = result.arguments && typeof result.arguments === 'object' ? result.arguments : {};
    const situation = renderSituation(args);
    if (situation) root.append(situation);
    const boundary = el('p', 'boundary', BOUNDARY_TEXT);
    if (records.length === 1) {
      root.append(renderProduct(records[0], 0), boundary);
      const actions = renderActions(records[0], bridge);
      if (actions) root.append(actions);
    } else {
      records.forEach((record, i) => {
        root.append(renderProduct(record, i));
        const actions = renderActions(record, bridge);
        if (actions) root.append(actions);
      });
      root.append(boundary);
    }
  }
  block.replaceChildren(root);
}

function applyTheme(block, theme) {
  if (theme === 'dark' || theme === 'light') block.dataset.theme = theme;
}

export default async function decorate(block, bridge) {
  const live = connected(bridge) && bridge.hostContext?.preview !== true;
  let result = PREVIEW_RESULT;
  if (live) {
    try {
      const toolResult = await bridge.toolResult;
      result = toolResult?.isError ? { isError: true } : (toolResult?.structuredContent ?? null);
    } catch (e) {
      result = null;
    }
  }
  render(block, result, bridge);

  if (connected(bridge)) {
    applyTheme(block, bridge.hostContext?.theme);
    bridge.onContextChange((context) => applyTheme(block, context?.theme));
    bridge.autoResize(block);
  }
}
