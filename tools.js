// Ждем полной загрузки страницы
window.addEventListener('load', function() {
  console.log("Скрипт tools.js загружен!");

  // 1. ТЕМА
  var themeBtn = document.getElementById('themeToggle');
  if (themeBtn) {
    themeBtn.onclick = function() {
      console.log("Клик по кнопке темы!");
      document.body.classList.toggle('dark-theme');
      var isDark = document.body.classList.contains('dark-theme');
      themeBtn.textContent = isDark ? '☀️' : '🌙';
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    };
    
    // Восстановление темы
    if (localStorage.getItem('theme') === 'dark') {
      document.body.classList.add('dark-theme');
      themeBtn.textContent = '☀️';
    }
  } else {
    console.error("Кнопка темы (themeToggle) НЕ НАЙДЕНА в HTML!");
  }

  // 2. ЯЗЫК
  var langBtn = document.getElementById('langToggle');
  if (langBtn) {
    langBtn.onclick = function() {
      console.log("Клик по кнопке языка!");
      var isRu = langBtn.textContent === 'RU';
      langBtn.textContent = isRu ? 'EN' : 'RU';
      alert(isRu ? 'Язык: Русский' : 'Language: English');
    };
  } else {
    console.error("Кнопка языка (langToggle) НЕ НАЙДЕНА в HTML!");
  }

  // 3. ШРИФТ
  var fontInc = document.getElementById('fontIncrease');
  var fontDec = document.getElementById('fontDecrease');
  
  // Берем сохраненный размер или ставим 16px по умолчанию
  var currentSize = parseInt(localStorage.getItem('fontSize')) || 16;
  document.documentElement.style.fontSize = currentSize + 'px';

  if (fontInc) {
    fontInc.onclick = function() {
      if (currentSize < 24) {
        currentSize += 2;
        document.documentElement.style.fontSize = currentSize + 'px';
        localStorage.setItem('fontSize', currentSize);
      }
    };
  }

  if (fontDec) {
    fontDec.onclick = function() {
      if (currentSize > 12) {
        currentSize -= 2;
        document.documentElement.style.fontSize = currentSize + 'px';
        localStorage.setItem('fontSize', currentSize);
      }
    };
  }
});

