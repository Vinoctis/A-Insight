"""
同步全量 A 股基本信息到本地 SQLite 数据库（使用 Baostock）。
包括：股票代码、名称、交易所、行业分类。
排除：北交所股票、ST 股票。

用法：
  cd apps/data-service
  uv run python scripts/sync_stocks.py
"""

from __future__ import annotations

import sqlite3
import time
from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import date
from pathlib import Path

import baostock as bs

DB_PATH = Path(__file__).resolve().parents[2] / "web" / "local.db"


def infer_exchange(code: str) -> str:
    """从 baostock 格式的 code (sh.600000) 推断交易所"""
    if code.startswith("sh."):
        return "SH"
    elif code.startswith("sz."):
        return "SZ"
    return "SZ"


def extract_symbol(code: str) -> str:
    """从 baostock 格式 (sh.600000) 提取纯数字代码"""
    return code.split(".")[1] if "." in code else code


def is_excluded(code: str, name: str) -> bool:
    """排除北交所和 ST 股票"""
    symbol = extract_symbol(code)
    if symbol.startswith(("8", "4")):
        return True
    if "ST" in name.upper():
        return True
    return False


def query_industry_for_stock(code: str) -> tuple[str, str | None]:
    """查询单只股票的行业分类，返回 (code, industry)"""
    try:
        rs = bs.query_stock_industry(code=code)
        data = rs.get_data()
        if not data.empty:
            return code, str(data.iloc[0].get("industry", ""))
    except Exception:
        pass
    return code, None


def main():
    print(f"[sync_stocks] 数据库路径: {DB_PATH}")

    # 登录 Baostock
    lg = bs.login()
    if lg.error_code != "0":
        print(f"[sync_stocks] 登录失败: {lg.error_msg}")
        return
    print("[sync_stocks] Baostock 登录成功")

    try:
        # Step 1: 获取全量 A 股列表
        print("[sync_stocks] 正在获取全量 A 股列表...")
        rs = bs.query_stock_basic()
        if rs.error_code != "0":
            print(f"[sync_stocks] 获取股票列表失败: {rs.error_msg}")
            return

        all_stocks_df = rs.get_data()
        print(f"[sync_stocks] 原始数据 {len(all_stocks_df)} 条")

        # 过滤：只保留上市中的股票，排除北交所和 ST
        stocks: dict[str, dict] = {}
        for _, row in all_stocks_df.iterrows():
            code = str(row.get("code", ""))
            name = str(row.get("code_name", ""))
            status = str(row.get("status", "1"))

            # 只保留上市中的 (status=1)
            if status != "1":
                continue
            if not code or not name:
                continue
            if is_excluded(code, name):
                continue

            symbol = extract_symbol(code)
            stocks[code] = {
                "symbol": symbol,
                "name": name,
                "exchange": infer_exchange(code),
            }

        print(f"[sync_stocks] 过滤后保留 {len(stocks)} 只股票（排除北交所+ST）")

        # Step 2: 尝试批量获取行业分类
        print("[sync_stocks] 正在获取行业分类数据...")
        industry_map: dict[str, str] = {}

        today = date.today().strftime("%Y-%m-%d")
        rs_ind = bs.query_stock_industry(code="", date=today)
        if rs_ind.error_code == "0":
            ind_df = rs_ind.get_data()
            if not ind_df.empty and len(ind_df) > 100:
                # 批量模式成功
                for _, row in ind_df.iterrows():
                    code = str(row.get("code", ""))
                    industry = str(row.get("industry", ""))
                    if code and industry:
                        industry_map[code] = industry
                print(f"[sync_stocks] 批量获取行业数据成功: {len(industry_map)} 条")
            else:
                print("[sync_stocks] 批量模式返回数据不足，切换为并发逐股查询...")
                _fetch_industry_concurrent(list(stocks.keys()), industry_map)
        else:
            print(f"[sync_stocks] 批量模式失败({rs_ind.error_msg})，切换为并发逐股查询...")
            _fetch_industry_concurrent(list(stocks.keys()), industry_map)

        print(f"[sync_stocks] 行业映射覆盖 {len(industry_map)} 只股票")

        # Step 3: 写入 SQLite
        print("[sync_stocks] 正在写入数据库...")
        conn = sqlite3.connect(str(DB_PATH))
        conn.execute("PRAGMA journal_mode=WAL")
        conn.execute("""
            CREATE TABLE IF NOT EXISTS stocks (
                symbol TEXT PRIMARY KEY,
                name TEXT NOT NULL,
                exchange TEXT NOT NULL,
                industry TEXT,
                updated_at INTEGER NOT NULL
            )
        """)
        conn.execute("CREATE INDEX IF NOT EXISTS idx_stocks_name ON stocks(name)")
        conn.execute("CREATE INDEX IF NOT EXISTS idx_stocks_industry ON stocks(industry)")

        now = int(time.time())
        data = []
        for code, info in stocks.items():
            industry = industry_map.get(code)
            data.append((
                info["symbol"],
                info["name"],
                info["exchange"],
                industry if industry else None,
                now,
            ))

        conn.executemany(
            "INSERT OR REPLACE INTO stocks (symbol, name, exchange, industry, updated_at) VALUES (?, ?, ?, ?, ?)",
            data,
        )
        conn.commit()
        conn.close()

        print(f"[sync_stocks] 完成！共写入 {len(data)} 条记录到 {DB_PATH}")

    finally:
        bs.logout()
        print("[sync_stocks] Baostock 已登出")


def _fetch_industry_concurrent(codes: list[str], industry_map: dict[str, str]):
    """并发获取行业分类"""
    total = len(codes)
    done = 0

    with ThreadPoolExecutor(max_workers=10) as executor:
        futures = {
            executor.submit(query_industry_for_stock, code): code
            for code in codes
        }
        for future in as_completed(futures):
            code, industry = future.result()
            if industry:
                industry_map[code] = industry
            done += 1
            if done % 500 == 0:
                print(f"  行业查询进度: {done}/{total}")


if __name__ == "__main__":
    main()
