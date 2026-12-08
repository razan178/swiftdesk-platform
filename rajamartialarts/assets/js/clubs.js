/* Clubs page: click a pin or a card -> the club panel updates (data comes from the JSON block written by tools/clubs.py). */
(function () {
  var holder = document.getElementById("clubs-data"), panel = document.getElementById("club-panel"); if (!holder || !panel) return;
  var clubs = JSON.parse(holder.textContent), C = window.RAJA || {};
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  function show(id) {
    var c = clubs.filter(function (x) { return x.id === id; })[0]; if (!c) return;
    [].forEach.call(document.querySelectorAll(".cpin"), function (p) { p.classList.toggle("is-on", p.getAttribute("data-club") === id); });
    [].forEach.call(document.querySelectorAll(".ccard"), function (p) { p.classList.toggle("is-on", p.getAttribute("data-club") === id); });
    var wa = C.whatsapp ? "https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent("Assalam o Alaikum! I'd like to know about the " + c.city + " club.") : "#";
    var i = c.instructor;
    panel.innerHTML =
      '<p class="eyebrow">' + esc(c.city) + ' club</p><h2>' + esc(c.name) + '</h2>' +
      (c.address ? '<p class="clubs__addr">' + esc(c.address) + '</p>' : '') +
      '<p class="clubs__note">' + esc(c.note) + '</p>' +
      (i ? '<a class="cinst" href="' + esc(i.url) + '"><img src="' + esc(i.img) + '" alt="' + esc(i.name) + '"><span><small>Instructor</small><b>' + esc(i.name) + '</b><em>' + esc(i.role) + '</em><u>View profile &rarr;</u></span></a>'
         : '<div class="cinst cinst--soon"><span><small>Instructor</small><b>Details coming soon</b></span></div>') +
      '<div class="clubs__act"><a class="btn btn--red" target="_blank" rel="noopener" href="' + wa + '">WhatsApp this club</a>' +
      (c.maps ? '<a class="btn btn--line" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(c.maps) + '">Get directions</a>' : '') + '</div>';
  }
  [].forEach.call(document.querySelectorAll(".cpin"), function (p) {
    p.addEventListener("click", function () { show(p.getAttribute("data-club")); });
    p.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); show(p.getAttribute("data-club")); } });
  });
  [].forEach.call(document.querySelectorAll(".ccard"), function (p) { p.addEventListener("click", function () { show(p.getAttribute("data-club")); }); });
  show(clubs[0].id);
})();
