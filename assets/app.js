/* 老闆 Email 議題助理 PoC 展示包 — 導覽互動
   功能：1) 左側目錄捲動高亮（scrollspy） 2) 回到頂部按鈕
   無外部相依、可完全離線執行 */
(function () {
  "use strict";

  var tocLinks = Array.prototype.slice.call(document.querySelectorAll("#toc a"));
  var sections = tocLinks
    .map(function (a) {
      var id = a.getAttribute("href").slice(1);
      var el = document.getElementById(id);
      return el ? { id: id, el: el, link: a } : null;
    })
    .filter(Boolean);

  function setActive(id) {
    tocLinks.forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("href") === "#" + id);
    });
  }

  // Scrollspy：取目前視窗上緣以上最近的章節
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      var offset = window.scrollY + 120;
      var current = sections[0] ? sections[0].id : null;
      for (var i = 0; i < sections.length; i++) {
        if (sections[i].el.offsetTop <= offset) current = sections[i].id;
      }
      if (current) setActive(current);

      var totop = document.getElementById("totop");
      if (totop) totop.style.display = window.scrollY > 600 ? "block" : "none";
      ticking = false;
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // 回到頂部
  var totop = document.getElementById("totop");
  if (totop) {
    totop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
})();
