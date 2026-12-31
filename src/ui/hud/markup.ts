import { MENU_SVG_ICONS, TOUCH_BTN_ICONS } from './icons.ts';

export function buildHudMarkup(): string {
    return `
      <!-- Atmospheric Overlays -->
      <div class="hm-danger-vignette" aria-hidden="true"></div>
      <div class="hm-stun-overlay" aria-hidden="true"></div>

      <div class="hm-wardrobe-overlay" aria-hidden="true">
        <div class="hm-wardrobe-frame-top"></div>
        <div class="hm-wardrobe-slats hm-wardrobe-slats-left"></div>
        <div class="hm-wardrobe-slats hm-wardrobe-slats-right"></div>
        <div class="hm-wardrobe-frame-bottom"></div>
      </div>

      <div class="hm-underhide-overlay" aria-hidden="true"></div>

      <!-- Jump Scare Overlay -->
      <div class="hm-jumpscare-overlay" aria-hidden="true">
        <div class="hm-jumpscare-strobe"></div>
        <div class="hm-jumpscare-silhouette">
          <svg viewBox="0 0 400 400" fill="none">
            <path d="M95 400 C102 310 120 265 152 246 C140 218 144 170 166 138 C178 119 190 112 200 112 C210 112 222 119 234 138 C256 170 260 218 248 246 C280 265 298 310 305 400 Z" fill="#050203"/>
            <ellipse cx="182" cy="176" rx="9" ry="4.5" fill="#f7e8d4"/>
            <ellipse cx="218" cy="176" rx="9" ry="4.5" fill="#f7e8d4"/>
            <circle cx="182" cy="176" r="2.5" fill="#9c0c14"/>
            <circle cx="218" cy="176" r="2.5" fill="#9c0c14"/>
            <path d="M174 214 Q200 232 226 214 Q200 222 174 214 Z" fill="#4f0409"/>
          </svg>
        </div>
        <svg class="hm-jumpscare-slashes" viewBox="0 0 1000 600" preserveAspectRatio="none">
          <path class="hm-slash hm-slash-1" d="M120 40 L890 520" />
          <path class="hm-slash hm-slash-2" d="M840 55 L170 545" />
          <path class="hm-slash hm-slash-3" d="M210 15 L930 430" />
        </svg>
      </div>

      <div class="hm-fps-pill" data-hm="fps-pill" aria-live="off">60 FPS · 均衡</div>

      <!-- In-Game HUD -->
      <section class="hm-hud" aria-label="游戏状态栏">
        <!-- Mobile Multi-Touch Controls Layer -->
        <div id="touch-controls-layer" class="hm-touch-layer" aria-label="触控操作区">
          <div id="touch-look-zone" class="hm-touch-look-zone" aria-hidden="true"></div>

          <button id="btn-touch-pause" type="button" class="hm-touch-pause" aria-label="暂停游戏">
            <span class="hm-touch-pause-icon" aria-hidden="true">⏸</span>
            <span>暂停</span>
          </button>

          <div id="touch-joystick" class="hm-touch-joystick" role="application" aria-label="移动摇杆">
            <span class="hm-joy-tick hm-joy-tick-n" aria-hidden="true"></span>
            <span class="hm-joy-tick hm-joy-tick-s" aria-hidden="true"></span>
            <span class="hm-joy-tick hm-joy-tick-w" aria-hidden="true"></span>
            <span class="hm-joy-tick hm-joy-tick-e" aria-hidden="true"></span>
            <div id="touch-joystick-knob" class="hm-touch-joystick-knob" aria-hidden="true"></div>
          </div>

          <div class="hm-touch-actions" role="group" aria-label="动作按键">
            <button id="btn-touch-interact" type="button" class="hm-touch-btn hm-touch-interact">
              <span class="hm-touch-btn-icon">${TOUCH_BTN_ICONS.interact}</span>
              <span class="hm-touch-btn-label" data-hm="touch-interact-label">交互</span>
            </button>

            <button
              id="btn-touch-sprint"
              type="button"
              class="hm-touch-btn hm-touch-sprint"
              aria-pressed="false"
            >
              <span class="hm-touch-btn-icon">${TOUCH_BTN_ICONS.sprint}</span>
              <span class="hm-touch-btn-label">奔跑</span>
            </button>

            <button
              id="btn-touch-crouch"
              type="button"
              class="hm-touch-btn hm-touch-crouch"
              aria-pressed="false"
            >
              <span class="hm-touch-btn-icon">${TOUCH_BTN_ICONS.crouch}</span>
              <span class="hm-touch-btn-label">蹲伏</span>
            </button>

            <button
              id="btn-touch-flashlight"
              type="button"
              class="hm-touch-btn hm-touch-flashlight is-active"
              aria-pressed="true"
            >
              <span class="hm-touch-btn-icon">${TOUCH_BTN_ICONS.flashlight}</span>
              <span class="hm-touch-btn-label" data-hm="touch-flashlight-label">手电</span>
            </button>

            <button
              id="btn-touch-drop"
              type="button"
              class="hm-touch-btn hm-touch-drop is-empty"
            >
              <span class="hm-touch-btn-icon">${TOUCH_BTN_ICONS.drop}</span>
              <span class="hm-touch-btn-label" data-hm="touch-drop-label">丢弃</span>
            </button>
          </div>
        </div>

        <div class="hm-status-panel" title="点击展开或收起逃生三锁详情">
          <div class="hm-location-row">
            <span class="hm-floor-badge" data-hm="floor-badge">1F</span>
            <span class="hm-room-label" data-hm="room-label">大门前厅</span>
            <span class="hm-mode-badge" data-hm="mode-badge">自由</span>
            <span class="hm-locks-count hm-locks-count-inline" data-hm="locks-count">0 / 3</span>
          </div>
          <div class="hm-lock-chips" aria-label="大门三锁简览">
            <span class="hm-lock-chip" data-hm="chip-shutter">电闸</span>
            <span class="hm-lock-chip" data-hm="chip-chain">铁链</span>
            <span class="hm-lock-chip" data-hm="chip-main">主锁</span>
          </div>
          <div class="hm-status-details">
            <div class="hm-checklist-header">
              <span data-hm="checklist-title">大门三道封锁</span>
            </div>
            <ul class="hm-lock-list">
              <li class="hm-lock-item" data-hm="lock-shutter">
                <span class="hm-lock-mark" aria-hidden="true"></span>
                <span class="hm-lock-name">防盗铁闸</span>
                <span class="hm-lock-note" data-hm="lock-shutter-note">需3F通电</span>
              </li>
              <li class="hm-lock-item" data-hm="lock-chain">
                <span class="hm-lock-mark" aria-hidden="true"></span>
                <span class="hm-lock-name">铁链挂锁</span>
                <span class="hm-lock-note" data-hm="lock-chain-note">需断线钳</span>
              </li>
              <li class="hm-lock-item" data-hm="lock-main">
                <span class="hm-lock-mark" aria-hidden="true"></span>
                <span class="hm-lock-name">主门锁芯</span>
                <span class="hm-lock-note" data-hm="lock-main-note">需大门钥匙</span>
              </li>
              <li class="hm-lock-item hm-lock-item-sewer" data-hm="lock-sewer">
                <span class="hm-lock-mark" aria-hidden="true"></span>
                <span class="hm-lock-name">B1 暗渠线</span>
                <span class="hm-lock-note" data-hm="lock-sewer-note">需B1手轮关蒸汽</span>
              </li>
            </ul>
          </div>
        </div>

        <div class="hm-top-center">
          <div class="hm-pointer-pill">点击画面锁定鼠标视角 · 方向键亦可转向 · Esc 暂停</div>
          <div class="hm-toast" role="status" aria-live="polite" data-tone="info"></div>
        </div>

        <div class="hm-reticle-wrap">
          <div class="hm-crosshair" aria-hidden="true"></div>
          <div class="hm-interact-prompt">
            <div class="hm-interact-label" data-hm="interact-label"></div>
            <div class="hm-interact-sublabel is-empty" data-hm="interact-sublabel"></div>
          </div>
        </div>

        <div class="hm-vitals-panel">
          <div class="hm-stamina-wrap">
            <div class="hm-stamina-head">
              <span>体力</span>
              <div class="hm-noise-indicator" data-hm="noise-indicator" title="当前声响">
                <span class="hm-noise-label">声响</span>
                <span class="hm-noise-bars" aria-hidden="true">
                  <span class="hm-noise-bar"></span>
                  <span class="hm-noise-bar"></span>
                  <span class="hm-noise-bar"></span>
                </span>
              </div>
            </div>
            <div class="hm-stamina-track">
              <div class="hm-stamina-fill" data-hm="stamina-fill" style="width: 100%"></div>
            </div>
          </div>
          <div class="hm-badges-row">
            <span class="hm-badge hm-posture-badge" data-hm="posture-badge" data-mode="stand">站立</span>
            <span class="hm-badge hm-flashlight-badge is-on" data-hm="flashlight-badge">[F] 手电: 开</span>
          </div>
        </div>

        <div class="hm-coop-panel" aria-label="双人联机与语音状态">
          <div class="hm-coop-hud-top">
            <div class="hm-coop-teammate-row">
              <span class="hm-coop-hud-dot" data-hm="coop-hud-dot" aria-hidden="true"></span>
              <span class="hm-coop-hud-name" data-hm="coop-hud-name">队友</span>
            </div>
            <span class="hm-coop-hud-room" data-hm="coop-hud-room">联机</span>
          </div>
          <div class="hm-coop-hud-loc" data-hm="coop-hud-loc">1F 大门前厅 · 1m</div>
          <div class="hm-coop-hud-actions">
            <button id="btn-hud-mic" type="button" class="hm-coop-mini-btn" title="切换麦克风 (V)">
              ${MENU_SVG_ICONS.micOff}<span>[V] 开麦</span>
            </button>
            <button id="btn-hud-voice-mode" type="button" class="hm-coop-mini-btn is-live" title="切换 3D 近距空间语音 / 全图对讲 (B)">
              [B] 3D空间
            </button>
            <button id="btn-hud-ping" type="button" class="hm-coop-mini-btn" title="发送位置集合信号 (Q)">
              [Q] 信号
            </button>
          </div>
          <div class="hm-hud-mic-track" aria-hidden="true">
            <div class="hm-hud-mic-fill" data-hm="hud-mic-bar"></div>
          </div>
        </div>

        <div class="hm-downed-banner" role="alert">
          你已被追猎者击倒！剩余 <strong data-hm="downed-timer">45</strong> 秒 · <span data-hm="downed-hint">呼唤队友靠近按 [E] 救援</span>
        </div>

        <div class="hm-headstart-banner" role="status">
          <span data-hm="headstart-text">猎杀准备倒计时：5 秒</span>
        </div>

        <div class="hm-stalker-action-bar" aria-label="追猎者动作提示">
          <span class="hm-stalker-chip is-ready" data-hm="stalker-attack-chip">[左键/空格] 挥刀斩击 · 就绪</span>
          <span class="hm-stalker-chip">[E] 开门 / 搜查衣柜与床底</span>
          <span class="hm-stalker-chip" data-hm="stalker-sense-chip">[R] 猎手直觉 · 就绪</span>
        </div>

        <div class="hm-inventory-wrap">
          <div class="hm-selected-hint">
            <span class="hm-selected-desc" data-hm="selected-desc"></span>
            <span class="hm-drop-hint" data-hm="drop-hint">[G] 丢弃引怪</span>
          </div>
          <div class="hm-inventory-bar" role="group" aria-label="物品栏">
            <button type="button" class="hm-inv-slot is-selected" data-slot="0">
              <span class="hm-slot-key">1</span>
              <span class="hm-slot-icon"></span>
              <span class="hm-slot-name">空</span>
            </button>
            <button type="button" class="hm-inv-slot" data-slot="1">
              <span class="hm-slot-key">2</span>
              <span class="hm-slot-icon"></span>
              <span class="hm-slot-name">空</span>
            </button>
            <button type="button" class="hm-inv-slot hm-inv-slot-weapon" data-slot="2">
              <span class="hm-slot-key">3·武</span>
              <span class="hm-slot-icon"></span>
              <span class="hm-slot-name">武器槽</span>
            </button>
          </div>
        </div>
      </section>

      <!-- Title / Start Screen (Frameless Live-3D Horror Lobby) -->
      <section class="hm-overlay hm-screen-menu" aria-label="开始界面">
        <header class="hm-lobby-topbar">
          <div class="hm-lobby-pill">
            <span class="hm-lobby-dot" aria-hidden="true"></span>
            <span>四层阴暗古宅 · 密道与双结局逃生</span>
          </div>

          <div class="hm-lobby-tools">
            <span class="hm-lobby-mode-chip" data-hm="menu-top-mode">标准生存模式</span>
            <button
              id="btn-menu-settings-top"
              type="button"
              class="hm-lobby-icon-btn"
              title="画质、灵敏度与帧率设置"
              aria-label="打开设置"
            >
              ${MENU_SVG_ICONS.settings}
            </button>
            <button
              id="btn-menu-guide-top"
              type="button"
              class="hm-lobby-icon-btn"
              title="逃生说明与操作"
              aria-label="打开逃生说明"
            >
              ${MENU_SVG_ICONS.guide}
            </button>
            <button
              id="btn-menu-mute"
              type="button"
              class="hm-lobby-icon-btn"
              title="点击静音"
              aria-label="切换音效开关"
              aria-pressed="false"
            >
              ${MENU_SVG_ICONS.soundOn}
            </button>
          </div>
        </header>

        <div class="hm-lobby-hero">
          <div class="hm-hero-title-row">
            <span class="hm-hero-crest" aria-hidden="true">${MENU_SVG_ICONS.crest}</span>
            <h1 class="hm-hero-title" data-text="HOLLOW MANOR">HOLLOW MANOR</h1>
          </div>
          <div class="hm-hero-divider" aria-hidden="true">
            <span class="hm-hero-line"></span>
            <span class="hm-hero-blood-drop"></span>
            <span class="hm-hero-line"></span>
          </div>
          <div class="hm-hero-subtitle">空 宅 逃 生</div>
        </div>

        <div class="hm-lobby-dock">
          <div class="hm-lobby-mode-capsule" role="group" aria-label="选择游戏模式">
            <button
              id="btn-mode-standard"
              type="button"
              class="hm-capsule-tab is-selected"
              aria-pressed="true"
            >
              <span class="hm-tab-icon">${MENU_SVG_ICONS.standard}</span>
              <span>标准模式</span>
            </button>
            <button
              id="btn-mode-coop"
              type="button"
              class="hm-capsule-tab hm-capsule-tab-coop"
              aria-pressed="false"
            >
              <span class="hm-tab-icon">${MENU_SVG_ICONS.coop}</span>
              <span>双人合作</span>
            </button>
            <button
              id="btn-mode-versus"
              type="button"
              class="hm-capsule-tab hm-capsule-tab-versus"
              aria-pressed="false"
            >
              <span class="hm-tab-icon">${MENU_SVG_ICONS.versus}</span>
              <span>1v1 对抗</span>
            </button>
            <button
              id="btn-mode-free"
              type="button"
              class="hm-capsule-tab hm-capsule-tab-free"
              aria-pressed="false"
            >
              <span class="hm-tab-icon">${MENU_SVG_ICONS.free}</span>
              <span>自由探索</span>
            </button>
          </div>

          <div class="hm-lobby-info-row">
            <span class="hm-lobby-info-pill">双结局逃生：1F 正门三锁 · B1 地下暗渠</span>
            <span class="hm-lobby-info-pill hm-lobby-info-hint" data-hm="menu-mode-hint">
              持械追猎者跨层巡逻 · 可藏衣柜与床底
            </span>
          </div>

          <div class="hm-lobby-action-row">
            <button id="btn-menu-guide" type="button" class="hm-lobby-side-btn">
              <span class="hm-side-icon">${MENU_SVG_ICONS.guide}</span>
              <span>逃生说明</span>
            </button>
            <button id="btn-start" type="button" class="hm-lobby-start-btn">
              <span data-hm="btn-start-label">开始游戏</span>
              <span class="hm-start-icon">${MENU_SVG_ICONS.playKey}</span>
            </button>
            <button
              id="btn-menu-touch"
              type="button"
              class="hm-lobby-side-btn"
              aria-pressed="false"
            >
              <span class="hm-side-icon">${MENU_SVG_ICONS.touch}</span>
              <span data-hm="menu-touch-label">触控：关</span>
            </button>
          </div>
        </div>

        <!-- Multiplayer Room Modal (2P Co-op & 1v1 Versus · Channel A & Option B Direct) -->
        <div
          id="menu-coop-modal"
          class="hm-coop-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="coop-modal-title"
          aria-hidden="true"
        >
          <div class="hm-coop-card">
            <div class="hm-guide-header">
              <div>
                <div class="hm-guide-eyebrow">MULTIPLAYER · 2P CO-OP &amp; 1V1 VERSUS</div>
                <h2 id="coop-modal-title" class="hm-guide-title">双人联机与 1v1 对抗房间</h2>
              </div>
              <button
                id="btn-coop-close"
                type="button"
                class="hm-guide-close"
                aria-label="关闭联机窗口"
              >
                ✕
              </button>
            </div>

            <!-- View 1: Create or Join Room -->
            <div class="hm-coop-view is-active" data-hm="coop-pre-view">
              <div class="hm-channel-switcher" role="group" aria-label="选择联机通道">
                <button id="btn-channel-ws" type="button" class="hm-channel-tab is-selected" aria-pressed="true">
                  <strong>通道 A · 房间码服务器</strong>
                  <span>4 位房间码一键进房 · 不可达自动切 B</span>
                </button>
                <button id="btn-channel-p2p" type="button" class="hm-channel-tab" aria-pressed="false">
                  <strong>通道 B · 免代理直连</strong>
                  <span>纯静态无需服务器 · 国内未挂代理直连</span>
                </button>
              </div>

              <div class="hm-coop-fallback-banner" data-hm="coop-fallback-banner" role="status"></div>

              <div class="hm-coop-setup-bar">
                <div class="hm-coop-name-row">
                  <label for="coop-name-input">你的昵称</label>
                  <input
                    id="coop-name-input"
                    class="hm-coop-input"
                    type="text"
                    maxlength="12"
                    placeholder="探索者"
                    value="探索者"
                  />
                </div>
                <div class="hm-pre-mode-row" role="group" aria-label="房间玩法">
                  <button id="btn-pre-mode-coop" type="button" class="hm-mode-pill is-selected" aria-pressed="true">
                    双人合作逃生
                  </button>
                  <button id="btn-pre-mode-versus" type="button" class="hm-mode-pill hm-mode-pill-versus" aria-pressed="false">
                    1v1 追逃对抗
                  </button>
                </div>
              </div>

              <label class="hm-coop-toggle-row hm-coop-pre-voice-opt">
                <input id="coop-voice-attracts-create" type="checkbox" checked />
                <span>尖叫引怪（大声说话会惊动追猎者或暴露声源）</span>
              </label>

              <!-- Channel A: 4-Digit Room Code Server -->
              <div class="hm-channel-pane is-active" data-hm="coop-channel-ws">
                <div class="hm-coop-split">
                  <div class="hm-coop-box">
                    <h3>创建新房间</h3>
                    <p>生成 4 位房间码与邀请链接，分享给好友一键进房，房主可随时切换玩法与阵营。</p>
                    <button id="btn-coop-create" type="button" class="hm-btn hm-btn-primary">
                      创建联机房间
                    </button>
                  </div>

                  <div class="hm-coop-box">
                    <h3>加入好友房间</h3>
                    <p>输入好友发来的 4 位房间码（或直接粘贴通道 B 邀请口令自动识别）。</p>
                    <input
                      id="coop-code-input"
                      class="hm-coop-input hm-coop-code-input"
                      type="text"
                      maxlength="4096"
                      placeholder="4 位房间码"
                      autocomplete="off"
                    />
                    <button id="btn-coop-join" type="button" class="hm-btn hm-btn-secondary">
                      加入房间
                    </button>
                  </div>
                </div>
              </div>

              <!-- Channel B: Serverless Direct Handshake -->
              <div class="hm-channel-pane" data-hm="coop-channel-p2p">
                <div class="hm-p2p-stage is-active" data-hm="coop-p2p-idle">
                  <div class="hm-coop-split">
                    <div class="hm-coop-box">
                      <h3>① 房主创建免代理直连</h3>
                      <p>无需房间服务器，点击生成「邀请口令」发给微信/QQ 好友，对方发回应答口令即可直连。</p>
                      <button id="btn-p2p-create" type="button" class="hm-btn hm-btn-primary">
                        生成邀请口令
                      </button>
                    </div>

                    <div class="hm-coop-box">
                      <h3>② 好友粘贴口令加入</h3>
                      <p>粘贴房主发来的邀请口令（HMO 开头，可整段聊天复制），生成应答口令发回。</p>
                      <textarea
                        id="coop-p2p-offer-input"
                        class="hm-coop-textarea"
                        rows="3"
                        placeholder="粘贴房主的邀请口令 (HMO...)"
                      ></textarea>
                      <button id="btn-p2p-join" type="button" class="hm-btn hm-btn-secondary">
                        生成应答口令
                      </button>
                    </div>
                  </div>
                </div>

                <div class="hm-p2p-stage" data-hm="coop-p2p-host">
                  <div class="hm-p2p-step-box">
                    <div class="hm-p2p-step-title">步骤 1 / 2 · 复制以下「邀请口令」发给好友</div>
                    <textarea id="coop-p2p-offer-output" class="hm-coop-textarea hm-coop-token-out" rows="3" readonly></textarea>
                    <div class="hm-p2p-btn-row">
                      <button id="btn-p2p-copy-offer" type="button" class="hm-btn hm-btn-secondary">复制邀请口令</button>
                      <button id="btn-p2p-copy-offer-link" type="button" class="hm-btn hm-btn-ghost">复制直连链接</button>
                    </div>
                  </div>
                  <div class="hm-p2p-step-box">
                    <div class="hm-p2p-step-title">步骤 2 / 2 · 粘贴好友发回的「应答口令」完成连接</div>
                    <textarea
                      id="coop-p2p-answer-input"
                      class="hm-coop-textarea"
                      rows="2"
                      placeholder="粘贴好友发回的应答口令 (HMA...)"
                    ></textarea>
                    <div class="hm-p2p-btn-row">
                      <button id="btn-p2p-cancel-host" type="button" class="hm-btn hm-btn-ghost">取消</button>
                      <button id="btn-p2p-accept-answer" type="button" class="hm-btn hm-btn-primary">确认连接</button>
                    </div>
                  </div>
                </div>

                <div class="hm-p2p-stage" data-hm="coop-p2p-guest">
                  <div class="hm-p2p-step-box">
                    <div class="hm-p2p-step-title">已生成「应答口令」· 复制发回给房主，等待房主确认即可进房</div>
                    <textarea id="coop-p2p-answer-output" class="hm-coop-textarea hm-coop-token-out" rows="3" readonly></textarea>
                    <div class="hm-p2p-btn-row">
                      <button id="btn-p2p-cancel-guest" type="button" class="hm-btn hm-btn-ghost">取消返回</button>
                      <button id="btn-p2p-copy-answer" type="button" class="hm-btn hm-btn-primary">复制应答口令</button>
                    </div>
                    <div class="hm-p2p-wait-hint">保持此窗口打开，房主粘贴后将自动建立直连并进入等待房间...</div>
                  </div>
                </div>
              </div>
            </div>

            <!-- View 2: Inside Waiting Room -->
            <div class="hm-coop-view" data-hm="coop-lobby-view">
              <div class="hm-coop-room-banner">
                <div>
                  <div class="hm-coop-room-meta-row">
                    <span class="hm-coop-room-code-label">房间码</span>
                    <span class="hm-coop-channel-tag" data-hm="coop-room-channel-tag">通道 A · 房间码直连</span>
                  </div>
                  <div class="hm-coop-room-code" data-hm="coop-room-code">----</div>
                  <div class="hm-coop-ping" data-hm="coop-ping">已连接房间服务器</div>
                </div>
                <button id="btn-coop-copy-link" type="button" class="hm-btn hm-btn-secondary">
                  复制邀请链接
                </button>
              </div>

              <div class="hm-lobby-match-bar">
                <div class="hm-lobby-match-pills" role="group" aria-label="对局玩法">
                  <button id="btn-lobby-mode-coop" type="button" class="hm-mode-pill is-selected">
                    双人合作逃生
                  </button>
                  <button id="btn-lobby-mode-versus" type="button" class="hm-mode-pill hm-mode-pill-versus">
                    1v1 追逃对抗
                  </button>
                </div>
                <button id="btn-lobby-swap-roles" type="button" class="hm-coop-mini-btn hm-swap-role-btn">
                  ⇄ 互换阵营
                </button>
              </div>

              <div class="hm-coop-members" data-hm="coop-members-list"></div>

              <div class="hm-coop-voice-box">
                <div class="hm-coop-voice-status-row">
                  <span class="hm-coop-voice-status" data-hm="coop-lobby-voice-status">等待好友进房建立语音</span>
                </div>
                <div class="hm-coop-voice-controls">
                  <button id="btn-coop-lobby-mic" type="button" class="hm-coop-mini-btn">
                    开启麦克风试音
                  </button>
                  <button id="btn-coop-lobby-voice-mode" type="button" class="hm-coop-mini-btn is-live">
                    语音：3D 近距空间
                  </button>
                </div>
                <div class="hm-voice-meters-grid">
                  <div class="hm-voice-meter-item">
                    <span>我方麦克风</span>
                    <div class="hm-mic-meter" title="我方实时麦克风音量">
                      <div class="hm-mic-meter-fill" data-hm="coop-lobby-mic-bar"></div>
                    </div>
                  </div>
                  <div class="hm-voice-meter-item">
                    <span>对方语音接收</span>
                    <div class="hm-mic-meter" title="对方实时语音音量">
                      <div class="hm-mic-meter-fill hm-mic-meter-remote" data-hm="coop-lobby-remote-bar"></div>
                    </div>
                  </div>
                </div>
                <label class="hm-coop-toggle-row">
                  <input id="coop-voice-attracts-room" type="checkbox" checked />
                  <span>尖叫引怪：麦克风音量过大时惊动追猎者 / 暴露声源（房主可调）</span>
                </label>
              </div>

              <div class="hm-coop-footer">
                <button id="btn-coop-leave" type="button" class="hm-btn hm-btn-ghost">
                  离开房间
                </button>
                <div class="hm-coop-guest-wait" data-hm="coop-guest-wait">
                  等待房主开始游戏...
                </div>
                <button id="btn-coop-start-match" type="button" class="hm-btn hm-btn-primary" disabled>
                  等待好友加入 (1/2)
                </button>
              </div>
            </div>

            <div class="hm-coop-error" data-hm="coop-modal-error" role="alert"></div>
          </div>
        </div>

        <!-- Main Lobby Quick Settings Modal (Sensitivity, Auto-Accel & Graphics Quality) -->
        <div
          id="menu-settings-modal"
          class="hm-guide-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="settings-modal-title"
          aria-hidden="true"
        >
          <div class="hm-guide-card hm-settings-card">
            <div class="hm-guide-header">
              <div>
                <div class="hm-guide-eyebrow">CONTROLS &amp; PERFORMANCE</div>
                <h2 id="settings-modal-title" class="hm-guide-title">操控灵敏度与画质设置</h2>
              </div>
              <button
                id="btn-settings-close"
                type="button"
                class="hm-guide-close"
                aria-label="关闭设置"
              >
                ✕
              </button>
            </div>

            <div class="hm-setting-group">
              <div class="hm-setting-row">
                <label for="slider-menu-sensitivity">视角 / 滑屏灵敏度</label>
                <span class="hm-setting-val" data-hm="menu-sensitivity-value">1.25×</span>
              </div>
              <input
                id="slider-menu-sensitivity"
                class="hm-slider"
                type="range"
                min="0.4"
                max="3.0"
                step="0.05"
                value="1.25"
              />
              <div class="hm-preset-row" role="group" aria-label="灵敏度快捷档位">
                <button type="button" class="hm-preset-chip" data-sens-preset="0.7">低 0.7×</button>
                <button type="button" class="hm-preset-chip" data-sens-preset="1.2">标准 1.2×</button>
                <button type="button" class="hm-preset-chip" data-sens-preset="1.8">高 1.8×</button>
                <button type="button" class="hm-preset-chip" data-sens-preset="2.4">极速 2.4×</button>
              </div>
            </div>

            <div class="hm-setting-group">
              <div class="hm-setting-row">
                <span>画质与帧率档位</span>
                <span class="hm-setting-hint">手机端推荐「流畅」稳 60 帧</span>
              </div>
              <div class="hm-quality-row" role="group" aria-label="画质档位">
                <button type="button" class="hm-preset-chip" data-quality="low">流畅 · 60帧优先</button>
                <button type="button" class="hm-preset-chip" data-quality="medium">均衡</button>
                <button type="button" class="hm-preset-chip" data-quality="high">高清</button>
              </div>
            </div>

            <div class="hm-setting-group hm-setting-toggles">
              <button id="btn-menu-auto-accel" type="button" class="hm-btn hm-btn-ghost is-active" aria-pressed="true">
                滑屏自适应加速：开启
              </button>
              <button id="btn-menu-show-fps" type="button" class="hm-btn hm-btn-ghost" aria-pressed="false">
                帧率显示：关闭
              </button>
            </div>
          </div>
        </div>

        <!-- Dismissible Survival Guide Modal -->
        <div
          id="menu-guide-modal"
          class="hm-guide-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="guide-modal-title"
          aria-hidden="true"
        >
          <div class="hm-guide-card">
            <div class="hm-guide-header">
              <div>
                <div class="hm-guide-eyebrow">SURVIVAL MANUAL</div>
                <h2 id="guide-modal-title" class="hm-guide-title">空宅逃生指南</h2>
              </div>
              <button
                id="btn-guide-close"
                type="button"
                class="hm-guide-close"
                aria-label="关闭说明"
              >
                ✕
              </button>
            </div>

            <p class="hm-guide-intro">
              四层阴森古宅（B1 地下室至 3F 阁楼）暗藏旋转暗门、低矮爬行暗道、木板封路捷径与 3F 滑槽退路。在追猎者逼近之前，选择任一逃生路线突破封锁，或寻获防身武器反制脱身。支持单人潜行、双人合作与 1v1 追逃对抗。
            </p>

            <div class="hm-briefing-grid">
              <div class="hm-briefing-box">
                <h3 class="hm-briefing-heading">双逃生路线与防身反制</h3>
                <ol class="hm-objective-list">
                  <li><strong>结局一 · 1F 正门逃生</strong><span>装保险丝拉 3F 配电闸（1.8 秒蓄能预警，可走东北滑槽撤至 1F）、剪断大门铁链、撬开 2F 木箱取钥匙；双人合作还需关闭 B1 蒸汽阀卸除机械总栓</span></li>
                  <li><strong>结局二 · B1 地下暗渠</strong><span>用阀门手轮关闭 B1 锅炉房高压蒸汽阀，拿地窖铁钥开暗渠铁门，再用断线钳或撬棍破开排水栅栏逃生</span></li>
                  <li><strong>防身武器与暗道</strong><span>3 号专属武器栏可装配静音「古董麻醉手弩」或高威「双管猎枪」（可震退追猎者并轰开封板捷径）；下蹲可钻过 3 处低矮暗道，书房暗柜后藏有秘密密室</span></li>
                  <li><strong>1v1 追逃对抗</strong><span class="hm-only-desktop">1 人扮演追猎者（左键/空格挥刀、E 搜查躲藏点、R 猎手直觉），1 人扮演 2 血逃生者（可借 3F 滑槽、暗道与防身武器周旋）</span><span class="hm-only-touch">1 人扮演追猎者（右下角斩击、搜查躲藏点、右上角直觉），1 人扮演 2 血逃生者（可借 3F 滑槽、暗道与防身武器周旋）</span></li>
                </ol>
              </div>
              <div class="hm-briefing-box">
                <h3 class="hm-briefing-heading">生存与联机操作</h3>
                <div class="hm-controls-list hm-controls-desktop">
                  <div class="hm-ctrl-row"><kbd>W A S D</kbd><span>移动脚步</span></div>
                  <div class="hm-ctrl-row"><kbd>Shift</kbd><span>奔跑（耗体力且发声）</span></div>
                  <div class="hm-ctrl-row"><kbd>C / Ctrl</kbd><span>蹲下潜行 / 钻桌底与暗道</span></div>
                  <div class="hm-ctrl-row"><kbd>F</kbd><span>开关手电筒</span></div>
                  <div class="hm-ctrl-row"><kbd>E</kbd><span>交互 / 躲藏 / 滑槽 / 救援 / 搜查</span></div>
                  <div class="hm-ctrl-row"><kbd>左键 / 空格</kbd><span>逃生者开火（3 号武器栏）/ 追猎者挥刀</span></div>
                  <div class="hm-ctrl-row"><kbd>1-2 / 3 / G</kbd><span>工具栏 / 武器栏 / 丢弃诱敌</span></div>
                  <div class="hm-ctrl-row"><kbd>V / B / Q / R</kbd><span>开麦静音 / 3D与对讲 / 信号 / 猎手直觉</span></div>
                </div>
                <div class="hm-controls-list hm-controls-touch">
                  <div class="hm-ctrl-row"><kbd>左下摇杆</kbd><span>移动脚步</span></div>
                  <div class="hm-ctrl-row"><kbd>右屏滑动</kbd><span>转动视角（设置可调灵敏度）</span></div>
                  <div class="hm-ctrl-row"><kbd>奔跑 / 蹲伏</kbd><span>加速冲刺或静音下蹲钻暗道</span></div>
                  <div class="hm-ctrl-row"><kbd>手电按钮</kbd><span>开关手电筒</span></div>
                  <div class="hm-ctrl-row"><kbd>交互按钮</kbd><span>拾取 / 开门 / 躲藏 / 滑槽 / 救援 / 开火</span></div>
                  <div class="hm-ctrl-row"><kbd>底部栏位</kbd><span>切换工具或武器 / 点击丢弃</span></div>
                  <div class="hm-ctrl-row"><kbd>右上联机栏</kbd><span>开麦静音 / 3D与对讲 / 信号或直觉</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Pause Overlay -->
      <section class="hm-overlay hm-screen-pause" aria-label="暂停菜单">
        <div class="hm-modal-card hm-pause-card">
          <div class="hm-pause-header">
            <h2 class="hm-modal-title">已暂停</h2>
            <p class="hm-modal-sub" data-hm="pause-sub">屏住呼吸，黑暗中的脚步尚未远去。</p>
          </div>

          <div class="hm-pause-body">
            <div class="hm-pause-col-left">
              <div class="hm-setting-group">
                <div class="hm-setting-row">
                  <label for="slider-sensitivity">视角 / 滑屏灵敏度</label>
                  <span class="hm-setting-val" data-hm="sensitivity-value">1.25×</span>
                </div>
                <input
                  id="slider-sensitivity"
                  class="hm-slider"
                  type="range"
                  min="0.4"
                  max="3.0"
                  step="0.05"
                  value="1.25"
                />
                <div class="hm-preset-row" role="group" aria-label="灵敏度快捷档位">
                  <button type="button" class="hm-preset-chip" data-sens-preset="0.7">低 0.7×</button>
                  <button type="button" class="hm-preset-chip" data-sens-preset="1.2">标准 1.2×</button>
                  <button type="button" class="hm-preset-chip" data-sens-preset="1.8">高 1.8×</button>
                  <button type="button" class="hm-preset-chip" data-sens-preset="2.4">极速 2.4×</button>
                </div>
              </div>

              <div class="hm-setting-group">
                <div class="hm-setting-row">
                  <span>画质与帧率档位</span>
                  <span class="hm-setting-hint">手机端推荐「流畅」</span>
                </div>
                <div class="hm-quality-row" role="group" aria-label="画质档位">
                  <button type="button" class="hm-preset-chip" data-quality="low">流畅</button>
                  <button type="button" class="hm-preset-chip" data-quality="medium">均衡</button>
                  <button type="button" class="hm-preset-chip" data-quality="high">高清</button>
                </div>
              </div>
            </div>

            <div class="hm-pause-col-right">
              <div class="hm-setting-group hm-setting-toggles">
                <button id="btn-pause-auto-accel" type="button" class="hm-btn hm-btn-ghost is-active" aria-pressed="true">
                  自适应加速：开
                </button>
                <button id="btn-pause-show-fps" type="button" class="hm-btn hm-btn-ghost" aria-pressed="false">
                  帧率显示：关
                </button>
                <button id="btn-mute" type="button" class="hm-btn hm-btn-ghost" aria-pressed="false">
                  音效：开启
                </button>
                <button id="btn-touch-toggle" type="button" class="hm-btn hm-btn-ghost" aria-pressed="false">
                  触控按键: 关闭
                </button>
                <button id="btn-mode-switch-pause" type="button" class="hm-btn hm-btn-ghost hm-btn-mode-switch">
                  切为自由模式（无追猎者）
                </button>
              </div>

              <div class="hm-modal-actions">
                <button id="btn-resume" type="button" class="hm-btn hm-btn-primary">继续潜行</button>
                <div class="hm-modal-actions-row">
                  <button id="btn-restart-pause" type="button" class="hm-btn hm-btn-secondary">重新开始</button>
                  <button id="btn-menu-pause" type="button" class="hm-btn hm-btn-ghost">返回主界面</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Death Screen -->
      <section class="hm-overlay hm-screen-dead" aria-label="死亡结算">
        <div class="hm-modal-card hm-dead-card">
          <div class="hm-dead-eyebrow" data-hm="death-eyebrow">狩猎终结</div>
          <h2 class="hm-dead-title" data-hm="death-title">你死在了空宅之中</h2>
          <p class="hm-dead-cause" data-hm="death-cause">追猎者的利刃终结了你的逃亡</p>

          <div class="hm-stats-grid">
            <div class="hm-stat-item">
              <span class="hm-stat-label">存活时间</span>
              <strong class="hm-stat-value" data-hm="death-time">00:00</strong>
            </div>
            <div class="hm-stat-item">
              <span class="hm-stat-label">已解门锁</span>
              <strong class="hm-stat-value" data-hm="death-locks">0 / 3</strong>
            </div>
            <div class="hm-stat-item">
              <span class="hm-stat-label">被发现次数</span>
              <strong class="hm-stat-value" data-hm="death-spotted">0 次</strong>
            </div>
          </div>

          <div class="hm-modal-actions">
            <button id="btn-restart-death" type="button" class="hm-btn hm-btn-danger">重新挑战</button>
            <div class="hm-modal-actions-row">
              <button id="btn-try-free-death" type="button" class="hm-btn hm-btn-free-alt">自由模式熟悉地图</button>
              <button id="btn-menu-death" type="button" class="hm-btn hm-btn-ghost">返回主界面</button>
            </div>
          </div>
        </div>
      </section>

      <!-- Escape Victory Screen -->
      <section class="hm-overlay hm-screen-escaped" aria-label="逃脱成功">
        <div class="hm-modal-card hm-win-card">
          <div class="hm-win-eyebrow" data-hm="win-eyebrow">月色破雾 · 生还归来</div>
          <h2 class="hm-win-title" data-hm="win-title">成功逃离空宅！</h2>
          <p class="hm-win-desc" data-hm="win-desc">你推开沉重的古宅大门，冰冷的夜风迎面拂来，阴影彻底被甩在身后。</p>

          <div class="hm-stats-grid hm-stats-moonlight">
            <div class="hm-stat-item">
              <span class="hm-stat-label">通关耗时</span>
              <strong class="hm-stat-value" data-hm="win-time">00:00</strong>
            </div>
            <div class="hm-stat-item">
              <span class="hm-stat-label">被发现次数</span>
              <strong class="hm-stat-value" data-hm="win-spotted">0 次</strong>
            </div>
            <div class="hm-stat-item">
              <span class="hm-stat-label">已解除门锁</span>
              <strong class="hm-stat-value" data-hm="win-locks">3 / 3</strong>
            </div>
          </div>

          <div class="hm-modal-actions">
            <button id="btn-restart-win" type="button" class="hm-btn hm-btn-moonlight">再次逃生</button>
            <button id="btn-try-standard-win" type="button" class="hm-btn hm-btn-primary hm-btn-conditional">
              挑战标准模式（开启追猎者）
            </button>
            <button id="btn-menu-win" type="button" class="hm-btn hm-btn-ghost">返回主界面</button>
          </div>
        </div>
      </section>
    `;
}
