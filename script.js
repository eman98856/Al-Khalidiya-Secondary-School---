
// المتغيرات الأساسية
// ==========================
let currentLang = "ar";
let zoomLevel = 100;

// ==========================
// التعامل مع الفورم
// ==========================
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", function(e) {
    e.preventDefault();
    alert("✅ تم إرسال الطلب بنجاح، سيتم التواصل معك قريبًا.");
    this.reset();
  });
}

// ==========================
// الزووم
// ==========================
function zoomIn() {
  zoomLevel += 10;
  document.body.style.zoom = zoomLevel + "%";
}
function zoomOut() {
  zoomLevel -= 10;
  document.body.style.zoom = zoomLevel + "%";
}

