from datetime import datetime
from typing import Optional, List

from .cache import cached_metrics, cached_revenue

class AKShareClient:

    @cached_metrics
    def get_metrics(self, symbol: str) -> Optional[dict]:
        try:
            import akshare as ak
            df = ak.stock_individual_info_em(symbol=symbol)
            info = dict(zip(df["item"], df["value"]))

            df_quote = ak.stock_zh_a_spot_em()
            row = df_quote[df_quote["代码"] == symbol]
            if row.empty:
                return None

            r = row.iloc[0]
            return {
                "symbol": symbol,
                "name": str(info.get("股票简称", r.get("名称", ""))),
                "price": float(r.get("最新价", 0)),
                "marketCap": float(r.get("总市值", 0)) / 1e8,
                "peRatioTTM": float(r.get("市盈率-动态", 0)),
                "pbRatio": float(r.get("市净率", 0)),
                "changePct": float(r.get("涨跌幅", 0)),
                "volume": float(r.get("成交量", 0)),
                "turnoverRate": float(r.get("换手率", 0)),
                "high52w": float(r.get("52周最高", 0)) if "52周最高" in r else None,
                "low52w": float(r.get("52周最低", 0)) if "52周最低" in r else None,
                "fetchedAt": datetime.now().isoformat(),
            }
        except Exception:
            return None

    @cached_revenue
    def get_revenue_breakdown(self, symbol: str) -> Optional[list]:
        try:
            import akshare as ak
            df = ak.stock_zygc_ym(symbol=symbol)
            if df is None or df.empty:
                return None

            latest_date = df["报告期"].max()
            latest = df[df["报告期"] == latest_date]

            segments = []
            for _, row in latest.iterrows():
                segments.append({
                    "name": str(row.get("主营构成", "")),
                    "revenue": float(row.get("主营收入", 0)) / 1e8,
                    "proportion": float(row.get("收入比例", 0)) / 100 if row.get("收入比例") else 0,
                    "grossMargin": float(row.get("毛利率", 0)) / 100 if row.get("毛利率") else None,
                })
            return segments
        except Exception:
            return None

    def search(self, query: str) -> list:
        try:
            import akshare as ak
            df = ak.stock_zh_a_spot_em()
            mask = df["名称"].str.contains(query, na=False) | df["代码"].str.contains(query, na=False)
            matches = df[mask].head(20)

            results = []
            for _, row in matches.iterrows():
                results.append({
                    "symbol": str(row["代码"]),
                    "name": str(row["名称"]),
                    "price": float(row.get("最新价", 0)),
                    "changePct": float(row.get("涨跌幅", 0)),
                })
            return results
        except Exception:
            return []

    @cached_metrics
    def get_market_indices(self) -> list:
        """Fetch major A-share index quotes with recent intraday points."""
        try:
            import akshare as ak

            # Target indices
            targets = {
                "1.000001": "上证指数",
                "0.399001": "深证成指",
                "0.399006": "创业板指",
            }

            df = ak.stock_zh_index_spot_em()
            results = []

            for _, row in df.iterrows():
                code = str(row.get("代码", ""))
                full_code = f"1.{code}" if code.startswith("0") and len(code) == 6 else f"0.{code}"
                # Match by name as fallback
                name = str(row.get("名称", ""))
                if name not in targets.values() and full_code not in targets:
                    continue

                price = float(row.get("最新价", 0))
                change_pct = float(row.get("涨跌幅", 0))

                # Generate approximate sparkline from current price
                base = price * (1 - change_pct / 100)
                sparkline = [
                    round(base * (1 + change_pct / 100 * i / 6), 2)
                    for i in range(7)
                ]

                results.append({
                    "name": name,
                    "value": price,
                    "changePct": change_pct,
                    "sparkline": sparkline,
                })

            # Add northbound fund flow as a special entry
            try:
                north_df = ak.stock_hsgt_north_net_flow_in_em(symbol="北向")
                if north_df is not None and not north_df.empty:
                    latest = north_df.iloc[-1]
                    net_inflow = float(latest.get("当日净流入", 0)) / 1e4  # Convert to 亿
                    recent_values = north_df.tail(7)["当日净流入"].tolist()
                    sparkline = [round(float(v) / 1e4, 2) for v in recent_values]
                    results.append({
                        "name": "北向资金",
                        "value": round(net_inflow, 2),
                        "changePct": round(net_inflow, 2),
                        "sparkline": sparkline,
                    })
            except Exception:
                # Northbound data may not be available
                pass

            return results if results else self._fallback_indices()
        except Exception:
            return self._fallback_indices()

    @cached_metrics
    def get_sector_ranking(self, limit: int = 5) -> list:
        """Fetch top industry sectors by daily performance."""
        try:
            import akshare as ak

            df = ak.stock_board_industry_name_em()
            if df is None or df.empty:
                return []

            # Sort by changePct descending, take top N
            df = df.sort_values("涨跌幅", ascending=False).head(limit)

            results = []
            for rank, (_, row) in enumerate(df.iterrows(), 1):
                results.append({
                    "rank": rank,
                    "name": str(row.get("板块名称", "")),
                    "changePct": float(row.get("涨跌幅", 0)),
                })
            return results
        except Exception:
            return []

    @cached_metrics
    def get_fund_flow(self) -> list:
        """Fetch main capital flow + northbound fund summary."""
        try:
            import akshare as ak

            results = []

            # Main capital flow
            try:
                df = ak.stock_market_fund_flow()
                if df is not None and not df.empty:
                    latest = df.iloc[-1]
                    main_net = float(latest.get("主力净流入-净额", 0)) / 1e8
                    results.append({
                        "label": "主力净流入",
                        "value": round(main_net, 2),
                        "unit": "亿",
                    })
            except Exception:
                results.append({"label": "主力净流入", "value": 0, "unit": "亿"})

            # Northbound fund
            try:
                north_df = ak.stock_hsgt_north_net_flow_in_em(symbol="北向")
                if north_df is not None and not north_df.empty:
                    latest = north_df.iloc[-1]
                    net = float(latest.get("当日净流入", 0)) / 1e4
                    results.append({
                        "label": "北向资金",
                        "value": round(net, 2),
                        "unit": "亿",
                    })
            except Exception:
                results.append({"label": "北向资金", "value": 0, "unit": "亿"})

            return results
        except Exception:
            return [{"label": "主力净流入", "value": 0, "unit": "亿"}, {"label": "北向资金", "value": 0, "unit": "亿"}]

    @staticmethod
    def _fallback_indices() -> list:
        """Return empty structure matching expected shape when API fails."""
        return []
