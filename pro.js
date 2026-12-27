/* Interest form for working-professional training. Works like the student form: nothing is stored on the site,
   the details go out as a WhatsApp message that the visitor sends. */
(function () {
  var WA = "918360363971"; // same number as CONFIG.whatsapp on the home page

  function track(name, params) { try { if (window.gtag) gtag("event", name, params || {}); } catch (e) {} }

  document.querySelectorAll(".pro-card").forEach(function (card) {
    var form = card.querySelector("form");
    var wrap = card.querySelector(".pf-form");
    var done = card.querySelector(".pf-done");
    if (!form || !wrap || !done) return;
    var f = function (n) { return form.elements[n]; };
    var box = function (n) { return card.querySelector('[data-f="' + n + '"]'); };
    var msg = "";

    function bad(n, on) { var b = box(n); if (b) b.classList.toggle("bad", on); }

    f("phone").addEventListener("input", function () { this.value = this.value.replace(/[^\d\s+\-]/g, ""); });
    ["name", "exp", "topic", "phone"].forEach(function (n) { f(n).addEventListener("input", function () { bad(n, false); }); });
    var consentErr = card.querySelector(".pf-err");
    f("consent").addEventListener("change", function () { if (this.checked) consentErr.style.display = "none"; });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = f("name").value.trim();
      var exp = f("exp").value;
      var topic = f("topic").value;
      var phone = f("phone").value.replace(/[\s\-+]/g, "").replace(/^91(?=\d{10}$)/, "").replace(/^0(?=\d{10}$)/, "");
      var ok = { name: name.length > 1, exp: !!exp, topic: !!topic, phone: /^[6-9]\d{9}$/.test(phone) };
      var okConsent = f("consent").checked;
      Object.keys(ok).forEach(function (n) { bad(n, !ok[n]); });
      consentErr.style.display = okConsent ? "none" : "block";
      if (!(ok.name && ok.exp && ok.topic && ok.phone && okConsent)) {
        var first = !ok.name ? "name" : !ok.exp ? "exp" : !ok.topic ? "topic" : !ok.phone ? "phone" : "consent";
        f(first).focus();
        return;
      }
      msg = "Hi Espiron Future, I would like to join the free sessions for working professionals.\n" +
            "Name: " + name + "\nExperience: " + exp + "\nInterested in: " + topic + "\nPhone: " + phone;
      var s = card.querySelector(".pf-summary");
      s.innerHTML = "";
      [["Name", name], ["Experience", exp], ["Interest", topic], ["Phone", phone]].forEach(function (r) {
        var d = document.createElement("div");
        var b = document.createElement("b"); b.textContent = r[0];
        d.appendChild(b); d.appendChild(document.createTextNode(r[1]));
        s.appendChild(d);
      });
      card.querySelector(".pf-wa").href = "https://wa.me/" + WA + "?text=" + encodeURIComponent(msg);
      track("generate_lead", { lead_type: "professional", lead_topic: topic, lead_experience: exp });
      wrap.classList.add("hide");
      done.classList.add("show");
    });

    card.querySelector(".pf-edit").addEventListener("click", function () {
      done.classList.remove("show");
      wrap.classList.remove("hide");
      f("name").focus();
    });

    var copy = card.querySelector(".pf-copy");
    copy.addEventListener("click", function () {
      function ok() { copy.textContent = "Copied"; setTimeout(function () { copy.textContent = "Copy details"; }, 1800); }
      try { navigator.clipboard.writeText(msg).then(ok, function () { copy.textContent = "Select and copy the details above"; }); }
      catch (err) { copy.textContent = "Select and copy the details above"; }
    });

    card.querySelector(".pf-wa").addEventListener("click", function () { track("click_whatsapp", { location: "professional_form" }); });
  });

  /* Plain WhatsApp links on the professionals pages */
  document.querySelectorAll("[data-pwa]").forEach(function (a) {
    a.href = "https://wa.me/" + WA + "?text=" + encodeURIComponent(a.getAttribute("data-msg") || "Hi Espiron Future, I have a question about the training for working professionals.");
    a.addEventListener("click", function () { track("click_whatsapp", { location: "professional_page" }); });
  });
})();
