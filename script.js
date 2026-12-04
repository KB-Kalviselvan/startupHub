// 1. Navbar: add a shadow after the user scrolls a little
const navbar = document.getElementById('mainNav');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
});

// 2. Mobile menu: close it after tapping a link
const menu = document.getElementById('navMenu');
menu.querySelectorAll('a.nav-link:not(.dropdown-toggle), .dropdown-item, .btn').forEach(link => {
  link.addEventListener('click', () => {
    const open = bootstrap.Collapse.getInstance(menu);
    if (open) open.hide();
  });
});

// 3. Contact form: validate with the browser's built-in rules
 const form = document.getElementById('contactForm');
  const photo = document.getElementById('photo');
  const uploadBox = document.getElementById('uploadBox');
  const uploadText = document.getElementById('uploadText');
  const previewWrap = document.getElementById('previewWrap');
  const previewImg = document.getElementById('previewImg');
  const removeImg = document.getElementById('removeImg');
  const photoError = document.getElementById('photoError');
  const formMsg = document.getElementById('formMsg');

  const MAX_SIZE = 2 * 1024 * 1024; // 2MB

  function resetImage() {
    photo.value = '';
    previewImg.src = '';
    previewWrap.classList.add('d-none');
    uploadText.textContent = 'Click panni image select pannunga (JPG/PNG, max 2MB)';
  }

  function handleFile(file) {
    photoError.textContent = '';

    if (!file) { resetImage(); return false; }

    if (!file.type.startsWith('image/')) {
      photoError.textContent = 'Image file mattum select pannunga.';
      resetImage();
      return false;
    }
    if (file.size > MAX_SIZE) {
      photoError.textContent = 'Image size 2MB ku kammiya irukkanum.';
      resetImage();
      return false;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      previewImg.src = e.target.result;
      previewWrap.classList.remove('d-none');
      uploadText.textContent = file.name;
    };
    reader.readAsDataURL(file);
    return true;
  }

  // File select panna
  photo.addEventListener('change', () => handleFile(photo.files[0]));

  // Remove button
  removeImg.addEventListener('click', () => {
    resetImage();
    photoError.textContent = '';
  });

  // Drag & drop (optional, but nalla irukum)
  ['dragenter', 'dragover'].forEach(evt =>
    uploadBox.addEventListener(evt, (e) => {
      e.preventDefault();
      uploadBox.classList.add('dragover');
    })
  );
  ['dragleave', 'drop'].forEach(evt =>
    uploadBox.addEventListener(evt, (e) => {
      e.preventDefault();
      uploadBox.classList.remove('dragover');
    })
  );
  uploadBox.addEventListener('drop', (e) => {
    const file = e.dataTransfer.files[0];
    if (file && handleFile(file)) {
      const dt = new DataTransfer();
      dt.items.add(file);
      photo.files = dt.files; // input la set pannidurom
    }
  });

  // Form submit
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    formMsg.textContent = '';
    formMsg.className = 'text-center fw-semibold mt-3 mb-0';

    const imageOk = photo.files.length > 0;
    if (!imageOk && !photoError.textContent) {
      photoError.textContent = 'Please image upload pannunga.';
    }

    form.classList.add('was-validated'); // Bootstrap red/green show aagum

    if (!form.checkValidity() || !imageOk) return;

    // Data ready - backend ku anuppa FormData use pannalam
    const data = new FormData(form);
    // fetch('your-api-url', { method: 'POST', body: data });

    formMsg.textContent = 'Thank you! Unga message anuppiyaachu.';
    formMsg.classList.add('text-success');

    form.reset();
    form.classList.remove('was-validated');
    resetImage();
  });