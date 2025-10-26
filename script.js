function toggleMenu() {
  const menu = document.getElementById('dropdownMenu');
  menu.classList.toggle('active');
}

// Закрытие меню при клике вне его
document.addEventListener('click', function(event) {
  const menu = document.getElementById('dropdownMenu');
  const button = document.querySelector('.menu-btn');

  if (!menu.contains(event.target) && !button.contains(event.target)) {
    menu.classList.remove('active');
  }
});


