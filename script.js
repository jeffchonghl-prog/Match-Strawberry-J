// ===== SETTINGS =====
// Replace with the team's real WhatsApp number: country code + number, digits only.
// Example format: 60123456789   (no +, no spaces, no leading 0 after 60)
var WHATSAPP_NUMBER = "60XXXXXXXXX";
var WHATSAPP_MESSAGE = "Hi Hello Macha, I would like to ask about your matcha drinks.";
// ====================

(function () {
  var numberIsSet = /^60\d{8,10}$/.test(WHATSAPP_NUMBER);
  var link = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(WHATSAPP_MESSAGE);

  var buttons = document.querySelectorAll(".js-whatsapp");
  buttons.forEach(function (btn) {
    btn.setAttribute("href", link);
    if (!numberIsSet) {
      // Safety net while the number is still a placeholder
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        alert("WhatsApp number not set yet. Open script.js and replace WHATSAPP_NUMBER with the real number.");
      });
    }
  });
})();
