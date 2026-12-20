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
})();
