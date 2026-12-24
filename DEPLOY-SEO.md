# 上线与搜索引擎收录步骤（GitHub Pages · Vior3766）

## ✅ 已上线

**站点地址：https://vior3766.github.io/**
**仓库地址：https://github.com/Vior3766/vior3766.github.io**

已于 2026-12-25 完成部署并验证：
- 首页、`styles.css`、`script.js`、`404.html`、`robots.txt`、`sitemap.xml` 全部返回 200
- `assets/` 下 4 个文件（两张项目截图、抠图人像、简历 PDF）全部 200，含中文文件名
- 浏览器实测渲染正常，无控制台报错，导航高亮、图片、交错布局均正常

---

## 关于域名

GitHub Pages 的根路径地址跟**账号用户名**绑定，不是仓库名。

本账号实际登录名是 **`Vior3766`**（不是最初填的 `vicky-zhang`），所以：

| 项 | 值 |
|---|---|
| 账号 | `Vior3766` |
| 仓库名 | `vior3766.github.io`（**必须与用户名完全一致**，否则地址会变成 `vior3766.github.io/仓库名/`） |
| 站点地址 | `https://vior3766.github.io/` |

> 如果以后想把用户名改成 `vicky-zhang`：GitHub → Settings → Account → Change username。
> 改完后站点地址会自动跟着变，此时需要把本项目里 4 处旧域名替换掉并重新推送。

**需要替换域名的 4 个位置**（如果将来换用户名）：
| 文件 | 位置 |
|---|---|
| `index.html` | `canonical`、`og:url`、`og:image`、`twitter:image` |
| `404.html` | `canonical`、返回按钮的 href |
| `sitemap.xml` | `<loc>` |
| `robots.txt` | `Sitemap:` 行 |

---

## 以后更新内容

```bash
cd "/Users/viors/WorkBuddy AI/2026-12-24-22-06-20"
git add .
git commit -m "更新内容说明"
git push
```

推送后 GitHub Pages 自动重新部署，约 1~2 分钟生效。

> ⚠️ **本机注意**：`git push` 走 HTTPS 时可能报 `CONNECT tunnel failed, response 502`
> （代理对 git 的 CONNECT 隧道不兼容，但 curl 正常）。两种解法：
> 1. 临时关掉代理后重试：`env -u HTTPS_PROXY -u https_proxy git push`
> 2. 用 API 直传（绕过 git 传输层），见本文件末尾的脚本

---

## 提交给搜索引擎（还没做，这步决定能否被搜到）

### 百度
1. 打开 https://ziyuan.baidu.com → 登录
2. **用户中心 → 站点管理 → 添加网站** → 填 `https://vior3766.github.io/`
3. 验证归属，选「文件验证」：
   - 下载 `baidu_verify_xxxx.html`
   - 放到项目根目录 → `git add . && git commit -m "add baidu verify" && git push`
   - 等 1 分钟 → 回百度点「验证」
4. 验证通过 → **普通收录 → sitemap** → 提交 `https://vior3766.github.io/sitemap.xml`

### Google
1. 打开 https://search.google.com/search-console
2. **添加资源 → 网址前缀** → 填 `https://vior3766.github.io/`
3. 验证选「HTML 标记」→ 把给的
   `<meta name="google-site-verification" content="...">` 贴进 `index.html` 的 `<head>` → 推送 → 验证
4. 左侧 **站点地图** → 填 `sitemap.xml` → 提交

### Bing
https://www.bing.com/webmasters → 添加站点 → 同样验证 → 提交 sitemap。

---

## 加速收录

- 把 https://vior3766.github.io 填进 **GitHub 个人主页 Bio 的 Website 字段**
  （GitHub → 头像 → Your profile → 编辑 → Website）
- 放进 **知乎 / 小红书 / 领英 / 牛客网** 的个人简介
- 搜索引擎顺着外链爬过来，比干等 sitemap 快得多

---

## 附：本机网络环境备注

- 系统代理：`HTTP_PROXY/HTTPS_PROXY=http://127.0.0.1:56863`
- `curl` 走代理正常，但 `git push` 走同一代理报 CONNECT tunnel 502 → git 对代理的 CONNECT 兼容性差
- 浏览器自动化需加 `--proxy-bypass 127.0.0.1,localhost` 并清空代理环境变量，否则 localhost 连不上
- API 直传脚本（已验证可用，13 个文件一次性上传成功）：见下方 `/tmp/gh_push.py` 同款逻辑，
  核心是 Git Data API：`git/blobs` → `git/trees` → `git/commits` → `git/refs`

---

## 文件清单

| 文件 | 作用 |
|---|---|
| `index.html` | 主页面，6 个板块 |
| `styles.css` | 设计系统与全部样式 |
| `script.js` | 导航高亮、移动端菜单、进场动画、卡片微交互 |
| `404.html` | 自定义 404 页 |
| `sitemap.xml` | 站点地图 |
| `robots.txt` | 爬虫指令 |
| `assets/work-lotus.jpg` | 莲花 GO 项目截图 |
| `assets/work-meican.jpg` | 美餐项目截图 |
| `assets/portrait-cutout.png` | 透明抠图人像 |
| `assets/张佳慧-产品经理.pdf` | 简历（当前页面未挂链接，可自行添加下载入口） |
| `.gitignore` | 排除 `.workbuddy-ai/`、`.DS_Store` |
