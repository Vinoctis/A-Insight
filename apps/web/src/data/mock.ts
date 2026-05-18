// ──── Mock Data for Dashboard ────
// Replace with real API calls when BFF is ready

export interface WatchlistStock {
  name: string;
  code: string;
  price: number;
  changePct: number;
}

export interface MarketIndex {
  name: string;
  value: number;
  changePct: number;
  sparkline: number[];
}

export interface NewsItem {
  id: string;
  time: string;
  title: string;
  impact: "positive" | "negative" | "neutral";
  sector: string;
}

export interface SectorRank {
  rank: number;
  name: string;
  changePct: number;
}

export interface FundFlowItem {
  label: string;
  value: number;
  unit: string;
}

export interface EventItem {
  id: string;
  impact: "high" | "medium" | "low";
  title: string;
  sector: string;
  description: string;
  time: string;
}

export const watchlistStocks: WatchlistStock[] = [
  { name: "沪深300", code: "000300", price: 3015.24, changePct: 1.24 },
  { name: "创业板指", code: "399006", price: 1780.45, changePct: -0.45 },
  { name: "宁德时代", code: "300750", price: 218.50, changePct: 2.30 },
  { name: "比亚迪", code: "002594", price: 285.40, changePct: 1.10 },
  { name: "中芯国际", code: "688981", price: 52.80, changePct: -1.50 },
  { name: "贵州茅台", code: "600519", price: 1685.00, changePct: 0.85 },
  { name: "隆基绿能", code: "601012", price: 24.35, changePct: -0.82 },
  { name: "天齐锂业", code: "002466", price: 45.60, changePct: 3.15 },
];

export const marketIndices: MarketIndex[] = [
  {
    name: "上证指数",
    value: 3015.24,
    changePct: 0.8,
    sparkline: [2980, 2995, 3002, 2998, 3010, 3008, 3015],
  },
  {
    name: "深证成指",
    value: 9245.18,
    changePct: 1.2,
    sparkline: [9100, 9120, 9180, 9150, 9200, 9220, 9245],
  },
  {
    name: "创业板指",
    value: 1780.45,
    changePct: -0.4,
    sparkline: [1800, 1795, 1790, 1788, 1785, 1782, 1780],
  },
  {
    name: "北向资金",
    value: 45.2,
    changePct: 45.2,
    sparkline: [20, 30, 25, 35, 40, 38, 45],
  },
];

export const newsFeed: NewsItem[] = [
  {
    id: "n1",
    time: "14:32",
    title: "宁德时代发布新一代麒麟电池，能量密度突破255Wh/kg",
    impact: "positive",
    sector: "锂电池",
  },
  {
    id: "n2",
    time: "13:15",
    title: "碳酸锂期货跌破8万元/吨，创近两年新低",
    impact: "negative",
    sector: "锂矿",
  },
  {
    id: "n3",
    time: "11:48",
    title: "工信部：加快推进新能源汽车动力电池回收利用",
    impact: "positive",
    sector: "新能源",
  },
  {
    id: "n4",
    time: "10:22",
    title: "光伏组件价格持续走低，行业盈利承压",
    impact: "negative",
    sector: "光伏",
  },
  {
    id: "n5",
    time: "09:35",
    title: "半导体设备国产化率突破30%，中芯国际扩产加速",
    impact: "positive",
    sector: "半导体",
  },
];

export const sectorRanking: SectorRank[] = [
  { rank: 1, name: "锂电池", changePct: 3.24 },
  { rank: 2, name: "光伏设备", changePct: 2.18 },
  { rank: 3, name: "半导体", changePct: 1.85 },
  { rank: 4, name: "新能源车", changePct: 1.52 },
  { rank: 5, name: "储能", changePct: 1.34 },
];

export const fundFlow: FundFlowItem[] = [
  { label: "主力净流入", value: -12.8, unit: "亿" },
  { label: "北向资金", value: 45.2, unit: "亿" },
];

export const watchlistEvents: EventItem[] = [
  {
    id: "e1",
    impact: "high",
    title: "宁德时代Q1净利润同比增长35%",
    sector: "锂电池",
    description:
      "公司一季度实现营收892亿元，同比增长28%；归母净利润105亿元，同比增长35%，超市场预期。动力电池出货量全球市占率达37.5%。",
    time: "2小时前",
  },
  {
    id: "e2",
    impact: "medium",
    title: "碳酸锂期货主力合约跌破8万",
    sector: "锂矿",
    description:
      "碳酸锂期货主力合约今日跌幅超3%，报7.85万元/吨。供给过剩格局延续，下游采购意愿偏弱。",
    time: "4小时前",
  },
  {
    id: "e3",
    impact: "low",
    title: "隆基绿能公告：与中东客户签订组件供货协议",
    sector: "光伏",
    description:
      "公司与沙特阿美旗下新能源子公司签订5GW光伏组件供货框架协议，合同金额约45亿元。",
    time: "6小时前",
  },
];
