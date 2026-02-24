# 毎日の生成AI注目トピックサマリーアプリ

複数のRSSフィードから生成AIの最新ニュースを収集し、Claude (claude-opus-4-6) が関心度の高いトピックを選んで日本語で要約するCLIアプリです。

## 機能

- 複数のRSSソース（Google News、MIT Tech Review、VentureBeat、Hacker News）からニュースを自動収集
- Claude の拡張思考（adaptive thinking）で重要度・関心度が高いトピックを選定
- 日本語でわかりやすく要約・解説
- Markdown ファイルへの出力にも対応

## セットアップ

### 1. 依存ライブラリのインストール

```bash
pip install -r requirements.txt
```

### 2. APIキーの設定

[Anthropic Console](https://console.anthropic.com/) で APIキーを取得し、環境変数に設定します。

```bash
export ANTHROPIC_API_KEY="your-api-key"
```

## 使い方

### 基本的な使い方（デフォルト: 直近48時間・上位5トピック）

```bash
python ai_news_summary.py
```

### オプション

| オプション | 説明 | デフォルト |
|------------|------|-----------|
| `--hours N` | 直近N時間のニュースを対象にする | 48 |
| `--top N` | 取り上げるトピック数 | 5 |
| `--output FILE` | Markdownファイルに保存 | なし（標準出力） |

### 使用例

```bash
# 直近24時間・上位3トピックを表示
python ai_news_summary.py --hours 24 --top 3

# Markdownファイルに保存
python ai_news_summary.py --output today_ai_news.md

# 直近1週間の重要ニュースをまとめる
python ai_news_summary.py --hours 168 --top 10
```

## 出力例

```
# 📰 本日の生成AI注目トピック（2025年05月01日）

---

## 1. GPT-5のリリースと新機能

**注目ポイント**
OpenAIが待望のGPT-5をリリースしました...

**概要**
GPT-5は従来モデルと比較して...

**参考記事**: OpenAI Releases GPT-5 (https://...)

---

## 📊 本日のトレンドまとめ

本日は大規模モデルのリリースが相次ぎ...
```

## 自動実行（定期実行）

毎日定時に実行する場合は cron を使います。

```bash
# 毎朝8時に実行してファイルに保存
0 8 * * * cd /path/to/project && ANTHROPIC_API_KEY="your-key" python ai_news_summary.py --output /path/to/reports/$(date +\%Y\%m\%d)_ai_news.md
```

## ニュースソース

| ソース | 内容 |
|--------|------|
| Google News (英語) | Generative AI / LLM / ChatGPT / Claude / Gemini |
| Google News (日本語) | 生成AI / 大規模言語モデル |
| MIT Technology Review | AI 専門記事 |
| VentureBeat | AI ビジネス・技術ニュース |
| Hacker News | 高スコアの AI 関連投稿 |
