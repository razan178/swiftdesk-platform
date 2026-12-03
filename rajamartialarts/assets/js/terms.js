/* Terminology page: live search + section jump links. Content lives in tools/terms_data.py. */
(function () {
  var input = document.getElementById("tsearch"); if (!input) return;
  var secs = [].slice.call(document.querySelectorAll("[data-tsec]"));
  var empty = document.getElementById("tempty");
  function run() {
    var q = input.value.trim().toLowerCase(), any = false;
    secs.forEach(function (s) {
      var shown = 0;
      [].slice.call(s.querySelectorAll(".tcard")).forEach(function (c) {
        var ok = !q || c.getAttribute("data-q").indexOf(q) > -1;
        c.hidden = !ok; if (ok) shown++;
      });
      s.hidden = shown === 0; if (shown) any = true;
      var n = s.querySelector(".tsec__n"); if (n) n.textContent = q ? shown : s.querySelectorAll(".tcard").length;
    });
    empty.hidden = any;
  }
  input.addEventListener("input", run);
})();
