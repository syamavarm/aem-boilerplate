const PREVIEW_RESULT = {
  arguments: {
    home_price: 650000,
    down_payment: 130000,
    annual_interest_rate: 6.2,
    term_years: 30,
    repayment_frequency: 'monthly',
  },
  records: [
    {
      id: 'estimate-mortgage-scenario-1',
      name: 'Tailor-Made Mortgage Quote',
      description: 'Home loans made personal. With a range of flexible loans at competitive interest rates, plus helpful calculators, tools and guides, we can help you find the best home loan for you.',
      features: [
        'Home loans made personal',
        'Flexible loans at competitive interest rates',
        'Helpful calculators, tools and guides',
      ],
      price: null,
      image_url: 'https://www.securbankdemo.com/media_19a6ae5fef014bd9efb0e85976cd863c9e5d5b2ba.jpeg?width=750&format=jpeg&optimize=medium',
      source_url: 'https://www.securbankdemo.com/loans',
    },
  ],
};

const SVG_NS = 'http://www.w3.org/2000/svg';

const FREQUENCIES = {
  weekly: { perYear: 52, unit: 'week' },
  fortnightly: { perYear: 26, unit: 'fortnight' },
  monthly: { perYear: 12, unit: 'month' },
};

const FIGURES = [
  { key: 'home_price', label: 'home price' },
  { key: 'down_payment', label: 'down payment' },
  { key: 'annual_interest_rate', label: 'interest rate' },
  { key: 'term_years', label: 'term' },
];

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function svgIcon(pathData) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 16 16');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '1.75');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(SVG_NS, 'path');
  path.setAttribute('d', pathData);
  svg.append(path);
  return svg;
}

function hasText(value) {
  return typeof value === 'string' && value.trim() !== '';
}

function safeHref(value) {
  if (!hasText(value)) return null;
  try {
    const url = new URL(value.trim());
    return url.protocol === 'https:' || url.protocol === 'tel:' ? url.href : null;
  } catch (e) {
    return null;
  }
}

function safeImage(value) {
  if (!hasText(value)) return null;
  try {
    const url = new URL(value.trim());
    return url.protocol === 'https:' ? url.href : null;
  } catch (e) {
    return null;
  }
}

function toNumber(value) {
  if (typeof value === 'number') return Number.isFinite(value) ? value : null;
  if (hasText(value)) {
    const parsed = Number(value.replace(/,/g, '').trim());
    return Number.isFinite(parsed) ? parsed : null;
  }
  return null;
}

function formatNumber(value, decimals) {
  return value.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

function formatFigure(value) {
  return value.toLocaleString('en-US', { maximumFractionDigits: 2 });
}

function yearsLabel(years) {
  return `${formatFigure(years)} ${years === 1 ? 'year' : 'years'}`;
}

function joinList(items) {
  if (items.length <= 1) return items.join('');
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;
}

function computeScenario(args) {
  const values = {};
  FIGURES.forEach(({ key }) => {
    values[key] = toNumber(args[key]);
  });
  const supplied = FIGURES.filter(({ key }) => values[key] !== null);
  const rawFrequency = args.repayment_frequency;
  const hasFrequency = hasText(rawFrequency);
  const frequency = hasFrequency
    ? FREQUENCIES[rawFrequency.trim().toLowerCase()] || null
    : FREQUENCIES.monthly;

  const result = {
    values, supplied, frequency, rawFrequency: hasFrequency ? rawFrequency : null,
  };

  if (supplied.length === 0 && !hasFrequency) {
    result.message = 'Tell me a home price, down payment, interest rate and term in the chat to estimate repayments.';
    return result;
  }

  const usable = (key) => {
    const v = values[key];
    if (v === null) return false;
    if (key === 'term_years' || key === 'home_price') return v > 0;
    return v >= 0;
  };
  const missing = FIGURES.filter(({ key }) => !usable(key)).map(({ label }) => label);
  if (missing.length) {
    result.message = `Add your ${joinList(missing)} in the chat to see an estimate.`;
    return result;
  }
  if (values.down_payment >= values.home_price) {
    result.message = 'Your down payment covers the home price, so there is nothing to repay.';
    return result;
  }
  if (!frequency) {
    result.message = `“${rawFrequency}” is not a repayment frequency this estimate knows. Say weekly, fortnightly or monthly in the chat.`;
    return result;
  }

  const loan = values.home_price - values.down_payment;
  const n = Math.round(values.term_years * frequency.perYear);
  const r = values.annual_interest_rate / 100 / frequency.perYear;
  let payment;
  if (r === 0) {
    payment = loan / n;
  } else {
    const growth = (1 + r) ** n;
    payment = (loan * r * growth) / (growth - 1);
  }
  if (!Number.isFinite(payment) || n <= 0) {
    result.message = 'Add your home price, down payment, interest rate and term in the chat to see an estimate.';
    return result;
  }
  const totalRepaid = Math.round(payment * n);
  result.estimate = {
    loan,
    count: n,
    payment,
    totalRepaid,
    totalInterest: Math.round(payment * n - loan),
  };
  return result;
}

function ledgerRow(label, value, isTotal) {
  const row = el('div', isTotal ? 'ledger-row is-total' : 'ledger-row');
  row.append(el('dt', null, label), el('dd', null, value));
  return row;
}

function renderHeader(record) {
  const head = el('header', 'estimate-head');
  const image = record ? safeImage(record.image_url) : null;
  if (record) {
    const thumb = el('div', 'offer-thumb');
    if (image) {
      const img = el('img');
      img.src = image;
      img.alt = hasText(record.name) ? record.name : '';
      img.width = 56;
      img.height = 56;
      img.addEventListener('error', () => img.remove());
      thumb.append(img);
    }
    head.append(thumb);
  }
  const text = el('div', 'head-text');
  const titleRow = el('div', 'title-row');
  const title = el('h2', 'estimate-title', 'Repayment estimate');
  title.id = 'estimate-title';
  titleRow.append(title, el('span', 'badge', 'Illustrative'));
  text.append(titleRow);
  if (record && hasText(record.name)) text.append(el('p', 'offer-name', record.name));
  head.append(text);
  return head;
}

function renderScenario(args) {
  const scenario = computeScenario(args);
  const section = el('section', 'scenario');
  section.setAttribute('aria-label', 'Your scenario');

  const resultCol = el('div', 'scenario-result');
  const answer = el('p', 'answer');
  if (scenario.estimate) {
    const { estimate, frequency, values } = scenario;
    answer.append(
      'About ',
      el('strong', null, formatNumber(estimate.payment, 2)),
      ` every ${frequency.unit} for `,
      el('strong', null, yearsLabel(values.term_years)),
      '.',
    );
    resultCol.append(answer);
    const ledger = el('dl', 'ledger');
    const frequencyWord = Object.keys(FREQUENCIES).find((k) => FREQUENCIES[k] === frequency);
    ledger.append(
      ledgerRow('Loan amount', formatNumber(estimate.loan, 0)),
      ledgerRow('Repayments', `${formatNumber(estimate.count, 0)} ${frequencyWord}`),
      ledgerRow('Total interest', formatNumber(estimate.totalInterest, 0)),
      ledgerRow('Total repaid', formatNumber(estimate.totalRepaid, 0), true),
    );
    resultCol.append(ledger);
  } else {
    answer.textContent = scenario.message;
    resultCol.append(answer);
  }
  section.append(resultCol);

  const { values } = scenario;
  const rows = [];
  if (values.home_price !== null) rows.push(ledgerRow('Home price', formatFigure(values.home_price)));
  if (values.down_payment !== null) rows.push(ledgerRow('Down payment', formatFigure(values.down_payment)));
  if (values.annual_interest_rate !== null) {
    rows.push(ledgerRow('Interest rate', `${formatFigure(values.annual_interest_rate)}% a year`));
  }
  if (values.term_years !== null) rows.push(ledgerRow('Term', yearsLabel(values.term_years)));
  if (!scenario.estimate && scenario.rawFrequency) {
    rows.push(ledgerRow('Frequency', scenario.rawFrequency));
  }
  if (rows.length) {
    const inputs = el('div', 'scenario-inputs');
    const label = el('p', 'ledger-label', 'Your figures');
    label.id = 'inputs-label';
    const ledger = el('dl', 'ledger');
    ledger.setAttribute('aria-labelledby', 'inputs-label');
    ledger.append(...rows);
    inputs.append(label, ledger);
    section.append(inputs);
  } else {
    section.classList.add('is-single');
  }

  if (scenario.estimate) {
    section.append(el('p', 'fine-print', 'Illustrative only, from the figures you gave. Not a lending offer or an eligibility decision.'));
  }
  return section;
}

function renderOffer(record) {
  const features = Array.isArray(record.features) ? record.features.filter(hasText) : [];
  if (!hasText(record.description) && !features.length) return null;
  const offer = el('section', 'offer');
  offer.setAttribute('aria-labelledby', 'offer-heading');
  const heading = el('h3', 'offer-heading', 'About the quote');
  heading.id = 'offer-heading';
  offer.append(heading);
  if (hasText(record.description)) offer.append(el('p', 'offer-description', record.description));
  if (features.length) {
    const list = el('ul', 'feature-list');
    features.forEach((feature) => {
      const item = el('li');
      item.append(svgIcon('M3.5 8.5l3 3 6-7'), feature);
      list.append(item);
    });
    offer.append(list);
  }
  return offer;
}

function renderAction(record, bridge) {
  const href = safeHref(record.source_url);
  if (!href) return null;
  const actions = el('div', 'actions');
  const link = el('a', 'button-primary', hasText(record.name) ? `View ${record.name}` : 'View mortgage quote');
  link.href = href;
  if (href.startsWith('https:')) {
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.append(svgIcon('M6 3.5h6.5V10M12.5 3.5L4 12'));
    link.addEventListener('click', (event) => {
      if (bridge?.isConnected) {
        event.preventDefault();
        bridge.openLink(href);
      }
    });
  }
  actions.append(link);
  return actions;
}

function renderMessage(article, text) {
  article.append(renderHeader(null), el('p', 'estimate-message', text));
}

function render(block, data, bridge) {
  const article = el('article', 'estimate');
  article.setAttribute('aria-labelledby', 'estimate-title');

  if (!data || typeof data !== 'object' || !Array.isArray(data.records)) {
    renderMessage(article, 'The estimate could not be shown. Ask again in the chat.');
  } else {
    const records = data.records.filter((r) => r && typeof r === 'object');
    if (!records.length) {
      renderMessage(article, 'No SecurBank mortgage offer matched. Try asking about home loans in the chat.');
    } else {
      const record = records[0];
      const args = data.arguments && typeof data.arguments === 'object' ? data.arguments : {};
      article.append(renderHeader(record), renderScenario(args));
      const offer = renderOffer(record);
      if (offer) article.append(offer);
      const action = renderAction(record, bridge);
      if (action) article.append(action);
    }
  }
  block.replaceChildren(article);
}

function applyTheme(block, context) {
  const theme = context?.theme;
  if (theme === 'light' || theme === 'dark') block.dataset.theme = theme;
}

export default async function decorate(block, bridge) {
  const live = Boolean(bridge?.isConnected) && bridge.hostContext?.preview !== true;
  if (bridge?.isConnected) {
    applyTheme(block, bridge.hostContext);
    bridge.onContextChange((context) => applyTheme(block, context));
  }

  let data = PREVIEW_RESULT;
  if (live) {
    try {
      data = (await bridge.toolResult)?.structuredContent;
    } catch (e) {
      data = null;
    }
  }
  render(block, data, bridge);

  if (bridge?.isConnected) bridge.autoResize(block);
}
