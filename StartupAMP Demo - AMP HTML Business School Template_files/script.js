// Navbar toggle and accordion are handled by Bootstrap JS.
// Only the contact form needs our own code.

const form = document.getElementById('contactForm');
const msg = document.getElementById('formMsg');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  // checkValidity() uses the browser's built-in rules (required, type="email")
  if (!form.checkValidity()) {
    form.classList.add('was-validated');   // Bootstrap shows red/green states
    msg.className = 'mt-3 fw-semibold text-danger';
    msg.textContent = 'Please fix the highlighted fields.';
    return;
  }

  form.classList.remove('was-validated');
  form.reset();
  msg.className = 'mt-3 fw-semibold text-success';
  msg.textContent = 'Thanks! We will reply within 2 working days.';
});
