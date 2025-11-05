function handleSubmit(e) {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const msg = document.getElementById("message").value.trim();
  const status = document.getElementById("form-status");

  if (!name || !email || !msg) {
    status.textContent = "Please fill in all fields.";
    status.style.color = "red";
    return;
  }

  const subject = encodeURIComponent("Portfolio message from " + name);
  const body = encodeURIComponent(msg + "\n\nFrom: " + name + " (" + email + ")");
  window.location.href = "mailto:nandakishore.puttoju@gmail.com?subject=" + subject + "&body=" + body;

  status.textContent = "Opening your email client...";
  status.style.color = "green";
}
