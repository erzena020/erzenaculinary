// Ждем полной загрузки страницы
window.addEventListener('load', function() {
  console.log("Скрипт tools.js успешно загружен!");

  // 1. ПЕРЕКЛЮЧЕНИЕ ТЕМЫ (Темная/Светлая)
  var themeBtn = document.getElementById('themeToggle');
  if (themeBtn) {
    // Проверяем, не сохранена ли темная тема в браузере
    if (localStorage.getItem('theme') === 'dark') {
      document.body.classList.add('dark-theme');
      themeBtn.textContent = '☀️';
    }

    themeBtn.onclick = function() {
      document.body.classList.toggle('dark-theme');
      var isDark = document.body.classList.contains('dark-theme');
      themeBtn.textContent = isDark ? '☀️' : '🌙';
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    };
  } else {
    console.error("Кнопка темы (themeToggle) не найдена в HTML!");
  }

  // 2. ИЗМЕНЕНИЕ РАЗМЕРА ШРИФТА (A- / A+)
  var fontInc = document.getElementById('fontIncrease');
  var fontDec = document.getElementById('fontDecrease');
  
  // Берем сохраненный размер или ставим 16px по умолчанию
  var currentSize = parseInt(localStorage.getItem('fontSize')) || 16;
  document.documentElement.style.fontSize = currentSize + 'px';

  if (fontInc) {
    fontInc.onclick = function() {
      if (currentSize < 24) { // Максимальный размер 24px
        currentSize += 2;
        document.documentElement.style.fontSize = currentSize + 'px';
        localStorage.setItem('fontSize', currentSize);
      }
    };
  }

  if (fontDec) {
    fontDec.onclick = function() {
      if (currentSize > 12) { // Минимальный размер 12px
        currentSize -= 2;
        document.documentElement.style.fontSize = currentSize + 'px';
        localStorage.setItem('fontSize', currentSize);
      }
    };
  }
});
