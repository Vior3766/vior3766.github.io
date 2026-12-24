# 上线与搜索引擎收录步骤（GitHub Pages · vicky-zhang）

目标地址：**https://vicky-zhang.github.io**
仓库名必须叫 `vicky-zhang.github.io`（GitHub 的硬性规则：个人主页仓库要和用户名同名，
地址才会是 `https://用户名.github.io` 而不是 `https://用户名.github.io/仓库名`）。

---

## 第 1 步：在 GitHub 上建仓库

1. 登录 GitHub → 右上角 **+** → **New repository**
2. Repository name 填：`vicky-zhang.github.io`
3. 选 **Public**（公开）
4. **不要**勾选 "Add a README"、"Add .gitignore"、"Choose a license"（保持空仓库）
5. 点 **Create repository**

---

## 第 2 步：把本地文件推上去

在项目目录里执行（路径按你本机为准）：

```bash
cd "/Users/viors/WorkBuddy AI/2026-12-24-22-06-20"

# 已初始化好 git 并做过首次提交，直接加远程并推送
git remote add origin https://github.com/vicky-zhang/vicky-zhang.github.io.git
git push -u origin main
```

推送时会要求认证：

- **方式 A（推荐）**：用 GitHub 的 **Personal Access Token** 当密码。
  生成：GitHub → 头像 → Settings → Developer settings → Personal access tokens →
  Tokens (classic) → Generate new token → 勾 `repo` → 生成后复制（只显示一次）。
  推送时 username 填 `vicky-zhang`，password 粘这个 token。
- **方式 B**：装 GitHub Desktop 图形客户端，选 "Add existing repository" 再 Publish。

---

## 第 3 步：开启 GitHub Pages

1. 进入仓库 → **Settings** → 左侧 **Pages**
2. **Build and deployment** → Source 选 **Deploy from a branch**
3. Branch 选 `main`，文件夹选 `/ (root)` → **Save**
4. 等 1~2 分钟，页面顶部会出现
   "Your site is live at https://vicky-zhang.github.io/"

---

## 第 4 步：验证上线

浏览器打开 https://vicky-zhang.github.io/ ，应该看到完整作品集。
再确认两个文件能访问：

- https://vicky-zhang.github.io/robots.txt
- https://vicky-zhang.github.io/sitemap.xml

---

## 第 5 步：提交给搜索引擎（关键，否则搜不到）

### 百度
1. 打开 https://ziyuan.baidu.com → 登录
2. **用户中心 → 站点管理 → 添加网站**
3. 填 `https://vicky-zhang.github.io/`
4. 验证归属，选「文件验证」：
   - 下载它给的 `baidu_verify_xxxx.html`
   - 放到项目根目录 → `git add . && git commit -m "add baidu verify" && git push`
   - 等 1 分钟 → 回到百度点「验证」
5. 验证通过后 → **普通收录 → sitemap** → 提交 `https://vicky-zhang.github.io/sitemap.xml`

> 也可以选 HTML 标签验证，把给的 `<meta>` 贴进 `index.html` 的 `<head>` 再推送。

### Google
1. 打开 https://search.google.com/search-console
2. **添加资源 → 网址前缀** → 填 `https://vicky-zhang.github.io/`
3. 验证方式选「HTML 标记」→ 把给的
   `<meta name="google-site-verification" content="...">` 贴进 `<head>` → 推送 → 验证
4. 左侧 **站点地图** → 填 `sitemap.xml` → 提交

### Bing
https://www.bing.com/webmasters → 添加站点 → 同样验证 → 提交 sitemap。
（Bing 的数据也会被部分 AI 搜索工具读取，值得做。）

---

## 第 6 步：加速收录

- 把 https://vicky-zhang.github.io 填进你的 **GitHub 个人主页 Bio 的 Website 字段**
  （GitHub → 头像 → Your profile → 编辑 → Website）
- 放进 **知乎 / 小红书 / 领英 / 牛客网** 的个人简介
- 搜索引擎顺着外链爬过来，比干等 sitemap 快得多

---

## 以后改内容怎么更新

```bash
cd "/Users/viors/WorkBuddy AI/2026-12-24-22-06-20"
git add .
git commit -m "更新内容说明"
git push
```

推送后 GitHub Pages 会自动重新部署，1~2 分钟生效。

---

## 已就绪的文件（本轮）

| 文件 | 作用 |
|---|---|
| `index.html` | 已把 canonical / og:url / og:image 全部换成 `https://vicky-zhang.github.io` |
| `sitemap.xml` | `<loc>` 已指向正式域名 |
| `robots.txt` | `Sitemap:` 已指向正式域名 |
| `404.html` | 自定义 404 页，带返回作品集的入口 |
| `.gitignore` | 排除 `.workbuddy-ai/`、`.DS_Store` 等 |
| `.git/` | 已初始化并完成首次提交（分支 `main`） |

> 注：`DEPLOY-SEO.md` 里原有的 Cloudflare / Vercel / WorkBuddy 发布方式仍然有效，
> 但当前选定的是 GitHub Pages，按本文档走即可。
