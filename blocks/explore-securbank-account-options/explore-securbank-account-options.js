const PREVIEW_RESULT = {
  arguments: {
    financial_goal: 'emergency savings',
    time_horizon: 'a few years',
    liquidity_priority: 'important to access funds',
  },
  records: [
    {
      id: 'explore-account-options-1',
      name: 'Investment Account',
      description: 'Invest today, secure tomorrow.',
      features: [
        'Diversification: Spread risk across various assets.',
        'Compounded Growth: Maximize returns over time.',
        'Tax Benefits: Enjoy potential tax savings.',
        'Liquidity: Easy access to funds when needed.',
        'Professional Management: Expert portfolio guidance.',
        'Retirement Planning: Secure your financial future.',
      ],
      price: null,
      image_url: 'https://www.securbankdemo.com/media_10fae3dfa73b58b0b073189e6d27643a6a3cb309c.jpg?width=750&format=jpg&optimize=medium',
      source_url: 'https://www.securbankdemo.com/accounts',
    },
    {
      id: 'explore-account-options-2',
      name: 'High-yield accounts',
      description: "Build a Strong Foundation. Our high-yield accounts offer great returns and special bonuses, ensuring your family's financial stability and growth.",
      features: [
        'Great returns',
        'Special bonuses',
      ],
      price: null,
      image_url: 'https://www.securbankdemo.com/media_19ff4d30e8cb30c1fbde806798196dabe4f7cb614.jpg?width=750&format=jpg&optimize=medium',
      source_url: 'https://www.securbankdemo.com/accounts',
    },
  ],
};

const SVG_NS = 'http://www.w3.org/2000/svg';

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function svgIcon(className, pathData, strokeWidth) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  if (className) svg.setAttribute('class', className);
  svg.setAttribute('viewBox', '0 0 16 16');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', strokeWidth);
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(SVG_NS, 'path');
  path.setAttribute('d', pathData);
  svg.append(path);
  return svg;
}

function isFilled(value) {
  if (value === null || value === undefined) return false;
  if (typeof value === 'string') return value.trim() !== '';
  if (Array.isArray(value)) return value.length > 0;
  return true;
}

function safeUrl(value, schemes) {
  if (typeof value !== 'string' || !value.trim()) return null;
  try {
    const url = new URL(value.trim());
    return schemes.includes(url.protocol) ? url.href : null;
  } catch (e) {
    return null;
  }
}

function siteLabel(href) {
  try {
    return new URL(href).hostname.replace(/^www\./, '');
  } catch (e) {
    return '';
  }
}

function featureCount(features) {
  const n = Array.isArray(features) ? features.filter(isFilled).length : 0;
  if (n === 0) return 'No listed features';
  return n === 1 ? '1 listed feature' : `${n} listed features`;
}

function buildHeader() {
  const header = el('header', 'paths-header');
  header.append(
    el('h2', 'paths-title', 'SecurBank account paths'),
    el('p', 'paths-scope', 'Advertised features from securbankdemo.com. Not investment or tax advice.'),
  );
  return header;
}

function buildCard(record, index, total, cardId, bridge) {
  const name = isFilled(record.name) ? String(record.name) : '';
  const card = el('li', 'path-card');
  card.id = cardId;
  card.setAttribute('aria-label', name ? `${index + 1} of ${total}: ${name}` : `${index + 1} of ${total}`);

  const head = el('div', 'card-head');
  const media = el('div', 'card-media');
  const src = safeUrl(record.image_url, ['https:']);
  if (src) {
    const img = el('img');
    img.alt = name;
    img.width = 750;
    img.height = 562;
    img.loading = index < 2 ? 'eager' : 'lazy';
    img.addEventListener('error', () => img.remove());
    img.src = src;
    media.append(img);
  }
  const headText = el('div', 'card-head-text');
  const title = el('h3', 'card-name', name);
  const position = el('span', 'card-position', `${index + 1} of ${total}`);
  position.setAttribute('aria-hidden', 'true');
  headText.append(title, position);
  head.append(media, headText);

  const description = el('p', 'card-description', isFilled(record.description) ? String(record.description) : '');

  const features = el('ul', 'feature-list');
  if (name) features.setAttribute('aria-label', `${name} features`);
  (Array.isArray(record.features) ? record.features : []).filter(isFilled).forEach((feature) => {
    const item = el('li', 'feature-item');
    item.append(svgIcon('feature-check', 'M3.5 8.5l3 3 6-7', '1.75'), el('span', null, String(feature)));
    features.append(item);
  });

  card.append(head, description, features);

  const href = safeUrl(record.source_url, ['https:']);
  if (href) {
    const link = el('a', 'card-link', `View on ${siteLabel(href)}`);
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.append(svgIcon(null, 'M6 3.5h6.5V10M12.5 3.5L4 12', '1.5'));
    link.addEventListener('click', (event) => {
      if (bridge?.isConnected) {
        event.preventDefault();
        bridge.openLink(href);
      }
    });
    card.append(link);
  } else {
    const slot = el('span', 'card-link-slot');
    slot.setAttribute('aria-hidden', 'true');
    card.append(slot);
  }
  return card;
}

function render(block, data, bridge) {
  const records = Array.isArray(data?.records) ? data.records.filter((r) => r && typeof r === 'object') : [];
  const root = el('div', 'account-paths');
  root.setAttribute('role', 'region');
  root.setAttribute('aria-label', 'SecurBank account paths');
  root.append(buildHeader());

  if (records.length === 0) {
    root.append(el('p', 'empty-line', 'No SecurBank account paths matched. Try describing your goal differently in the chat.'));
    block.replaceChildren(root);
    return;
  }

  const total = records.length;
  const uid = Math.random().toString(36).slice(2, 8);
  const cardIds = records.map((r, i) => `card-${uid}-${i}`);

  const nav = el('nav');
  nav.setAttribute('aria-label', 'Account paths');
  const indexList = el('ul', total > 3 ? 'path-index path-index-scroll' : 'path-index');
  const tiles = [];

  const carousel = el('ul', 'path-carousel');
  carousel.tabIndex = 0;
  carousel.setAttribute('aria-label', 'Account path cards');
  const cards = records.map((record, i) => buildCard(record, i, total, cardIds[i], bridge));
  carousel.append(...cards);

  const select = (active) => {
    tiles.forEach((tile, i) => {
      if (i === active) tile.setAttribute('aria-current', 'true');
      else tile.removeAttribute('aria-current');
    });
  };

  const scrollToCard = (i) => {
    const card = cards[i];
    const pad = parseFloat(getComputedStyle(carousel).scrollPaddingLeft) || 0;
    const left = card.getBoundingClientRect().left - carousel.getBoundingClientRect().left
      + carousel.scrollLeft - pad;
    carousel.scrollTo({ left: Math.max(0, left) });
  };

  records.forEach((record, i) => {
    const li = el('li');
    const tile = el('a', 'path-link');
    tile.href = `#${cardIds[i]}`;
    tile.append(
      el('span', 'path-name', isFilled(record.name) ? String(record.name) : ''),
      el('span', 'path-count', featureCount(record.features)),
    );
    tile.addEventListener('click', (event) => {
      event.preventDefault();
      select(i);
      scrollToCard(i);
    });
    tiles.push(tile);
    li.append(tile);
    indexList.append(li);
  });
  nav.append(indexList);
  select(0);

  let frame = 0;
  carousel.addEventListener('scroll', () => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      const max = carousel.scrollWidth - carousel.clientWidth;
      if (max > 0 && carousel.scrollLeft >= max - 2) {
        select(cards.length - 1);
        return;
      }
      const pad = parseFloat(getComputedStyle(carousel).scrollPaddingLeft) || 0;
      const base = carousel.getBoundingClientRect().left + pad;
      let best = 0;
      let bestDist = Infinity;
      cards.forEach((c, i) => {
        const dist = Math.abs(c.getBoundingClientRect().left - base);
        if (dist < bestDist) {
          bestDist = dist;
          best = i;
        }
      });
      select(best);
    });
  }, { passive: true });

  root.append(nav, carousel);
  block.replaceChildren(root);
}

export default async function decorate(block, bridge) {
  let data = PREVIEW_RESULT;
  const connected = Boolean(bridge?.isConnected);
  if (connected && bridge.hostContext?.preview !== true) {
    try {
      data = (await bridge.toolResult)?.structuredContent ?? { records: [] };
    } catch (e) {
      data = { records: [] };
    }
  }

  if (connected) {
    const applyTheme = (ctx) => {
      if (ctx?.theme) block.dataset.theme = ctx.theme;
    };
    applyTheme(bridge.hostContext);
    bridge.onContextChange(applyTheme);
  }

  render(block, data, bridge);

  if (connected) bridge.autoResize(block);
}
