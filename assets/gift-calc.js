/* Family Gift Calculator. Special Agent Tam. Update LIMITS each fall when the IRS announces the next year. */
(function () {
  var LIMITS = { 2025: 19000, 2026: 19000, 2027: 20000 };
  function limitFor(y) {
    if (LIMITS[y]) return { amt: LIMITS[y], known: true };
    var ys = Object.keys(LIMITS).map(Number).sort();
    return { amt: LIMITS[ys[ys.length - 1]], known: false };
  }
  function money(n) { return "$" + n.toLocaleString("en-US"); }
  var css = ".gc{background:var(--panel,#F7F4EE);border:1px solid var(--line,#D9D3C7);border-top:4px solid var(--lime,#D1F51C);padding:24px 22px;margin:36px 0}" +
    ".gc h3{color:var(--pink-text,#B0206E);margin-top:6px}.gc .gc-row{display:flex;flex-wrap:wrap;gap:16px;margin-top:16px}" +
    ".gc label{display:block;font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:#2A2A2A}" +
    ".gc select{margin-top:6px;background:#FFFFFF;color:#0A0A0A;border:1px solid #767676;padding:10px 12px;font-size:17px;min-width:150px}" +
    ".gc .gc-out{margin-top:20px}.gc .gc-big{font-family:var(--display,Impact),sans-serif;font-size:clamp(44px,8vw,72px);line-height:1;color:var(--pink-text,#B0206E)}" +
    ".gc .gc-line{color:#2A2A2A;margin-top:8px}.gc .gc-dec{background:var(--lime,#D1F51C);color:#0A0A0A;padding:14px 16px;margin-top:16px;font-weight:700}" +
    ".gc .gc-fine{font-size:13px;color:#5A5A5A;margin-top:14px}" +
    ".gc .btn-pink{color:#0A0A0A!important}.gc .btn-ghost{color:#0A0A0A !important}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  function opts(max, sel) {
    var h = ""; for (var i = 1; i <= max; i++) h += "<option" + (i === sel ? " selected" : "") + ">" + i + "</option>"; return h;
  }
  document.querySelectorAll("[data-gift-calc]").forEach(function (el) {
    var cta = el.getAttribute("data-cta") || "/gift-a-down-payment/";
    el.className += " gc";
    el.innerHTML =
      '<div class="label">Family Gift Calculator</div>' +
      "<h3>How much can your family give tax free?</h3>" +
      '<div class="gc-row"><div><label>People giving</label><select class="gc-g">' + opts(8, 2) + "</select></div>" +
      "<div><label>People buying</label><select class=\"gc-r\">" + opts(4, 1) + "</select></div></div>" +
      '<div class="gc-out"></div>' +
      '<div class="btns"><a class="btn btn-pink" href="' + cta + '">Get the free Gift Kit &rarr;</a><a class="btn btn-ghost" href="https://book.specialagenttam.com">Book a call with Tam</a></div>' +
      '<p class="gc-fine">Per giver, per person, per calendar year, with no gift tax return. Not tax advice. Check with your tax pro.</p>';
    var g = el.querySelector(".gc-g"), r = el.querySelector(".gc-r"), out = el.querySelector(".gc-out");
    function draw() {
      var now = new Date(), y = now.getFullYear(), dec = now.getMonth() === 11;
      var n = +g.value * +r.value, L = limitFor(y), total = n * L.amt;
      var h = '<div class="gc-big">' + money(total) + "</div>" +
        '<p class="gc-line">' + g.value + " giver" + (g.value > 1 ? "s" : "") + " &times; " + r.value + " buyer" + (r.value > 1 ? "s" : "") +
        " &times; " + money(L.amt) + " (" + y + " limit" + (L.known ? "" : ", check irs.gov for this year") + ")</p>";
      if (dec) {
        var N = limitFor(y + 1), next = n * N.amt;
        h += '<div class="gc-dec">Give by Dec 31, then again in January: ' + money(total) + " + " + money(next) + " = " + money(total + next) + " in a few weeks.</div>";
      }
      out.innerHTML = h;
    }
    g.onchange = r.onchange = draw; draw();
  });
})();
