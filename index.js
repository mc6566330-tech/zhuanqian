const express=require("express");
const exphbs=require("express-handlebars").engine;
const cron=require("cron").CronJob;
const path=require("path");
const fs2=require("fs");
const app=express();
const PORT=process.env.PORT||3000;
const SN="AI工具导航 | AI Tools Hub";
const SU="https://aitools-hub.com";
app.use(require("compression")());
app.use(require("morgan")("combined"));
app.use(express.static("public"));
app.engine("hbs",exphbs({extname:".hbs",defaultLayout:"main",helpers:{eq:(a,b)=>a===b}}));
app.set("view engine","hbs");
const DD=path.join(__dirname,"data");
if(!fs2.existsSync(DD))fs2.mkdirSync(DD,{recursive:true});
var tools=[
{name:"ChatGPT",url:"https://chatgpt.com",desc:"OpenAI官方对话AI，支持文本生成、编程、分析等",category:"对话AI",tags:["对话","写作","编程"],score:9.8},
{name:"Claude",url:"https://claude.ai",desc:"Anthropic推出的智能对话助手，擅长长文分析和创作",category:"对话AI",tags:["对话","写作","分析"],score:9.7},
{name:"Gemini",url:"https://gemini.google.com",desc:"Google多模态AI，支持文本、图片、代码理解",category:"对话AI",tags:["对话","多模态","编程"],score:9.5},
{name:"Midjourney",url:"https://midjourney.com",desc:"顶级AI图像生成工具，艺术风格出众",category:"图像生成",tags:["图像","设计","艺术"],score:9.6},
{name:"DALL-E 3",url:"https://openai.com/dall-e-3",desc:"OpenAI文本生成图像工具，创意无限",category:"图像生成",tags:["图像","创意","设计"],score:9.4},
{name:"Stable Diffusion",url:"https://stability.ai",desc:"开源AI图像生成模型，可本地部署",category:"图像生成",tags:["图像","开源","本地"],score:9.2},
{name:"GitHub Copilot",url:"https://github.com/features/copilot",desc:"AI编程助手，支持多种IDE和语言",category:"编程开发",tags:["编程","代码","效率"],score:9.6},
{name:"Cursor",url:"https://cursor.com",desc:"AI原生代码编辑器，智能编程体验",category:"编程开发",tags:["编程","编辑器","AI"],score:9.5},
{name:"Windsurf",url:"https://codeium.com/windsurf",desc:"AI驱动IDE，智能代码补全",category:"编程开发",tags:["编程","编辑器","效率"],score:9.3},
{name:"Perplexity",url:"https://perplexity.ai",desc:"AI搜索引擎，带引用来源的智能回答",category:"搜索工具",tags:["搜索","研究","资讯"],score:9.5},
{name:"Notion AI",url:"https://notion.so/product/ai",desc:"集成AI的笔记和协作平台",category:"效率工具",tags:["笔记","写作","协作"],score:9.3},
{name:"Gamma",url:"https://gamma.app",desc:"AI生成PPT、文档、网页设计",category:"效率工具",tags:["演示","设计","文档"],score:9.1},
{name:"Runway",url:"https://runwayml.com",desc:"AI视频生成和编辑平台",category:"视频生成",tags:["视频","编辑","创作"],score:9.3},
{name:"Suno",url:"https://suno.com",desc:"AI音乐生成，文本转歌曲",category:"音频生成",tags:["音乐","音频","创作"],score:9.2},
{name:"ElevenLabs",url:"https://elevenlabs.io",desc:"AI语音合成，声音逼真自然",category:"音频生成",tags:["语音","配音","合成"],score:9.4}
];
function loadT(){try{return JSON.parse(fs2.readFileSync(path.join(DD,"tools.json")))}catch{return tools}}
function saveT(d){fs2.writeFileSync(path.join(DD,"tools.json"),JSON.stringify(d,null,2))}
if(!fs2.existsSync(path.join(DD,"tools.json")))saveT(tools);
var adS='<div class="ad-card"><div class="ad-label">🎯 赞助推荐</div><div class="ad-content"><h4><a href="https://cursor.com/?ref=ait" target="_blank" rel="nofollow sponsored">Cursor - AI代码编辑器</a></h4><p>用AI加速编程，免费试用</p></div></div>';
var adB='<div class="ad-banner"><div class="ad-label">📢 推广</div><a href="https://chatgpt.com" target="_blank" rel="nofollow sponsored">ChatGPT Plus - 解锁全部AI能力</a></div>';
var adC='<div class="ad-inline"><span class="ad-label-small">💡 推荐</span><a href="https://github.com/features/copilot" target="_blank" rel="nofollow sponsored">GitHub Copilot - 你的AI编程搭档</a></div>';
var acfg={sidebar:adS,banner:adB,inContent:adC};
var articles=[
{title:"2025年最值得使用的10款免费AI工具",slug:"top-10-free-ai-tools-2025",excerpt:"盘点2025年性价比最高的免费AI工具，从对话到图像一网打尽。",content:"2025年最值得使用的免费AI工具推荐，从ChatGPT到Midjourney应有尽有。"},
{title:"ChatGPT vs Claude vs Gemini：三大AI助手对比评测",slug:"chatgpt-vs-claude-vs-gemini",excerpt:"深度对比三大主流AI助手的优缺点，帮你选择最适合的工具。",content:"在AI助手领域ChatGPT、Claude和Gemini三足鼎立，各有所长。"},
{title:"AI工具变现指南：普通人如何用AI赚钱",slug:"ai-tools-monetization-guide",excerpt:"介绍利用AI工具进行内容创作、编程开发等变现方式。",content:"AI工具不仅提高效率，更创造了大量赚钱机会，AI写作、AI绘画等方向都有广阔空间。"},
{title:"2025年AI编程工具横评：Cursor vs Copilot vs Windsurf",slug:"ai-coding-tools-comparison-2025",excerpt:"深入对比三大AI编程助手，找到最适合你的开发利器。",content:"AI编程助手已经彻底改变了软件开发的方式，三大工具各有特色。"},
{title:"AI绘画工具入门指南：从Midjourney到Stable Diffusion",slug:"ai-art-tools-beginners-guide",excerpt:"零基础学习AI绘画，掌握主流图像生成工具。",content:"AI绘画让每个人都能成为艺术家，Midjourney、DALL-E 3、Stable Diffusion各有千秋。"}
];
app.get("/",(req,res)=>{var t=loadT();var cats=[...new Set(t.map(x=>x.category))];var f=t.sort((a,b)=>b.score-a.score).slice(0,6);res.render("pages/home",{tools:f,categories:cats,seoArticles:articles.slice(0,3),siteName:SN,keywords:"AI工具,人工智能,ChatGPT,AI导航",ads:acfg});});
app.get("/tools",(req,res)=>{var t=loadT();var cat=req.query.category;var f=cat?t.filter(x=>x.category===cat):t;var cats=[...new Set(t.map(x=>x.category))];res.render("pages/tools",{tools:f,categories:cats,currentCategory:cat,siteName:SN,keywords:"AI工具",ads:acfg});});
app.get("/tools/:name",(req,res)=>{var t=loadT();var tool=t.find(x=>x.name.toLowerCase()===req.params.name.toLowerCase());if(!tool)return res.status(404).render("pages/404",{siteName:SN});var related=t.filter(x=>x.category===tool.category&&x.name!==tool.name).slice(0,4);res.render("pages/tool-detail",{tool,related,siteName:SN,keywords:"AI工具",ads:acfg});});
app.get("/articles",(req,res)=>{res.render("pages/articles",{articles,siteName:SN,keywords:"AI工具",ads:acfg});});
app.get("/articles/:slug",(req,res)=>{var a=articles.find(x=>x.slug===req.params.slug);if(!a)return res.status(404).render("pages/404",{siteName:SN});res.render("pages/article",{article:a,siteName:SN,keywords:"AI工具",ads:acfg});});
app.get("/sitemap.xml",(req,res)=>{var t=loadT();var u="";u+="<url><loc>"+SU+"/</loc><priority>1.0</priority></url>";u+="<url><loc>"+SU+"/tools</loc><priority>0.9</priority></url>";u+="<url><loc>"+SU+"/articles</loc><priority>0.8</priority></url>";t.forEach(x=>{u+="<url><loc>"+SU+"/tools/"+encodeURIComponent(x.name.toLowerCase())+"</loc><priority>0.7</priority></url>";});articles.forEach(x=>{u+="<url><loc>"+SU+"/articles/"+x.slug+"</loc><priority>0.7</priority></url>";});res.header("Content-Type","application/xml");res.send("<?xml version=\"1.0\" encoding=\"UTF-8\"?><urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">"+u+"</urlset>");});
app.get("/robots.txt",(req,res)=>{res.type("text/plain");res.send("User-agent: *\nAllow: /\nSitemap: "+SU+"/sitemap.xml\n");});
new cron("0 6 * * *",()=>{fs2.appendFileSync(path.join(DD,"cron.log"),"["+new Date().toISOString()+"] ok\n");console.log("[cron] daily update");},null,true,"Asia/Shanghai");
app.listen(PORT,"0.0.0.0",()=>{console.log("OK "+SN+" http://localhost:"+PORT);});