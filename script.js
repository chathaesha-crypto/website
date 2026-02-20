document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault(); // Stop default form submission

  const form = e.target;
  const status = document.getElementById("formStatus");

  fetch(form.action, {
    method: form.method,
    body: new FormData(form),
    headers: {
      'Accept': 'application/json'
    }
  })
  .then(response => {
    if (response.ok) {
      status.textContent = "✅ Message sent successfully!";
      status.className = "success";
      form.reset();
    } else {
      status.textContent = "❌ Failed to send message. Please try again.";
      status.className = "error";
    }
  })
  .catch(error => {
    status.textContent = "⚠️ Something went wrong. Check your internet connection.";
    status.className = "error";
  });
});
