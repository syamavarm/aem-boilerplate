const PREVIEW_RESULT = {
  arguments: {
    credit_card_ids: 'apex-card,frequent-flyer-credit-card',
  },
  records: [
    {
      id: 'credit-cards-1',
      name: 'Apex Credit Card',
      description: 'Earn premium rewards tailored for the driven professional on the move.',
      features: [
        '$97 annual fee if you spend less than $40,000 a year on eligible purchases',
        '21.99% p.a. interest rate on purchases',
        '$8,000 minimum credit limit and you expect you will be able to repay all or most of the closing balance each month',
        'No ongoing annual fee if you spend $40,000 a year or more on eligible purchases (less refunds or reversals.)',
      ],
      price: null,
      image_url: 'https://www.securbankdemo.com/media_17286a01f0231f613f4df00f087253507b8a8c919.png?width=750&format=png&optimize=medium',
      source_url: 'https://www.securbankdemo.com/creditcards/apex-card?category=business',
      credit_card_id: 'apex-card',
      category: 'business',
      headline_offer: null,
      annual_fee: '$97 annual fee if you spend less than $40,000 a year on eligible purchases; no ongoing annual fee if you spend $40,000 a year or more on eligible purchases (less refunds or reversals.)',
      purchase_rate: '21.99% p.a. interest rate on purchases',
      credit_limit: '$8,000 minimum credit limit',
      benefits: [
        'Save on annual fees: Reduce ongoing card costs with our lowest annual card fee',
        'Complimentary purchase protection insurance: or loss or theft of, or accidental damage to new personal items purchased with your card anywhere in the world, for 90 days from when you get your item',
        'Fraud protection: We proactively detects fraudulent transactions, so you can enjoy 100% peace of mind with all purchases.',
        'Digital wallet payments: Tap and pay with the smartphones and wearables you already own and use everyday.',
      ],
      considerations: [
        'No SecurBank Reward or Frequent Flyer Points benefits',
        'A higher interest rate on purchases compared to the SecurBank Low Rate card',
        'A higher Annual Fee compared to the SecurBank First card',
      ],
    },
    {
      id: 'credit-cards-2',
      name: 'Travel Vlogger Credit Card',
      description: 'Offering rewards on travel spends, airline miles, and exclusive travel perks for content creators on the go.',
      features: [
        '$97 annual fee if you spend less than $40,000 a year on eligible purchases',
        '21.99% p.a. interest rate on purchases',
        '$8,000 minimum credit limit and you expect you will be able to repay all or most of the closing balance each month',
        'No ongoing annual fee if you spend $40,000 a year or more on eligible purchases (less refunds or reversals.)',
      ],
      price: null,
      image_url: 'https://www.securbankdemo.com/media_1edeaab7228e02bb1dbf2934d2b9355a924884853.png?width=750&format=png&optimize=medium',
      source_url: 'https://www.securbankdemo.com/creditcards/frequent-flyer-credit-card?category=travel',
      credit_card_id: 'frequent-flyer-credit-card',
      category: 'travel',
      headline_offer: null,
      annual_fee: '$97 annual fee if you spend less than $40,000 a year on eligible purchases; no ongoing annual fee if you spend $40,000 a year or more on eligible purchases (less refunds or reversals.)',
      purchase_rate: '21.99% p.a. interest rate on purchases',
      credit_limit: '$8,000 minimum credit limit',
      benefits: [
        'Save on annual fees: Reduce ongoing card costs with our lowest annual card fee',
        'Complimentary purchase protection insurance: or loss or theft of, or accidental damage to new personal items purchased with your card anywhere in the world, for 90 days from when you get your item',
        'Fraud protection: We proactively detects fraudulent transactions, so you can enjoy 100% peace of mind with all purchases.',
        'Digital wallet payments: Tap and pay with the smartphones and wearables you already own and use everyday.',
      ],
      considerations: [
        'No SecurBank Reward or Frequent Flyer Points benefits',
        'A higher interest rate on purchases compared to the SecurBank Low Rate card',
        'A higher Annual Fee compared to the SecurBank First card',
      ],
    },
  ],
};

const SVG_NS = 'http://www.w3.org/2000/svg';
const APPLY_TOOL = 'apply-for-securbank-credit-card';

const TERMS = [
  {
    key: 'headline_offer', label: 'New-card offer', verdict: 'new-card offer', wide: true,
  },
  {
    key: 'annual_fee', label: 'Annual fee', verdict: 'annual fee', wide: true,
  },
  {
    key: 'purchase_rate', label: 'Purchase rate', verdict: 'purchase rate', wide: false,
  },
  {
    key: 'credit_limit', label: 'Credit limit', verdict: 'credit limit', wide: false,
  },
];

const LISTS = [
  { key: 'features', label: 'Features', verdict: 'features' },
  { key: 'benefits', label: 'Additional benefits', verdict: 'additional benefits' },
  { key: 'considerations', label: 'Things to consider', verdict: 'things to consider' },
];

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = String(text);
  return node;
}

function isEmpty(value) {
  if (value === undefined || value === null) return true;
  if (typeof value === 'string') return value.trim() === '';
  if (Array.isArray(value)) return value.filter((item) => !isEmpty(item)).length === 0;
  return false;
}

function listOf(value) {
  if (!Array.isArray(value)) return isEmpty(value) ? [] : [String(value)];
  return value.filter((item) => !isEmpty(item)).map((item) => String(item));
}

function sameValue(a, b) {
  if (isEmpty(a) && isEmpty(b)) return true;
  if (isEmpty(a) || isEmpty(b)) return false;
  if (Array.isArray(a) || Array.isArray(b)) {
    const la = listOf(a);
    const lb = listOf(b);
    return la.length === lb.length && la.every((item, i) => item === lb[i]);
  }
  return String(a) === String(b);
}

function httpsUrl(url) {
  if (typeof url !== 'string' || url.trim() === '') return null;
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === 'https:' ? parsed.href : null;
  } catch (e) {
    return null;
  }
}

function joinLabels(labels) {
  if (labels.length <= 1) return labels.join('');
  return `${labels.slice(0, -1).join(', ')} and ${labels[labels.length - 1]}`;
}

function chevron() {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('class', 'chevron');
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

function missing(text) {
  return el('span', 'value-missing', text);
}

function missingLine(text) {
  const p = el('p', 'list-missing');
  p.append(missing(text));
  return p;
}

function cardName(record) {
  return isEmpty(record.name) ? 'Card' : String(record.name);
}

function renderHead(record, bridge) {
  const article = el('article', 'card-head');
  const top = el('div', 'head-top');
  const figure = el('figure', 'card-image');
  const src = httpsUrl(record.image_url);
  if (src) {
    const img = el('img');
    img.src = src;
    img.alt = cardName(record);
    img.loading = 'lazy';
    img.addEventListener('error', () => img.remove());
    figure.append(img);
  }
  const badges = el('div', 'badge-slot');
  if (!isEmpty(record.category)) badges.append(el('span', 'badge badge-category', record.category));
  top.append(figure, badges);

  const text = el('div', 'card-text');
  const name = el('h3', 'card-name');
  const href = httpsUrl(record.source_url);
  if (href && !isEmpty(record.name)) {
    const link = el('a', null, record.name);
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener';
    link.addEventListener('click', (event) => {
      if (bridge?.isConnected) {
        event.preventDefault();
        bridge.openLink(href);
      }
    });
    name.append(link);
  } else if (!isEmpty(record.name)) {
    name.textContent = String(record.name);
  }
  text.append(name);
  if (!isEmpty(record.description)) text.append(el('p', 'card-summary', record.description));
  article.append(top, text);
  return article;
}

function splitCells(pair, renderOne, labelled) {
  const wrap = el('div', 'split-values');
  pair.forEach((record) => {
    const cell = el('div', 'split-value');
    cell.setAttribute('role', 'group');
    cell.setAttribute('aria-label', cardName(record));
    if (labelled) cell.append(el('span', 'split-label', `${cardName(record)}: `));
    cell.append(renderOne(record));
    wrap.append(cell);
  });
  return wrap;
}

function sectionShell(label, meta, differs, open) {
  const details = el('details', 'card-section');
  details.setAttribute('name', 'card-sections');
  if (open) details.open = true;
  const summary = el('summary', null, label);
  summary.append(document.createTextNode(' '));
  if (differs) {
    summary.append(el('span', 'badge', 'Differs'));
  } else {
    summary.append(el('span', 'summary-meta', meta ? `${meta} · same on both cards` : 'same on both cards'));
  }
  summary.append(chevron());
  details.append(summary);
  return details;
}

function renderTerms(pair, termDiffers) {
  const details = sectionShell('Key terms', '', termDiffers.some(Boolean), true);
  const dl = el('dl', 'terms');
  TERMS.forEach((term, i) => {
    const differs = termDiffers[i];
    const row = el('div', term.wide || differs ? 'term term-wide' : 'term');
    row.append(el('dt', null, term.label));
    const dd = el('dd');
    if (!differs) {
      const value = pair[0][term.key];
      dd.append(isEmpty(value) ? missing('Not shown for either card') : document.createTextNode(String(value)));
    } else {
      dd.append(splitCells(pair, (record) => {
        const value = record[term.key];
        return isEmpty(value) ? missing('Not shown') : document.createTextNode(String(value));
      }, true));
    }
    row.append(dd);
    dl.append(row);
  });
  details.append(dl);
  return details;
}

function renderItems(items) {
  const ul = el('ul', 'list-items');
  items.forEach((item) => ul.append(el('li', null, item)));
  return ul;
}

function renderList(pair, list, differs) {
  if (!differs) {
    const items = listOf(pair[0][list.key]);
    const details = sectionShell(list.label, items.length ? String(items.length) : '', false, false);
    details.append(items.length ? renderItems(items) : missingLine('Not shown for either card'));
    return details;
  }
  const details = sectionShell(list.label, '', true, false);
  const body = splitCells(pair, (record) => {
    const items = listOf(record[list.key]);
    return items.length ? renderItems(items) : missingLine('Not shown');
  });
  body.classList.add('split-lists');
  details.append(body);
  return details;
}

function renderHeader(title, differsMark, sameLine) {
  const header = el('header', 'compare-header');
  const h2 = el('h2', 'compare-title');
  if (differsMark) {
    h2.append(el('span', 'differs-mark', 'Differs'), document.createTextNode(` in ${title}`));
  } else {
    h2.textContent = title;
  }
  header.append(h2);
  if (sameLine) header.append(el('p', 'verdict-same', sameLine));
  return header;
}

function renderActions(bridge) {
  const footer = el('footer', 'compare-actions');
  const button = el('button', 'button-primary', 'Apply for a card');
  button.type = 'button';
  button.dataset.tool = APPLY_TOOL;
  const status = el('p', 'action-status');
  status.setAttribute('role', 'status');
  status.hidden = true;
  button.addEventListener('click', async () => {
    if (!bridge?.isConnected) return;
    status.hidden = true;
    button.disabled = true;
    try {
      const result = await bridge.sendMessage('Open the SecurBank credit card application form so I can apply for a card.');
      if (result?.isError === true) throw new Error('delivery failed');
    } catch (e) {
      status.textContent = 'The request could not be sent. Try again.';
      status.hidden = false;
    } finally {
      button.disabled = false;
    }
  });
  footer.append(button, status);
  return footer;
}

function render(block, result, bridge) {
  const records = Array.isArray(result?.records)
    ? result.records.filter((record) => record && typeof record === 'object')
    : [];
  const root = el('div', 'card-compare');

  if (records.length < 2) {
    root.append(renderHeader('Card comparison', false, ''));
    root.append(el('p', 'empty-state', 'Choose two cards to compare, for example by naming them in the chat.'));
    block.replaceChildren(root);
    return;
  }

  const pair = records.slice(0, 2);
  const [a, b] = pair;
  const termDiffers = TERMS.map((term) => !sameValue(a[term.key], b[term.key]));
  const listDiffers = LISTS.map((list) => !sameValue(a[list.key], b[list.key]));
  const verdicts = [
    { label: 'category', differs: !sameValue(a.category, b.category) },
    { label: 'summary', differs: !sameValue(a.description, b.description) },
    ...TERMS.map((term, i) => ({ label: term.verdict, differs: termDiffers[i] })),
    ...LISTS.map((list, i) => ({ label: list.verdict, differs: listDiffers[i] })),
  ];
  const differing = verdicts.filter((v) => v.differs).map((v) => v.label);
  const sameCount = verdicts.length - differing.length;
  // Differing terms or lists add split content; a denser narrow layout keeps the 800px budget.
  if (termDiffers.some(Boolean) || listDiffers.some(Boolean)) root.classList.add('is-dense');

  if (differing.length === 0) {
    root.append(renderHeader('Same terms on both cards', false, ''));
  } else {
    let sameLine = '';
    if (sameCount === 1) sameLine = 'Same on both cards: the other term below';
    else if (sameCount > 1) sameLine = `Same on both cards: the other ${sameCount} terms below`;
    root.append(renderHeader(joinLabels(differing), true, sameLine));
  }

  const heads = el('section', 'compare-heads');
  heads.setAttribute('aria-label', 'Cards compared');
  pair.forEach((record) => heads.append(renderHead(record, bridge)));
  root.append(heads);

  const sections = el('div', 'card-sections');
  sections.append(renderTerms(pair, termDiffers));
  LISTS.forEach((list, i) => sections.append(renderList(pair, list, listDiffers[i])));
  root.append(sections);

  root.append(renderActions(bridge));
  block.replaceChildren(root);
}

function applyTheme(block, context) {
  const theme = context?.theme;
  if (theme === 'light' || theme === 'dark') block.dataset.theme = theme;
}

export default async function decorate(block, bridge) {
  const live = bridge?.isConnected === true && bridge.hostContext?.preview !== true;
  let result = PREVIEW_RESULT;
  if (live) {
    try {
      const toolResult = await bridge.toolResult;
      result = toolResult?.structuredContent ?? { records: [] };
    } catch (e) {
      result = { records: [] };
    }
  }

  render(block, result, bridge);

  if (bridge?.isConnected) {
    applyTheme(block, bridge.hostContext);
    if (typeof bridge.onContextChange === 'function') {
      bridge.onContextChange((context) => applyTheme(block, context ?? bridge.hostContext));
    }
    bridge.autoResize(block);
  }
}
