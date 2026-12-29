# AGENTS.md — 空谷凶宅 · Hollow Manor

本文件为所有云端主控、子智能体与 `/swarm` 协作节点共享的仓库级开发与验收规范。

## 1. 项目定位与技术约束
- **游戏目标**：受《恐怖奶奶（Granny）》启发的第一人称 3D 恐怖解谜逃生网页游戏（详见 `README.md`）。
- **零外部构建原则**：保持**纯前端、零打包构建**（原生 HTML / CSS / ES Modules + 轻量 WebGL），可直接通过静态 HTTP 服务器、GitHub Pages 或 Google Cloud Run 运行。除非用户明确要求，不引入 Webpack / Vite / TypeScript 编译步骤。
- **跨端兼容**：兼顾桌面端（键鼠 + Pointer Lock）与移动端（触控摇杆 + 滑屏视角 + 交互按钮），控制渲染复杂度以保证流畅帧率。

## 2. 推荐目录结构与多智能体文件边界
并行协作时严格按目录划分归属，**同一文件同一时刻仅由一名智能体修改**，避免共享工作区写入冲突：

- `index.html`、`styles/` — 页面入口、HUD 与移动端触控样式
- `src/main.js` — 游戏主循环与模块装配入口（并行期间由**总控/协调者**统一维护）
- `src/core/` — 共享常量、事件总线、状态结构与模块接口契约（并行施工前先定稿）
- `src/engine/` — 3D 老宅场景、灯光与手电筒、第一人称移动、碰撞检测、藏身点（柜子/床底）
- `src/ai/` — 巡逻路线、声音事件传播、听觉追踪与追击状态机
- `src/gameplay/` — 钥匙/钳子/撬棍/保险丝等道具系统、门锁交互与逃脱/失败流程
- `src/audio/` — Web Audio API 空间音效、木地板吱呀声、远近脚步声与惊吓音效
- `src/ui/` — HUD、准星提示、道具栏、移动端虚拟摇杆与触控按钮
- `tests/` — 单元测试（`node --test`）与浏览器冒烟/WebGL 验证脚本（Playwright）

## 3. 多智能体协作约定
1. **契约先行**：启动并行开发前，先在 `src/core/` 明确模块导出接口、事件名称与坐标/碰撞约定。
2. **严守边界**：子智能体只修改分派给自己的目录/文件；如需改动共享接口，汇报给总控（或在 `/swarm` 消息板 `@` 相关成员）统一协调。
3. **写测分离**：编码智能体不自证通过；必须由独立验收者或浏览器子智能体在真实本地服务上运行验收。

## 4. 本地运行与自动验收命令
- **静态开发服务器**（已配置在 `.agents/environment.json`）：
  ```bash
  python3 -m http.server 8000
  ```
- **代码格式与语法检查**：
  ```bash
  node --check src/main.js
  eslint . # 如已配置规则
  ```
- **纯逻辑单元测试**（Node 22 原生测试运行器）：
  ```bash
  node --test tests/*.test.js
  ```
- **云端无头浏览器 & WebGL 2.0 验收**（Playwright + SwiftShader）：
  - 启动 Chromium 时携带参数：`--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader`
  - 必查项：页面返回 HTTP `200`、WebGL 2.0 上下文正常创建、控制台无 `console.error` / 未捕获 `pageerror`、关键场景截图正常渲染且核心交互流程可跑通。

## 5. Git 与云端部署规范
- **分支与 PR**：禁止直接向 `main` 推送；一律在功能分支开发，每个里程碑及时 `git commit && git push`，全部验收通过后通过 `gh pr create` 提交 PR。
- **Google Cloud 绑定**：`.firebaserc` 已绑定 Google Cloud Starter Tier 项目（`awesome-zoo-c0z9n`，默认区域 `asia-southeast1`）。
- **安全红线**：严禁将 `.env`、API Key、Token 或任何凭据写入仓库代码、配置文件或日志。
