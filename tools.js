// Ждем полной загрузки страницы
window.addEventListener('load', function() {
  console.log("Скрипт tools.js загружен!");

  // 1. ТЕМА
  var themeBtn = document.getElementById('themeToggle');
  if (themeBtn) {
    themeBtn.onclick = function() {
      document.body.classList.toggle('dark-theme');
      var isDark = document.body.classList.contains('dark-theme');
      themeBtn.textContent = isDark ? '☀️' : '🌙';
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    };
    
    // Восстановление темы при загрузке
    if (localStorage.getItem('theme') === 'dark') {
      document.body.classList.add('dark-theme');
      themeBtn.textContent = '☀️';
    }
  } else {
    console.error("Кнопка темы (themeToggle) НЕ НАЙДЕНА в HTML!");
  }

  // 2. ЯЗЫК (ОБНОВЛЕНО)
  var langBtn = document.getElementById('langToggle');

  // Функция применения языка
  function applyLanguage(lang) {
    // Проверяем, загрузился ли словарь translations
    if (typeof translations === 'undefined') {
      console.error("Ошибка: Файл translations.js не подключен или пуст!");
      return;
    }

    // Проходим по всем элементам с атрибутом data-i18n
    document.querySelectorAll('[data-i18n]').forEach(function(el) {
      var key = el.getAttribute('data-i18n');
      if (translations[lang] && translations[lang][key]) {
        // Если это поле ввода, меняем placeholder
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
          el.placeholder = translations[lang][key];
        } else {
          // Иначе меняем текст
          el.textContent = translations[lang][key];
        }
      }
    });

    // Меняем надпись на кнопке
    if (langBtn) {
      langBtn.textContent = lang === 'ru' ? 'RU' : 'EN';
    }

    // Сохраняем язык в браузере и меняем атрибут html
    document.documentElement.lang = lang;
    localStorage.setItem('language', lang);
  }

  if (langBtn) {
    langBtn.onclick = function() {
      // Определяем текущий язык
      var currentLang = localStorage.getItem('language') || 'ru';
      var newLang = currentLang === 'ru' ? 'en' : 'ru';
      applyLanguage(newLang);
    };
  } else {
    console.error("Кнопка языка (langToggle) НЕ НАЙДЕНА в HTML!");
  }

  // Применяем сохраненный язык при загрузке страницы
  var savedLang = localStorage.getItem('language') || 'ru';
  applyLanguage(savedLang);


  // 3. ШРИФТ
  var fontInc = document.getElementById('fontIncrease');
  var fontDec = document.getElementById('fontDecrease');
  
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
