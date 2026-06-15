export interface TradingIdea {
  id: string;
  title: string;
  summary: string;
  asset: string;
  assetIcon: string;
  direction: "long" | "short";
  chartImage: string;
  author: string;
  authorAvatar: string;
  timeAgo: string;
  comments: number;
  likes: number;
  tags: string[];
}

/** Generate a random trading idea (for "load more" demo) */
export function generateRandomIdea(): TradingIdea {
  const assets = [
    { ticker: "BTC/USDT", icon: "₿", tags: ["BTC", "做多", "周线突破"] },
    { ticker: "ETH/USDT", icon: "⟠", tags: ["ETH", "做空", "头肩顶"] },
    { ticker: "SOL/USDT", icon: "◎", tags: ["SOL", "做多", "趋势突破"] },
    { ticker: "NVDA", icon: "📈", tags: ["美股", "NVDA", "做多"] },
    { ticker: "TSLA", icon: "🚗", tags: ["美股", "TSLA", "做空"] },
    { ticker: "DXY", icon: "💵", tags: ["宏观", "DXY", "对冲"] },
    { ticker: "ARB/USDT", icon: "🔷", tags: ["L2", "ARB", "价值投资"] },
    { ticker: "PEPE/USDT", icon: "🐸", tags: ["Meme", "PEPE", "突破"] },
    { ticker: "XAU/USD", icon: "🥇", tags: ["黄金", "宏观", "做空"] },
    { ticker: "LINK/USDT", icon: "🔗", tags: ["RWA", "LINK", "长期持有"] },
    { ticker: "BNB/USDT", icon: "💛", tags: ["BNB", "平台币", "做多"] },
    { ticker: "DOGE/USDT", icon: "🐕", tags: ["Meme", "DOGE", "做空"] },
    { ticker: "AAPL", icon: "🍎", tags: ["美股", "AAPL", "做多"] },
    { ticker: "MSTR", icon: "📊", tags: ["美股", "MSTR", "做多"] },
    { ticker: "AVAX/USDT", icon: "🔺", tags: ["L1", "AVAX", "做空"] },
  ];

  const titles = [
    "关键支撑位已破，顺势而为",
    "突破确认！主升浪即将到来",
    "形态完美，这就是教科书级别的机会",
    "短期回调不改长期趋势",
    "资金费率异常的警示信号",
    "机构正在悄悄建仓？",
    "不要被 FOMO 冲昏头脑",
    "趋势线第三次测试，这次不一样",
    "量价背离，值得关注的信号",
    "大周期结构的终极解读",
  ];

  const summaries = [
    "经过多日盘整后，价格最终选择向上突破。4H 级别 MACD 金叉确认，RSI 从 50 中轴反弹，量能温和放大。短线目标看上方压力位，止损设在突破前的低点下方。",
    "日线级别形成下降楔形后选择向下破位，空头排列明显。反弹至楔形下轨处是做空良机，止损放在楔形内部。预计下方空间有 8-12% 的盈利空间。",
    "周线收盘站稳关键均线，中长期趋势向好。当前价格处于价值区间下沿，分批建仓是不错的选择。需要关注下周的 CPI 数据带来的波动风险。",
    "这个标的的基本面很强，但技术面短期超买。等待回调到 EMA21 附近再做多，追高风险较大。计划在回调 3-5% 后小仓位试多。",
    "目前的交易量和持仓量数据出现明显背离，这是一个危险信号。如果不能在 48 小时内收复关键位置，可能会出现急速下杀。建议减仓观望。",
    "从链上数据来看，鲸鱼地址在过去一周持续增持。交易所余额持续下降，说明长期持有者正在积累。虽然价格还没有反应，但这往往是启动前的信号。",
  ];

  const asset = assets[Math.floor(Math.random() * assets.length)];
  const isLong = Math.random() > 0.4;
  const direction = isLong ? "long" : "short";
  const title = titles[Math.floor(Math.random() * titles.length)];
  const summary = summaries[Math.floor(Math.random() * summaries.length)];

  // Use appropriate tags based on direction
  const baseTags = [...asset.tags];
  baseTags[1] = isLong ? "做多" : "做空";

  const hoursAgo = Math.floor(Math.random() * 48) + 1;
  const timeAgo =
    hoursAgo < 24 ? `${hoursAgo}小时前` : `${Math.floor(hoursAgo / 24)}天前`;

  const chartColor = isLong ? "22c55e" : "ef4444";
  const chartLabel = encodeURIComponent(`${asset.ticker} ${isLong ? "Long" : "Short"}`);

  return {
    id: `gen-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    title,
    summary,
    asset: asset.ticker,
    assetIcon: asset.icon,
    direction: direction as "long" | "short",
    chartImage: `https://placehold.co/800x400/1a1c23/${chartColor}?text=${chartLabel}`,
    author: "观澜Bit",
    authorAvatar: "观",
    timeAgo,
    comments: Math.floor(Math.random() * 50),
    likes: Math.floor(Math.random() * 400) + 10,
    tags: baseTags,
  };
}
