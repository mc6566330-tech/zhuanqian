# 自动赚钱项目 - AI工具导航站
# 一键启动：npm start

## 🚀 启动
```bash
npm start
# 或
node index.js
```

## 💰 赚钱模式
| 方式 | 说明 |
|------|------|
| **推广链接** | 每个工具页都有推广链接（可替换为你的联盟ID） |
| **广告位** | 侧栏、横幅、内嵌广告（可接入AdSense） |
| **SEO流量** | sitemap.xml + robots.txt 已配置，利于搜索引擎 |
| **Affiliate** | 引导用户注册Cursor、ChatGPT等付费服务 |

## 🗺️ 页面结构
- `/` - 首页：推荐工具、分类、最新文章
- `/tools` - 工具列表（支持分类筛选）
- `/tools/:name` - 工具详情页
- `/articles` - 文章列表
- `/articles/:slug` - 文章详情
- `/sitemap.xml` - 站点地图（SEO）
- `/robots.txt` - 搜索引擎配置

## ⚙️ 自动任务
每日 6:00 AM 自动执行内容更新（可修改cron配置）

## 🔧 修改广告
编辑 `index.js` 中的 `adS`、`adB`、`adC` 变量，替换为你的推广链接

## 🌐 部署推荐
- **免费**: Railway / Render / Vercel / Fly.io
- **付费**: 阿里云ECS / 腾讯云轻量服务器
