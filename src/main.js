import {
  quickMessages,
  pledgeOptions,
  memoryCards,
  timelineEvents,
  healthSignals,
  resourceGroups,
} from './content.js';
import {
  buildShareCard,
  buildShareSvg,
  createInitialState,
  lightLamp,
  offerFlower,
  pledgeHealth,
  selectFlower,
  setShareVariant,
} from './state.js';
import {
  renderCounterCards,
  renderFlowerOptions,
  renderHealthSignals,
  renderMemoryCards,
  renderMessageList,
  renderPledgeOptions,
  renderQuickMessages,
  renderResourceGroups,
  renderShareSummary,
  renderTimeline,
} from './render.js';

let currentState = createInitialState();

const elements = {
  stats: document.querySelector('[data-stats]'),
  flowerPicker: document.querySelector('[data-flower-picker]'),
  quickMessages: document.querySelector('[data-quick-messages]'),
  messages: document.querySelector('[data-message-list]'),
  pledgeOptions: document.querySelector('[data-pledge-options]'),
  sharePreview: document.querySelector('[data-share-preview]'),
  shareVariantButtons: document.querySelectorAll('[data-share-variant]'),
  messageForm: document.querySelector('[data-message-form]'),
  messageInput: document.querySelector('[data-message-input]'),
  authorInput: document.querySelector('[data-author-input]'),
  pledgeForm: document.querySelector('[data-pledge-form]'),
  lightButton: document.querySelector('[data-light-lamp]'),
  memorialFeedback: document.querySelector('[data-memorial-feedback]'),
  pledgeFeedback: document.querySelector('[data-pledge-feedback]'),
  copyButton: document.querySelector('[data-copy-card]'),
  downloadButton: document.querySelector('[data-download-card]'),
  memoryCards: document.querySelector('[data-memory-cards]'),
  timeline: document.querySelector('[data-timeline]'),
  healthSignals: document.querySelector('[data-health-signals]'),
  resources: document.querySelector('[data-resource-groups]'),
  heroButtons: document.querySelectorAll('[data-hero-action]'),
};

hydrateStaticSections();
renderApp();
bindEvents();

function hydrateStaticSections() {
  elements.memoryCards.innerHTML = renderMemoryCards(memoryCards);
  elements.timeline.innerHTML = renderTimeline(timelineEvents);
  elements.healthSignals.innerHTML = renderHealthSignals(healthSignals);
  elements.resources.innerHTML = renderResourceGroups(resourceGroups);
}

function bindEvents() {
  elements.flowerPicker.addEventListener('click', (event) => {
    const button = event.target.closest('[data-flower-id]');

    if (!button) {
      return;
    }

    currentState = selectFlower(currentState, button.dataset.flowerId);
    renderApp();
  });

  elements.quickMessages.addEventListener('click', (event) => {
    const button = event.target.closest('[data-quick-message]');

    if (!button) {
      return;
    }

    elements.messageInput.value = button.dataset.quickMessage;
    elements.messageInput.focus();
  });

  elements.messageForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const message = elements.messageInput.value.trim();
    const author = elements.authorInput.value.trim() || '匿名访客';

    if (!message) {
      announce(elements.memorialFeedback, '请先写下一句话，再把花献出去。');
      return;
    }

    currentState = offerFlower(currentState, {
      flowerId: currentState.selectedFlowerId,
      author,
      message,
    });
    currentState = setShareVariant(currentState, 'memorial');

    elements.messageInput.value = '';
    announce(elements.memorialFeedback, '谢谢你的这一束花，你的话已经留在这片花海里。');
    renderApp();
  });

  elements.lightButton.addEventListener('click', () => {
    currentState = lightLamp(currentState);
    announce(elements.memorialFeedback, '谢谢你留下这一束光。');
    renderApp();
  });

  elements.pledgeForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const selectedIds = Array.from(
      elements.pledgeForm.querySelectorAll('input[name="pledge"]:checked'),
    ).map((input) => input.value);

    if (selectedIds.length === 0) {
      announce(elements.pledgeFeedback, '请至少选择一项你愿意从今天开始做到的小事。');
      return;
    }

    currentState = pledgeHealth(currentState, selectedIds);
    announce(elements.pledgeFeedback, '纪念不只是一束花，也是一点点改变。');
    renderApp();
  });

  elements.shareVariantButtons.forEach((button) => {
    button.addEventListener('click', () => {
      currentState = setShareVariant(currentState, button.dataset.shareVariant);
      renderApp();
    });
  });

  elements.copyButton.addEventListener('click', async () => {
    const card = buildShareCard(currentState, currentState.shareVariant);
    const payload = buildShareText(card);

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(payload);
        announce(elements.pledgeFeedback, '卡片文案已复制，可以直接分享。');
        return;
      }
    } catch (error) {
      console.warn('clipboard unavailable', error);
    }

    announce(elements.pledgeFeedback, '当前浏览器不支持剪贴板复制，请手动复制预览内容。');
  });

  elements.downloadButton.addEventListener('click', () => {
    const card = buildShareCard(currentState, currentState.shareVariant);
    const svg = buildShareSvg(card);
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = `${currentState.shareVariant}-card.svg`;
    document.body.append(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);

    announce(elements.pledgeFeedback, 'SVG 卡片已开始下载。');
  });

  elements.heroButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const target = document.querySelector(button.dataset.heroAction);
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

function renderApp() {
  elements.stats.innerHTML = renderCounterCards(currentState.counts);
  elements.flowerPicker.innerHTML = renderFlowerOptions(currentState.selectedFlowerId);
  elements.quickMessages.innerHTML = renderQuickMessages(quickMessages);
  elements.messages.innerHTML = renderMessageList(currentState.messages);
  elements.pledgeOptions.innerHTML = renderPledgeOptions(
    pledgeOptions,
    currentState.selectedPledges,
  );

  const shareCard = buildShareCard(currentState, currentState.shareVariant);
  elements.sharePreview.innerHTML = renderShareSummary(shareCard);

  elements.shareVariantButtons.forEach((button) => {
    button.classList.toggle(
      'is-selected',
      button.dataset.shareVariant === currentState.shareVariant,
    );
  });
}

function buildShareText(card) {
  const pledgeText = card.pledges.length
    ? `\n健康承诺：${card.pledges.join('、')}`
    : '';

  return `${card.title}\n${card.subtitle}\n${card.message}${pledgeText}\n愿告别不只留下悲伤，也留下对健康的认真。`;
}

function announce(element, message) {
  element.textContent = message;
}
