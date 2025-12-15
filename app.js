document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");

  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault(); // يمنع إعادة تحميل الصفحة

      // انتقال مباشر إلى صفحة Medicine 1
      window.location.href = "medicine1.html";
    });
  }
});
