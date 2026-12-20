# 蛋白质化学合成 · Chemical Protein Synthesis

[GitHub Pages 在线阅读](https://arcacdx49.github.io/chemical-protein-synthesis/) · [在线完整版与求索](https://chemical-protein-synthesis.arcacdx49.chatgpt.site/) · [查看前端](app/page.tsx) · [查看问答服务](worker/qa.ts)

一个中文学术网站，围绕三个问题组织材料。肽段怎样制备？两段肽如何在水中形成肽键？哪些实验能验证合成产物的结构与功能？

- **肽段与连接**　固相肽合成循环、研究时间线、天然化学连接的四步读图和机理证据。
- **合成案例**　组蛋白 H1.2、促红细胞生成素等案例，配有原始文献链接和中文读图提示。
- **阅读工具**　全文关键词搜索、术语提示、图片放大、拓展阅读筛选和移动端目录。
- **求索**　问答服务按对话检索网站证据、处理上传的图片与文档，并把问题关联到相应章节。

## 本地运行

需要 Node.js 22.13 或更高版本和 npm。在仓库根目录执行下列命令。

~~~sh
npm ci
npm run dev
~~~

打开终端显示的本地地址。静态版本无需数据库或密钥。运行以下命令检查类型、生成静态网页并启动预览。

~~~sh
npm run check
npm run build
npm run preview
~~~

## GitHub Pages

选择仓库的 Settings → Pages → Deploy from a branch，来源为 main 分支的 /docs。仓库包含已生成的网页。修改源码后，运行 npm run build 并将更新的 docs 和源码一起提交。

GitHub Pages 版的「求索」打开在线完整版并保留当前章节。在完整版点击「求索」即可使用问答、上传和历史记录。Pages 不接收问答内容，也不存放服务端密钥。

## 自托管问答服务

前端使用 React、Vite、Glisse 和 Morphicons。可选的 Worker 提供同源 /api/qa，D1 保存分会话的问答记录。自托管实例具有独立的匿名访客记录。这里不包含原站的用户身份、密钥、数据库或会话。

1. 运行 npm run build:worker 生成带问答抽屉的 dist。
2. 在本机根目录的 .dev.vars 中设置 DEEPSEEK_API_KEY。这个文件仅供本地使用，勿把密钥写入网页或 VITE_ 开头的变量。
3. 运行下列命令建立本地数据库并启动测试服务。

~~~sh
npx wrangler d1 migrations apply DB --local
npx wrangler dev --local
~~~

如需发布到自己的 Workers 账户，使用独立的 D1 实例。将 wrangler.jsonc 中的数据库占位值替换为自己的数据库 ID。远程实例需应用 drizzle 目录中的迁移，通过 Workers Secrets 配置 DEEPSEEK_API_KEY。对公网开放前，请设置访问控制、调用额度和数据保留规则。模型调用可能产生费用，上传内容会由相应的模型服务处理。

## 源码与资料

| 目录 | 用途 |
| --- | --- |
| app/ | 章节、案例、读图引导、导航与样式 |
| public/ | 两张原创时间线示意图、图标、搜索与问答交互 |
| lib/ | 站内证据、文献索引、检索与附件解析 |
| worker/ | 问答接口、对话上下文和匿名访客隔离 |
| db/、drizzle/ | 数据表定义和空库迁移 |
| docs/ | 可直接交给 GitHub Pages 的静态构建 |

**资料边界**　开源版保留 17 篇文献的书目信息，其中 7 篇附有中文研究摘要或证据定位。原站全文检索库、论文 PDF、第三方图版和专有字体文件不随代码分发。默认按原站公开地址加载文献图，原站不可用时这些图片可能无法显示。英文字体使用本机回退字体。静态版提供「打开原图」，可通过浏览器的图片菜单复制。

自有授权图版可放在 public/assets/，在本机 .env.local 中配置 VITE_FIGURE_BASE=/assets/ 并重新构建。站内图片拖入自托管问答需使用同源图版。请留意构建会把 public 中的文件复制到发布目录，勿将仅限自用的材料提交到公开仓库。

## 许可

本仓库原创程序代码按 [MIT 许可](LICENSE) 开放。论文、数据、图版及第三方资源各自保留原有权利，使用前请按文中 DOI 和原出版物核对许可。前端依赖声明见 [第三方许可](docs/third-party-licenses.md)，图标见 [图标许可](public/ICON-LICENSE.txt)，Morphicons 的许可保留在其[分发文件](public/vendor/morphicons.mjs)内。
