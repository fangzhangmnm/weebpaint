// GPT-6（小版本、变体未知）· Codex · 2026-12-29
// Node 24+. Run after composing the site: node scripts/manual/build.mjs prod-tree site
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { resolve, join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { chapters } from './guide.mjs'
import assert from 'node:assert/strict'

const [source, dest] = process.argv.slice(2)
assert(source && dest && resolve(source) !== resolve(dest), 'Provide release source and separate site directory')
const load = path => import(pathToFileURL(resolve(source, 'src', path)))
const { WEEBPAINT_VERSION: APP_VERSION } = await load('version.ts')
import { shortcutsFromSource } from './keys.mjs'
const { S } = await load('i18n/strings.ts')
const read = file => readFileSync(file, 'utf8')
const css = read(new URL('./manual.css', import.meta.url))
const shell = read(join(source, 'index.html'))
const base = 'https://weebpaint.com/'
const en = base+'manual/', zh = en+'zh/'
const locales = {en, 'zh-Hans':zh, 'x-default':en}
const out = (name, data) => writeFileSync(join(dest,name),data)
const esc = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const icon = id => {
  const match = shell.match(new RegExp('<symbol id="'+id+'"[^>]*?(viewBox=[^>]*>[^]*?)</symbol>'))
  assert(match, id)
  return '<svg aria-hidden="true" '+match[1]+'</svg>'
}
const prose = s => esc(s).replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>')
  .replace(/\[([a-z-]+)\|([^\]]+)\]/g, (_,id,label)=>'<b class="button">'+icon(id)+label+'</b>')
const links = (tag='link') => Object.entries(locales).map(([lang,url]) =>
  '<'+tag+' rel="alternate" hreflang="'+lang+'" href="'+url+'"/>').join('\n')
const groups = shortcutsFromSource(read(join(source,'src/input.ts')), S)
const rowCount = groups.reduce((n, g) => n+g.actions.length, 0)
function shortcuts(isZh) {
  const lang = isZh ? 'zh' : 'en'
  return groups.map(({title,actions},i)=>{
    const key = isZh ? '按键' : 'Keys'
    const label = isZh ? '操作' : 'Action'
    return `<h3 id="keys-${i+1}"><a href="#keys-${i+1}">${esc(title[lang])}</a></h3>
      <table><thead><tr><th scope="col">${key}</th><th scope="col">${label}</th></tr></thead>
      <tbody>${actions.map(a=>`<tr><th scope="row">${a.keys.map(k=>'<kbd>'+esc(k)+'</kbd>').join(' / ')}</th>
      <td data-label="${label}">${esc(a.label[lang])}</td></tr>`).join('')}</tbody></table>`
  }).join('\n')
}
function page(c) {
  const t=(a,b)=>c?b:a
  const url=t(en,zh), lang=t('en','zh-Hans')
  const title=t('WeebPaint User Guide – Sketching, Line Art and Coloring','WeebPaint 使用手册｜草稿打形、勾线与上色')
  const desc=t('Sketch in your browser with WeebPaint. Reshape a face with Lasso and Liquify, redraw on a new layer, color with clipping masks and save a layered ORA file.',
    '从一张草稿开始，在浏览器里用 WeebPaint 的套索和液化改比例，另起一层重描、勾线，用剪贴蒙版上色。了解如何保存 ORA 工程、导出 PNG 和使用快捷键。')
  const keysTitle=t('Keyboard shortcuts','键盘快捷键')
  const list=[...chapters,['keys',keysTitle,keysTitle]]
  const img=base+'og-card-1200x630.jpg'
  const alt=t('WeebPaint drawing workspace','WeebPaint 绘画界面')
  const meta={'og:type':'article','og:site_name':'WeebPaint','og:locale':t('en_US','zh_CN'),'og:locale:alternate':t('zh_CN','en_US'),
    'og:title':title,'og:description':desc,'og:url':url,'og:image':img,'og:image:width':'1200','og:image:height':'630','og:image:alt':alt,
    'twitter:card':'summary_large_image','twitter:title':title,'twitter:description':desc,'twitter:image':img,'twitter:image:alt':alt}
  const open=t('Open WeebPaint','打开 WeebPaint')
  return `<!doctype html>
<html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><meta name="description" content="${desc}">
<link rel="canonical" href="${url}">${links()}
${Object.entries(meta).map(([k,v])=>`<meta ${k.startsWith('og:')?'property':'name'}="${k}" content="${esc(v)}">`).join('\n')}
<link rel="icon" href="/icon-32.png">
<style>${css}</style></head>
<body id="top"><header><a class="brand" href="/">WeebPaint</a>
<a class="lang" href="${t('/manual/zh/','/manual/')}" lang="${t('zh-Hans','en')}">${t('简体中文','English')}</a>
<a class="launch" href="/">${open} ↗</a></header>
<div class="wrap"><nav aria-label="${t('Contents','目录')}"><small>${t('In this guide','目录')}</small>
${list.map(([id,a,b],i)=>`<a href="#${id}"><i>0${i+1}</i>${t(a,b)}</a>`).join('')}
</nav><main>
<div class="hero"><small>WeebPaint &nbsp; / &nbsp; ${APP_VERSION.split('-')[0]}</small>
<h1>${t('User guide','使用手册')}</h1>
<p>Draw.</p></div>
${list.map(([id,a,b,steps],i)=>`<section id="${id}"><h2><a href="#${id}"><i>0${i+1}</i>${t(a,b)}</a></h2>
${steps?steps.map(([e,z])=>'<p>'+prose(t(e,z))+'</p>').join(''):`
<p>${t('Hold Space and drag to pan. On a touchscreen, pinch to zoom, twist to rotate, tap with two fingers to undo or three to redo.',
'按住空格拖动画布。在触屏上双指捏合缩放，转动双指旋转画布，双指轻点撤销，三指轻点重做。')}</p>
${shortcuts(c)}`}
<a class="back" href="#top">↑ ${t('Back to top','回到顶部')}</a></section>`).join('')}
<footer><a href="/">${open}</a> · <a href="https://github.com/fangzhangmnm/weebpaint">GitHub</a> · <a href="https://fangzhangmnm.itch.io/weebpaint">itch.io</a></footer>
</main></div></body></html>`
}
mkdirSync(join(dest,'manual/zh'),{recursive:true})
out('manual/index.html',page(false))
out('manual/zh/index.html',page(true))
out('robots.txt','User-agent: *\nAllow: /\nSitemap: '+base+'sitemap.xml\n')
out('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
<url><loc>${base}</loc></url>
${[en,zh].map(url=>'<url><loc>'+url+'</loc>'+links('xhtml:link')+'</url>').join('\n')}
</urlset>\n`)
// Only touch the assembled production entry. No changes to the installable app or the download bundles.
const entry = read(join(dest,'index.html'))
const help = '<link rel="help" href="/manual/">'
assert(entry.includes('</head>') && entry.includes('<body role="application">'))
if (!entry.includes(help)) out('index.html',entry.replace('</head>',help+'\n</head>')
  .replace('<body role="application">', '<body role="application"><noscript><a href="/manual/">WeebPaint user guide</a> · <a href="/manual/zh/">中文使用手册</a></noscript>'))
console.log(APP_VERSION, rowCount, 'keyboard rows per language')
