const PREVIEW_RESULT = {
  arguments: {
    question: 'Which Synopsys solutions cover AI chips, aerospace and automotive programs?',
    industry: 'AI Infrastructure, Aerospace & Government, Automotive',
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
    },
    {
      id: 'synopsys-solutions-2',
      name: 'Aerospace & Government',
      description: 'Automate mission-critical silicon, software & optics development.',
      features: [
        'Better QoR & Faster Development',
        'DMEA Accredited Services',
        'Rad-tolerant, Safe & Secure Designs',
        'Solutions for Longevity & Reliability',
      ],
      price: null,
      image_url: 'https://images.synopsys.com/is/image/synopsys/aerospace-defense?qlt=82&ts=1786086400566&$responsive$&fit=constrain&dpr=off&wid=400',
      source_url: 'https://www.synopsys.com/solutions/aerospace-government.html',
      solution_id: 'aerospace-government',
      industry: 'Aerospace & Government',
      technology: null,
      summary: 'Synopsys enables Aerospace and Defense companies to build and deploy advanced systems that exceed mission requirements and address challenging application demands, including security, safety, longevity and reliability in harsh environments with low size, weight and power (SWaP) from sea to space. Synopsys is a US DoD trusted design service supplier through our subsidiary FirstPass Engineering.',
    },
    {
      id: 'synopsys-solutions-3',
      name: 'Automotive',
      description: 'Create & own your automotive innovation, from software to silicon.',
      features: [],
      price: null,
      image_url: 'https://images.synopsys.com/is/image/synopsys/automotive?qlt=82&ts=1786086418016&$responsive$&fit=constrain&dpr=off&wid=400',
      source_url: 'https://www.synopsys.com/solutions/automotive.html',
      solution_id: 'automotive',
      industry: 'Automotive',
      technology: null,
      summary: 'Synopsys accelerates innovation at automotive OEMs and Tier 1s with silicon to systems design solutions. Synopsys’ automotive solution enables hardware/software co-design to meet E/E, ECU, and SoC architecture requirements and expedites software development to reduce time to market while improving software quality with test automation. In addition, the solution ensures reliability by monitoring and analyzing critical silicon failures in-field throughout silicon lifecycle. Our comprehensive automotive-grade IP, virtual prototyping, design and verification, and silicon lifecycle management technologies help you create safe, secure, reliable, and high-quality software-defined vehicles.',
    },
  ],
};

const SVG_NS = 'http://www.w3.org/2000/svg';

function el(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content !== undefined && content !== null) node.textContent = content;
  return node;
}

function svgIcon(viewBox, strokeWidth, d) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', viewBox);
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', strokeWidth);
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(SVG_NS, 'path');
  path.setAttribute('d', d);
  svg.append(path);
  return svg;
}

function text(value) {
  if (typeof value === 'string') return value.trim() ? value : '';
  if (typeof value === 'number' && Number.isFinite(value)) return String(value);
  return '';
}

function safeHref(value) {
  const raw = text(value);
  if (!raw) return '';
  try {
    const url = new URL(raw);
    return url.protocol === 'https:' || url.protocol === 'tel:' ? url.href : '';
  } catch (e) {
    return '';
  }
}

function plural(count, one, many) {
  return `${count} ${count === 1 ? one : many}`;
}

function facetOf(record) {
  if (text(record.industry)) return 'Industry';
  if (text(record.technology)) return 'Technology';
  return '';
}

function tallyText(records) {
  const industry = records.filter((r) => facetOf(r) === 'Industry').length;
  const technology = records.filter((r) => facetOf(r) === 'Technology').length;
  const parts = [];
  if (industry) parts.push(`${industry} by industry`);
  if (technology) parts.push(`${technology} by technology`);
  const count = plural(records.length, 'solution area', 'solution areas');
  return parts.length ? `${count} · ${parts.join(', ')}` : count;
}

function connected(bridge) {
  return Boolean(bridge && bridge.isConnected);
}

function showStatus(origin, message) {
  const root = origin.closest('.solutions');
  if (!root) return;
  let status = root.querySelector('.send-status');
  if (!status) {
    status = el('p', 'send-status');
    status.setAttribute('role', 'status');
    root.append(status);
  }
  status.textContent = message;
}

async function send(bridge, prompt, origin) {
  if (!connected(bridge)) return;
  let failed = false;
  try {
    const result = await bridge.sendMessage(prompt);
    failed = Boolean(result && result.isError === true);
  } catch (e) {
    failed = true;
  }
  if (failed) showStatus(origin, 'The message could not be sent. Try again in the chat.');
}

function buildCard(record, bridge) {
  const card = el('li', 'solution-card');
  const name = text(record.name);

  const media = el('div', 'card-media');
  const src = safeHref(record.image_url);
  if (src && src.startsWith('https:')) {
    const img = el('img');
    img.alt = name;
    img.loading = 'lazy';
    img.addEventListener('error', () => img.remove());
    img.src = src;
    media.append(img);
  }
  card.append(media);

  const facet = facetOf(record);
  const badge = el('span', facet ? 'facet-badge' : 'facet-badge is-empty', facet);
  if (!facet) badge.setAttribute('aria-hidden', 'true');
  card.append(badge);

  card.append(el('h2', 'solution-name', name));
  card.append(el('p', 'solution-description', text(record.description)));

  const benefits = el('div', 'benefits');
  const features = Array.isArray(record.features) ? record.features.map(text).filter(Boolean) : [];
  if (features.length) {
    benefits.append(el('p', 'benefits-label', 'Key benefits'));
    const list = el('ul', 'benefit-list');
    features.slice(0, 2).forEach((feature) => list.append(el('li', '', feature)));
    if (features.length > 2) list.append(el('li', 'benefit-more', `+${features.length - 2} more`));
    benefits.append(list);
  }
  card.append(benefits);

  const actions = el('div', 'card-actions');
  const solutionId = text(record.solution_id);
  if (solutionId) {
    const view = el('button', 'button-secondary', 'View solution');
    view.type = 'button';
    view.dataset.solutionId = solutionId;
    const label = name || solutionId;
    view.addEventListener('click', () => send(bridge, `Show the Synopsys ${label} solution in depth (solution_id: ${solutionId})`, view));
    actions.append(view);
  } else {
    actions.append(el('span'));
  }
  const href = safeHref(record.source_url);
  if (href) {
    const link = el('a', 'source-link', 'Source page');
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener';
    link.append(svgIcon('0 0 12 12', '1.5', 'M4.5 2.5h5v5M9.5 2.5 3 9'));
    if (href.startsWith('https:')) {
      link.addEventListener('click', (event) => {
        if (!connected(bridge)) return;
        event.preventDefault();
        bridge.openLink(href);
      });
    }
    actions.append(link);
  }
  card.append(actions);
  return card;
}

function navButton(label, d, trackId) {
  const button = el('button', 'nav-button');
  button.type = 'button';
  button.setAttribute('aria-controls', trackId);
  button.setAttribute('aria-label', label);
  button.append(svgIcon('0 0 16 16', '1.75', d));
  return button;
}

function wireCarousel(track, prev, next) {
  const step = () => {
    const card = track.querySelector('.solution-card');
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return card ? card.getBoundingClientRect().width + gap : track.clientWidth;
  };
  const update = () => {
    const max = track.scrollWidth - track.clientWidth - 1;
    prev.disabled = track.scrollLeft <= 1;
    next.disabled = track.scrollLeft >= max;
  };
  prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
  next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
  track.addEventListener('scroll', update, { passive: true });
  track.addEventListener('keydown', (event) => {
    if (event.target !== track) return;
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      track.scrollBy({ left: step(), behavior: 'smooth' });
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      track.scrollBy({ left: -step(), behavior: 'smooth' });
    }
  });
  if (typeof ResizeObserver === 'function') new ResizeObserver(update).observe(track);
  prev.disabled = true;
  requestAnimationFrame(update);
}

let instance = 0;

function render(block, result, bridge) {
  instance += 1;
  const titleId = `explore-synopsys-solutions-title-${instance}`;
  const trackId = `explore-synopsys-solutions-track-${instance}`;
  const valid = result && typeof result === 'object' && Array.isArray(result.records);
  const records = valid ? result.records.filter((r) => r && typeof r === 'object') : [];
  const args = valid && result.arguments && typeof result.arguments === 'object' ? result.arguments : {};

  const root = el('section', 'solutions');
  root.setAttribute('aria-labelledby', titleId);

  const header = el('header', 'solutions-header');
  const heading = el('div', 'solutions-heading');
  const title = el('h1', 'solutions-title', 'Synopsys solutions');
  title.id = titleId;
  heading.append(title);
  header.append(heading);
  root.append(header);

  if (!valid) {
    heading.append(el('p', 'solutions-tally', 'Solutions could not be loaded. Ask again in the chat.'));
    block.replaceChildren(root);
    return;
  }
  if (!records.length) {
    heading.append(el('p', 'solutions-tally', 'No Synopsys solutions matched. Try another industry or technology in the chat.'));
    block.replaceChildren(root);
    return;
  }

  heading.append(el('p', 'solutions-tally', tallyText(records)));

  const track = el('ul', 'carousel-track');
  track.id = trackId;
  track.tabIndex = 0;
  track.setAttribute('aria-label', 'Synopsys solutions');
  records.forEach((record) => track.append(buildCard(record, bridge)));

  if (records.length > 1) {
    const nav = el('div', 'carousel-nav');
    const prev = navButton('Previous', 'M10 3.5 5.5 8l4.5 4.5', trackId);
    const next = navButton('Next', 'M6 3.5 10.5 8 6 12.5', trackId);
    nav.append(prev, next);
    header.append(nav);
    wireCarousel(track, prev, next);
  }
  root.append(track);

  const footer = el('footer', 'solutions-footer');
  const map = el('button', 'button-secondary', 'Map my project to the portfolio');
  map.type = 'button';
  map.addEventListener('click', () => {
    const details = [];
    const industry = text(args.industry);
    const question = text(args.question);
    if (industry) details.push(`industry: ${industry}`);
    if (question) details.push(`project_goal: ${question}`);
    const suffix = details.length ? ` (${details.join('; ')})` : '';
    send(bridge, `Map my engineering project to the Synopsys portfolio${suffix}`, map);
  });
  footer.append(map);
  root.append(footer);

  block.replaceChildren(root);
}

function applyTheme(block, context) {
  const theme = context && context.theme;
  if (theme === 'light' || theme === 'dark') block.dataset.theme = theme;
}

export default async function decorate(block, bridge) {
  const live = connected(bridge) && !(bridge.hostContext && bridge.hostContext.preview === true);

  if (connected(bridge)) {
    applyTheme(block, bridge.hostContext);
    if (typeof bridge.onContextChange === 'function') {
      bridge.onContextChange((context) => {
        applyTheme(block, context && context.theme ? context : bridge.hostContext);
      });
    }
  }

  let result = PREVIEW_RESULT;
  if (live) {
    try {
      const toolResult = await bridge.toolResult;
      result = toolResult ? toolResult.structuredContent : undefined;
    } catch (e) {
      result = undefined;
    }
  }

  render(block, result, bridge);

  if (connected(bridge) && typeof bridge.autoResize === 'function') bridge.autoResize(block);
}
