import { flowerCatalog } from './state.js';

export function renderCounterCards(counts) {
  const items = [
    ['献花人数', counts.flowers],
    ['点亮心灯', counts.lights],
    ['留言数量', counts.messages],
    ['健康承诺', counts.pledges],
  ];

  return items
    .map(
      ([label, value]) => `
        <article class="stat-card">
          <span class="stat-card__label">${label}</span>
          <strong class="stat-card__value">${formatCount(value)}</strong>
        </article>
      `.trim(),
    )
    .join('');
}

export function renderFlowerOptions(selectedFlowerId) {
  return Object.entries(flowerCatalog)
    .map(([id, item]) => {
      const selectedClass = id === selectedFlowerId ? ' is-selected' : '';

      return `
        <button class="flower-option${selectedClass}" type="button" data-flower-id="${id}">
          <span class="flower-option__emoji" aria-hidden="true">${item.emoji}</span>
          <span class="flower-option__copy">
            <strong>${item.label}</strong>
            <small>${item.description}</small>
          </span>
        </button>
      `.trim();
    })
    .join('');
}

export function renderQuickMessages(messages) {
  return messages
    .map(
      (message) => `
        <button class="quick-message" type="button" data-quick-message="${escapeHtmlAttr(message)}">
          ${escapeHtml(message)}
        </button>
      `.trim(),
    )
    .join('');
}

export function renderPledgeOptions(options, selectedIds) {
  return options
    .map((item) => {
      const checked = selectedIds.includes(item.id) ? ' checked' : '';

      return `
        <label class="pledge-chip">
          <input type="checkbox" name="pledge" value="${item.id}"${checked} />
          <span>${escapeHtml(item.label)}</span>
        </label>
      `.trim();
    })
    .join('');
}

export function renderMessageCard(item) {
  return `
    <article class="message-card">
      <div class="message-card__flower">
        <span aria-hidden="true">${flowerCatalog[item.flowerId]?.emoji ?? '🤍'}</span>
        <span>${escapeHtml(item.flowerLabel ?? flowerCatalog[item.flowerId]?.label ?? '白菊')}</span>
      </div>
      <p class="message-card__text">${escapeHtml(item.message)}</p>
      <footer class="message-card__meta">
        <span>${escapeHtml(item.author)}</span>
        <span>${escapeHtml(item.timestampLabel)}</span>
      </footer>
    </article>
  `.trim();
}

export function renderMessageList(messages) {
  return messages.map((item) => renderMessageCard(item)).join('');
}

export function renderMemoryCards(cards) {
  return cards
    .map(
      (item) => `
        <article class="memory-card">
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.body)}</p>
        </article>
      `.trim(),
    )
    .join('');
}

export function renderTimeline(events) {
  return events
    .map(
      (item) => `
        <article class="timeline-item">
          <span class="timeline-item__date">${escapeHtml(item.date)}</span>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.body)}</p>
        </article>
      `.trim(),
    )
    .join('');
}

export function renderHealthSignals(items) {
  return items
    .map(
      (item) => `
        <article class="signal-card">
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.body)}</p>
        </article>
      `.trim(),
    )
    .join('');
}

export function renderResourceGroups(groups) {
  return groups
    .map(
      (group) => `
        <article class="resource-card">
          <h3>${escapeHtml(group.title)}</h3>
          <ul class="resource-list">
            ${group.links
              .map(
                (link) => `
                  <li>
                    <a href="${escapeHtmlAttr(link.url)}" target="_blank" rel="noreferrer">
                      ${escapeHtml(link.label)}
                    </a>
                    <p>${escapeHtml(link.note)}</p>
                  </li>
                `.trim(),
              )
              .join('')}
          </ul>
        </article>
      `.trim(),
    )
    .join('');
}

export function renderShareSummary(card) {
  const pledgeMarkup = card.pledges.length
    ? `<ul class="share-preview__list">${card.pledges
        .map((item) => `<li>${escapeHtml(item)}</li>`)
        .join('')}</ul>`
    : '<p class="share-preview__fallback">从今天开始，给健康留一个位置。</p>';

  return `
    <div class="share-preview__badge">${escapeHtml(card.badge)}</div>
    <h3>${escapeHtml(card.title)}</h3>
    <p class="share-preview__subtitle">${escapeHtml(card.subtitle)}</p>
    <p class="share-preview__message">${escapeHtml(card.message || '献上一束花，也给健康一个位置。')}</p>
    ${pledgeMarkup}
  `.trim();
}

function formatCount(value) {
  return new Intl.NumberFormat('zh-CN').format(value);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function escapeHtmlAttr(value) {
  return escapeHtml(value).replaceAll('`', '&#96;');
}
