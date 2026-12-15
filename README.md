<div align="center">

# GEO 百科

**GEO（生成式引擎优化）中文术语词典：每个词一句话讲清楚，并标明出处**

[![词条](https://img.shields.io/badge/词条-29-2563eb)](https://geoxuexi.net/glossary/)
[![更新](https://img.shields.io/badge/更新-2026--12--15-16a34a)](https://geoxuexi.net/glossary/)
[![目标](https://img.shields.io/badge/目标-300_个-f59e0b)](#这是什么)
[![License](https://img.shields.io/badge/License-CC_BY--NC_4.0-64748b)](LICENSE)
[![网站](https://img.shields.io/badge/网站-geoxuexi.net-0ea5e9)](https://geoxuexi.net/)

[全部词条](https://geoxuexi.net/glossary/) · [7 天免费课](https://geoxuexi.net/start/) · [AI 引用榜](https://geoxuexi.net/data/) · [提词条建议](../../issues/new/choose)

</div>

## 这是什么

GEO 行业的术语和黑话很多，说法又互相打架。这里把它们逐个解释清楚：GEO、SEO、搜索引擎、AI 技术四个领域，目前 29 个词条，目标 300 个，每天更新。

本仓库只放**词条名、一句话定义和链接**。完整的解释（例子、和 GEO 有什么关系、容易混淆的地方、参考来源）在 [GEO学习网](https://geoxuexi.net/glossary/) 的词条页，点词条名就能打开。

每个词条都标了出处类型：

| 标记 | 意思 |
|---|---|
| 有出处 | 有论文、标准或官方文档可查，词条页里列出了链接 |
| 无统一口径 | 行业里各家算法不一样，写的是 GEO学习网的算法 |
| 行业俗称 | 从业者的口头说法，没有权威定义 |

## 目录

- [基础概念](#基础概念)（4）
- [AI 怎么回答](#ai-怎么回答)（6）
- [网站技术](#网站技术)（6）
- [内容与渠道](#内容与渠道)（1）
- [指标与测量](#指标与测量)（7）
- [行业与黑话](#行业与黑话)（2）
- [合规](#合规)（3）

按领域：GEO 17 · SEO 2 · 搜索引擎 6 · AI 技术 4

## 基础概念

| 词条 | 英文 / 别名 | 一句话定义 | 级别 | 出处 |
|---|---|---|---|---|
| [**生成式引擎**](https://geoxuexi.net/glossary/generative-engine/) | Generative Engine、GE、AI 搜索引擎 | 生成式引擎是先搜集资料、再用大模型把多个来源总结成一个回答的系统，联网时的豆包、DeepSeek 都属于这一类。 | 入门 | 有出处 |
| [**信源**](https://geoxuexi.net/glossary/source/) | Source、信息源、引用来源 | 信源是 AI 回答时用作依据的信息来源，通常是回答下方列出的网页和它们所在的平台。 | 入门 | 有出处 |
| [**AEO 等相近说法**](https://geoxuexi.net/glossary/aeo/) | Answer Engine Optimization、答案引擎优化、LLMO | AEO（答案引擎优化）、GEO（生成式引擎优化）、LLMO（大模型优化）、AI SEO 说的基本是同一件事：让内容出现在 AI 的回答里。 | 入门 | 行业俗称 |
| [**GEO 缩写**](https://geoxuexi.net/glossary/geo/) | Generative Engine Optimization、生成式引擎优化、GEO 优化 | 在营销和 AI 搜索领域，GEO 是 Generative Engine Optimization（生成式引擎优化）的缩写。 | 入门 | 有出处 |

## AI 怎么回答

| 词条 | 英文 / 别名 | 一句话定义 | 级别 | 出处 |
|---|---|---|---|---|
| [**查询扇出**](https://geoxuexi.net/glossary/query-fan-out/) | query fan-out、查询扩展、多路搜索 | 查询扇出（query fan-out）指 AI 把一个问题拆成多个相关子问题，分别搜索后再汇总回答。 | 入门 | 有出处 |
| [**联网搜索**](https://geoxuexi.net/glossary/web-search/) | 联网模式、联网功能 | 联网搜索是 AI 在回答之前先上网查资料的功能。 | 入门 | 有出处 |
| [**重排**](https://geoxuexi.net/glossary/rerank/) | Rerank、重排序、二次排序 | 重排是 AI 搜到一批网页后，按与问题的相关程度重新排序、只留下前几名的步骤。 | 中级 | 有出处 |
| [**AI 幻觉**](https://geoxuexi.net/glossary/ai-hallucination/) | Hallucination、大模型幻觉、AI 编造 | AI 幻觉指大模型生成了看似合理、实际没有依据或与事实不符的内容。 | 入门 | 有出处 |
| [**Grounding**](https://geoxuexi.net/glossary/grounding/) | 接地、依据 | Grounding 指让大模型的回答以检索到的资料为依据，并能标出来源。 | 中级 | 有出处 |
| [**RAG**](https://geoxuexi.net/glossary/rag/) | Retrieval-Augmented Generation、检索增强生成 | RAG（检索增强生成）是先检索资料、再让大模型据此生成回答的技术。 | 入门 | 有出处 |

## 网站技术

| 词条 | 英文 / 别名 | 一句话定义 | 级别 | 出处 |
|---|---|---|---|---|
| [**结构化数据**](https://geoxuexi.net/glossary/structured-data/) | Structured Data、Schema、Schema 标记 | 结构化数据是放在网页代码里、用统一格式告诉机器“这一页是什么”的一段说明，词汇表来自 schema.org，Google 推荐用 JSON-LD 格式。 | 入门 | 有出处 |
| [**抓取与收录**](https://geoxuexi.net/glossary/crawl-and-index/) | Crawling & Indexing、爬取、索引 | 抓取是搜索引擎的爬虫下载你的网页，收录是它分析网页后存进索引库。 | 入门 | 有出处 |
| [**AI 爬虫与 UA**](https://geoxuexi.net/glossary/ai-crawler/) | AI Crawler / User-Agent、爬虫、蜘蛛 | AI 爬虫是 AI 公司和搜索引擎用来自动抓取网页的程序，UA（User-Agent）是它访问时报上的名字，比如字节跳动的 Bytespider、百度的 Baiduspider。 | 入门 | 有出处 |
| [**llms.txt**](https://geoxuexi.net/glossary/llms-txt/) | — | llms.txt 是 2024 年 9 月由 Jeremy Howard 提出的提案：在网站根目录放一份给大模型看的 Markdown 导读。 | 入门 | 有出处 |
| [**robots.txt**](https://geoxuexi.net/glossary/robots-txt/) | 爬虫协议、机器人协议 | robots.txt 是放在网站根目录的一个文本文件，按爬虫的名字写明哪些网址可以抓、哪些不可以。 | 入门 | 有出处 |
| [**sitemap**](https://geoxuexi.net/glossary/sitemap/) | Sitemap、网站地图、站点地图 | sitemap（网站地图）是一个列出网站全部重要网址的文件，通常是 sitemap.xml，用来帮搜索引擎发现页面。 | 入门 | 有出处 |

## 内容与渠道

| 词条 | 英文 / 别名 | 一句话定义 | 级别 | 出处 |
|---|---|---|---|---|
| [**E-E-A-T**](https://geoxuexi.net/glossary/e-e-a-t/) | Experience, Expertise, Authoritativeness, Trustworthiness、EEAT、E-A-T | E-E-A-T 是经验、专业、权威、可信四个英文词的缩写，是 Google 用来描述优质内容特征的框架。 | 入门 | 有出处 |

## 指标与测量

| 词条 | 英文 / 别名 | 一句话定义 | 级别 | 出处 |
|---|---|---|---|---|
| [**基线**](https://geoxuexi.net/glossary/baseline/) | Baseline、基准线、基准测试 | 基线是开始优化之前，用固定的问题、固定的 AI、固定的轮数测出来的一组数字，之后每次复测都和它比。 | 入门 | 无统一口径 |
| [**可见度**](https://geoxuexi.net/glossary/visibility/) | Visibility、AI 可见度、AI 可见性 | 可见度指品牌或网页在 AI 回答里出现的程度，是 GEO 效果的总称。 | 入门 | 有出处 |
| [**说法准确率**](https://geoxuexi.net/glossary/accuracy-rate/) | 事实准确率、信息准确率 | 说法准确率是 AI 提到你的回答里，关于你的信息完全正确的比例。 | 入门 | 无统一口径 |
| [**提及份额与引用份额**](https://geoxuexi.net/glossary/mention-share/) | Share of Voice、提及份额、引用份额 | 提及份额是你被提到的次数占你和同行被提到总次数的比例，引用份额是你的网站被引用的次数占同一范围内全部引用次数的比例。 | 中级 | 无统一口径 |
| [**提及率与引用率**](https://geoxuexi.net/glossary/citation-rate/) | 品牌提及率、引用率 | 提及率 = AI 回答里提到你的比例；引用率 = AI 回答里引用了你网页的比例。 | 入门 | 无统一口径 |
| [**推荐率与首推率**](https://geoxuexi.net/glossary/recommendation-rate/) | 推荐率、首推率 | 推荐率是推荐类问题的回答里推荐了你的比例，首推率是把你排在第一位的比例。 | 入门 | 无统一口径 |
| [**问题清单**](https://geoxuexi.net/glossary/question-list/) | Prompt Set、题库、提示词库 | 问题清单是一组固定的、贴近客户真实问法的问题，用来反复向 AI 提问并统计结果。 | 入门 | 行业俗称 |

## 行业与黑话

| 词条 | 英文 / 别名 | 一句话定义 | 级别 | 出处 |
|---|---|---|---|---|
| [**包效果**](https://geoxuexi.net/glossary/guaranteed-results/) | 包上榜、包推荐 | 包效果是 GEO 服务商承诺“不达到某个结果就退款或续做”的销售说法，常见的有包上榜、包推荐、包首位。 | 入门 | 行业俗称 |
| [**品牌词、品类词、需求词**](https://geoxuexi.net/glossary/query-types/) | 品牌词、品类词 | 品牌词是点名某个品牌的问法，品类词是问某一类商品或服务的问法，需求词是只描述场景或痛点的问法。 | 入门 | 行业俗称 |

## 合规

| 词条 | 英文 / 别名 | 一句话定义 | 级别 | 出处 |
|---|---|---|---|---|
| [**白帽与黑帽 GEO**](https://geoxuexi.net/glossary/white-black-hat/) | 白帽 GEO、黑帽 GEO | 白帽 GEO 用真实、可核实的信息让 AI 更容易找到和理解你；黑帽 GEO 用虚假内容、批量铺稿、伪造评价操纵 AI。 | 入门 | 有出处 |
| [**语料投毒**](https://geoxuexi.net/glossary/data-poisoning/) | data poisoning、数据投毒 | 语料投毒指故意向网上投放虚假或误导性内容，让 AI 抓取后在回答中复述。 | 入门 | 有出处 |
| [**GEO 标准导读**](https://geoxuexi.net/glossary/standards/) | GEO 团体标准 | 2026 年国内先后出现四套 GEO 相关标准：中国信通院的服务可信要求、新华系的可信传播规范、中国商务广告协会的五项标准、中国广告协会的三项标准。 | 中级 | 有出处 |

## 数据文件

[`terms.json`](terms.json) 是全部词条的结构化数据：词条名、英文名、别名、领域、分类、级别、出处类型、摘要、网址。可以直接拿去做检索、对照表或自己的工具。

## 参与

- 想看哪个词、发现哪里写错了、有更好的出处：[提一个 Issue](../../issues/new/choose)。
- README 和 `terms.json` 由脚本从 GEO学习网的词条自动生成，请不要直接改这两个文件，改动会在下次更新时被覆盖。

## 引用与许可

内容采用 [CC BY-NC 4.0](LICENSE)：可以转载和改编，需注明“来源：GEO学习网（geoxuexi.net）”并附词条链接，不得用于商业用途。

---

<div align="center">

由 [GEO学习网](https://geoxuexi.net/) 维护 · 自己做 GEO，让豆包推荐你

</div>
