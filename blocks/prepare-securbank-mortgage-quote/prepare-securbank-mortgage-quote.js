const PREVIEW_RESULT = {
  arguments: {
    property_location: 'Parramatta, NSW',
    purchase_timeline: 'within six months',
    home_price: 850000,
    down_payment: 170000,
    loan_term_years: 30,
    assumed_interest_rate: 6.25,
  },
  records: [
    {
      id: 'prepare-mortgage-quote-1',
      name: 'Tailor-Made Mortgage Quote',
      description: 'Home loans made personal. With a range of flexible loans at competitive interest rates, plus helpful calculators, tools and guides, we can help you find the best home loan for you.',
      features: [
        'Home loans made personal',
        'Get a SecurBank new mortgage offer to buy the home you dream of',
      ],
      price: null,
      image_url: 'https://www.securbankdemo.com/media_19a6ae5fef014bd9efb0e85976cd863c9e5d5b2ba.jpeg?width=1200&format=pjpg&optimize=medium',
      source_url: 'https://www.securbankdemo.com/loans',
      quote_form_url: 'https://www.securbankdemo.com/loans/form',
    },
  ],
};

const SVG_NS = 'http://www.w3.org/2000/svg';
const NUMBER = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });
const RATE = new Intl.NumberFormat('en-US', { maximumFractionDigits: 3 });
let idCounter = 0;

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function svg(className, viewBox, d, width) {
  const icon = document.createElementNS(SVG_NS, 'svg');
  icon.setAttribute('class', className);
  icon.setAttribute('viewBox', viewBox);
  icon.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(SVG_NS, 'path');
  path.setAttribute('d', d);
  path.setAttribute('fill', 'none');
  path.setAttribute('stroke', 'currentColor');
  path.setAttribute('stroke-width', width);
  path.setAttribute('stroke-linecap', 'round');
  path.setAttribute('stroke-linejoin', 'round');
  icon.append(path);
  return icon;
}

function hasText(value) {
  return typeof value === 'string' && value.trim() !== '';
}

function num(value) {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (typeof value === 'string' && value.trim() !== '' && Number.isFinite(Number(value))) {
    return Number(value);
  }
  return null;
}

function safeUrl(value) {
  if (!hasText(value)) return null;
  try {
    const url = new URL(value.trim());
    return url.protocol === 'https:' ? url.href : null;
  } catch (e) {
    return null;
  }
}

function years(n) {
  return `${NUMBER.format(n)} ${n === 1 ? 'year' : 'years'}`;
}

function computeScenario(args) {
  const price = num(args.home_price);
  const down = num(args.down_payment);
  const term = num(args.loan_term_years);
  const rate = num(args.assumed_interest_rate);
  let requested = null;
  let share = null;
  let monthly = null;
  if (price !== null && price > 0 && down !== null) {
    share = Math.round((down / price) * 100);
  }
  if (price !== null && down !== null && price - down > 0) {
    requested = price - down;
  }
  if (requested !== null && term !== null && term > 0 && rate !== null && rate >= 0) {
    const n = term * 12;
    const r = rate / 12 / 100;
    const exact = r === 0 ? requested / n : (requested * r) / (1 - (1 + r) ** -n);
    monthly = Number.isFinite(exact) ? Math.round(exact) : null;
  }
  return {
    price, down, term, rate, requested, share, monthly,
  };
}

function buildHead(args, titleId, showContext) {
  const head = el('header', 'scenario-head');
  const title = el('h1', 'scenario-title', 'Your mortgage scenario');
  title.id = titleId;
  head.append(title);
  if (showContext) {
    const parts = [args.property_location, args.purchase_timeline].filter(hasText);
    if (parts.length) head.append(el('p', 'scenario-context', parts.join(' · ')));
  }
  return head;
}

function buildAnswer(s) {
  const p = el('p', 'scenario-answer');
  if (s.requested === null) {
    p.textContent = s.price !== null && s.down !== null
      ? 'Your down payment covers the home price, so there is no amount to request.'
      : 'Add a home price and down payment in the chat to see the requested amount.';
    return p;
  }
  p.append("You'd be asking SecurBank for ", el('strong', 'figure', NUMBER.format(s.requested)), '.');
  if (s.monthly !== null) {
    p.append(
      ` On your ${RATE.format(s.rate)}% rate over ${years(s.term)}, that's an illustrative `,
      el('strong', 'figure', `${NUMBER.format(s.monthly)} a month`),
      '.',
    );
  }
  return p;
}

function buildLedger(s) {
  const rows = [];
  const add = (label, value, worked) => {
    const row = el('div', 'ledger-row');
    row.append(
      el('dt', 'ledger-label', label),
      el('dd', worked ? 'ledger-value is-worked' : 'ledger-value', value),
      el('dd', 'badge', worked ? 'Worked out' : 'You said'),
    );
    rows.push(row);
  };
  if (s.price !== null) add('Home price', NUMBER.format(s.price), false);
  if (s.down !== null) {
    add(s.share !== null ? `Down payment (${s.share}%)` : 'Down payment', NUMBER.format(s.down), false);
  }
  if (s.requested !== null) add('Requested amount', NUMBER.format(s.requested), true);
  if (s.term !== null) add('Loan term', years(s.term), false);
  if (s.rate !== null) add('Annual interest rate', `${RATE.format(s.rate)}%`, false);
  if (s.monthly !== null) add('Monthly payment', NUMBER.format(s.monthly), true);
  if (!rows.length) return null;
  const dl = el('dl', 'ledger');
  dl.setAttribute('aria-label', 'Scenario figures');
  dl.append(...rows);
  return dl;
}

function buildOffering(record) {
  const section = el('section', 'offering');
  const imageUrl = safeUrl(record.image_url);
  if (imageUrl) {
    const figure = el('figure', 'offering-media');
    const img = el('img');
    img.src = imageUrl;
    img.alt = hasText(record.name) ? record.name : '';
    img.width = 160;
    img.height = 120;
    img.addEventListener('error', () => img.remove());
    figure.append(img);
    section.append(figure);
  } else {
    section.classList.add('no-media');
  }
  if (hasText(record.name)) {
    idCounter += 1;
    const name = el('h2', 'offering-name', record.name);
    name.id = `offering-name-${idCounter}`;
    section.setAttribute('aria-labelledby', name.id);
    section.append(name);
  }
  const body = el('div', 'offering-body');
  if (hasText(record.description)) body.append(el('p', 'offering-description', record.description));
  const features = Array.isArray(record.features) ? record.features.filter(hasText) : [];
  if (features.length) {
    const ul = el('ul', 'offering-features');
    features.forEach((feature) => {
      const li = el('li');
      li.append(
        svg('feature-mark', '0 0 16 20', 'M3.5 10.5l3 3 6-6.5', '1.75'),
        el('span', '', feature),
      );
      ul.append(li);
    });
    body.append(ul);
  }
  if (body.childElementCount) section.append(body);
  return section;
}

function buildAction(href, bridge) {
  const actions = el('div', 'actions');
  const link = el('a', 'button-primary', 'Open quote form');
  link.href = href;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.append(
    svg('button-icon', '0 0 16 16', 'M6 3.5h6.5V10M12.5 3.5L4 12', '1.5'),
    el('span', 'visually-hidden', ' (opens in a new tab)'),
  );
  link.addEventListener('click', (event) => {
    if (bridge?.isConnected) {
      event.preventDefault();
      bridge.openLink(href);
    }
  });
  actions.append(link);
  return actions;
}

function render(block, result, bridge) {
  idCounter += 1;
  const titleId = `scenario-title-${idCounter}`;
  const article = el('article', 'scenario');
  article.setAttribute('aria-labelledby', titleId);

  const valid = result && typeof result === 'object' && Array.isArray(result.records);
  if (!valid) {
    article.append(
      buildHead({}, titleId, false),
      el('p', 'scenario-message', "We couldn't prepare this scenario. Try again in the chat."),
    );
    block.replaceChildren(article);
    return;
  }

  const args = result.arguments && typeof result.arguments === 'object' ? result.arguments : {};
  const records = result.records.filter((r) => r && typeof r === 'object');
  if (!records.length) {
    article.append(
      buildHead(args, titleId, false),
      el('p', 'scenario-message', 'No SecurBank mortgage offering matched. Try asking about home loans in the chat.'),
    );
    block.replaceChildren(article);
    return;
  }

  const s = computeScenario(args);
  article.append(buildHead(args, titleId, true), buildAnswer(s));
  const ledger = buildLedger(s);
  if (ledger) article.append(ledger);
  if (records.length === 1) {
    article.append(buildOffering(records[0]));
  } else {
    const list = el('div', 'offerings');
    list.tabIndex = 0;
    list.setAttribute('role', 'region');
    list.setAttribute('aria-label', 'SecurBank mortgage offerings');
    records.forEach((record) => list.append(buildOffering(record)));
    article.append(list);
  }
  article.append(el('p', 'fine-print', "Illustrative only: worked out from the figures and rate you gave. It isn't a SecurBank offer, rate or quote."));
  const href = records.map((r) => safeUrl(r.quote_form_url)).find(Boolean);
  if (href) article.append(buildAction(href, bridge));
  block.replaceChildren(article);
}

function applyTheme(block, theme) {
  if (theme === 'light' || theme === 'dark') block.dataset.theme = theme;
}

export default async function decorate(block, bridge) {
  const live = Boolean(bridge?.isConnected) && bridge.hostContext?.preview !== true;
  let result = PREVIEW_RESULT;
  if (live) {
    try {
      result = (await bridge.toolResult)?.structuredContent;
    } catch (e) {
      result = null;
    }
  }
  render(block, result, bridge);

  if (bridge?.isConnected) {
    applyTheme(block, bridge.hostContext?.theme);
    bridge.onContextChange?.((ctx) => applyTheme(block, ctx?.theme ?? bridge.hostContext?.theme));
    bridge.autoResize(block);
  }
}
