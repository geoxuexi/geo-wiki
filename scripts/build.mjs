#!/usr/bin/env node
// 从 GEO学习网站点仓库的词条文件生成 README.md 和 terms.json。
// 用法：node scripts/build.mjs <站点仓库里 src/content/pages/glossary 的路径>
// 只取词条名、英文名、别名、领域、分类、级别、出处类型、摘要和网址，不复制正文。
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const dir = process.argv[2];
if (!dir) { console.error('用法：node scripts/build.mjs <glossary 目录>'); process.exit(1); }
const ROOT = new URL('..', import.meta.url).pathname;
const SITE = 'https://geoxuexi.net';
const DOMAINS = { geo: 'GEO', seo: 'SEO', search: '搜索引擎', ai: 'AI 技术' };
const LEVELS = { intro: '入门', mid: '中级', adv: '高级' };
const KINDS = { sourced: '有出处', house: '无统一口径', jargon: '行业俗称' };
const CATS = ['基础概念', 'AI 怎么回答', '网站技术', '内容与渠道', '指标与测量', '行业与黑话', '合规', 'SEO 基础', '搜索引擎原理', 'AI 模型与应用'];

const str = (fm, key, indent = '') => { const m = fm.match(new RegExp(`^${indent}${key}: (.*)$`, 'm')); return m ? m[1].trim().replace(/^"(.*)"$/, '$1') : undefined; };
const list = (fm, key) => { const m = fm.match(new RegExp(`^  ${key}: \\[(.*)\\]$`, 'm')); return m ? [...m[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]) : []; };

const terms = [];
for (const f of readdirSync(dir).filter((f) => f.endsWith('.md') && f !== 'index.md').sort()) {
  const fm = readFileSync(join(dir, f), 'utf8').split(/^---$/m)[1] ?? '';
  if (!/^term:$/m.test(fm) || str(fm, 'draft') === 'true') continue;
  const slug = f.replace(/\.md$/, '');
  terms.push({
    slug, name: str(fm, 'short') ?? str(fm, 'title'), en: str(fm, 'en', '  '), aliases: list(fm, 'aliases'),
    domain: str(fm, 'domain', '  '), category: str(fm, 'cat', '  '), level: str(fm, 'level', '  ') ?? 'intro', kind: str(fm, 'kind', '  '),
    definition: str(fm, 'description'), url: `${SITE}/glossary/${slug}/`, updated: str(fm, 'updated'),
  });
}
if (terms.length < 5) { console.error(`只读到 ${terms.length} 个词条，路径可能不对，不生成。`); process.exit(1); }

const coll = new Intl.Collator('zh-CN-u-co-pinyin');
terms.sort((a, b) => coll.compare(a.name, b.name));
const today = new Date(Date.now() + 8 * 3600e3).toISOString().slice(0, 10);
const latest = terms.map((t) => t.updated).filter(Boolean).sort().pop() ?? today;

writeFileSync(join(ROOT, 'terms.json'), JSON.stringify({
  name: 'GEO 百科', source: `${SITE}/glossary/`, license: 'CC BY-NC 4.0', updated: latest, count: terms.length,
  domains: DOMAINS, levels: LEVELS, kinds: KINDS,
  terms: terms.map(({ updated, ...t }) => Object.fromEntries(Object.entries(t).filter(([, v]) => v !== undefined && !(Array.isArray(v) && !v.length)))),
}, null, 2) + '\n');

const first = (s) => { const m = s.match(/^.*?[。！？]/); return (m ? m[0] : s).replace(/\|/g, '｜'); };
const cats = [...CATS, ...new Set(terms.map((t) => t.category).filter((c) => !CATS.includes(c)))].filter((c) => terms.some((t) => t.category === c));
const count = (k, v) => terms.filter((t) => t[k] === v).length;
const anchor = (c) => c.toLowerCase().replace(/\s+/g, '-');

const md = `<div align="center">

# GEO 百科

**GEO（生成式引擎优化）中文术语词典：每个词一句话讲清楚，并标明出处**

[![词条](https://img.shields.io/badge/词条-${terms.length}-2563eb)](${SITE}/glossary/)
[![更新](https://img.shields.io/badge/更新-${latest.replace(/-/g, '--')}-16a34a)](${SITE}/glossary/)
[![目标](https://img.shields.io/badge/目标-300_个-f59e0b)](#这是什么)
[![License](https://img.shields.io/badge/License-CC_BY--NC_4.0-64748b)](LICENSE)
[![网站](https://img.shields.io/badge/网站-geoxuexi.net-0ea5e9)](${SITE}/)

[全部词条](${SITE}/glossary/) · [7 天免费课](${SITE}/start/) · [AI 引用榜](${SITE}/data/) · [提词条建议](../../issues/new/choose)

</div>

## 这是什么

GEO 行业的术语和黑话很多，说法又互相打架。这里把它们逐个解释清楚：GEO、SEO、搜索引擎、AI 技术四个领域，目前 ${terms.length} 个词条，目标 300 个，每天更新。

本仓库只放**词条名、一句话定义和链接**。完整的解释（例子、和 GEO 有什么关系、容易混淆的地方、参考来源）在 [GEO学习网](${SITE}/glossary/) 的词条页，点词条名就能打开。

每个词条都标了出处类型：

| 标记 | 意思 |
|---|---|
| 有出处 | 有论文、标准或官方文档可查，词条页里列出了链接 |
| 无统一口径 | 行业里各家算法不一样，写的是 GEO学习网的算法 |
| 行业俗称 | 从业者的口头说法，没有权威定义 |

## 目录

${cats.map((c) => `- [${c}](#${anchor(c)})（${count('category', c)}）`).join('\n')}

按领域：${Object.entries(DOMAINS).filter(([k]) => count('domain', k)).map(([k, v]) => `${v} ${count('domain', k)}`).join(' · ')}

${cats.map((c) => `## ${c}

| 词条 | 英文 / 别名 | 一句话定义 | 级别 | 出处 |
|---|---|---|---|---|
${terms.filter((t) => t.category === c).map((t) => `| [**${t.name.replace(/\|/g, '｜')}**](${t.url}) | ${[t.en, ...t.aliases.slice(0, 2)].filter(Boolean).join('、') || '—'} | ${first(t.definition)} | ${LEVELS[t.level]} | ${KINDS[t.kind]} |`).join('\n')}
`).join('\n')}
## 数据文件

[\`terms.json\`](terms.json) 是全部词条的结构化数据：词条名、英文名、别名、领域、分类、级别、出处类型、摘要、网址。可以直接拿去做检索、对照表或自己的工具。

## 参与

- 想看哪个词、发现哪里写错了、有更好的出处：[提一个 Issue](../../issues/new/choose)。
- README 和 \`terms.json\` 由脚本从 GEO学习网的词条自动生成，请不要直接改这两个文件，改动会在下次更新时被覆盖。

## 引用与许可

内容采用 [CC BY-NC 4.0](LICENSE)：可以转载和改编，需注明“来源：GEO学习网（geoxuexi.net）”并附词条链接，不得用于商业用途。

---

<div align="center">

由 [GEO学习网](${SITE}/) 维护 · 自己做 GEO，让豆包推荐你

</div>
`;
writeFileSync(join(ROOT, 'README.md'), md);
console.log(`已生成：${terms.length} 个词条，最近更新 ${latest}`);
