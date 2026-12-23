// Local 6516 site: mobile menu and "you are here" highlighting.
(function () {
  var path = location.pathname.replace(/index\.html$/, "");
  if (path.length > 1 && path.slice(-1) !== "/") path += "/";
  var committees = ["/social-justice-committee/", "/political-committee-1/", "/international-committee/"];
  var history = ["/union-history/", "/early-labor-unions/", "/20th-century-labor-unions/", "/student-labor-unions/"];
  document.querySelectorAll("nav.main a").forEach(function (a) {
    var h = a.getAttribute("href");
    if (h === path || (h === "/union-history/" && history.indexOf(path) > -1)) a.classList.add("active");
  });
  if (committees.indexOf(path) > -1) {
    var g = document.querySelector("[data-group=committees]");
    if (g) g.classList.add("active");
  }
  if (["/local-65165/", "/travel-guidance/"].indexOf(path) > -1) {
    var r = document.querySelector("[data-group=resources]");
    if (r) r.classList.add("active");
  }
  var b = document.querySelector(".burger"), n = document.getElementById("nav");
  if (b && n) b.addEventListener("click", function () {
    var open = n.classList.toggle("open");
    b.setAttribute("aria-expanded", open);
  });
  // Committees and Resources menus: tell screen readers when they are open, and let Escape close them.
  document.querySelectorAll(".has-menu").forEach(function (m) {
    var btn = m.querySelector("button.dd");
    function said(open) { btn.setAttribute("aria-expanded", open ? "true" : "false"); }
    m.addEventListener("focusin", function () { if (!m.classList.contains("shut")) said(true); });
    m.addEventListener("focusout", function (e) { if (!m.contains(e.relatedTarget)) { m.classList.remove("shut"); said(false); } });
    m.addEventListener("mouseenter", function () { m.classList.remove("shut"); said(true); });
    m.addEventListener("mouseleave", function () { if (!m.contains(document.activeElement)) said(false); });
    btn.addEventListener("click", function () { m.classList.remove("shut"); said(true); });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    document.querySelectorAll(".has-menu").forEach(function (m) {
      if (!m.matches(":hover") && !m.contains(document.activeElement)) return;
      var btn = m.querySelector("button.dd");
      if (m.contains(document.activeElement)) btn.focus();
      m.classList.add("shut");
      btn.setAttribute("aria-expanded", "false");
    });
  });
})();
