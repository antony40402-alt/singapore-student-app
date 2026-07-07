<!doctype html>
<html lang="zh-Hant">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="theme-color" content="#0b3d4a">
  <meta name="description" content="新加坡學生參訪行程 App，可離線查看行程、地圖連結、MRT 提示、緊急資訊與支出紀錄。">
  <title>新加坡學生參訪 App</title>
  <link rel="manifest" href="manifest.webmanifest">
  <link rel="apple-touch-icon" href="assets/icon-192.png">
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <a class="skip-link" href="#main">跳到主要內容</a>
  <header class="app-header">
    <div class="header-copy">
      <p class="eyebrow">Singapore Study Visit</p>
      <h1 id="trip-title">新加坡學生參訪 App</h1>
      <p id="trip-subtitle" class="subtitle">行程、地圖、緊急資訊與支出紀錄都在手機裡。</p>
    </div>
    <div class="status-pill" id="offline-status" aria-live="polite">檢查離線狀態</div>
  </header>

  <nav class="tabbar" aria-label="主要功能">
    <button class="tab-button is-active" data-view="home" type="button">首頁</button>
    <button class="tab-button" data-view="schedule" type="button">行程</button>
    <button class="tab-button" data-view="maps" type="button">地圖</button>
    <button class="tab-button" data-view="emergency" type="button">緊急</button>
    <button class="tab-button" data-view="expenses" type="button">支出</button>
  </nav>

  <main id="main">
    <section class="view is-active" id="view-home" aria-labelledby="home-heading">
      <div class="hero-panel">
        <div>
          <p class="section-kicker">集合資訊</p>
          <h2 id="home-heading">出發倒數</h2>
          <p id="countdown" class="countdown">載入中</p>
          <p id="gather-detail" class="muted"></p>
        </div>
        <button class="primary-action" id="today-button" type="button">查看今日行程</button>
      </div>

      <section class="content-block" aria-labelledby="quick-heading">
        <h2 id="quick-heading">快速工具</h2>
        <div class="quick-grid">
          <button class="tool-tile" data-view-target="schedule" type="button">
            <span>行程</span><small>每日時間表</small>
          </button>
          <button class="tool-tile" data-view-target="maps" type="button">
            <span>地圖</span><small>Google / Apple / Organic Maps</small>
          </button>
          <button class="tool-tile" data-view-target="emergency" type="button">
            <span>緊急</span><small>電話與醫院</small>
          </button>
          <button class="tool-tile" data-view-target="expenses" type="button">
            <span>支出</span><small>SGD 記帳</small>
          </button>
        </div>
      </section>

      <section class="content-block" aria-labelledby="overview-heading">
        <h2 id="overview-heading">四日概覽</h2>
        <div class="day-overview" id="day-overview"></div>
      </section>
    </section>

    <section class="view" id="view-schedule" aria-labelledby="schedule-heading">
      <div class="view-heading">
        <div>
          <p class="section-kicker">Daily Plan</p>
          <h2 id="schedule-heading">每日行程</h2>
        </div>
        <select id="day-select" aria-label="選擇日期"></select>
      </div>
      <div class="schedule-list" id="schedule-list"></div>
    </section>

    <section class="view" id="view-maps" aria-labelledby="maps-heading">
      <div class="view-heading">
        <div>
          <p class="section-kicker">Offline Map Notes</p>
          <h2 id="maps-heading">地圖與 MRT</h2>
        </div>
      </div>
      <div class="map-grid">
        <article class="map-card">
          <h3>MRT 參考圖</h3>
          <img src="assets/maps/mrt-placeholder.svg" alt="MRT 離線參考圖 placeholder">
          <p>正式出發前可替換為授權 MRT 圖或自行整理的路線圖。此 App 不嵌入 Google Maps，也不需要 API key。</p>
        </article>
        <article class="map-card">
          <h3>每日路線提示</h3>
          <div class="route-images" id="route-images"></div>
        </article>
      </div>
      <section class="content-block">
        <h3>所有地點</h3>
        <div class="place-list" id="place-list"></div>
      </section>
    </section>

    <section class="view" id="view-emergency" aria-labelledby="emergency-heading">
      <div class="view-heading">
        <div>
          <p class="section-kicker">Emergency</p>
          <h2 id="emergency-heading">緊急資訊</h2>
        </div>
      </div>
      <div id="emergency-list" class="emergency-list"></div>
    </section>

    <section class="view" id="view-expenses" aria-labelledby="expenses-heading">
      <div class="view-heading">
        <div>
          <p class="section-kicker">Expense Tracker</p>
          <h2 id="expenses-heading">支出紀錄</h2>
        </div>
        <button class="ghost-action" id="export-csv" type="button">匯出 CSV</button>
      </div>

      <form class="expense-form" id="expense-form">
        <label>日期
          <input id="expense-date" name="date" type="date" required>
        </label>
        <label>類別
          <select id="expense-category" name="category" required>
            <option>餐飲</option>
            <option>交通</option>
            <option>門票</option>
            <option>購物</option>
            <option>其他</option>
          </select>
        </label>
        <label>金額 SGD
          <input id="expense-amount" name="amount" type="number" inputmode="decimal" min="0" step="0.01" required>
        </label>
        <label>備註
          <input id="expense-note" name="note" type="text" maxlength="80" placeholder="例如：晚餐">
        </label>
        <button class="primary-action" type="submit">新增支出</button>
      </form>

      <div class="expense-summary" id="expense-summary"></div>
      <div class="expense-list" id="expense-list"></div>
      <button class="danger-action" id="clear-expenses" type="button">清除全部支出</button>
    </section>
  </main>

  <template id="schedule-item-template">
    <article class="schedule-item">
      <div class="time"></div>
      <div class="item-body">
        <h3></h3>
        <p></p>
        <div class="map-actions"></div>
      </div>
    </article>
  </template>

  <script src="app-data.js"></script>
  <script src="app.js"></script>
</body>
</html>
