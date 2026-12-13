# affectUI 组件库 · 手机离线预览

把 [affectUI](https://github.com/flohoeller/affectui) 的 75 个免费组件打包成一个 Android WebView 应用，在手机上离线浏览、搜索、收藏，并在 Clean / Classic 两套风格之间切换。

## 下载安装

到 [Releases](https://github.com/qiuli55/affectui-showcase/releases) 页面下载最新的 `affectui-showcase.apk`，用手机浏览器打开并安装（需要允许「安装未知来源应用」）。

- 包名：`com.affectui.showcase`
- 要求：Android 8.0 及以上
- 大小：约 470 KB，所有组件和站点都打包在 APK 内，安装后完全离线可用

## 功能

- 75 个免费组件：Agent 专用组件、表单输入、按钮、反馈、菜单与浮层、数据展示、区块、插画、动效
- 每个组件都是可交互的实时演示，不是截图
- 搜索（中文、英文名、标签）、分类筛选、收藏（保存在本机）
- Clean / Classic 风格一键切换，深色 / 浅色主题切换（同步系统状态栏颜色）
- 每个组件附带 shadcn CLI 安装命令和导入语句，可一键复制

## 从源码构建

需要 Node.js 20+、JDK 17、Android build-tools 34 和 Android 平台 34（不需要 Gradle）。

```bash
# 两个仓库并排放置
git clone https://github.com/flohoeller/affectui.git
git clone https://github.com/qiuli55/affectui-showcase.git
cd affectui-showcase

npm install
./android/build.sh
```

构建产物为项目根目录下的 `affectui-showcase.apk`。如果 SDK 路径不同，可通过环境变量 `ANDROID_BUILD_TOOLS` 和 `ANDROID_PLATFORM_JAR` 指定。

首次构建会在 `android/keystore/` 生成签名密钥，之后复用同一密钥，新版本可以直接覆盖安装。

## 目录结构

- `src/` 展示页源码（React 19 + Vite）
  - `demos/` 每个组件的演示代码，按分类分组
  - `registry.ts` 组件清单：中文名、分类、说明、标签
- `android/` WebView 壳
  - `src/.../MainActivity.java` 把打包进 assets 的站点映射到本地 https 源
  - `res/` 图标、启动画面、主题
  - `icon/gen.py` 生成旧版 PNG 图标
  - `build.sh` 编译、对齐、签名

## 许可

affectUI 组件以 MIT 协议发布，作者 Florian Höller。展示页代码同样采用 MIT 协议。
