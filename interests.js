function toggleDescription(id) {
  const desc = document.getElementById(id);
  const arrow = desc.previousElementSibling.querySelector('.arrow');

  // закрытие остальных описаний
  document.querySelectorAll('.interest-description').forEach(el => {
    if (el.id !== id) {
      el.classList.remove('open');
      el.previousElementSibling.querySelector('.arrow').textContent = '▼';
    }
  });

  // переключение текущего описания
  if (desc.classList.contains('open')) {
    desc.classList.remove('open');
    arrow.textContent = '▼';
  } else {
    desc.classList.add('open');
    arrow.textContent = '▲';
  }
}

function toggleMenu() {
  const menu = document.getElementById('dropdownMenu');
  menu.classList.toggle('active');
}

// закрытие меню если нажатие не в меню
document.addEventListener('click', function(event) {
  const menu = document.getElementById('dropdownMenu');
  const button = document.querySelector('.menu-btn');

  if (!menu.contains(event.target) && !button.contains(event.target)) {
    menu.classList.remove('active');
  }
});