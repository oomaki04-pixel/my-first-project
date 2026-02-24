#!/usr/bin/env python3
"""
毎日の生成AI注目トピックサマリーアプリ

依存ライブラリ: anthropic のみ（標準ライブラリで RSS を解析）

使い方:
    export ANTHROPIC_API_KEY="your-api-key"
    python ai_news_summary.py

オプション:
    python ai_news_summary.py --hours 24          # 直近24時間のニュースを対象 (デフォルト: 48)
    python ai_news_summary.py --top 3             # 上位3トピックを表示 (デフォルト: 5)
    python ai_news_summary.py --output report.md  # Markdown ファイルに保存
"""

import argparse
import os
import re
import sys
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timezone, timedelta
from email.utils import parsedate_to_datetime

import anthropic


# ---------------------------------------------------------------------------
# RSS フィード設定
# ---------------------------------------------------------------------------

RSS_FEEDS = [
    {
        "name": "Google News - AI (英語)",
        "url": (
            "https://news.google.com/rss/search"
            "?q=generative+AI+OR+LLM+OR+ChatGPT+OR+Claude+OR+Gemini"
            "&hl=en-US&gl=US&ceid=US:en"
        ),
    },
    {
        "name": "Google News - 生成AI (日本語)",
        "url": (
            "https://news.google.com/rss/search"
            "?q=%E7%94%9F%E6%88%90AI+OR+%E5%A4%A7%E8%A6%8F%E6%A8%A1%E8%A8%80%E8%AA%9E%E3%83%A2%E3%83%87%E3%83%AB"
            "&hl=ja&gl=JP&ceid=JP:ja"
        ),
    },
    {
        "name": "MIT Technology Review - AI",
        "url": "https://www.technologyreview.com/topic/artificial-intelligence/feed",
    },
    {
        "name": "VentureBeat - AI",
        "url": "https://venturebeat.com/category/ai/feed/",
    },
    {
        "name": "Hacker News - 高スコア AI 記事",
        "url": "https://hnrss.org/newest?q=AI+OR+LLM+OR+GPT&points=50",
    },
]

MAX_ARTICLES_PER_FEED = 15
REQUEST_TIMEOUT = 15  # 秒


# ---------------------------------------------------------------------------
# RSS パーサー（標準ライブラリのみ）
# ---------------------------------------------------------------------------

def _fetch_url(url: str) -> bytes | None:
    """URL のコンテンツを取得する。失敗時は None を返す。"""
    try:
        req = urllib.request.Request(
            url,
            headers={"User-Agent": "AI-News-Summary/1.0 (Python RSS Reader)"},
        )
        with urllib.request.urlopen(req, timeout=REQUEST_TIMEOUT) as resp:
            return resp.read()
    except Exception as exc:  # noqa: BLE001
        print(f"    HTTP エラー: {exc}", file=sys.stderr)
        return None


def _parse_rss_date(date_str: str | None) -> datetime | None:
    """RFC 2822 / ISO 8601 形式の日付文字列を datetime に変換する。"""
    if not date_str:
        return None
    try:
        return parsedate_to_datetime(date_str)
    except Exception:
        pass
    try:
        # ISO 8601 (e.g. "2024-05-01T12:00:00+00:00")
        return datetime.fromisoformat(date_str.rstrip("Z")).replace(tzinfo=timezone.utc)
    except Exception:
        return None


def _strip_tags(html: str) -> str:
    """簡易的に HTML タグを除去する。"""
    return re.sub(r"<[^>]+>", " ", html).strip()


def _text(element: ET.Element | None) -> str:
    """XML 要素のテキストを安全に取得する。"""
    if element is None or element.text is None:
        return ""
    return element.text.strip()


def parse_rss_feed(content: bytes) -> list[dict]:
    """RSS/Atom XML を解析して記事リストを返す。"""
    articles = []
    try:
        root = ET.fromstring(content)
    except ET.ParseError:
        return articles

    # RSS 2.0
    ns = {"atom": "http://www.w3.org/2005/Atom"}
    items = root.findall(".//item")

    # Atom フィードへのフォールバック
    if not items:
        items = root.findall(".//atom:entry", ns) or root.findall(".//entry")

    for item in items:
        title = _text(item.find("title"))
        link_el = item.find("link")
        # Atom の <link href="..."> に対応
        link = (
            _text(link_el)
            if (link_el is not None and link_el.text)
            else (link_el.get("href", "") if link_el is not None else "")
        )
        description = _text(item.find("description")) or _text(
            item.find("{http://www.w3.org/2005/Atom}summary")
        )
        pub_date_str = (
            _text(item.find("pubDate"))
            or _text(item.find("{http://www.w3.org/2005/Atom}updated"))
            or _text(item.find("{http://www.w3.org/2005/Atom}published"))
        )

        articles.append(
            {
                "title": title,
                "summary": _strip_tags(description)[:600],
                "link": link,
                "pub_date": _parse_rss_date(pub_date_str),
                "pub_date_str": pub_date_str,
            }
        )

    return articles


# ---------------------------------------------------------------------------
# ニュース取得
# ---------------------------------------------------------------------------

def fetch_news(hours_lookback: int = 48) -> list[dict]:
    """各 RSS フィードから最新の生成AI ニュースを取得する。"""
    articles: list[dict] = []
    cutoff_time = datetime.now(timezone.utc) - timedelta(hours=hours_lookback)

    for feed_info in RSS_FEEDS:
        print(f"  取得中: {feed_info['name']} ...", file=sys.stderr)
        content = _fetch_url(feed_info["url"])
        if content is None:
            continue

        raw_articles = parse_rss_feed(content)
        count = 0
        for art in raw_articles:
            if count >= MAX_ARTICLES_PER_FEED:
                break
            # 古い記事は除外（日付が取れない場合は含める）
            if art["pub_date"] and art["pub_date"] < cutoff_time:
                continue
            pub_display = (
                art["pub_date"].strftime("%Y-%m-%d %H:%M UTC")
                if art["pub_date"]
                else art["pub_date_str"] or "不明"
            )
            articles.append(
                {
                    "title": art["title"],
                    "summary": art["summary"],
                    "link": art["link"],
                    "source": feed_info["name"],
                    "published": pub_display,
                }
            )
            count += 1

        print(f"    → {count} 件取得", file=sys.stderr)

    return articles


# ---------------------------------------------------------------------------
# Claude による要約・分析
# ---------------------------------------------------------------------------

def summarize_with_claude(articles: list[dict], top_n: int = 5) -> str:
    """取得した記事を Claude に渡して日本語サマリーを生成する。"""
    client = anthropic.Anthropic()

    # プロンプト用テキスト（最大50件）
    articles_text = "\n\n".join(
        f"[記事{i + 1}]\n"
        f"タイトル: {a['title']}\n"
        f"ソース: {a['source']}\n"
        f"公開: {a['published']}\n"
        f"内容: {a['summary'] or '（本文なし）'}\n"
        f"URL: {a['link']}"
        for i, a in enumerate(articles[:50])
    )

    today = datetime.now().strftime("%Y年%m月%d日")

    prompt = f"""あなたは生成AI業界に精通したアナリストです。
以下は {today} に収集した生成AIに関するニュース記事です。

{articles_text}

---

上記を分析し、**関心が高く重要なトピックを {top_n} つ**選んで、
以下のフォーマットで「本日の生成AI注目トピック」レポートを作成してください。
日本語で、技術者以外にも分かりやすく書いてください。

=== フォーマット ===

# 📰 本日の生成AI注目トピック（{today}）

---

## 1. ［トピックタイトル］

**注目ポイント**
（なぜ今重要なのかを2〜3文で）

**概要**
（内容を3〜5文で平易に説明）

**参考記事**: ［記事タイトル］(URL)

---

（2〜{top_n}も同様に）

---

## 📊 本日のトレンドまとめ

（全体のニュースを踏まえ、生成AI業界の今日のトレンドや注目の流れを150〜200字で総括）

=== ここまで ===

選定基準:
- 技術的なブレークスルーや新モデル・新機能のリリース
- 大企業・有力スタートアップの動向
- 社会・政策・倫理への影響
- 日本からの視点でも関心が高いもの
"""

    print("  Claude で分析・要約中 ...", file=sys.stderr)

    with client.messages.stream(
        model="claude-opus-4-6",
        max_tokens=4096,
        thinking={"type": "adaptive"},
        messages=[{"role": "user", "content": prompt}],
    ) as stream:
        final = stream.get_final_message()

    text_blocks = [block.text for block in final.content if block.type == "text"]
    return "\n".join(text_blocks)


# ---------------------------------------------------------------------------
# CLI
# ---------------------------------------------------------------------------

def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="毎日の生成AI注目トピックをまとめてお届けします。",
        formatter_class=argparse.RawDescriptionHelpFormatter,
        epilog="""例:
  python ai_news_summary.py
  python ai_news_summary.py --hours 24 --top 3
  python ai_news_summary.py --output today_ai_news.md
""",
    )
    parser.add_argument(
        "--hours",
        type=int,
        default=48,
        help="直近何時間のニュースを対象にするか (デフォルト: 48)",
    )
    parser.add_argument(
        "--top",
        type=int,
        default=5,
        help="取り上げるトピック数 (デフォルト: 5)",
    )
    parser.add_argument(
        "--output",
        type=str,
        default=None,
        help="結果を保存する Markdown ファイルのパス (省略時は標準出力)",
    )
    return parser.parse_args()


def main() -> None:
    args = parse_args()

    if not os.environ.get("ANTHROPIC_API_KEY"):
        print(
            "エラー: 環境変数 ANTHROPIC_API_KEY が設定されていません。\n"
            "  export ANTHROPIC_API_KEY='your-api-key'  を実行してから再度お試しください。",
            file=sys.stderr,
        )
        sys.exit(1)

    print("🤖 生成AI ニュースサマリーを生成します\n", file=sys.stderr)

    # ニュース取得
    print(f"📡 直近 {args.hours} 時間のニュースを取得中...", file=sys.stderr)
    articles = fetch_news(hours_lookback=args.hours)

    if not articles:
        print(
            "❌ ニュース記事を取得できませんでした。\n"
            "   ネットワーク接続を確認してください。",
            file=sys.stderr,
        )
        sys.exit(1)

    print(f"\n  合計 {len(articles)} 件の記事を取得しました\n", file=sys.stderr)

    # Claude で要約
    summary = summarize_with_claude(articles, top_n=args.top)

    # 出力
    separator = "=" * 60

    if args.output:
        with open(args.output, "w", encoding="utf-8") as f:
            f.write(summary)
        print(f"\n✅ レポートを {args.output!r} に保存しました", file=sys.stderr)
    else:
        print(f"\n{separator}\n")
        print(summary)
        print(f"\n{separator}")

    print("\n✅ 完了！", file=sys.stderr)


if __name__ == "__main__":
    main()
