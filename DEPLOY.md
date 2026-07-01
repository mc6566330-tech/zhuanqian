# ============================================
# 🚀 一键部署指南
# ============================================
# 只需要 5 分钟，完全免费
# ============================================

# ----- 第一步：推送到 GitHub（40秒）-----
# 在终端执行以下命令（把 YOUR_USERNAME 换成你的 GitHub 用户名）：
#
# git remote add origin https://github.com/YOUR_USERNAME/zhuanqian.git
# git push -u origin master
#
# ⚡ 如果没创建仓库：先去 https://github.com/new 新建一个叫 zhuanqian 的仓库
#   不要勾选任何初始化选项，建好空仓库就行

# ----- 第二步：部署到 Render（2分钟）-----
# 1. 打开 https://dashboard.render.com/select-repo?type=web
# 2. 用 GitHub 登录
# 3. 选择刚才的 zhuanqian 仓库
# 4. 填写配置：
#    ┌────────────────────────────────────────────┐
#    │ Name:         ai-tools-hub                 │
#    │ Region:       Singapore                    │
#    │ Branch:       master                       │
#    │ Build Command: npm install                 │
#    │ Start Command: npm start                   │
#    │ Plan:         Free                         │
#    └────────────────────────────────────────────┘
# 5. 点击 "Create Web Service"
# 6. 等 2 分钟部署完成 🎉

# ----- 第三步：验证（1分钟）-----
# 访问 https://ai-tools-hub.onrender.com
# 或者看你 Render 分配的 URL

# ----- 赚钱优化 -----
# 部署后去 index.js 里修改推广链接为你自己的 Affiliate ID
# 在 Render Dashboard 的 Environment 里可以添加环境变量
