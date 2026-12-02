/* Belt Test page: click a belt -> its own syllabus opens (data comes from belt-syllabus.js). */
(function () {
  var S = window.BELT_SYLLABUS; if (!S) return;
  var cards = [].slice.call(document.querySelectorAll("[data-belt]"));
  var dlg = document.getElementById("belt-dlg"); if (!dlg || !cards.length) return;
  var body = dlg.querySelector(".belt-dlg__body"), cur = -1;
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };

  function render(i) {
    cur = i; var el = cards[i], id = el.getAttribute("data-belt"), data = S.belts[id] || {};
    var topics = S.topics.map(function (t) {
      var items = data[t.key] || [];
      var inner = items.length ? "<ul>" + items.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>"
        : '<p class="belt-tba">To be provided by the academy</p>';
      return '<section class="belt-topic' + (items.length ? "" : " is-empty") + '"><h3><b>' + esc(t.jp) + "</b><span>" + esc(t.en) + "</span></h3>" + inner + "</section>";
    }).join("");
    var req = data.requirements || [];
    var reqHtml = '<section class="belt-topic belt-topic--wide' + (req.length ? "" : " is-empty") + '"><h3><b>Grading requirements</b><span>Time, attendance &amp; eligibility</span></h3>' +
      (req.length ? "<ul>" + req.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : '<p class="belt-tba">To be provided by the academy</p>') + "</section>";
    body.innerHTML =
      '<header class="belt-dlg__head" style="--belt:' + el.getAttribute("data-color") + '"><div class="belt-dlg__pic">' + el.querySelector(".belt-pic").innerHTML + "</div>" +
      "<div><p class=\"eyebrow\">" + esc(el.getAttribute("data-step")) + "</p><h2>" + esc(el.getAttribute("data-name")) + '</h2><p class="belt-dlg__lvl">' + esc(el.getAttribute("data-level")) + "</p></div></header>" +
      '<div class="belt-dlg__grid">' + reqHtml + topics + "</div>" +
      '<footer class="belt-dlg__foot"><button type="button" class="btn btn--line" data-act="back">&larr; Back to all belts</button><span>' +
      '<button type="button" class="btn btn--line" data-act="prev"' + (i === 0 ? " disabled" : "") + '>Previous belt</button> ' +
      '<button type="button" class="btn btn--red" data-act="next"' + (i === cards.length - 1 ? " disabled" : "") + ">Next belt</button></span></footer>";
    dlg.scrollTop = 0; body.scrollTop = 0;
  }
  function open(i) { render(i); if (!dlg.open) { dlg.showModal ? dlg.showModal() : dlg.setAttribute("open", ""); } document.documentElement.classList.add("belt-open"); }
  function close() { if (dlg.close) dlg.close(); else dlg.removeAttribute("open"); }
  dlg.addEventListener("close", function () { document.documentElement.classList.remove("belt-open"); if (cur > -1) cards[cur].focus(); });
  cards.forEach(function (c, i) { c.addEventListener("click", function () { open(i); }); });
  dlg.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("[data-act]");
    if (a) { var act = a.getAttribute("data-act"); if (act === "back") close(); if (act === "prev" && cur > 0) render(cur - 1); if (act === "next" && cur < cards.length - 1) render(cur + 1); return; }
    if (e.target === dlg) close();          // click on the dark backdrop
  });
})();
