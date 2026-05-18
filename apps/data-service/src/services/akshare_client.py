from datetime import datetime

from .cache import cached_metrics, cached_revenue


class AKShareClient:

    @cached_metrics
    def get_metrics(self, symbol: str) -> dict | None:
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
    def get_revenue_breakdown(self, symbol: str) -> list | None:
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
