<div align="center">

# GEO 百科

**GEO（生成式引擎优化）中文术语词典：每个词一句话讲清楚，并标明出处**

[![词条](https://img.shields.io/badge/词条-350-2563eb)](https://geoxuexi.cn/glossary/)
[![更新](https://img.shields.io/badge/更新-2027--01--01-16a34a)](https://geoxuexi.cn/glossary/)
[![目标](https://img.shields.io/badge/目标-300_个-f59e0b)](#这是什么)
[![License](https://img.shields.io/badge/License-CC_BY--NC_4.0-64748b)](LICENSE)
[![网站](https://img.shields.io/badge/网站-geoxuexi.cn-0ea5e9)](https://geoxuexi.cn/)

[全部词条](https://geoxuexi.cn/glossary/) · [7 天免费课](https://geoxuexi.cn/start/) · [AI 引用榜](https://geoxuexi.cn/data/) · [提词条建议](../../issues/new/choose)

</div>

## 这是什么

GEO 行业的术语和黑话很多，说法又互相打架。这里把它们逐个解释清楚：GEO、SEO、搜索引擎、AI 技术四个领域，目前 350 个词条，目标 300 个，每天更新。

本仓库只放**词条名、一句话定义和链接**。完整的解释（例子、和 GEO 有什么关系、容易混淆的地方、参考来源）在 [GEO学习网](https://geoxuexi.cn/glossary/) 的词条页，点词条名就能打开。

每个词条都标了出处类型：

| 标记 | 意思 |
|---|---|
| 有出处 | 有论文、标准或官方文档可查，词条页里列出了链接 |
| 无统一口径 | 行业里各家算法不一样，写的是 GEO学习网的算法 |
| 行业俗称 | 从业者的口头说法，没有权威定义 |

## 目录

- [基础概念](#基础概念)（8）
- [AI 怎么回答](#ai-怎么回答)（42）
- [网站技术](#网站技术)（22）
- [内容与渠道](#内容与渠道)（63）
- [指标与测量](#指标与测量)（54）
- [行业与黑话](#行业与黑话)（31）
- [合规](#合规)（24）
- [SEO 基础](#seo-基础)（38）
- [搜索引擎原理](#搜索引擎原理)（25）
- [AI 模型与应用](#ai-模型与应用)（43）

按领域：GEO 160 · SEO 60 · 搜索引擎 41 · AI 技术 89

## 基础概念

| 词条 | 英文 / 别名 | 一句话定义 | 级别 | 出处 |
|---|---|---|---|---|
| [**生成式引擎**](https://geoxuexi.cn/glossary/generative-engine/) | Generative Engine、GE、AI 搜索引擎 | 生成式引擎是先搜集资料、再用大模型把多个来源总结成一个回答的系统，联网时的豆包、DeepSeek 都属于这一类。 | 入门 | 有出处 |
| [**搜索意图**](https://geoxuexi.cn/glossary/search-intent/) | Search Intent、用户意图、查询意图 | 搜索意图是用户发出一次搜索或提问时真正想达到的目的。 | 入门 | 有出处 |
| [**信源**](https://geoxuexi.cn/glossary/source/) | Source、信息源、引用来源 | 信源是 AI 回答时用作依据的信息来源，通常是回答下方列出的网页和它们所在的平台。 | 入门 | 有出处 |
| [**知识型问题与推荐型问题**](https://geoxuexi.cn/glossary/question-kinds/) | Informational vs. Recommendation Prompts、知识型问题、推荐型问题 | 知识型问题是想弄懂一件事的问题，比如“猫呕吐怎么办”；推荐型问题是想让 AI 帮忙挑选的问题，比如“哪家宠物医院好”。 | 入门 | 无统一口径 |
| [**AEO 等相近说法**](https://geoxuexi.cn/glossary/aeo/) | Answer Engine Optimization、答案引擎优化、LLMO | AEO（答案引擎优化）、GEO（生成式引擎优化）、LLMO（大模型优化）、AI SEO 说的基本是同一件事：让内容出现在 AI 的回答里。 | 入门 | 行业俗称 |
| [**AI 搜索与答案引擎**](https://geoxuexi.cn/glossary/ai-search/) | AI Search / Answer Engine、AI 搜索、答案引擎 | AI 搜索是由大模型先上网查资料、再把多个网页的内容写成一段回答并附上来源的搜索方式。 | 入门 | 有出处 |
| [**GEO 论文的九种方法**](https://geoxuexi.cn/glossary/geo-paper-methods/) | GEO Methods (Aggarwal et al., 2024)、GEO 论文、GEO 九种方法 | GEO 论文的九种方法，是 2024 年 KDD 论文《GEO: Generative Engine Optimization》里测试的九种改写网页内容的办法。 | 中级 | 有出处 |
| [**GEO 缩写**](https://geoxuexi.cn/glossary/geo/) | Generative Engine Optimization、生成式引擎优化、GEO 优化 | 在营销和 AI 搜索领域，GEO 是 Generative Engine Optimization（生成式引擎优化）的缩写。 | 入门 | 有出处 |

## AI 怎么回答

| 词条 | 英文 / 别名 | 一句话定义 | 级别 | 出处 |
|---|---|---|---|---|
| [**表格理解**](https://geoxuexi.cn/glossary/table-understanding/) | Table Understanding、表格理解、表格问答 | 表格理解是大模型读取表格并正确回答其中内容的能力。 | 中级 | 有出处 |
| [**查询扇出**](https://geoxuexi.cn/glossary/query-fan-out/) | query fan-out、查询扩展、多路搜索 | 查询扇出（query fan-out）指 AI 把一个问题拆成多个相关子问题，分别搜索后再汇总回答。 | 入门 | 有出处 |
| [**抽取式摘要与生成式摘要**](https://geoxuexi.cn/glossary/summarization/) | Extractive and Abstractive Summarization、抽取式摘要、生成式摘要 | 抽取式摘要是从原文里挑出几句原话拼成摘要，生成式摘要是读懂原文后用新的句子重写。 | 中级 | 有出处 |
| [**多模态搜索**](https://geoxuexi.cn/glossary/multimodal-search/) | Multimodal Search、多模态检索、以图搜图 | 多模态搜索是用文字以外的输入（图片、语音、视频）来搜索，或者让搜索结果同时包含文字、图片和视频的搜索方式。 | 中级 | 有出处 |
| [**多跳问题**](https://geoxuexi.cn/glossary/multi-hop-question/) | Multi-hop Question、多跳问题、多跳问答 | 多跳问题是需要把两份以上资料里的信息连起来才能回答的问题，每连接一次叫一跳。 | 高级 | 有出处 |
| [**观点摘要（评价摘要）**](https://geoxuexi.cn/glossary/opinion-summarization/) | Opinion Summarization、评价摘要、评论摘要 | 观点摘要是把大量用户评价自动归纳成一小段总结的技术，通常按产品的各个方面整理出多数人的看法。 | 中级 | 有出处 |
| [**拒答**](https://geoxuexi.cn/glossary/abstention/) | Abstention、拒答、拒绝回答 | 拒答是大模型拒绝回答，或者只给出有保留的回答的行为。 | 中级 | 有出处 |
| [**开放域问答**](https://geoxuexi.cn/glossary/open-domain-qa/) | Open-Domain Question Answering、开放域问答、开放领域问答 | 开放域问答是不限定话题、也不事先给定资料，由系统自己从一个大型文本库里找出相关内容再给出答案的任务。 | 中级 | 有出处 |
| [**跨语言检索与语言偏好**](https://geoxuexi.cn/glossary/cross-lingual-retrieval/) | Cross-lingual Retrieval、跨语言检索、跨语种检索 | 跨语言检索指用一种语言提问、检索出另一种语言的资料。 | 高级 | 有出处 |
| [**来源偏见（Source Bias）**](https://geoxuexi.cn/glossary/source-bias/) | Source Bias、信源偏见、AI 生成内容偏好 | 来源偏见是指基于神经网络的检索模型在人写的文档和大模型生成的文档之间，倾向于把后者排得更靠前。 | 高级 | 有出处 |
| [**联网搜索**](https://geoxuexi.cn/glossary/web-search/) | 联网模式、联网功能 | 联网搜索是 AI 在回答之前先上网查资料的功能。 | 入门 | 有出处 |
| [**品牌偏见**](https://geoxuexi.cn/glossary/brand-bias/) | Brand Bias、品牌偏好、大牌偏好 | 品牌偏见指大模型在评价和推荐品牌时表现出的系统性倾向。 | 中级 | 有出处 |
| [**去语境化**](https://geoxuexi.cn/glossary/decontextualization/) | Decontextualization、去上下文化、句子独立化 | 去语境化是把一句话连同它的上下文一起拿来改写，让这句话单独拿出来也能读懂，同时意思不变。 | 中级 | 有出处 |
| [**深度思考与深度研究**](https://geoxuexi.cn/glossary/deep-thinking-deep-research/) | Thinking Mode / Deep Research、深度思考、深度研究 | 深度思考是模型在给出回答之前先写出一段推理过程的模式；深度研究是 AI 自己分多步上网查资料、读几十上百个网页、最后写成带引用的报告的功能。 | 入门 | 有出处 |
| [**实体识别与实体链接**](https://geoxuexi.cn/glossary/entity-linking/) | Entity Linking、实体链接、命名实体识别 | 实体链接是把文本里提到的名字对应到知识库里某一个确定对象的技术，比如判断一句话里的“苹果”指的是苹果公司。 | 中级 | 有出处 |
| [**实体与知识图谱**](https://geoxuexi.cn/glossary/entity-knowledge-graph/) | Entity & Knowledge Graph、实体、知识图谱 | 实体是现实中一个可以单独指认的对象，比如一家公司、一个人、一个地点；知识图谱是把大量实体和它们之间的关系存成一张网的数据库。 | 中级 | 有出处 |
| [**搜索层与回答层**](https://geoxuexi.cn/glossary/search-vs-answer-layer/) | Search Layer vs. Answer Layer、搜索层、回答层 | 搜索层是 AI 联网时去搜索、拿回一批候选网页的那一步，回答层是模型读完这些网页、写出回答并标出引用的那一步。 | 中级 | 无统一口径 |
| [**提示词敏感性**](https://geoxuexi.cn/glossary/prompt-sensitivity/) | Prompt Sensitivity、提示敏感性、Prompt 敏感性 | 提示词敏感性指大模型的输出会随提示词的细小变化而明显改变，包括措辞、格式这些不影响意思的改动。 | 中级 | 有出处 |
| [**同名混淆**](https://geoxuexi.cn/glossary/brand-disambiguation/) | 张冠李戴、同名品牌 | 同名混淆是 AI 把名字相同或相近的两个品牌、两家店当成同一个，把别家的地址、评价或负面信息安到你头上。 | 入门 | 无统一口径 |
| [**文档扩展（doc2query）**](https://geoxuexi.cn/glossary/doc2query/) | Document Expansion、文档扩展、doc2query | 文档扩展是在建立索引之前，往文档里补充一些它原本没有的词，让它更容易被搜到。 | 高级 | 有出处 |
| [**训练数据与知识截止**](https://geoxuexi.cn/glossary/training-data-cutoff/) | Training Data & Knowledge Cutoff、训练数据、训练语料 | 训练数据是大模型在训练阶段读过的全部资料；知识截止是这些资料收集到的最后日期，模型不联网时，对这之后发生的事并不知情。 | 入门 | 有出处 |
| [**引用可验证性**](https://geoxuexi.cn/glossary/citation-verifiability/) | Verifiability、可验证性、引用准确性 | 引用可验证性是衡量 AI 回答里的每句话有没有引用支撑、每条引用是否真的支持它所标注的那句话。 | 中级 | 有出处 |
| [**引用列表**](https://geoxuexi.cn/glossary/citation-list/) | 参考资料、来源列表 | 引用列表是 AI 回答旁边或下方列出的那组参考网页链接，各家产品叫“参考资料”“来源”“搜索结果”等。 | 入门 | 行业俗称 |
| [**迎合（Sycophancy）**](https://geoxuexi.cn/glossary/sycophancy/) | Sycophancy、谄媚、讨好 | 迎合是指 AI 助手倾向于给出符合提问者已有看法的回答，哪怕那个看法不对。 | 中级 | 有出处 |
| [**原子事实与 FActScore**](https://geoxuexi.cn/glossary/atomic-facts/) | Atomic Facts、原子事实、FActScore | 原子事实是只包含一条信息、可以单独判断对错的最小陈述。 | 高级 | 有出处 |
| [**长尾知识**](https://geoxuexi.cn/glossary/long-tail-knowledge/) | Long-Tail Knowledge、长尾事实、冷门知识 | 长尾知识是指在互联网上出现次数很少的事实，比如一家小公司的地址或一款小众产品的参数。 | 中级 | 有出处 |
| [**知识冲突**](https://geoxuexi.cn/glossary/knowledge-conflict/) | Knowledge Conflict、参数化记忆、参数知识 | 知识冲突是指大模型训练时记住的内容和回答时读到的外部资料互相矛盾。 | 高级 | 有出处 |
| [**中间遗失（Lost in the Middle）**](https://geoxuexi.cn/glossary/lost-in-the-middle/) | Lost in the Middle、中间丢失、中段遗忘 | 中间遗失是指大模型处理很长的输入时，对放在开头和结尾的信息利用得最好，对放在中间的信息利用得明显变差。 | 中级 | 有出处 |
| [**忠实度（Faithfulness）**](https://geoxuexi.cn/glossary/faithfulness/) | Faithfulness、忠实性、事实一致性 | 忠实度是衡量 AI 回答里的每一句说法能不能从它拿到的资料中推出来的指标。 | 高级 | 有出处 |
| [**重排**](https://geoxuexi.cn/glossary/rerank/) | Rerank、重排序、二次排序 | 重排是 AI 搜到一批网页后，按与问题的相关程度重新排序、只留下前几名的步骤。 | 中级 | 有出处 |
| [**追问**](https://geoxuexi.cn/glossary/follow-up-question/) | Follow-up Question、追问建议、推荐追问 | 追问是 AI 在回答末尾给出的后续问题建议，或用户在同一个对话里接着问的下一个问题。 | 入门 | 行业俗称 |
| [**自洽性**](https://geoxuexi.cn/glossary/self-consistency/) | Self-Consistency、自一致性、自我一致性 | 自洽性是让模型对同一个问题独立回答多次，再看这些回答是否一致的方法。 | 高级 | 有出处 |
| [**自然语言推理（文本蕴含）**](https://geoxuexi.cn/glossary/natural-language-inference/) | Natural Language Inference、NLI、文本蕴含 | 自然语言推理是给模型两句话，让它判断前一句能否推出后一句，结果分为蕴含、矛盾、中立三类，也叫文本蕴含识别。 | 高级 | 有出处 |
| [**AI 概览与 AI 模式**](https://geoxuexi.cn/glossary/ai-overviews/) | AI Overviews & AI Mode、AI Overviews、AI Mode | AI 概览（AI Overviews）是 Google 在搜索结果页顶部给出的一段 AI 生成的回答，附带来源链接；AI 模式（AI Mode）是 Google 搜索里一个单独的对话式入口。 | 入门 | 有出处 |
| [**AI 幻觉**](https://geoxuexi.cn/glossary/ai-hallucination/) | Hallucination、大模型幻觉、AI 编造 | AI 幻觉指大模型生成了看似合理、实际没有依据或与事实不符的内容。 | 入门 | 有出处 |
| [**AI 回答里的广告**](https://geoxuexi.cn/glossary/ai-answer-ads/) | AI 广告、AI 搜索广告 | AI 回答里的广告，是 AI 产品在回答旁边或下方展示的、由广告主付费的推广内容，有明确的“广告”或“赞助”标识，和 AI 自己组织的回答分开。 | 入门 | 有出处 |
| [**GraphRAG**](https://geoxuexi.cn/glossary/graphrag/) | GraphRAG、Graph RAG | GraphRAG 是检索增强生成的一种做法：先让大模型把整批资料里的实体和关系抽出来连成一张图，并给关系紧密的每组实体预先写好摘要，回答问题时用这些摘要来汇总作答。 | 高级 | 有出处 |
| [**Grounding**](https://geoxuexi.cn/glossary/grounding/) | 接地、依据 | Grounding 指让大模型的回答以检索到的资料为依据，并能标出来源。 | 中级 | 有出处 |
| [**HyDE（假设文档嵌入）**](https://geoxuexi.cn/glossary/hyde/) | Hypothetical Document Embeddings、HyDE、假设文档嵌入 | HyDE 是一种检索技巧：收到问题后，先让大模型写一段看起来像答案的文字，再把这段文字转成向量，去找和它相近的真实文档。 | 高级 | 有出处 |
| [**RAG**](https://geoxuexi.cn/glossary/rag/) | Retrieval-Augmented Generation、检索增强生成 | RAG（检索增强生成）是先检索资料、再让大模型据此生成回答的技术。 | 入门 | 有出处 |
| [**Self-RAG（自适应检索）**](https://geoxuexi.cn/glossary/self-rag/) | Self-RAG、自适应检索 | Self-RAG 是一种检索增强生成的方法：由模型自己判断一个问题要不要去检索、检索回来的段落有没有用、写出的内容有没有依据。 | 高级 | 有出处 |
| [**Top-K（取前 K 条）**](https://geoxuexi.cn/glossary/top-k/) | Top-K、Top-K、top-k | Top-K 指检索系统按相关度排序后，只取排在最前面的 K 条结果交给下一步，其余的丢掉。 | 中级 | 有出处 |

## 网站技术

| 词条 | 英文 / 别名 | 一句话定义 | 级别 | 出处 |
|---|---|---|---|---|
| [**防火墙与反爬**](https://geoxuexi.cn/glossary/waf-anti-bot/) | WAF and anti-bot protection、WAF、Web 应用防火墙 | 网站防火墙（WAF）和反爬功能是架在网站前面的一层安全防护，会按来访者的身份、频率和行为拦截可疑请求。 | 入门 | 有出处 |
| [**服务端渲染与 JS 渲染**](https://geoxuexi.cn/glossary/ssr-js-rendering/) | Server-side rendering vs. client-side (JavaScript) rendering、SSR、CSR | 服务端渲染是服务器把带正文的完整网页直接发给访问者；JS 渲染（客户端渲染）是先发一个空壳，再由浏览器运行 JavaScript 把正文拼出来。 | 中级 | 有出处 |
| [**服务器日志**](https://geoxuexi.cn/glossary/server-log/) | Server Log、访问日志、网站日志 | 服务器日志是网站服务器自动记下的访问记录，每一次请求一行，写着时间、来访的 IP、访问的网址、返回的状态码和来访者自报的身份（UA）。 | 中级 | 有出处 |
| [**付费墙与登录墙**](https://geoxuexi.cn/glossary/paywall/) | Paywall、付费墙、登录墙 | 付费墙是付费后才能看全文的限制，登录墙是注册登录后才能看的限制。 | 入门 | 有出处 |
| [**结构化数据**](https://geoxuexi.cn/glossary/structured-data/) | Structured Data、Schema、Schema 标记 | 结构化数据是放在网页代码里、用统一格式告诉机器“这一页是什么”的一段说明，词汇表来自 schema.org，Google 推荐用 JSON-LD 格式。 | 入门 | 有出处 |
| [**内链**](https://geoxuexi.cn/glossary/internal-link/) | Internal Link、内部链接、站内链接 | 内链是同一个网站内部，从一个页面指向另一个页面的链接。 | 入门 | 有出处 |
| [**爬虫身份验证**](https://geoxuexi.cn/glossary/crawler-verification/) | Crawler Verification、爬虫验证、爬虫身份验证 | 爬虫身份验证是核实一个自称某家公司爬虫的访问，是不是真的由那家公司发出。 | 中级 | 有出处 |
| [**语义化 HTML**](https://geoxuexi.cn/glossary/semantic-html/) | Semantic HTML、语义化标签、HTML 语义化 | 语义化 HTML 指用含义明确的标签来组织网页：用 main 标出页面的主要内容，用 article 标出一篇独立的文章，用 nav 标出导航，少用没有含义的 div。 | 中级 | 有出处 |
| [**正文提取**](https://geoxuexi.cn/glossary/content-extraction/) | Main Content Extraction、正文抽取、主体内容提取 | 正文提取是程序读网页时的一步处理：从整页 HTML 里找出主要内容，去掉导航、页头、页脚、广告这些每页都重复的部分，得到一份干净的文字。 | 中级 | 有出处 |
| [**主动推送与 IndexNow**](https://geoxuexi.cn/glossary/indexnow/) | URL Submission & IndexNow、主动推送、主动提交 | 主动推送是网站在新增或修改页面后，主动把网址提交给搜索引擎，不必等爬虫自己发现。 | 中级 | 有出处 |
| [**抓取与收录**](https://geoxuexi.cn/glossary/crawl-and-index/) | Crawling & Indexing、爬取、索引 | 抓取是搜索引擎的爬虫下载你的网页，收录是它分析网页后存进索引库。 | 入门 | 有出处 |
| [**AI 爬虫与 UA**](https://geoxuexi.cn/glossary/ai-crawler/) | AI Crawler / User-Agent、爬虫、蜘蛛 | AI 爬虫是 AI 公司和搜索引擎用来自动抓取网页的程序，UA（User-Agent）是它访问时报上的名字，比如字节跳动的 Bytespider、百度的 Baiduspider。 | 入门 | 有出处 |
| [**AI 使用偏好信号（Content Signals）**](https://geoxuexi.cn/glossary/content-signals/) | Content Signals、Content Signals、Content-Signal | AI 使用偏好信号是网站写给爬虫的声明，说明内容被抓取之后可以用于哪些用途，通常分三类：建搜索索引、作为 AI 回答的输入、训练模型。 | 中级 | 有出处 |
| [**canonical（规范网址）**](https://geoxuexi.cn/glossary/canonical/) | Canonical URL、规范网址、规范链接 | canonical 是网页头部的一个标记，用来告诉搜索引擎：内容相同或高度相似的几个网址里，哪一个是你希望被收录的正本。 | 中级 | 有出处 |
| [**HTTP 状态码**](https://geoxuexi.cn/glossary/http-status-code/) | HTTP Status Code、状态码、HTTP 响应码 | HTTP 状态码是服务器回应每一次访问时给出的三位数字，说明这次请求的结果：2 开头是成功，3 开头是转到别处，4 开头是请求方的问题，5 开头是服务器的问题。 | 入门 | 有出处 |
| [**ICP 备案**](https://geoxuexi.cn/glossary/icp-filing/) | 网站备案、域名备案 | ICP 备案是非经营性网站依照《互联网信息服务管理办法》向电信主管部门办理的备案手续，网站首页底部的“某 ICP 备某号”就是备案编号。 | 入门 | 有出处 |
| [**llms.txt**](https://geoxuexi.cn/glossary/llms-txt/) | — | llms.txt 是 2024 年 9 月由 Jeremy Howard 提出的提案：在网站根目录放一份给大模型看的 Markdown 导读。 | 入门 | 有出处 |
| [**Markdown for Agents**](https://geoxuexi.cn/glossary/markdown-for-agents/) | 给智能体的 Markdown、Markdown 内容协商 | Markdown for Agents 是 Cloudflare 在 2026 年 2 月推出的功能：AI 智能体请求网页时在请求头里声明想要 Markdown，服务器就把 HTML 实时转成 Markdown 返回，去掉导航、脚本和样式。 | 中级 | 有出处 |
| [**noindex 与 nosnippet**](https://geoxuexi.cn/glossary/noindex-nosnippet/) | noindex / nosnippet、noindex、nosnippet | noindex 和 nosnippet 是写在网页里的两条机器指令。 | 中级 | 有出处 |
| [**robots.txt**](https://geoxuexi.cn/glossary/robots-txt/) | 爬虫协议、机器人协议 | robots.txt 是放在网站根目录的一个文本文件，按爬虫的名字写明哪些网址可以抓、哪些不可以。 | 入门 | 有出处 |
| [**sitemap**](https://geoxuexi.cn/glossary/sitemap/) | Sitemap、网站地图、站点地图 | sitemap（网站地图）是一个列出网站全部重要网址的文件，通常是 sitemap.xml，用来帮搜索引擎发现页面。 | 入门 | 有出处 |
| [**WebMCP**](https://geoxuexi.cn/glossary/webmcp/) | Web MCP、Web Model Context Protocol | WebMCP 是一项还在草案阶段的浏览器接口提案，让网页用 JavaScript 把自己的功能登记成“工具”，供 AI 智能体直接调用，不用再模拟人去点按钮、填表单。 | 高级 | 有出处 |

## 内容与渠道

| 词条 | 英文 / 别名 | 一句话定义 | 级别 | 出处 |
|---|---|---|---|---|
| [**“关于我们”页**](https://geoxuexi.cn/glossary/about-page/) | About Us Page、关于我们、公司简介页 | “关于我们”页是官网上介绍“你是谁”的页面，写明名称、成立时间、地址、业务、资质和联系方式。 | 入门 | 行业俗称 |
| [**白皮书与行业报告**](https://geoxuexi.cn/glossary/whitepaper-report/) | White Paper and Industry Report、白皮书、行业报告 | 白皮书和行业报告，是企业、机构或媒体就一个行业或一个问题发布的成篇研究材料，通常带着调查数据和结论。 | 中级 | 行业俗称 |
| [**百科词条**](https://geoxuexi.cn/glossary/encyclopedia-entry/) | 百度百科、抖音百科 | 百科词条是百度百科、抖音百科这类网络百科上介绍一个人、一家公司或一个概念的页面，由用户编辑、平台审核。 | 入门 | 行业俗称 |
| [**帮助中心与产品文档**](https://geoxuexi.cn/glossary/help-center/) | Help Center & Product Documentation、帮助中心、产品文档 | 帮助中心和产品文档是官网上回答“支不支持”“怎么设置”这类具体问题的页面，包括帮助文档、使用手册和开发者文档。 | 中级 | 行业俗称 |
| [**榜单文章**](https://geoxuexi.cn/glossary/listicle-article/) | Listicle、榜单文、排行榜文章 | 榜单文章是把同一品类的若干品牌或产品排成名单、逐个点评的文章，常见标题是“某某推荐榜”“十大品牌”。 | 入门 | 行业俗称 |
| [**标注出处**](https://geoxuexi.cn/glossary/cite-your-sources/) | Cite Sources、标明出处、注明来源 | 标注出处是指在你自己的文章里，给数字、结论和引用的话写明它来自哪里：哪篇论文、哪份文件、哪一次测量。 | 入门 | 有出处 |
| [**测评文章**](https://geoxuexi.cn/glossary/review-article/) | Review Article、测评、评测文章 | 测评文章是作者亲自试用商品或服务之后，把过程、数据和感受写出来供别人参考的内容，也叫评测。 | 入门 | 行业俗称 |
| [**出海 GEO**](https://geoxuexi.cn/glossary/overseas-geo/) | GEO for Overseas Markets、GEO 出海、海外 GEO | 出海 GEO 是指面向海外市场做的 GEO：让 ChatGPT、Gemini、Perplexity、Google 的 AI 概览这些海外用户常用的 AI，在回答里提到或引用你的品牌和内容。 | 中级 | 行业俗称 |
| [**答案前置**](https://geoxuexi.cn/glossary/answer-first/) | 结论先行、先给答案 | 答案前置是一种写法：文章和每个小节的开头，先用一两句话直接回答问题，再展开理由和细节。 | 入门 | 行业俗称 |
| [**导购站**](https://geoxuexi.cn/glossary/shopping-guide-site/) | Shopping Guide Site、导购网站、导购平台 | 导购站是以推荐商品或服务为主要内容，靠成交佣金、广告费或商家入驻费赚钱的网站，内容多是榜单、测评、选购指南和优惠信息。 | 中级 | 行业俗称 |
| [**地图标注与商户信息**](https://geoxuexi.cn/glossary/map-listing/) | Map Listing、地图标注、商户认领 | 地图标注是门店在高德、百度、腾讯等地图上的一条记录，商户信息是这条记录里的名称、地址、电话、营业时间、类别和照片。 | 入门 | 行业俗称 |
| [**第三方背书**](https://geoxuexi.cn/glossary/third-party-endorsement/) | Third-Party Endorsement、背书、信任背书 | 第三方背书是指由你之外的人或机构为你作证：媒体报道、行业奖项、检测报告、用户评价、专家推荐。 | 入门 | 行业俗称 |
| [**点评平台**](https://geoxuexi.cn/glossary/review-platform/) | 点评网站、点评类平台 | 点评平台是让顾客给商家打分、写评价，并展示商家地址、营业时间、价格等资料的网站和 App，比如大众点评、美团。 | 入门 | 行业俗称 |
| [**定义句**](https://geoxuexi.cn/glossary/definition-sentence/) | Definition Sentence、一句话定义、定义性开头 | 定义句是用一句完整的话说清“某个东西是什么”的句子，句式通常是“X 是……的……”，单独拿出来也读得懂。 | 入门 | 行业俗称 |
| [**短视频与字幕**](https://geoxuexi.cn/glossary/short-video-subtitles/) | Short Video and Subtitles、短视频、字幕 | 短视频与字幕在 GEO 里指的是一个问题：发在抖音、视频号、B 站上的视频，以及视频里的口播和字幕，AI 能不能读到、会不会引用。 | 入门 | 行业俗称 |
| [**对比页与替代页**](https://geoxuexi.cn/glossary/comparison-page/) | Comparison Page、对比页、替代页 | 对比页是把自家产品和某个竞品逐项比较的网页，替代页是回答“某产品有什么替代品”的网页。 | 中级 | 行业俗称 |
| [**多源交叉印证**](https://geoxuexi.cn/glossary/cross-validation/) | Cross-source Corroboration、交叉印证、交叉验证 | 多源交叉印证是指关于你的同一个事实，在几个彼此独立的来源上都查得到，而且说法一致。 | 入门 | 行业俗称 |
| [**发稿平台**](https://geoxuexi.cn/glossary/publishing-platform/) | 软文平台、软文发布平台 | 发稿平台是代客户把稿件发布到新闻网站、门户频道和自媒体号上的中介服务，通常按篇收费，也叫软文发布平台。 | 入门 | 行业俗称 |
| [**高权重平台**](https://geoxuexi.cn/glossary/high-authority-platform/) | 高权重平台、高权重站点 | 高权重平台是 GEO 行业对“内容更容易被 AI 引用的网站”的俗称，没有权威定义，各家 AI 也没有公布过这样的名单。 | 入门 | 行业俗称 |
| [**工商信息平台**](https://geoxuexi.cn/glossary/business-info-platform/) | Business Registration Information Platform、企业信息查询平台、企业信用信息公示系统 | 工商信息平台是能查到企业登记和公示信息的网站，包括官方的国家企业信用信息公示系统，和在公开数据上做聚合的商业查询平台。 | 入门 | 行业俗称 |
| [**公众号文章**](https://geoxuexi.cn/glossary/wechat-official-account/) | 微信公众号、公众号 | 公众号文章是发布在微信公众平台上的图文内容，主要在微信内部分发。 | 入门 | 有出处 |
| [**官网**](https://geoxuexi.cn/glossary/official-site/) | Official Website、官方网站、企业官网 | 官网是企业自己拥有域名、自己决定内容的网站。 | 入门 | 行业俗称 |
| [**价格页**](https://geoxuexi.cn/glossary/price-page/) | Pricing Page、定价页、定价页面 | 价格页是官网上用文字写明价格、收费项目和套餐的页面。 | 入门 | 行业俗称 |
| [**开发者社区**](https://geoxuexi.cn/glossary/developer-community/) | 技术社区、阿里云开发者社区 | 开发者社区是面向程序员的技术内容平台，注册用户可以自己发文章，如阿里云开发者社区、腾讯云开发者社区、CSDN。 | 入门 | 行业俗称 |
| [**可引用性**](https://geoxuexi.cn/glossary/citability/) | Citability、可摘录性、可引用 | 可引用性指一段内容有多容易被 AI 原样摘出来、放进回答并标注出处。 | 入门 | 行业俗称 |
| [**客户案例**](https://geoxuexi.cn/glossary/case-study/) | Case Study、案例页、成功案例 | 客户案例是一个页面或一篇文章，写清一位真实客户是谁、遇到什么问题、你怎么做、结果是多少。 | 入门 | 行业俗称 |
| [**流量承接**](https://geoxuexi.cn/glossary/lead-handoff/) | Lead Handoff、承接、承接页 | 流量承接是指用户从 AI 的回答里知道你之后，你用什么页面、什么渠道把他接住：他搜你的名字能不能找到你，找到以后能不能确认信息、联系上你。 | 入门 | 行业俗称 |
| [**落地页**](https://geoxuexi.cn/glossary/landing-page/) | Landing Page、落地页、着陆页 | 落地页是用户点击一条广告、一个搜索结果或 AI 回答里的一条引用之后，到达的第一个网页。 | 入门 | 有出处 |
| [**内容盘点**](https://geoxuexi.cn/glossary/content-audit/) | Content Audit、内容审计、内容清点 | 内容盘点是把自己已经发布的全部内容列成一张清单，逐条标出它回答什么问题、写于何时、事实还对不对，再决定保留、更新、合并还是删除。 | 中级 | 行业俗称 |
| [**内容新鲜度**](https://geoxuexi.cn/glossary/content-freshness/) | Content Freshness、新鲜度、内容时效 | 内容新鲜度指一篇内容离现在有多近、里面的信息是否还成立。 | 入门 | 行业俗称 |
| [**品牌共现**](https://geoxuexi.cn/glossary/brand-co-occurrence/) | Brand Co-occurrence、共现、共同提及 | 品牌共现是指你的品牌名和别的品牌、品类词、场景词出现在同一篇内容或同一个 AI 回答里。 | 中级 | 行业俗称 |
| [**品牌事实表**](https://geoxuexi.cn/glossary/brand-fact-sheet/) | 事实表、产品事实表 | 品牌事实表是一页公开的网页，用文字写明关于品牌或产品的基本事实：标准名称和别名、一句话定义、适合谁、版本和价格、地址电话等，并标明更新日期。 | 中级 | 无统一口径 |
| [**评论区**](https://geoxuexi.cn/glossary/comment-section/) | Comment Section、评论、留言区 | 评论区是文章、笔记、视频下面读者留言的地方。 | 入门 | 行业俗称 |
| [**软文与发稿**](https://geoxuexi.cn/glossary/paid-placement/) | 软文、发稿 | 软文是写得像普通文章的推广稿，发稿是付费把稿件发布到媒体网站和内容平台上。 | 入门 | 行业俗称 |
| [**商品详情页**](https://geoxuexi.cn/glossary/product-detail-page/) | Product Detail Page、商品详情页、商品页 | 商品详情页是电商平台或品牌官网上介绍单个商品的页面，包含标题、主图、价格、属性参数、图文详情和评价。 | 中级 | 有出处 |
| [**事实密度与信息密度**](https://geoxuexi.cn/glossary/fact-density/) | Fact Density、事实密度、信息密度 | 事实密度是指一段内容里可以核对的具体事实（数字、名称、日期、条件）占多少；信息密度的说法更宽，指同样的篇幅里读者能得到多少新东西。 | 中级 | 行业俗称 |
| [**术语表页**](https://geoxuexi.cn/glossary/glossary-page/) | Glossary Page、术语表、术语表页 | 术语表页是网站上集中解释专业名词的页面，通常一个词一页，再配一个总目录。 | 中级 | 有出处 |
| [**数字公关（Digital PR）**](https://geoxuexi.cn/glossary/digital-pr/) | Digital PR、数字公关、Digital PR | 数字公关是指拿出有报道价值的材料，比如一份数据、一项调查或一个专业观点，让媒体、行业网站和博主主动报道或提到你。 | 中级 | 行业俗称 |
| [**说法纠错**](https://geoxuexi.cn/glossary/brand-correction/) | 纠错、品牌说法纠错 | 说法纠错是发现 AI 把品牌的事实说错之后，顺着回答的引用找到出错的网页并改正，让 AI 以后读到正确信息的工作。 | 入门 | 无统一口径 |
| [**投诉平台**](https://geoxuexi.cn/glossary/complaint-platform/) | Consumer Complaint Platform、消费投诉平台、第三方投诉平台 | 投诉平台是让消费者公开提交对商家的投诉、并展示商家回复和处理结果的网站，比如政府办的全国 12315 平台和企业办的黑猫投诉。 | 中级 | 行业俗称 |
| [**推荐理由与差异化卖点**](https://geoxuexi.cn/glossary/recommendation-reason/) | Recommendation Reason、推荐理由、推荐语 | 推荐理由是 AI 在回答里推荐一个品牌、一家店或一件商品时，紧跟在名字后面说明“为什么是它”的那一两句话。 | 入门 | 行业俗称 |
| [**外链与品牌提及**](https://geoxuexi.cn/glossary/backlink-brand-mention/) | Backlinks & Brand Mentions、外链、反向链接 | 外链是别的网站上指向你网站的链接，品牌提及是别的网页在文字里写到你的名字，不一定带链接。 | 入门 | 有出处 |
| [**网站权重**](https://geoxuexi.cn/glossary/site-authority/) | Site Authority、权重、百度权重 | 网站权重是行业里对一个网站在搜索引擎眼中综合分量的俗称，没有权威定义。 | 入门 | 行业俗称 |
| [**微信搜一搜与视频号**](https://geoxuexi.cn/glossary/wechat-search/) | WeChat Search and Channels、搜一搜、微信搜索 | 微信搜一搜是微信 App 里的搜索功能，搜的主要是公众号文章、视频号、小程序等微信内的内容；视频号是微信里的短视频和直播平台。 | 中级 | 行业俗称 |
| [**问答平台**](https://geoxuexi.cn/glossary/qa-platform/) | 问答社区、问答网站 | 问答平台是用户提问、其他用户回答的网站，比如知乎、百度知道。 | 入门 | 行业俗称 |
| [**问大家（买家问答）**](https://geoxuexi.cn/glossary/buyer-qa/) | 问大家、买家问答 | “问大家”是淘宝商品页上的买家问答区：想买的人提问，平台把问题推给一部分买过的人来回答。 | 中级 | 行业俗称 |
| [**小红书笔记**](https://geoxuexi.cn/glossary/xiaohongshu-note/) | 小红书、种草笔记 | 小红书笔记是用户和商家在小红书发布的图文或视频内容，以真实体验和种草为主。 | 入门 | 有出处 |
| [**新闻源**](https://geoxuexi.cn/glossary/news-source/) | News Source、百度新闻源、新闻源收录 | 新闻源原指被百度新闻收入独立数据库的媒体网站，上面的文章会进入百度新闻搜索。 | 入门 | 行业俗称 |
| [**信息一致性**](https://geoxuexi.cn/glossary/information-consistency/) | Information Consistency、信息一致、全网信息一致 | 信息一致性是指品牌的名称、地址、电话、营业时间、价格等基本事实，在官网、地图、点评平台、百科和各个账号上写得一样。 | 入门 | 行业俗称 |
| [**信息增益**](https://geoxuexi.cn/glossary/information-gain/) | Information Gain、信息增量、增量信息 | 信息增益是指一个页面相对于同一话题下已有的内容，多提供了多少新信息。 | 中级 | 行业俗称 |
| [**行业媒体与垂直媒体**](https://geoxuexi.cn/glossary/vertical-media/) | Trade and Vertical Media、行业媒体、垂直媒体 | 行业媒体和垂直媒体，是只报道某一个行业或某一类人群的媒体和网站，比如只写宠物行业、只写企业软件、只写教育培训的。 | 入门 | 行业俗称 |
| [**选购指南**](https://geoxuexi.cn/glossary/buying-guide/) | Buying Guide、选购攻略、购买指南 | 选购指南是教读者怎么挑选某一类商品或服务的文章，先讲要看哪几点，再讲什么情况选什么。 | 入门 | 行业俗称 |
| [**一手数据**](https://geoxuexi.cn/glossary/first-party-data/) | 原创数据、独家数据 | 一手数据是你自己测量、记录或调查得到的数据，别处查不到，别人要用只能引用你。 | 入门 | 行业俗称 |
| [**用户生成内容（UGC）**](https://geoxuexi.cn/glossary/ugc/) | User-Generated Content、用户生成内容、用户原创内容 | UGC 是用户生成内容的缩写，指普通用户而非专业机构创作并公开发布的内容，如问答、帖子、评价、笔记。 | 入门 | 有出处 |
| [**站内 AI 助手**](https://geoxuexi.cn/glossary/in-app-ai-assistant/) | In-app AI Assistant、站内 AI、平台内 AI | 站内 AI 助手是内容、社交、电商平台放在自己 App 里的 AI 问答或 AI 搜索功能，回答时主要读本平台的内容，比如小红书的点点、微信搜一搜里的 AI 搜索。 | 入门 | 行业俗称 |
| [**长尾问题**](https://geoxuexi.cn/glossary/long-tail-question/) | Long-tail Question、长尾词、长尾关键词 | 长尾问题是单个来看问的人很少、内容却很具体的问题，比如“滨江晚上十点后还接诊的宠物医院”。 | 入门 | 行业俗称 |
| [**支柱页与主题集群**](https://geoxuexi.cn/glossary/topic-cluster/) | Topic Cluster、主题集群、支柱页 | 主题集群是一种组织内容的方式：围绕一个主题写一个总览性的支柱页，再写多篇各讲一个细分问题的集群页，页面之间用内链互相连接。 | 中级 | 行业俗称 |
| [**主题权威**](https://geoxuexi.cn/glossary/topical-authority/) | Topical Authority、话题权威、主题权威性 | 主题权威是说一个网站在某个特定话题上内容全面、可信，因而在这个话题的搜索结果和 AI 回答里反复被选作来源。 | 中级 | 行业俗称 |
| [**自媒体号**](https://geoxuexi.cn/glossary/self-media-account/) | 自媒体账号、搜狐号 | 自媒体号是个人或机构在内容平台上开设、自己发布内容的账号，如搜狐号、百家号、头条号、网易号。 | 入门 | 行业俗称 |
| [**作者署名**](https://geoxuexi.cn/glossary/author-byline/) | Byline、署名、作者信息 | 作者署名是在文章显眼的位置写明作者是谁，并说明其身份和专业背景。 | 入门 | 有出处 |
| [**E-E-A-T**](https://geoxuexi.cn/glossary/e-e-a-t/) | Experience, Expertise, Authoritativeness, Trustworthiness、EEAT、E-A-T | E-E-A-T 是经验、专业、权威、可信四个英文词的缩写，是 Google 用来描述优质内容特征的框架。 | 入门 | 有出处 |
| [**FAQ 页**](https://geoxuexi.cn/glossary/faq-page/) | FAQ Page、FAQ、常见问题 | FAQ 页是把客户常问的问题和答案一条条列出来的页面或页面区块，可以用 schema.org 的 FAQPage 类型做结构化标记。 | 入门 | 有出处 |
| [**KOL、KOC 与素人内容**](https://geoxuexi.cn/glossary/kol-koc-content/) | KOL / KOC、KOL、KOC | KOL、KOC 和素人内容，是营销行业按发布者的影响力给种草内容分的三类：KOL 是粉丝多、有专业形象的达人，KOC 是粉丝不多但常分享消费体验的用户，素人是普通用户。 | 入门 | 行业俗称 |

## 指标与测量

| 词条 | 英文 / 别名 | 一句话定义 | 级别 | 出处 |
|---|---|---|---|---|
| [**百度 AI 流量分析**](https://geoxuexi.cn/glossary/ai-traffic-analytics/) | AI 流量分析、AI 引用量 | AI 流量分析是百度搜索资源平台在 2026 年 9 月新增的一项功能，向站长展示网站页面在百度搜索的 AI 回答里被引用、曝光和点击的次数。 | 中级 | 有出处 |
| [**北极星指标**](https://geoxuexi.cn/glossary/north-star-metric/) | North Star Metric、北极星、主指标 | 北极星指标是一个团队选出来、用来判断整件事做得好不好的唯一主指标，其他数字都为它服务。 | 入门 | 无统一口径 |
| [**被引用页面与域名数**](https://geoxuexi.cn/glossary/cited-pages/) | 被引用页面数、被引用域名数 | 被引用页面数是一批回答的引用里出现过的、写你或属于你的不同网页的数量，被引用域名数是这些网页所在的不同网站的数量。 | 中级 | 无统一口径 |
| [**标注一致性（Kappa）**](https://geoxuexi.cn/glossary/inter-annotator-agreement/) | Inter-Annotator Agreement、标注者一致性、评分者一致性 | 标注一致性衡量几个人按同一套规则给同一批材料做判断时，结论相同的程度。 | 中级 | 有出处 |
| [**采纳权重与引用吸收度**](https://geoxuexi.cn/glossary/adoption-weight/) | 采纳权重、引用吸收度 | 采纳权重和引用吸收度都是行业里的说法，指 AI 的回答里有多少内容实际出自你的网页，没有权威定义。 | 高级 | 行业俗称 |
| [**点击率（CTR）**](https://geoxuexi.cn/glossary/ctr/) | Click-Through Rate、点击率、CTR | 点击率是点击次数除以展示次数，说明看到你的链接的人里有多少点了进来。 | 入门 | 有出处 |
| [**对照组**](https://geoxuexi.cn/glossary/control-group/) | Control Group、对照、对照实验 | 对照组是一组你没有动过的测量对象，用来和你做了改动的那一组比较，分辨变化来自你的工作还是来自别的原因。 | 中级 | 无统一口径 |
| [**多轮测试与回答波动**](https://geoxuexi.cn/glossary/multi-round-testing/) | Multi-round Testing、多轮测试、回答波动 | 回答波动指同一个问题、同一个 AI、同样的设置，隔一段时间再问，回答和引用的网页都会变。 | 入门 | 无统一口径 |
| [**复测**](https://geoxuexi.cn/glossary/retest/) | 重测、再测 | 复测是隔一段时间，用和基线完全相同的问题、AI、设置和轮数，把 AI 的回答再测一遍，用来比较前后变化。 | 入门 | 无统一口径 |
| [**改写实验**](https://geoxuexi.cn/glossary/rewrite-experiment/) | Rewrite Experiment、改写测试、改写对比 | 改写实验是在改写一个页面的前后，用同一组问题、同样的 AI 和轮数各测一遍，再对照没动过的问题，判断这次改写有没有用。 | 中级 | 无统一口径 |
| [**个性化结果**](https://geoxuexi.cn/glossary/personalized-results/) | Personalized Results、个性化、个性化推荐 | 个性化结果是 AI 根据提问者的账号、位置、历史对话或绑定的其他平台账号，给不同的人返回不同的搜索结果和推荐。 | 中级 | 有出处 |
| [**归因**](https://geoxuexi.cn/glossary/attribution/) | Attribution、效果归因、来源归因 | 归因是判断一个客户、一笔订单是由哪个渠道带来的。 | 中级 | 无统一口径 |
| [**获客成本**](https://geoxuexi.cn/glossary/customer-acquisition-cost/) | Customer Acquisition Cost、CAC、客户获取成本 | 获客成本是得到一个新客户平均要花的钱，算法是一段时间里的营销和销售花费除以同期新增的客户数，英文缩写 CAC。 | 入门 | 行业俗称 |
| [**基线**](https://geoxuexi.cn/glossary/baseline/) | Baseline、基准线、基准测试 | 基线是开始优化之前，用固定的问题、固定的 AI、固定的轮数测出来的一组数字，之后每次复测都和它比。 | 入门 | 无统一口径 |
| [**见效周期**](https://geoxuexi.cn/glossary/time-to-effect/) | Time to Effect、多久见效、见效时间 | 见效周期是从做完一项 GEO 工作，到在 AI 的回答里稳定地看到对应变化所隔的时间。 | 入门 | 无统一口径 |
| [**竞品对比**](https://geoxuexi.cn/glossary/competitor-comparison/) | Competitor Comparison、竞品分析、同行对比 | 竞品对比是在 GEO 测量里，用同一份问题清单同时记录你和选定同行的表现，并专门测“A 和 B 哪个好”这类对比问题。 | 中级 | 无统一口径 |
| [**竞争缺口**](https://geoxuexi.cn/glossary/competitive-gap/) | Competitive Gap、竞争缺口、竞品缺口 | 竞争缺口是 GEO 行业里的说法，指同行出现在 AI 的回答或引用里、而你没有出现的那些问题和来源。 | 中级 | 行业俗称 |
| [**可见度**](https://geoxuexi.cn/glossary/visibility/) | Visibility、AI 可见度、AI 可见性 | 可见度指品牌或网页在 AI 回答里出现的程度，是 GEO 效果的总称。 | 入门 | 有出处 |
| [**来源不明流量与 UTM**](https://geoxuexi.cn/glossary/dark-traffic-utm/) | Dark Traffic & UTM、暗流量、直接访问 | 来源不明流量是统计工具认不出从哪里来的访问，通常被记成“直接访问”，行业里俗称暗流量。 | 中级 | 有出处 |
| [**来源类型**](https://geoxuexi.cn/glossary/source-type/) | 信源类型、来源分类 | 来源类型是把 AI 回答引用的网页按网站性质分类，比如自己的网站、内容平台、技术社区、垂直网站、媒体新闻、百科和官方，再按 AI 分别统计各类的占比。 | 入门 | 无统一口径 |
| [**来源重合度**](https://geoxuexi.cn/glossary/source-overlap/) | Source Overlap、两轮重合度、引用重合度 | 来源重合度是同一个问题问两轮，AI 两次引用的网页里相同的那部分所占的比例。 | 中级 | 无统一口径 |
| [**联网率**](https://geoxuexi.cn/glossary/search-trigger-rate/) | 联网触发率、搜索触发率 | 联网率是一批回答里 AI 触发了联网搜索的比例。 | 中级 | 无统一口径 |
| [**零点击**](https://geoxuexi.cn/glossary/zero-click/) | Zero-click、零点击搜索、Zero-click Search | 零点击是用户搜索或提问之后，没有点开任何结果链接就结束了。 | 入门 | 有出处 |
| [**模型更新波动**](https://geoxuexi.cn/glossary/model-update-drift/) | 模型更新、模型迭代波动 | 模型更新波动是行业里的说法，指 AI 产品更换模型或调整联网、引用的规则之后，同一批问题的回答和引用整体发生变化，品牌的指标随之起落，而品牌自己什么都没有改。 | 中级 | 行业俗称 |
| [**目标问题**](https://geoxuexi.cn/glossary/target-question/) | 重点问题、优先问题 | 目标问题是从问题清单里挑出来、近期集中写内容去争取的那几个问题。 | 入门 | 无统一口径 |
| [**品牌词搜索量**](https://geoxuexi.cn/glossary/brand-search-volume/) | 品牌搜索量、品牌词搜索 | 品牌词搜索量是一段时间里人们在搜索引擎中搜索你的品牌名及其变体的次数。 | 入门 | 行业俗称 |
| [**品牌问题与非品牌问题**](https://geoxuexi.cn/glossary/branded-vs-unbranded/) | Branded vs. Unbranded Prompts、品牌问题、非品牌问题 | 品牌问题是问法里带着你的品牌名的问题，非品牌问题是不带品牌名、只说品类或需求的问题。 | 入门 | 无统一口径 |
| [**平均排名与 Top 3**](https://geoxuexi.cn/glossary/average-rank/) | Average Position / Top 3、平均排名、平均位置 | 平均排名是 AI 在推荐名单里把你排在第几位的平均值，Top 3 率是把你排进前三位的回答所占的比例。 | 中级 | 无统一口径 |
| [**平台覆盖率**](https://geoxuexi.cn/glossary/platform-coverage/) | AI 覆盖率、引擎覆盖率 | 平台覆盖率是在你测试的几个 AI 产品里，回答中至少出现过你一次的产品所占的比例。 | 入门 | 无统一口径 |
| [**情感倾向**](https://geoxuexi.cn/glossary/sentiment/) | Sentiment、情感分析、情感得分 | 情感倾向是 AI 提到你的回答里，对你的态度是正面、中性还是负面。 | 中级 | 无统一口径 |
| [**说法准确率**](https://geoxuexi.cn/glossary/accuracy-rate/) | 事实准确率、信息准确率 | 说法准确率是 AI 提到你的回答里，关于你的信息完全正确的比例。 | 入门 | 无统一口径 |
| [**提及份额与引用份额**](https://geoxuexi.cn/glossary/mention-share/) | Share of Voice、提及份额、引用份额 | 提及份额是你被提到的次数占你和同行被提到总次数的比例，引用份额是你的网站被引用的次数占同一范围内全部引用次数的比例。 | 中级 | 无统一口径 |
| [**提及率与引用率**](https://geoxuexi.cn/glossary/citation-rate/) | 品牌提及率、引用率 | 提及率 = AI 回答里提到你的比例；引用率 = AI 回答里引用了你网页的比例。 | 入门 | 无统一口径 |
| [**投入产出**](https://geoxuexi.cn/glossary/geo-roi/) | ROI、投资回报率 | GEO 的投入产出，是把做 GEO 花的人力和费用，和 AI 这个渠道多带来的客户毛利放在一起比。 | 入门 | 无统一口径 |
| [**推荐率与首推率**](https://geoxuexi.cn/glossary/recommendation-rate/) | 推荐率、首推率 | 推荐率是推荐类问题的回答里推荐了你的比例，首推率是把你排在第一位的比例。 | 入门 | 无统一口径 |
| [**未被引用的排查**](https://geoxuexi.cn/glossary/citation-troubleshooting/) | Citation Troubleshooting、没被引用怎么办、未被引用 | 未被引用的排查，是内容没有出现在 AI 的引用里时，按被收录、被搜到、被选中的顺序一层层查，找出卡在哪一层的做法。 | 中级 | 无统一口径 |
| [**问法**](https://geoxuexi.cn/glossary/question-variants/) | Question Variants、不同问法、问题措辞 | 问法是用户表达同一个需求时用的具体措辞，同一件事常有好几种问法。 | 入门 | 无统一口径 |
| [**问题覆盖率**](https://geoxuexi.cn/glossary/question-coverage/) | 问题覆盖度、问题覆盖 | 问题覆盖率是问题清单里至少有一次回答提到或引用了你的问题，占清单全部问题的比例。 | 入门 | 无统一口径 |
| [**问题清单**](https://geoxuexi.cn/glossary/question-list/) | Prompt Set、题库、提示词库 | 问题清单是一组固定的、贴近客户真实问法的问题，用来反复向 AI 提问并统计结果。 | 入门 | 行业俗称 |
| [**验收**](https://geoxuexi.cn/glossary/acceptance-criteria/) | 验收标准、效果验收 | GEO 验收是在约定的时间点，用开始前定好的问题清单和测量口径，检查服务商或员工交付的工作和结果。 | 入门 | 无统一口径 |
| [**样本量**](https://geoxuexi.cn/glossary/sample-size/) | Sample Size、样本数、回答数 | 样本量是一次测量里拿来计算的有效回答的条数，等于问题数乘以每题的轮数，再减去无效回答。 | 中级 | 无统一口径 |
| [**意图洞察**](https://geoxuexi.cn/glossary/intent-mining/) | 意图洞察、意图挖掘 | 意图洞察是 GEO 行业里的说法，指在写内容之前先调查清楚：客户带着什么需求、用什么样的话去问 AI，并整理成一份按决策阶段分类的问题清单。 | 中级 | 行业俗称 |
| [**引荐流量**](https://geoxuexi.cn/glossary/referral-traffic/) | Referral Traffic、推荐流量、外部链接流量 | 引荐流量是用户点击其他网站或应用里的非广告链接来到你网站的访问。 | 中级 | 有出处 |
| [**引用位置**](https://geoxuexi.cn/glossary/citation-position/) | Citation Position、引用位置、出现位置 | 引用位置是你的品牌或网页出现在 AI 回答里的先后位置。 | 中级 | 无统一口径 |
| [**有效回答**](https://geoxuexi.cn/glossary/valid-answer/) | Valid Answer、有效回答数、有效样本 | 有效回答是 AI 正常给出、可以用来统计的回答，是提及率、引用率、推荐率等指标的分母。 | 中级 | 无统一口径 |
| [**有效询盘**](https://geoxuexi.cn/glossary/qualified-lead/) | Qualified Lead、有效线索、有效咨询 | 有效询盘是能联系上、问的是你在卖的东西、又在你服务范围内的客户咨询。 | 中级 | 无统一口径 |
| [**原始回答**](https://geoxuexi.cn/glossary/raw-answer/) | 原始回答记录、回答原文 | 原始回答是 AI 在某一次提问中给出的完整回答原文，连同引用链接和提问条件一起保存下来的记录。 | 入门 | 无统一口径 |
| [**展现量**](https://geoxuexi.cn/glossary/impressions/) | Impressions、展现、展示次数 | 展现量是你的链接在搜索结果里出现、被用户看到或可能看到的次数。 | 入门 | 有出处 |
| [**转化率（CVR）**](https://geoxuexi.cn/glossary/cvr/) | Conversion Rate、转化率、CVR | 转化率是完成目标动作的次数除以访问或点击的次数，目标动作可以是下单、留电话、预约。 | 入门 | 有出处 |
| [**AI 体检**](https://geoxuexi.cn/glossary/geo-checkup/) | GEO 体检、AI 品牌体检 | AI 体检是用一组固定的问题去问几个 AI，把回答记下来，查清 AI 认不认识你、推荐时有没有你、说得对不对、引用了哪些来源。 | 入门 | 无统一口径 |
| [**AI 引用榜**](https://geoxuexi.cn/glossary/citation-board/) | 引用榜、AI 引用排行 | AI 引用榜是 GEO学习网每周公开的一份实测数据，用固定的 53 个问题各问两轮，统计豆包、DeepSeek、通义千问、腾讯混元引用最多的网页、网站和平台。 | 入门 | 无统一口径 |
| [**App 口径与接口口径**](https://geoxuexi.cn/glossary/app-vs-api/) | App 口径、接口口径 | App 口径是在 AI 的手机或网页应用里像普通用户一样提问得到的结果，接口口径是通过开发者接口（API）用程序提问得到的结果。 | 中级 | 无统一口径 |
| [**GEO 评分**](https://geoxuexi.cn/glossary/geo-score/) | GEO 得分、GEO 分数 | GEO 评分是工具或服务商给一个网页、一个网站或一个品牌打的综合分数，常见的是 0 到 100 分。 | 中级 | 行业俗称 |
| [**GEO 效果报告**](https://geoxuexi.cn/glossary/geo-report/) | GEO 报告、效果报告 | GEO 效果报告是定期汇总 AI 回答测量结果和当期工作的文件，通常按周或按月出。 | 入门 | 无统一口径 |

## 行业与黑话

| 词条 | 英文 / 别名 | 一句话定义 | 级别 | 出处 |
|---|---|---|---|---|
| [**“AI 排名”**](https://geoxuexi.cn/glossary/ai-ranking/) | AI 排名、AI 搜索排名 | “AI 排名”是把品牌在 AI 推荐名单里出现的先后位置叫作排名的行业俗称，没有权威定义。 | 入门 | 行业俗称 |
| [**“AI 收录”**](https://geoxuexi.cn/glossary/ai-indexing/) | AI 收录、豆包收录 | “AI 收录”是行业里的口头说法，指一个网页已经进入某个 AI 联网搜索时能搜到的范围。 | 入门 | 行业俗称 |
| [**按词收费**](https://geoxuexi.cn/glossary/keyword-package/) | 按词收费、按关键词收费 | 按词收费是 GEO 服务商按客户指定的关键词或问题的数量来报价的做法，行业俗称，没有权威定义。 | 入门 | 行业俗称 |
| [**包效果**](https://geoxuexi.cn/glossary/guaranteed-results/) | 包上榜、包推荐 | 包效果是 GEO 服务商承诺“不达到某个结果就退款或续做”的销售说法，常见的有包上榜、包推荐、包首位。 | 入门 | 行业俗称 |
| [**答案资产**](https://geoxuexi.cn/glossary/answer-asset/) | 答案资产、品牌答案资产 | 答案资产是 GEO 行业里的说法，指品牌手里那些能被 AI 直接拿去回答客户问题的内容，包括官网的服务页、案例页、常见问题页和第三方平台上的资料，并把它们当作一项需要盘点和维护的资产。 | 中级 | 行业俗称 |
| [**负面压制**](https://geoxuexi.cn/glossary/negative-suppression/) | 压负面、负面处理 | 负面压制是公关和 SEO 圈的行业俗称，指发布大量正面内容，把关于品牌的负面信息从搜索结果或 AI 的回答里挤出去。 | 中级 | 行业俗称 |
| [**矩阵号与站群**](https://geoxuexi.cn/glossary/account-matrix/) | 账号矩阵、矩阵号 | 矩阵号是同一个主体在平台上开的一批账号，站群是同一个主体建的一批网站，目的都是增加被搜到的页面。 | 入门 | 行业俗称 |
| [**模型偏好与信源偏好**](https://geoxuexi.cn/glossary/model-preference/) | 模型偏好、信源偏好 | 模型偏好是 GEO 行业里的口头说法，指不同的 AI 在回答时习惯引用不同的网站和平台，也叫信源偏好、平台偏好。 | 入门 | 行业俗称 |
| [**内容农场**](https://geoxuexi.cn/glossary/content-farm/) | Content Farm、内容工厂、垃圾站 | 内容农场是对一类网站的俗称：为了从搜索引擎获取流量，大批量生产内容浅薄、彼此雷同的文章。 | 入门 | 行业俗称 |
| [**品牌词、品类词、需求词**](https://geoxuexi.cn/glossary/query-types/) | 品牌词、品类词 | 品牌词是点名某个品牌的问法，品类词是问某一类商品或服务的问法，需求词是只描述场景或痛点的问法。 | 入门 | 行业俗称 |
| [**铺量与霸屏**](https://geoxuexi.cn/glossary/content-flooding/) | 铺量、霸屏 | 铺量是行业里对“把同一类内容大量发布到很多平台”的叫法，霸屏是指望 AI 的回答和引用里到处都是自己。 | 入门 | 行业俗称 |
| [**商品卡与出卡率**](https://geoxuexi.cn/glossary/product-card/) | 出卡、出卡率 | 商品卡是 AI 回答里插入的可点击卡片，上面是一件商品或一个直播间，点进去就到了电商平台；出卡率是一批回答里出现了自家商品卡的比例。 | 中级 | 行业俗称 |
| [**投流**](https://geoxuexi.cn/glossary/paid-traffic/) | 投放、买量 | 投流是营销行业的口头说法，指在抖音、小红书、微信、搜索引擎等平台付费，让内容或商品展示给更多人。 | 入门 | 行业俗称 |
| [**投喂**](https://geoxuexi.cn/glossary/feeding/) | 喂料、喂语料 | 投喂是行业里的口头说法，指专门针对 AI 发布内容，指望它回答时采用。 | 入门 | 行业俗称 |
| [**洗稿**](https://geoxuexi.cn/glossary/content-spinning/) | Content Spinning、伪原创、AI 洗稿 | 洗稿是把别人的文章换词、调序、改写之后当成自己的原创发布，用软件批量做时也叫伪原创。 | 入门 | 行业俗称 |
| [**先发优势**](https://geoxuexi.cn/glossary/first-mover-advantage/) | First-Mover Advantage、先行者优势、先发红利 | 先发优势是管理学里的概念，指先进入市场的一方因为进得早而得到的好处，常被引用的出处是 1988 年发表在《战略管理学报》上的一篇论文。 | 入门 | 行业俗称 |
| [**效果截图**](https://geoxuexi.cn/glossary/screenshot-proof/) | Screenshot Proof、AI 推荐截图、截图证明 | 效果截图是把某一次 AI 回答里出现了自己品牌的画面截下来，当作 GEO 效果证明的做法。 | 入门 | 行业俗称 |
| [**占位**](https://geoxuexi.cn/glossary/position-holding/) | 卡位、抢位 | 占位是 GEO 和 SEO 圈的口头说法，指某个问题下还没有像样的内容时，先把自己的内容放上去，等 AI 或搜索引擎来取。 | 入门 | 行业俗称 |
| [**AI 获客**](https://geoxuexi.cn/glossary/ai-lead-generation/) | AI 获客、AI获客 | AI 获客是行业里的口头说法，在 GEO 语境下指潜在客户先问了 AI、从回答里知道了你，然后找上门来。 | 入门 | 行业俗称 |
| [**AI 心智与心智占位**](https://geoxuexi.cn/glossary/ai-mindshare/) | AI 心智、心智占位 | AI 心智是行业里借用营销词汇的说法，指 AI 对一个品牌相对固定的印象：说到某个品类时会不会想到你、用什么词形容你。 | 入门 | 行业俗称 |
| [**AI 语义主权**](https://geoxuexi.cn/glossary/semantic-sovereignty/) | 语义主权、品牌语义主权 | AI 语义主权是 GEO 行业里的一个说法，指品牌在 AI 的回答里对“自己是谁、该怎么被描述”有多大的影响力。 | 中级 | 行业俗称 |
| [**AI 种草**](https://geoxuexi.cn/glossary/ai-seeding/) | AI 种草、种草 | AI 种草是行业里的口头说法，有两层意思：一是 AI 在回答里向用户推荐商品，起到“种草”的作用；二是品牌为了被 AI 推荐而去发布内容。 | 入门 | 行业俗称 |
| [**GEO 报价与收费模式**](https://geoxuexi.cn/glossary/geo-pricing/) | GEO 多少钱、GEO 收费 | GEO 报价与收费模式，指服务商卖 GEO 服务时的计价办法和价格水平。 | 入门 | 行业俗称 |
| [**GEO 服务商与代运营**](https://geoxuexi.cn/glossary/geo-provider/) | GEO Service Provider、GEO 服务商、GEO 代运营 | GEO 服务商是替品牌做生成式引擎优化的公司，代运营是其中按月或按年打包代做的合作方式。 | 入门 | 行业俗称 |
| [**GEO 合同**](https://geoxuexi.cn/glossary/geo-contract/) | GEO Service Contract、GEO 服务合同、GEO 代运营合同 | GEO 合同是品牌方请 GEO 服务商时签的服务合同，约定做哪些工作、用什么办法测效果、怎么验收和结算。 | 入门 | 行业俗称 |
| [**GEO 监测工具**](https://geoxuexi.cn/glossary/geo-monitoring-tool/) | GEO Monitoring Tool、GEO 监测工具、GEO 监测平台 | GEO 监测工具是替你定期向多个 AI 提问、记录回答和引用、算出提及率等指标的软件，行业里也叫 AI 可见度监测平台。 | 入门 | 行业俗称 |
| [**GEO 排名因素**](https://geoxuexi.cn/glossary/geo-ranking-factors/) | GEO 排序因素、AI 引用因素 | GEO 排名因素是行业里套用 SEO 的说法，指被认为能让内容更容易被 AI 引用或推荐的各种因素。 | 中级 | 行业俗称 |
| [**GEO 培训与证书**](https://geoxuexi.cn/glossary/geo-training-certificate/) | GEO Training and Certificates、GEO 培训、GEO 课程 | GEO 培训与证书，指市面上教人做 GEO 的各种课程、培训班，以及结业时发的“GEO 优化师”一类证书。 | 入门 | 行业俗称 |
| [**GEO 骗局**](https://geoxuexi.cn/glossary/geo-scam/) | GEO Scams、GEO 套路、GEO 智商税 | GEO 骗局是人们对打着 GEO 名义、收了钱却拿不出可核对效果的服务的统称。 | 入门 | 行业俗称 |
| [**GEO 系统贴牌与代理加盟**](https://geoxuexi.cn/glossary/geo-franchise/) | GEO 贴牌、GEO OEM | GEO 系统贴牌与代理加盟，是一些公司把自己的 GEO 软件交给别的公司换个品牌名去卖，或者招代理商、加盟商分销的做法。 | 入门 | 行业俗称 |
| [**GEO 优化师**](https://geoxuexi.cn/glossary/geo-optimizer/) | GEO Specialist、GEO 运营、AI 搜索优化师 | GEO 优化师是负责让品牌的真实信息更容易被 AI 找到、正确理解和引用的岗位。 | 入门 | 行业俗称 |

## 合规

| 词条 | 英文 / 别名 | 一句话定义 | 级别 | 出处 |
|---|---|---|---|---|
| [**《深度合成管理规定》**](https://geoxuexi.cn/glossary/deep-synthesis-provisions/) | 互联网信息服务深度合成管理规定、深度合成规定 | 《互联网信息服务深度合成管理规定》是国家网信办、工业和信息化部、公安部联合发布的部门规章，2023 年 1 月 10 日起施行，共 5 章 25 条。 | 中级 | 有出处 |
| [**《生成式人工智能服务管理暂行办法》**](https://geoxuexi.cn/glossary/genai-interim-measures/) | 生成式人工智能服务管理暂行办法、生成式 AI 暂行办法 | 《生成式人工智能服务管理暂行办法》是国家网信办等七部门发布的部门规章，2023 年 8 月 15 日起施行，管的是向境内公众提供生成文字、图片、音视频服务的 AI 提供者。 | 中级 | 有出处 |
| [**《算法推荐管理规定》**](https://geoxuexi.cn/glossary/algorithm-recommendation-rules/) | 互联网信息服务算法推荐管理规定、算法推荐规定 | 《互联网信息服务算法推荐管理规定》是国家网信办等四部门发布、2022 年 3 月 1 日起施行的部门规章，管的是用算法向用户提供信息的平台。 | 中级 | 有出处 |
| [**白帽与黑帽 GEO**](https://geoxuexi.cn/glossary/white-black-hat/) | 白帽 GEO、黑帽 GEO | 白帽 GEO 用真实、可核实的信息让 AI 更容易找到和理解你；黑帽 GEO 用虚假内容、批量铺稿、伪造评价操纵 AI。 | 入门 | 有出处 |
| [**大模型备案**](https://geoxuexi.cn/glossary/model-filing/) | 生成式人工智能服务备案、生成式 AI 备案 | 大模型备案是指面向公众、具有舆论属性或社会动员能力的生成式人工智能服务，按规定向网信部门办理备案；直接调用已备案模型的应用则办理登记。 | 中级 | 有出处 |
| [**广告标识**](https://geoxuexi.cn/glossary/ad-disclosure/) | Ad Disclosure、广告标注、标明广告 | 广告标识是在付费推广的内容上显著标明“广告”二字，让读者能认出它是广告。 | 入门 | 有出处 |
| [**极限词**](https://geoxuexi.cn/glossary/superlative-terms/) | 绝对化用语、极限用语 | 极限词是对广告里“最好”“第一”“顶级”这类绝对化用语的俗称。 | 入门 | 有出处 |
| [**内容授权与按抓取付费**](https://geoxuexi.cn/glossary/ai-content-licensing/) | Content Licensing & Pay per Crawl、内容授权、内容授权合作 | 内容授权指 AI 公司和内容方签约取得使用内容的许可，比如 OpenAI 在 2024 年 5 月与新闻集团达成的多年合作。 | 中级 | 有出处 |
| [**内容水印**](https://geoxuexi.cn/glossary/content-watermark/) | Content Watermark、数字水印、AI 水印 | 内容水印是嵌在文字、图片、音频、视频里的记号，用来标明内容的来历，可以肉眼可见，也可以只有机器检测得出。 | 高级 | 有出处 |
| [**偏好操纵攻击**](https://geoxuexi.cn/glossary/preference-manipulation/) | Preference Manipulation Attack、偏好操纵、Preference Manipulation | 偏好操纵攻击是一类针对 AI 搜索和 AI 助手的攻击：在网页或插件说明里写入专门设计的内容，诱导大模型在多个候选里偏向攻击者，推荐他的产品、贬低对手。 | 高级 | 有出处 |
| [**平台治理公告**](https://geoxuexi.cn/glossary/platform-governance/) | 平台公告、治理公告 | 平台治理公告是内容平台通过官方账号发布的通告，说明哪些行为违反平台规则、会怎样处置。 | 入门 | 有出处 |
| [**商业诋毁**](https://geoxuexi.cn/glossary/commercial-defamation/) | 诋毁竞争对手、贬低同行 | 商业诋毁是经营者编造、传播，或者指使他人编造、传播虚假信息或误导性信息，损害其他经营者的商业信誉、商品声誉的行为，由《反不正当竞争法》第十二条禁止，可处十万元以上的罚款。 | 中级 | 有出处 |
| [**实体劫持**](https://geoxuexi.cn/glossary/entity-hijacking/) | 品牌词劫持、蹭品牌词 | 实体劫持是 GEO 行业里的说法，指借用知名品牌或机构的名字来写内容，让 AI 在回答关于那个名字的问题时带出自己。 | 中级 | 行业俗称 |
| [**虚假评价**](https://geoxuexi.cn/glossary/fake-reviews/) | 刷好评、刷单 | 虚假评价是编造的、或者用好处换来的用户评价，包括刷好评、好评返现、雇人写“亲测”帖。 | 入门 | 有出处 |
| [**虚假宣传**](https://geoxuexi.cn/glossary/false-advertising/) | 虚假广告、引人误解的宣传 | 虚假宣传是对商品或服务作虚假或者引人误解的宣传，欺骗、误导消费者。 | 入门 | 有出处 |
| [**虚假引用**](https://geoxuexi.cn/glossary/fake-citation/) | 伪造引用、编造出处 | 虚假引用是行业里的说法，指内容里标注的出处并不存在，或者出处并不支持它所标注的那句话。 | 入门 | 行业俗称 |
| [**训练语料与版权**](https://geoxuexi.cn/glossary/training-corpus-copyright/) | Training Data and Copyright、训练数据版权、语料版权 | 训练语料与版权，指 AI 公司用网上的文章、图片等内容训练模型时涉及的著作权问题。 | 中级 | 有出处 |
| [**医疗广告**](https://geoxuexi.cn/glossary/medical-advertising/) | 医疗广告审查、医疗广告审查证明 | 医疗广告是利用各种媒介或形式，直接或间接介绍医疗机构或医疗服务的广告。 | 中级 | 有出处 |
| [**隐藏文本与提示词注入**](https://geoxuexi.cn/glossary/hidden-text-prompt-injection/) | Hidden Text / Prompt Injection、隐藏指令、提示注入 | 隐藏文本是网页里人看不见、机器读得到的文字。 | 中级 | 有出处 |
| [**语料投毒**](https://geoxuexi.cn/glossary/data-poisoning/) | data poisoning、数据投毒、数据污染 | 语料投毒指故意向网上投放虚假或误导性内容，让 AI 抓取后在回答中复述。 | 入门 | 有出处 |
| [**资质公示**](https://geoxuexi.cn/glossary/qualification-disclosure/) | Qualification Disclosure、亮照经营、证照公示 | 资质公示是经营者把营业执照、行业许可证等资质信息公开展示在网站首页、店铺页或经营场所。 | 入门 | 有出处 |
| [**AI 生成内容标识**](https://geoxuexi.cn/glossary/ai-content-label/) | AI-Generated Content Labeling、AI 标识、AIGC 标识 | AI 生成内容标识是给人工智能生成的文字、图片、音频、视频加上的标记，分为用户看得见的显式标识和写在文件数据里的隐式标识。 | 入门 | 有出处 |
| [**GEO 标准导读**](https://geoxuexi.cn/glossary/standards/) | GEO 团体标准 | 2026 年国内先后出现四套 GEO 相关标准：中国信通院的服务可信要求、新华系的可信传播规范、中国商务广告协会的五项标准、中国广告协会的三项标准。 | 中级 | 有出处 |
| [**GEO 行政处罚**](https://geoxuexi.cn/glossary/geo-enforcement/) | GEO 处罚、GEO 罚款 | GEO 行政处罚是市场监管部门对 GEO 活动中的违法行为作出的罚款等处理。 | 入门 | 有出处 |

## SEO 基础

| 词条 | 英文 / 别名 | 一句话定义 | 级别 | 出处 |
|---|---|---|---|---|
| [**301 重定向**](https://geoxuexi.cn/glossary/redirect-301/) | 301 Redirect、301 跳转、301 永久重定向 | 301 重定向是服务器对一个旧网址的回应：这个页面已经永久搬到新网址，请以后都用新的。 | 中级 | 有出处 |
| [**404 与死链**](https://geoxuexi.cn/glossary/404-dead-link/) | 404 Not Found and dead links、404、404 页面 | 404 是服务器告诉访问者“这个网址没有内容”的状态码，死链是指向这类打不开页面的链接。 | 入门 | 有出处 |
| [**本地 SEO**](https://geoxuexi.cn/glossary/local-seo/) | Local SEO、本地搜索优化、本地搜索 | 本地 SEO 是让实体门店在“附近的××”“某地哪家好”这类带地点的搜索里被找到的一套做法，核心是把地图、点评等平台上的商家资料填完整、保持一致，并积累真实评价。 | 入门 | 有出处 |
| [**程序化 SEO**](https://geoxuexi.cn/glossary/programmatic-seo/) | Programmatic SEO、pSEO、Programmatic SEO | 程序化 SEO 是用一套页面模板加一份结构化数据，自动生成大量针对不同搜索词的网页的做法，英文是 Programmatic SEO。 | 高级 | 行业俗称 |
| [**关键词蚕食**](https://geoxuexi.cn/glossary/keyword-cannibalization/) | Keyword Cannibalization、关键词内耗、关键词自相竞争 | 关键词蚕食，指同一个网站上有多个页面针对相同或相近的搜索词，互相竞争，结果哪个都排不好。 | 中级 | 行业俗称 |
| [**关键词堆砌**](https://geoxuexi.cn/glossary/keyword-stuffing/) | Keyword Stuffing、堆砌关键词、关键词堆积 | 关键词堆砌是在网页里反复塞入关键词或数字，企图操纵搜索排名的做法。 | 入门 | 有出处 |
| [**关键词难度**](https://geoxuexi.cn/glossary/keyword-difficulty/) | Keyword Difficulty、KD、KD 值 | 关键词难度是 SEO 工具给每个关键词打的一个分数，用来估计一个新页面想排进搜索结果第一页有多难，通常是 0 到 100，越高越难。 | 中级 | 行业俗称 |
| [**关键词研究**](https://geoxuexi.cn/glossary/keyword-research/) | Keyword Research、关键词调研、关键词挖掘 | 关键词研究是在写内容之前，先调查目标用户搜索时用哪些词、每个词有多少人搜、背后想要什么。 | 入门 | 有出处 |
| [**降权与惩罚**](https://geoxuexi.cn/glossary/penalty/) | Search Penalty、降权、网站降权 | 降权是站长对“网站排名或流量突然大幅下降”的俗称，惩罚指搜索引擎因网站违反规则而压低其排名或把它移出搜索结果。 | 中级 | 行业俗称 |
| [**精选摘要**](https://geoxuexi.cn/glossary/featured-snippet/) | Featured Snippet、精选摘要、精选片段 | 精选摘要是搜索引擎从某个网页里摘出一小段、放在搜索结果最上方直接回答问题的方框，下面附着来源网页的链接。 | 入门 | 有出处 |
| [**竞价排名（SEM）**](https://geoxuexi.cn/glossary/paid-search/) | Paid Search、竞价排名、SEM | 竞价排名是搜索引擎的一种广告：商家为关键词出价，搜索结果里的付费位置按出价等因素排序，通常按点击收费。 | 入门 | 有出处 |
| [**老域名与过期域名滥用**](https://geoxuexi.cn/glossary/expired-domain-abuse/) | Expired Domain Abuse、老域名、过期域名 | 过期域名滥用，是指买下一个已经过期的域名，改作他用，主要目的是借它原有的名声操纵搜索排名，而放上去的内容对用户价值很低。 | 中级 | 有出处 |
| [**链接买卖**](https://geoxuexi.cn/glossary/link-buying/) | Link Buying、买卖链接、买链接 | 链接买卖是为了提高搜索排名，用钱、商品或服务换取别的网站链接到自己网站的做法。 | 中级 | 有出处 |
| [**锚文本**](https://geoxuexi.cn/glossary/anchor-text/) | Anchor Text、链接文字、链接文本 | 锚文本是一条链接上看得见、能点击的那段文字，也叫链接文字。 | 入门 | 有出处 |
| [**面包屑**](https://geoxuexi.cn/glossary/breadcrumb/) | Breadcrumb、面包屑导航、面包屑路径 | 面包屑是网页顶部一行按层级排列的链接，形如“首页 > 课程 > 第 5 天”，表明当前页面在网站结构里的位置。 | 入门 | 有出处 |
| [**内容衰减**](https://geoxuexi.cn/glossary/content-decay/) | Content Decay、内容衰退、流量衰减 | 内容衰减是一个页面发布一段时间后，搜索流量和排名逐渐下滑的现象。 | 中级 | 行业俗称 |
| [**桥页（Doorway Pages）**](https://geoxuexi.cn/glossary/doorway-pages/) | Doorway Pages、桥页、门页 | 桥页是为了在一批相近的搜索词上都排到前面而制作的页面或网站，内容大同小异，访客点进去以后被引向同一个目的地。 | 中级 | 有出处 |
| [**沙盒期**](https://geoxuexi.cn/glossary/sandbox/) | Sandbox、沙盒、沙盒效应 | 沙盒期是 SEO 行业的俗称，指新网站上线后的一段时间里很难获得搜索排名和流量的现象，也叫考察期。 | 中级 | 行业俗称 |
| [**搜索结果页（SERP）**](https://geoxuexi.cn/glossary/serp/) | Search Engine Results Page、搜索结果页、SERP | 搜索结果页是用户搜索之后看到的那个页面，英文缩写 SERP。 | 入门 | 有出处 |
| [**搜索量**](https://geoxuexi.cn/glossary/search-volume/) | Search Volume、月搜索量、平均每月搜索量 | 搜索量是一个关键词在一段时间内被搜索的次数，通常按月平均来报。 | 入门 | 有出处 |
| [**算法更新**](https://geoxuexi.cn/glossary/algorithm-update/) | Algorithm Update、核心更新、核心算法更新 | 算法更新是搜索引擎对自己的排序系统做的调整，调整之后同一个查询下各网页的先后会变。 | 中级 | 有出处 |
| [**跳出率**](https://geoxuexi.cn/glossary/bounce-rate/) | Bounce Rate、跳出率、互动率 | 跳出率是来到网站后没有进一步互动就离开的访问所占的比例。 | 入门 | 有出处 |
| [**网站声誉滥用（寄生 SEO）**](https://geoxuexi.cn/glossary/site-reputation-abuse/) | Site Reputation Abuse、寄生 SEO、Parasite SEO | 网站声誉滥用是谷歌垃圾内容政策里的一项：第三方内容发布在一个网站上，主要是为了借用这个网站已有的排名信号，让内容排得比它靠自己能排到的更好。 | 中级 | 有出处 |
| [**伪装（Cloaking）**](https://geoxuexi.cn/glossary/cloaking/) | Cloaking、Cloaking、隐形页面 | 伪装是指网站向搜索引擎的爬虫和向真实用户展示不同的内容，目的是操纵排名、误导用户。 | 中级 | 有出处 |
| [**下拉词与相关搜索**](https://geoxuexi.cn/glossary/search-suggestions/) | Autocomplete、下拉词、联想词 | 下拉词是用户在搜索框里打字时，搜索引擎自动在下方列出的联想词，也叫搜索联想或自动补全。 | 入门 | 有出处 |
| [**页面体验（Core Web Vitals）**](https://geoxuexi.cn/glossary/core-web-vitals/) | Core Web Vitals、核心 Web 指标、核心网页指标 | Core Web Vitals（核心 Web 指标）是 Google 提出的一组衡量网页实际体验的指标，目前有三项：LCP 看加载快不快，INP 看操作有没有及时反应，CLS 看版面稳不稳。 | 中级 | 有出处 |
| [**移动适配**](https://geoxuexi.cn/glossary/mobile-friendly/) | Mobile-friendly / mobile-first indexing、移动端适配、手机适配 | 移动适配是让网页在手机上也能正常阅读和操作的做法，常见方式是同一个网址按屏幕大小自动调整版面。 | 入门 | 有出处 |
| [**以人为本的内容**](https://geoxuexi.cn/glossary/people-first-content/) | People-first Content、有用内容、实用内容 | 以人为本的内容是谷歌对一类内容的叫法：主要为人而写，目的不是操纵搜索排名。 | 入门 | 有出处 |
| [**站长工具**](https://geoxuexi.cn/glossary/webmaster-tools/) | Webmaster Tools、站长平台、站长后台 | 站长工具是搜索引擎提供给网站所有者的官方后台，用来查看自己的网站在这家搜索引擎里的抓取、收录和搜索表现，并提交网址和网站地图。 | 入门 | 有出处 |
| [**自然流量**](https://geoxuexi.cn/glossary/organic-traffic/) | Organic Traffic、自然流量、自然搜索流量 | 自然流量是用户通过搜索结果里的非广告链接来到网站的访问，和付费买来的流量相对。 | 入门 | 有出处 |
| [**alt 文本**](https://geoxuexi.cn/glossary/alt-text/) | Alt text、替代文本、替代文字 | alt 文本是写在图片代码里的一段文字说明，图片加载不出来或读者看不见图片时，由它代替图片传达内容。 | 入门 | 有出处 |
| [**Google 搜索要素**](https://geoxuexi.cn/glossary/search-essentials/) | Google Search Essentials、Google 搜索要素、搜索要素 | Google 搜索要素是 Google 写给网站所有者的一份基本要求，说明网页要出现在 Google 搜索结果里需要做到什么，分为技术要求、垃圾内容政策、主要最佳实践三部分。 | 入门 | 有出处 |
| [**H 标签**](https://geoxuexi.cn/glossary/heading-tags/) | Heading Tags (H1–H6)、H1、H2 | H 标签是 HTML 里 h1 到 h6 六个标题元素的统称，用来标出网页每一节的标题，数字越小层级越高。 | 入门 | 有出处 |
| [**hreflang**](https://geoxuexi.cn/glossary/hreflang/) | hreflang 标签、hreflang 标注 | hreflang 是写在网页代码里的一组标注，告诉搜索引擎同一个页面有哪些语言或地区版本、各自的网址是什么，让不同地方的用户看到合适的那一版。 | 高级 | 有出处 |
| [**nofollow**](https://geoxuexi.cn/glossary/nofollow/) | rel=nofollow、nofollow 标签 | nofollow 是加在链接上的一个标记，告诉搜索引擎“不要把这条链接当作我对目标网页的认可”。 | 中级 | 有出处 |
| [**TDK（标题、描述、关键词）**](https://geoxuexi.cn/glossary/tdk/) | TDK (Title, Description, Keywords)、TDK、标题描述关键词 | TDK 是国内 SEO 圈对网页三个标签的合称：T 是标题（title），D 是描述（description），K 是关键词（keywords）。 | 入门 | 行业俗称 |
| [**URL 规范**](https://geoxuexi.cn/glossary/url-structure/) | URL Structure、URL 结构、网址结构 | URL 规范是指网址的写法要符合统一的语法标准，并且简短、可读、稳定、一份内容只对应一个网址。 | 入门 | 有出处 |
| [**YMYL**](https://geoxuexi.cn/glossary/ymyl/) | Your Money or Your Life、YMYL 话题、YMYL 内容 | YMYL 是 Your Money or Your Life 的缩写，是谷歌对一类话题的叫法：可能显著影响人的健康、财务稳定、人身安全或社会福祉的话题。 | 中级 | 有出处 |

## 搜索引擎原理

| 词条 | 英文 / 别名 | 一句话定义 | 级别 | 出处 |
|---|---|---|---|---|
| [**查询改写**](https://geoxuexi.cn/glossary/query-rewriting/) | Query Rewriting、查询重写、问题改写 | 查询改写是搜索系统在检索之前，把用户原来的问法改成更适合搜索的查询词的步骤，比如纠正错别字、补上同义词、把口语长句压成几个关键词。 | 中级 | 有出处 |
| [**垂直搜索**](https://geoxuexi.cn/glossary/vertical-search/) | Vertical Search、垂直搜索引擎、垂类搜索 | 垂直搜索是把搜索范围限定在某一个主题或某一类内容上的搜索，比如只搜商品、只搜本地商家、只搜视频、只搜论文。 | 中级 | 有出处 |
| [**倒排索引**](https://geoxuexi.cn/glossary/inverted-index/) | Inverted Index、反向索引、倒排表 | 倒排索引是搜索引擎用来按词查文档的数据结构：事先为每个词记下一张清单，写明它出现在哪些文档里。 | 高级 | 有出处 |
| [**倒数排名融合（RRF）**](https://geoxuexi.cn/glossary/rrf/) | Reciprocal Rank Fusion、RRF、倒数排序融合 | 倒数排名融合（RRF）是把多份排好序的搜索结果合并成一份的算法：每个文档在每份名单里按名次得到一个分数，名次越靠前分数越高，各份名单的分数相加后重新排序。 | 高级 | 有出处 |
| [**段落排序**](https://geoxuexi.cn/glossary/passage-ranking/) | Passage Ranking、Passage Ranking、段落排名 | 段落排序是谷歌搜索的一个排序系统，用 AI 识别网页里的单个段落，据此判断这个网页和搜索词有多相关。 | 中级 | 有出处 |
| [**各 AI 用的是哪家搜索**](https://geoxuexi.cn/glossary/ai-search-backends/) | AI 搜索后端、AI 背后的搜索引擎 | 各家 AI 联网回答时要调用一个搜索系统来找网页，用的是哪一家各不相同。 | 入门 | 无统一口径 |
| [**排序算法**](https://geoxuexi.cn/glossary/ranking-algorithm/) | Ranking Algorithm、搜索排序、排名算法 | 排序算法是搜索引擎从海量网页里挑出与一次查询相关的结果、并决定先后顺序的一整套规则。 | 中级 | 有出处 |
| [**排序学习（Learning to Rank）**](https://geoxuexi.cn/glossary/learning-to-rank/) | Learning to Rank、排序学习、学习排序 | 排序学习是用机器学习的方法，从标注好的数据里自动训练出一个排序模型，由模型来决定搜索结果谁先谁后。 | 高级 | 有出处 |
| [**去重**](https://geoxuexi.cn/glossary/deduplication/) | Deduplication、内容去重、重复内容 | 去重是搜索引擎把内容相同或高度相似的网页合并，只展示其中最相关的一个。 | 中级 | 有出处 |
| [**权威性信号**](https://geoxuexi.cn/glossary/authority-signals/) | Authority Signals、权威信号、信任信号 | 权威性信号是搜索引擎和 AI 用来推断一个网站或一篇内容是否可信的各种线索，比如有没有其他知名网站链接或提到它。 | 中级 | 行业俗称 |
| [**时效性**](https://geoxuexi.cn/glossary/query-freshness/) | Query Freshness、查询时效性、时效性需求 | 时效性是搜索引擎对一个查询需不需要新内容的判断：新闻、价格、赛事这类问题优先展示新近的网页，定义、原理这类问题则不必。 | 中级 | 有出处 |
| [**数据空白**](https://geoxuexi.cn/glossary/data-voids/) | Data Voids、数据真空、信息空白 | 数据空白指搜索引擎上结果很少或几乎没有结果的查询。 | 中级 | 有出处 |
| [**搜索 API**](https://geoxuexi.cn/glossary/search-api/) | Search API、搜索接口、联网搜索 API | 搜索 API 是搜索引擎开放给程序调用的接口：程序发去一个搜索词，接口返回一组结果，每条带标题、网址、摘要等信息。 | 中级 | 有出处 |
| [**搜索摘要（Snippet）**](https://geoxuexi.cn/glossary/snippet/) | Snippet、摘要、搜索结果摘要 | 搜索摘要是搜索结果里显示在标题下面的那一小段说明文字，由搜索引擎自动生成。 | 入门 | 有出处 |
| [**搜索指令（site:）**](https://geoxuexi.cn/glossary/search-operators/) | site: search operator、site 指令、site 命令 | site: 是在搜索框里使用的一种搜索指令：在关键词前后加上“site:域名”，搜索结果就只来自这个网站。 | 入门 | 有出处 |
| [**搜索质量评估指南**](https://geoxuexi.cn/glossary/quality-rater-guidelines/) | Search Quality Rater Guidelines、评估员指南、质量评估指南 | 搜索质量评估指南是 Google 写给外部搜索质量评估员的一份评分手册，规定怎样判断一个网页的质量和一条搜索结果有没有满足用户的需要。 | 中级 | 有出处 |
| [**索引库**](https://geoxuexi.cn/glossary/search-index/) | Search Index、索引、搜索索引 | 索引库是搜索引擎把抓取到的网页分析之后存起来、供用户搜索时查找的数据库。 | 入门 | 有出处 |
| [**网页快照**](https://geoxuexi.cn/glossary/page-snapshot/) | Cached page / page snapshot、快照、百度快照 | 网页快照是搜索引擎抓取网页时保存下来的一份副本，记录的是抓取那一刻页面的样子。 | 入门 | 有出处 |
| [**语义检索与关键词检索**](https://geoxuexi.cn/glossary/semantic-vs-keyword-search/) | Semantic vs. Keyword Search、语义检索、语义搜索 | 关键词检索按字面找：查询里的词在哪些文档里出现、出现得多不多。 | 中级 | 有出处 |
| [**召回率与精确率**](https://geoxuexi.cn/glossary/precision-recall/) | Precision and Recall、召回率、精确率 | 召回率是所有相关内容里被找出来的比例，精确率是找出来的内容里确实相关的比例。 | 中级 | 有出处 |
| [**抓取配额**](https://geoxuexi.cn/glossary/crawl-budget/) | Crawl Budget、抓取预算、爬取预算 | 抓取配额是搜索引擎的爬虫在一段时间内能够并且愿意在一个网站上抓取的网址范围。 | 中级 | 有出处 |
| [**最大边际相关（MMR）**](https://geoxuexi.cn/glossary/mmr/) | Maximal Marginal Relevance、MMR、最大边际相关 | MMR 是一条挑选结果的规则：每挑下一条时，既看它和问题有多相关，也看它和已经选中的结果有多相似，越相似扣分越多。 | 高级 | 有出处 |
| [**nDCG（归一化折损累计增益）**](https://geoxuexi.cn/glossary/ndcg/) | Normalized Discounted Cumulative Gain、nDCG、NDCG | nDCG 是衡量搜索结果排序质量的指标：相关的结果排得越靠前，得分越高，满分是 1。 | 高级 | 有出处 |
| [**PageRank**](https://geoxuexi.cn/glossary/pagerank/) | PR 值、网页排名 | PageRank 是 Google 创始人在 1998 年提出的算法，按“有多少网页链接到你、这些网页自身分量多重”给每个网页算一个分数。 | 中级 | 有出处 |
| [**TF-IDF**](https://geoxuexi.cn/glossary/tf-idf/) | TF-IDF、tf-idf | TF-IDF 是衡量一个词对一篇文档有多重要的经典算法：词在这篇文档里出现得越多、在其他文档里出现得越少，权重越高。 | 中级 | 有出处 |

## AI 模型与应用

| 词条 | 英文 / 别名 | 一句话定义 | 级别 | 出处 |
|---|---|---|---|---|
| [**参数**](https://geoxuexi.cn/glossary/parameters/) | Parameters、模型参数、参数量 | 参数是大模型内部可以调整的数字，训练的过程就是反复调整它们；模型学到的语言规律和事实都分散存在这些数字里。 | 中级 | 有出处 |
| [**大模型（LLM）**](https://geoxuexi.cn/glossary/llm/) | Large Language Model、大语言模型、LLM | 大模型，全称大语言模型，是用海量文字训练出来、靠预测下一个词来生成文字的程序。 | 入门 | 有出处 |
| [**对话式推荐**](https://geoxuexi.cn/glossary/conversational-recommendation/) | Conversational Recommendation、对话式推荐系统、对话推荐 | 对话式推荐指系统通过多轮对话了解用户的需求再给出推荐，用户可以追问、提意见、改条件。 | 中级 | 有出处 |
| [**多智能体**](https://geoxuexi.cn/glossary/multi-agent/) | Multi-agent System、多智能体系统、多 Agent | 多智能体是让多个智能体分工协作完成一项任务的系统，常见的结构是一个主智能体拆解任务、派出几个子智能体并行去查，再把结果汇总。 | 高级 | 有出处 |
| [**分块**](https://geoxuexi.cn/glossary/chunking/) | Chunking、切块、切片 | 分块是把长文档切成一段段较短的文字、再分别存起来供检索的做法。 | 中级 | 有出处 |
| [**工具调用**](https://geoxuexi.cn/glossary/tool-calling/) | Tool Calling、函数调用、Function Calling | 工具调用是大模型在回答过程中请求使用外部功能的机制，比如联网搜索、查天气、查商品。 | 中级 | 有出处 |
| [**合成数据**](https://geoxuexi.cn/glossary/synthetic-data/) | Synthetic Data、生成数据、人工合成数据 | 合成数据是由模型或程序生成、而非从真实世界采集的数据，可以用来补充训练材料。 | 高级 | 有出处 |
| [**机器学习与深度学习**](https://geoxuexi.cn/glossary/machine-learning/) | Machine Learning、机器学习、深度学习 | 机器学习是让计算机从数据里自己总结规律、不靠人逐条写规则的一类方法。 | 入门 | 有出处 |
| [**机器遗忘**](https://geoxuexi.cn/glossary/machine-unlearning/) | Machine Unlearning、机器遗忘、模型遗忘 | 机器遗忘是让一个已经训练好的模型去掉某些训练数据的影响，效果如同这些数据从未用于训练。 | 高级 | 有出处 |
| [**开源与闭源模型**](https://geoxuexi.cn/glossary/open-vs-closed-model/) | Open-source vs. closed-source models、开源模型、闭源模型 | 开源模型是把训练好的模型文件公开、允许别人下载和自行部署的大模型，闭源模型只能通过厂商的 App 或接口使用。 | 中级 | 有出处 |
| [**评测基准**](https://geoxuexi.cn/glossary/benchmark/) | Benchmark、基准测试、模型评测 | 评测基准是一套固定的题目和评分办法，用来在同样的条件下比较不同的 AI 模型或方法，英文叫 benchmark。 | 高级 | 有出处 |
| [**上下文窗口**](https://geoxuexi.cn/glossary/context-window/) | Context Window、上下文长度、上下文 | 上下文窗口是大模型生成回答时一次能参考的全部文字，包括问题、对话历史、搜到的资料和它正在写的回答，按 Token 计量，有上限。 | 中级 | 有出处 |
| [**上下文工程**](https://geoxuexi.cn/glossary/context-engineering/) | Context Engineering、上下文工程、Context Engineering | 上下文工程是挑选和维护大模型在推理时看到的全部信息的一套做法，包括系统指令、工具、外部资料和对话历史。 | 中级 | 有出处 |
| [**上下文学习**](https://geoxuexi.cn/glossary/in-context-learning/) | In-context Learning、ICL、情境学习 | 上下文学习是指大模型不改动自身参数，只凭输入里给的说明、例子或资料，就能当场完成新任务。 | 中级 | 有出处 |
| [**提示词**](https://geoxuexi.cn/glossary/prompt/) | Prompt、Prompt、提示语 | 提示词是用户或开发者交给大模型的输入文字，包括问题、要求、背景材料和示例，模型根据它生成回答。 | 入门 | 有出处 |
| [**推理**](https://geoxuexi.cn/glossary/inference/) | Inference、模型推理、AI 推理 | 推理是训练好的模型拿到新的输入、运行并生成结果的过程，英文是 inference。 | 中级 | 有出处 |
| [**微调**](https://geoxuexi.cn/glossary/fine-tuning/) | Fine-tuning、精调、模型微调 | 微调是在已经预训练好的模型上，用一批专门的资料继续训练，让它更适应某项任务或某种说话方式。 | 中级 | 有出处 |
| [**温度**](https://geoxuexi.cn/glossary/temperature/) | Temperature、temperature、采样温度 | 温度是调用大模型时的一个设置项，控制模型挑选下一个词时有多随机：数值低，回答更集中、更稳定；数值高，回答更多样。 | 中级 | 有出处 |
| [**系统提示词**](https://geoxuexi.cn/glossary/system-prompt/) | System Prompt、系统提示、系统指令 | 系统提示词是 AI 产品在每次对话开始前交给模型的一段说明，规定它的身份、能做什么、回答的规矩，用户通常看不到。 | 中级 | 有出处 |
| [**相似度**](https://geoxuexi.cn/glossary/similarity/) | Similarity、余弦相似度、语义相似度 | 相似度是衡量两个向量有多接近的一个分数，最常用的是余弦相似度：看两个向量的方向差多少，方向一致得 1，毫不相干接近 0。 | 高级 | 有出处 |
| [**向量数据库**](https://geoxuexi.cn/glossary/vector-database/) | Vector Database、向量库、向量存储 | 向量数据库是专门存储向量、并能快速找出与某个向量最接近的若干条记录的数据库。 | 高级 | 有出处 |
| [**向量与嵌入**](https://geoxuexi.cn/glossary/embedding/) | Embedding、嵌入、向量 | 嵌入是把一个词、一段话转换成一串数字（向量）的做法，意思相近的文字，转换出来的向量距离也近。 | 中级 | 有出处 |
| [**训练数据记忆**](https://geoxuexi.cn/glossary/memorization/) | Memorization、模型记忆、记忆化 | 训练数据记忆是指大模型把训练时读过的某段文字原样记在参数里，并能在生成时逐字写出来。 | 高级 | 有出处 |
| [**用大模型当评委（LLM-as-a-Judge）**](https://geoxuexi.cn/glossary/llm-as-a-judge/) | LLM-as-a-Judge、大模型评委、模型评审 | 用大模型当评委，是指让一个能力强的大模型代替人去评判另一段 AI 回答的好坏。 | 高级 | 有出处 |
| [**预训练**](https://geoxuexi.cn/glossary/pretraining/) | Pre-training、预训练模型、预训练语料 | 预训练是大模型在投入使用前，用海量没有人工标注的文字先训练一遍的阶段，模型的语言能力和常识都在这一步形成。 | 中级 | 有出处 |
| [**知识编辑（模型编辑）**](https://geoxuexi.cn/glossary/knowledge-editing/) | Knowledge Editing、模型编辑、知识编辑 | 知识编辑是不重新训练整个模型、只改动一小部分参数，让模型对某一条事实给出新答案的技术。 | 高级 | 有出处 |
| [**知识库**](https://geoxuexi.cn/glossary/knowledge-base/) | Knowledge Base、企业知识库、AI 知识库 | 知识库是整理好、建了索引、供 AI 在回答前检索的一批资料，通常是企业自己的文档。 | 入门 | 有出处 |
| [**知识探测**](https://geoxuexi.cn/glossary/knowledge-probing/) | Knowledge Probing、知识探针、探测 | 知识探测是不给模型任何参考资料，用填空或提问的方式，检查它的参数里存了哪些事实。 | 高级 | 有出处 |
| [**智能体**](https://geoxuexi.cn/glossary/agent/) | AI Agent、Agent、AI Agent | 智能体是让大模型自己决定步骤、反复调用工具，直到把一项任务做完的 AI 系统，英文叫 Agent。 | 入门 | 有出处 |
| [**智能体购物**](https://geoxuexi.cn/glossary/agentic-commerce/) | Agentic Commerce、智能体商务、代理式电商 | 智能体购物是指用户在和 AI 的对话里完成挑选、比较和下单，由 AI 代用户向商家发起交易。 | 中级 | 有出处 |
| [**自然语言处理（NLP）**](https://geoxuexi.cn/glossary/nlp/) | Natural Language Processing、NLP、自然语言处理 | 自然语言处理（NLP）是研究怎样让计算机处理人类语言的技术领域，包括切分词语、识别实体、判断情感、翻译、检索和生成文本等任务。 | 入门 | 有出处 |
| [**A2A（智能体间协议）**](https://geoxuexi.cn/glossary/a2a/) | Agent2Agent Protocol、A2A、A2A 协议 | A2A 是 Agent2Agent 的缩写，是一套让不同 AI 智能体互相通信和协作的开放标准，由 Google 提出。 | 高级 | 有出处 |
| [**AI 记忆**](https://geoxuexi.cn/glossary/ai-memory/) | AI Memory、AI 记忆、记忆功能 | AI 记忆是 AI 助手跨对话保存用户信息、并在之后的回答里使用这些信息的产品功能。 | 入门 | 有出处 |
| [**AI 浏览器**](https://geoxuexi.cn/glossary/ai-browser/) | AI Browser、智能体浏览器、Agentic Browser | AI 浏览器是内置了 AI 助手的网页浏览器，助手能读懂当前打开的网页，并替用户执行点击、填表、比较、下单等操作。 | 中级 | 有出处 |
| [**AI 生成内容检测**](https://geoxuexi.cn/glossary/ai-content-detection/) | AI-Generated Content Detection、AI 检测、AIGC 检测 | AI 生成内容检测是用程序判断一段文字、一张图片是否由 AI 生成的技术，给出的是一个概率，会把人写的判成 AI 写的，也会漏掉 AI 写的。 | 中级 | 有出处 |
| [**AIGC**](https://geoxuexi.cn/glossary/aigc/) | AI-Generated Content、人工智能生成内容、AI 生成内容 | AIGC 是“人工智能生成内容”的英文缩写，指用 AI 生成的文字、图片、音频、视频等内容，也指这种生产内容的方式。 | 入门 | 有出处 |
| [**API**](https://geoxuexi.cn/glossary/api/) | API (Application Programming Interface)、接口、开发者接口 | API 是一个软件开放给其他软件调用的接口，规定了怎样发请求、会得到什么样的回复。 | 入门 | 有出处 |
| [**BERT**](https://geoxuexi.cn/glossary/bert/) | BERT 模型、双向编码器 | BERT 是 Google 的研究者 2018 年发表的一种语言模型，它读一句话时会同时参考每个词左右两边的上下文。 | 中级 | 有出处 |
| [**Common Crawl**](https://geoxuexi.cn/glossary/common-crawl/) | CCBot、公共爬取 | Common Crawl 是一家美国非营利机构，用自己的爬虫 CCBot 抓取公开网页，并把抓到的数据免费提供给任何人使用。 | 中级 | 有出处 |
| [**MCP**](https://geoxuexi.cn/glossary/mcp/) | Model Context Protocol、模型上下文协议、Model Context Protocol | MCP（模型上下文协议）是一套开源标准，规定 AI 应用怎样连接外部的数据源和工具。 | 高级 | 有出处 |
| [**NLWeb**](https://geoxuexi.cn/glossary/nlweb/) | Natural Language Web、自然语言网络 | NLWeb 是微软 2025 年 5 月 19 日发布的开放项目，目标是让任何网站都能方便地加上自然语言问答接口，人和 AI 智能体都可以直接向网站提问。 | 高级 | 有出处 |
| [**Token**](https://geoxuexi.cn/glossary/token/) | 词元、令牌 | Token 是大模型处理文字时使用的基本单位，一段话先被切成一个个 Token 再交给模型。 | 入门 | 有出处 |
| [**Transformer**](https://geoxuexi.cn/glossary/transformer/) | Transformer 架构、Transformer 模型 | Transformer 是一种神经网络结构，靠“注意力”机制让一句话里的每个词都能直接参考其他所有词。 | 高级 | 有出处 |

## 数据文件

[`terms.json`](terms.json) 是全部词条的结构化数据：词条名、英文名、别名、领域、分类、级别、出处类型、摘要、网址。可以直接拿去做检索、对照表或自己的工具。

## 参与

- 想看哪个词、发现哪里写错了、有更好的出处：[提一个 Issue](../../issues/new/choose)。
- README 和 `terms.json` 由脚本从 GEO学习网的词条自动生成，请不要直接改这两个文件，改动会在下次更新时被覆盖。

## 引用与许可

内容采用 [CC BY-NC 4.0](LICENSE)：可以转载和改编，需注明“来源：GEO学习网（geoxuexi.cn）”并附词条链接，不得用于商业用途。

---

<div align="center">

由 [GEO学习网](https://geoxuexi.cn/) 维护 · 自己做 GEO，让豆包推荐你

</div>
