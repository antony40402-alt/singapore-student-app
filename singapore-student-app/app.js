(function () {
  "use strict";

  var data = window.APP_DATA;
  var expenseKey = "sg-student-expenses-v1";

  function $(selector, root) {
    return (root || document).querySelector(selector);
  }

  function $all(selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  }

  function encoded(query) {
    return encodeURIComponent(query || "Singapore");
  }

  function googleUrl(query) {
    return "https://www.google.com/maps/search/?api=1&query=" + encoded(query);
  }

  function appleUrl(query) {
    return "https://maps.apple.com/?q=" + encoded(query);
  }

  function organicUrl(query) {
    return "om://search?query=" + encoded(query);
  }

  function openView(viewName) {
    $all(".tab-button").forEach(function (button) {
      button.classList.toggle("is-active", button.dataset.view === viewName);
    });
    $all(".view").forEach(function (view) {
      view.classList.toggle("is-active", view.id === "view-" + viewName);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function formatDate(dateString) {
    var date = new Date(dateString + "T00:00:00+08:00");
    return new Intl.DateTimeFormat("zh-TW", {
      month: "numeric",
      day: "numeric",
      weekday: "short",
      timeZone: "Asia/Singapore"
    }).format(date);
  }

  function updateCountdown() {
    var gatherTime = new Date(data.gather.datetime).getTime();
    var now = Date.now();
    var diff = gatherTime - now;
    var countdown = $("#countdown");
    if (!countdown) return;

    if (diff <= 0) {
      countdown.textContent = "旅程已開始";
      return;
    }

    var days = Math.floor(diff / 86400000);
    var hours = Math.floor((diff % 86400000) / 3600000);
    var minutes = Math.floor((diff % 3600000) / 60000);
    countdown.textContent = days + " 天 " + hours + " 小時 " + minutes + " 分";
  }

  function mapLinks(query) {
    var links = [
      ["Google", googleUrl(query)],
      ["Apple", appleUrl(query)],
      ["Organic", organicUrl(query)],
      ["複製", ""]
    ];

    return links.map(function (item) {
      var label = item[0];
      var url = item[1];
      var link = document.createElement(label === "複製" ? "button" : "a");
      link.className = "map-link";
      link.textContent = label;
      if (label === "複製") {
        link.type = "button";
        link.addEventListener("click", function () {
          copyText(query, link);
        });
      } else {
        link.href = url;
        link.target = "_blank";
        link.rel = "noopener";
      }
      return link;
    });
  }

  function copyText(text, trigger) {
    function done(label) {
      trigger.textContent = label;
      setTimeout(function () { trigger.textContent = "複製"; }, 1400);
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done("已複製"); }).catch(function () { done("請手動複製"); });
      return;
    }

    var input = document.createElement("textarea");
    input.value = text;
    input.setAttribute("readonly", "");
    input.style.position = "fixed";
    input.style.left = "-9999px";
    document.body.appendChild(input);
    input.select();
    try {
      document.execCommand("copy");
      done("已複製");
    } catch (error) {
      done("請手動複製");
    }
    document.body.removeChild(input);
  }

  function renderOverview() {
    var container = $("#day-overview");
    container.innerHTML = "";
    data.days.forEach(function (day) {
      var card = document.createElement("button");
      card.type = "button";
      card.className = "day-card";
      card.innerHTML = "<strong>" + day.label + "</strong><span>" + day.items.length + " 個行程，" + formatDate(day.date) + "</span>";
      card.addEventListener("click", function () {
        $("#day-select").value = String(day.day);
        renderSchedule(day.day);
        openView("schedule");
      });
      container.appendChild(card);
    });
  }

  function renderDaySelect() {
    var select = $("#day-select");
    select.innerHTML = "";
    data.days.forEach(function (day) {
      var option = document.createElement("option");
      option.value = day.day;
      option.textContent = day.label;
      select.appendChild(option);
    });
    select.addEventListener("change", function () {
      renderSchedule(Number(select.value));
    });
  }

  function renderSchedule(dayNumber) {
    var day = data.days.find(function (entry) { return entry.day === Number(dayNumber); }) || data.days[0];
    var list = $("#schedule-list");
    var template = $("#schedule-item-template");
    list.innerHTML = "";

    day.items.forEach(function (item) {
      var node = template.content.cloneNode(true);
      $(".time", node).textContent = item.time;
      $("h3", node).textContent = item.title;
      $("p", node).textContent = item.note;
      var actions = $(".map-actions", node);
      mapLinks(item.mapQuery).forEach(function (link) { actions.appendChild(link); });
      list.appendChild(node);
    });
  }

  function renderMaps() {
    var routes = $("#route-images");
    routes.innerHTML = "";
    data.days.forEach(function (day) {
      var figure = document.createElement("figure");
      figure.innerHTML = "<img src=\"" + day.routeImage + "\" alt=\"" + day.label + " 路線 placeholder\"><figcaption>" + day.label + "</figcaption>";
      routes.appendChild(figure);
    });

    var seen = {};
    var places = $("#place-list");
    places.innerHTML = "";
    data.days.forEach(function (day) {
      day.items.forEach(function (item) {
        if (seen[item.mapQuery]) return;
        seen[item.mapQuery] = true;
        var row = document.createElement("article");
        row.className = "place-row";
        row.innerHTML = "<strong>" + item.title + "</strong><span class=\"muted\">" + item.mapQuery + "</span>";
        var actions = document.createElement("div");
        actions.className = "map-actions";
        mapLinks(item.mapQuery).forEach(function (link) { actions.appendChild(link); });
        row.appendChild(actions);
        places.appendChild(row);
      });
    });
  }

  function renderEmergency() {
    var list = $("#emergency-list");
    list.innerHTML = "";
    data.emergency.forEach(function (entry) {
      var card = document.createElement("article");
      card.className = "emergency-card";
      var lines = entry.lines.map(function (line) { return "<p>" + line + "</p>"; }).join("");
      card.innerHTML = "<h3>" + entry.title + "</h3>" + lines;

      if (entry.phone) {
        var phone = document.createElement("a");
        phone.href = "tel:" + entry.phone;
        phone.textContent = "撥打電話";
        card.appendChild(phone);
      }
      if (entry.mapQuery) {
        var map = document.createElement("a");
        map.href = googleUrl(entry.mapQuery);
        map.target = "_blank";
        map.rel = "noopener";
        map.textContent = "開啟地圖";
        card.appendChild(map);
      }
      list.appendChild(card);
    });
  }

  function readExpenses() {
    try {
      return JSON.parse(localStorage.getItem(expenseKey) || "[]");
    } catch (error) {
      return [];
    }
  }

  function writeExpenses(expenses) {
    localStorage.setItem(expenseKey, JSON.stringify(expenses));
  }

  function renderExpenses() {
    var expenses = readExpenses();
    var total = expenses.reduce(function (sum, item) { return sum + Number(item.amount); }, 0);
    var summary = $("#expense-summary");
    summary.innerHTML = "<div class=\"summary-cell\"><span>總筆數</span><strong>" + expenses.length + "</strong></div><div class=\"summary-cell\"><span>總金額</span><strong>SGD " + total.toFixed(2) + "</strong></div>";

    var list = $("#expense-list");
    list.innerHTML = "";
    if (!expenses.length) {
      list.innerHTML = "<p class=\"muted\">尚無支出紀錄。</p>";
      return;
    }

    expenses.slice().reverse().forEach(function (item) {
      var row = document.createElement("article");
      row.className = "expense-row";
      row.innerHTML = "<div><p><strong>" + item.category + "</strong> · " + item.date + "</p><p class=\"muted\">" + (item.note || "無備註") + "</p></div><strong>SGD " + Number(item.amount).toFixed(2) + "</strong>";
      var deleteButton = document.createElement("button");
      deleteButton.type = "button";
      deleteButton.className = "delete-expense";
      deleteButton.textContent = "刪除";
      deleteButton.addEventListener("click", function () {
        writeExpenses(readExpenses().filter(function (entry) { return entry.id !== item.id; }));
        renderExpenses();
      });
      row.appendChild(deleteButton);
      list.appendChild(row);
    });
  }

  function addExpense(event) {
    event.preventDefault();
    var expenses = readExpenses();
    expenses.push({
      id: String(Date.now()),
      date: $("#expense-date").value,
      category: $("#expense-category").value,
      amount: Number($("#expense-amount").value || 0),
      note: $("#expense-note").value.trim()
    });
    writeExpenses(expenses);
    event.currentTarget.reset();
    $("#expense-date").value = data.days[0].date;
    renderExpenses();
  }

  function exportCsv() {
    var expenses = readExpenses();
    var header = ["date", "category", "amount_sgd", "note"];
    var rows = expenses.map(function (item) {
      return [item.date, item.category, Number(item.amount).toFixed(2), item.note].map(function (value) {
        return "\"" + String(value || "").replace(/"/g, "\"\"") + "\"";
      }).join(",");
    });
    var csv = "\uFEFF" + header.join(",") + "\n" + rows.join("\n");
    var blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var link = document.createElement("a");
    link.href = url;
    link.download = "singapore-expenses.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  function updateOnlineStatus() {
    var status = $("#offline-status");
    var online = navigator.onLine;
    status.textContent = online ? "目前在線，可開啟外部地圖" : "離線模式，App 內容可查看";
  }

  function registerServiceWorker() {
    if (!("serviceWorker" in navigator)) return;
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("service-worker.js").catch(function () {
        $("#offline-status").textContent = "離線快取需透過 HTTPS 或 localhost 啟用";
      });
    });
  }

  function init() {
    $("#trip-title").textContent = data.tripTitle;
    $("#trip-subtitle").textContent = data.subtitle;
    $("#gather-detail").textContent = data.gather.title + "｜" + data.gather.place + "｜" + data.gather.note;
    $("#expense-date").value = data.days[0].date;

    $all(".tab-button").forEach(function (button) {
      button.addEventListener("click", function () { openView(button.dataset.view); });
    });
    $all("[data-view-target]").forEach(function (button) {
      button.addEventListener("click", function () { openView(button.dataset.viewTarget); });
    });
    $("#today-button").addEventListener("click", function () { openView("schedule"); });
    $("#expense-form").addEventListener("submit", addExpense);
    $("#export-csv").addEventListener("click", exportCsv);
    $("#clear-expenses").addEventListener("click", function () {
      if (confirm("確定要清除全部支出紀錄？")) {
        writeExpenses([]);
        renderExpenses();
      }
    });

    renderOverview();
    renderDaySelect();
    renderSchedule(data.days[0].day);
    renderMaps();
    renderEmergency();
    renderExpenses();
    updateCountdown();
    updateOnlineStatus();
    setInterval(updateCountdown, 60000);
    window.addEventListener("online", updateOnlineStatus);
    window.addEventListener("offline", updateOnlineStatus);
    registerServiceWorker();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
