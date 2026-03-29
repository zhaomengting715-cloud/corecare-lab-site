const form = document.getElementById("hpvForm");

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();

    if (!email && !phone) {
      alert("Please provide either an email address or a phone number.");
      return;
    }

    const thankYouMessage = document.getElementById("thankYouMessage");

    form.classList.add("hidden");
    thankYouMessage.classList.remove("hidden");

    console.log("Form submitted");
  });
}