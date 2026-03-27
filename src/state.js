export const flowerCatalog = {
  'white-chrysanthemum': {
    label: '白菊',
    emoji: '🤍',
    description: '肃穆纪念',
  },
  'white-rose': {
    label: '白玫瑰',
    emoji: '🌹',
    description: '温柔告别',
  },
  gypsophila: {
    label: '满天星',
    emoji: '✨',
    description: '安静陪伴',
  },
};

export const pledgeCatalog = {
  'sleep-early': '今晚早点睡',
  'book-checkup': '本周安排一次体检或检查',
  'move-hourly': '连续久坐后起身活动',
  'stop-overwork': '不再长期熬夜透支',
  'listen-body': '开始认真对待身体异常信号',
};

const initialMessages = [
  {
    id: 'seed-1',
    flowerId: 'white-chrysanthemum',
    author: '匿名访客',
    message: '愿你一路走好，也愿每个人都别再忽略身体的提醒。',
    timestampLabel: '刚刚',
  },
  {
    id: 'seed-2',
    flowerId: 'white-rose',
    author: '一位普通网友',
    message: '纪念不只是一束花，也希望更多人今天早点休息。',
    timestampLabel: '1 分钟前',
  },
  {
    id: 'seed-3',
    flowerId: 'gypsophila',
    author: '匿名访客',
    message: '愿悲伤化作提醒，愿忙碌的人也学会照顾自己。',
    timestampLabel: '3 分钟前',
  },
];

export function createInitialState() {
  return {
    counts: {
      flowers: 28431,
      lights: 31002,
      messages: 9203,
      pledges: 16587,
    },
    selectedFlowerId: 'white-chrysanthemum',
    selectedPledges: [],
    shareVariant: 'memorial',
    messages: initialMessages,
  };
}

export function getFlowerLabel(flowerId) {
  return flowerCatalog[flowerId]?.label ?? '白菊';
}

export function selectFlower(state, flowerId) {
  return {
    ...state,
    selectedFlowerId: flowerCatalog[flowerId] ? flowerId : state.selectedFlowerId,
  };
}

export function offerFlower(state, payload) {
  return {
    ...state,
    counts: {
      ...state.counts,
      flowers: state.counts.flowers + 1,
      messages: state.counts.messages + 1,
    },
    messages: [
      {
        id: `message-${state.counts.flowers + 1}`,
        flowerId: payload.flowerId,
        author: payload.author,
        message: payload.message,
        timestampLabel: '刚刚',
      },
      ...state.messages,
    ].slice(0, 8),
  };
}

export function lightLamp(state) {
  return {
    ...state,
    counts: {
      ...state.counts,
      lights: state.counts.lights + 1,
    },
  };
}

export function pledgeHealth(state, selectedIds) {
  const normalizedIds = Array.from(new Set(selectedIds)).slice(0, 3);

  return {
    ...state,
    counts: {
      ...state.counts,
      pledges: state.counts.pledges + 1,
    },
    selectedPledges: normalizedIds,
    shareVariant: 'health',
  };
}

export function setShareVariant(state, variant) {
  return {
    ...state,
    shareVariant: variant,
  };
}

export function buildShareCard(state, variant = state.shareVariant) {
  const latestMessage = state.messages[0];
  const pledges = state.selectedPledges
    .map((id) => pledgeCatalog[id])
    .filter(Boolean);

  if (variant === 'health') {
    return {
      variant,
      title: '别等失去以后，才看见身体的求救',
      subtitle: '从今天开始，给健康留一个位置。',
      message: pledges.length > 0
        ? '我愿意从今天开始，更认真地对待睡眠、体检与身体信号。'
        : '',
      pledges,
      badge: '健康倡议',
    };
  }

  return {
    variant: 'memorial',
    title: '纪念张雪峰，也提醒每一个正在硬扛的人',
    subtitle: '愿告别不只留下悲伤，也留下对健康的认真。',
    message: latestMessage?.message ?? '献上一束花，也给健康一个位置。',
    pledges,
    badge: `${getFlowerLabel(latestMessage?.flowerId)} · 纪念卡片`,
  };
}

export function buildShareSvg(card) {
  const pledgeLines = card.pledges.length
    ? card.pledges.map((item) => `• ${item}`).join(' ｜ ')
    : '愿忙碌的人，也记得照顾自己。';
  const escapedTitle = escapeSvg(card.title);
  const escapedSubtitle = escapeSvg(card.subtitle);
  const escapedMessage = escapeSvg(card.message || '');
  const escapedPledges = escapeSvg(pledgeLines);
  const escapedBadge = escapeSvg(card.badge);

  return `
    <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="628" viewBox="0 0 1200 628">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#0f1115" />
          <stop offset="100%" stop-color="#18222d" />
        </linearGradient>
      </defs>
      <rect width="1200" height="628" fill="url(#bg)" rx="32" />
      <circle cx="940" cy="120" r="180" fill="rgba(198,168,106,0.14)" />
      <circle cx="180" cy="540" r="160" fill="rgba(127,191,144,0.12)" />
      <text x="90" y="110" fill="#c6a86a" font-size="28" font-family="'Microsoft YaHei', sans-serif">${escapedBadge}</text>
      <text x="90" y="210" fill="#f4f1ea" font-size="52" font-weight="700" font-family="'Microsoft YaHei', sans-serif">${escapedTitle}</text>
      <text x="90" y="276" fill="#d7dde5" font-size="26" font-family="'Microsoft YaHei', sans-serif">${escapedSubtitle}</text>
      <text x="90" y="380" fill="#ffffff" font-size="34" font-family="'Microsoft YaHei', sans-serif">${escapedMessage}</text>
      <text x="90" y="470" fill="#84b89a" font-size="24" font-family="'Microsoft YaHei', sans-serif">${escapedPledges}</text>
      <text x="90" y="560" fill="#9aa0a6" font-size="20" font-family="'Microsoft YaHei', sans-serif">mourn_xuefeng · 愿哀思化作提醒</text>
    </svg>
  `.trim();
}

function escapeSvg(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}
