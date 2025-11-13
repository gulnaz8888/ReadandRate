document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById('loginForm');
  if(loginForm) {
    loginForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const email = document.getElementById('loginEmail');
      const password = document.getElementById('loginPassword');
      let valid = true;

      [email, password].forEach(input => input.classList.remove('is-invalid'));

      const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
      if (!email.value.match(emailPattern)) {
        email.classList.add('is-invalid');
        valid = false;
      }

      if (password.value.length < 8) {
        password.classList.add('is-invalid');
        valid = false;
      }

      if (valid) {
        alert("✅ Login successful!");
        this.reset();
        const modal = bootstrap.Modal.getInstance(document.getElementById('loginModal'));
        modal.hide();
      }
    });
  }

  const registerForm = document.getElementById('registerForm');
  if(registerForm) {
    registerForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const name = document.getElementById('regName');
      const email = document.getElementById('regEmail');
      const password = document.getElementById('regPassword');
      const confirmPassword = document.getElementById('confirmPassword');
      let valid = true;

      [name, email, password, confirmPassword].forEach(input => input.classList.remove('is-invalid'));

      if (name.value.trim() === '') {
        name.classList.add('is-invalid');
        valid = false;
      }

      const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
      if (!email.value.match(emailPattern)) {
        email.classList.add('is-invalid');
        valid = false;
      }

      if (password.value.length < 8) {
        password.classList.add('is-invalid');
        valid = false;
      }

      if (confirmPassword.value !== password.value) {
        confirmPassword.classList.add('is-invalid');
        valid = false;
      }

      if (valid) {
        alert("🎉 Registration successful!");
        this.reset();
        const modal = bootstrap.Modal.getInstance(document.getElementById('registerModal'));
        modal.hide();
      }
    });
  }

  const themeToggle = document.getElementById('themeToggle');
  const body = document.body;

  if (localStorage.getItem('theme') === 'dark') {
    body.classList.add('dark-mode');
    if(themeToggle) themeToggle.textContent = '☀️';
  }

  if(themeToggle) {
    themeToggle.addEventListener('click', () => {
      body.classList.toggle('dark-mode');
      const isDark = body.classList.contains('dark-mode');
      themeToggle.textContent = isDark ? '☀️' : '🌙';
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
  }

 document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
  const currentPage = window.location.pathname.split("/").pop();

  navLinks.forEach(link => {
    const linkPage = link.getAttribute("href");
    if (linkPage === currentPage) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
});
  
});
