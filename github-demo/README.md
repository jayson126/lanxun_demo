# 澜巡智析 · 前端静态演示

基于智能视觉技术面向河湖航拍影像的污染研判系统 —— 前端界面静态演示版。

> ⚠️ 这是一个**静态演示**：界面、交互和 3D 登录场景可完整体验，
> 但识别、历史数据、法规问答等功能需要后端 API 支持，在纯静态环境下会显示"无数据"或加载失败，属正常现象。

## 快速预览（本地）

用任意静态服务器打开本目录即可：

```bash
npx serve .
# 或 python -m http.server 8000
```

浏览器访问提示的本地地址，点击登录页下方的「以游客身份进入演示」即可浏览全部页面。

## 部署到 GitHub Pages

### 方式一：网页上传（最简单）

1. 登录 GitHub，点右上角 **＋ → New repository**，仓库名例如 `lanxun-demo`，选 **Public**。
2. 进入仓库 → **Add file → Upload files**，把本文件夹（`github-demo`）里的**所有文件和目录**拖进去（`.nojekyll` 隐藏文件在文件管理器里显示为"显示隐藏文件项"后才能看到，也可以上传后通过网页新建同名文件）。
3. 点 **Commit changes**。
4. 进入仓库 **Settings → Pages → Build and deployment**：
   - Source 选 **Deploy from a branch**
   - Branch 选 `main`，目录选 **/(root)**，保存。
5. 几分钟后访问 `https://<你的用户名>.github.io/lanxun-demo/` 即可。

### 方式二：git 命令推送（适合习惯命令行）

```bash
cd github-demo
git init
git add -A
git commit -m "static demo"
# 替换为你的用户名和仓库名，先建好空仓库
git remote add origin https://github.com/<你的用户名>/lanxun-demo.git
git push -u origin main
```

之后在仓库 **Settings → Pages** 中把 Source 设为 **Deploy from a branch**，分支选 `main`、目录 `/ (root)`。

## 访客如何进入

- 打开首页会出现 3D 河流场景 + 登录表单。
- 点表单下方的 **「以游客身份进入演示」** 按钮，无需账号即可进入主界面浏览：
  首页概览、图片识别、热力图、识别历史、视频识别、监控大屏、法规问答、个人中心等页面。

## 说明

- 路由使用 **hash 模式**（如 `.../lanxun-demo/#/detect`），刷新和直接分享链接都不会 404。
- `404.html` 已配置为 SPA 兜底页，未知路径会回到应用入口。
- 资源均使用相对路径，仓库放子目录、根域名均可正常运行。
