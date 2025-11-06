// Load navbar dynamically
fetch('nav.html')
  .then(response => response.text())
  .then(data => {
    document.getElementById('navbar-placeholder').innerHTML = data;
    lucide.createIcons(); // Icons render karne ke liye

    // Dark/Light toggle
    const toggleBtn = document.getElementById('themeToggle');
    let isLight = false;
    toggleBtn.addEventListener('click', () => {
      document.body.classList.toggle('light-mode');
      isLight = !isLight;
      toggleBtn.innerHTML = `<i data-lucide="${isLight ? 'moon' : 'sun'}"></i>`;
      lucide.createIcons();
      toggleBtn.animate(
        [{ transform: 'rotate(0deg)' }, { transform: 'rotate(180deg)' }],
        { duration: 500, fill: 'forwards' }
      );
    });
  });
