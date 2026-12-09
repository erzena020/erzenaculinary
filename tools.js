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

  // 2. ЯЗЫК (ИСПРАВЛЕНО)
  var langBtn = document.getElementById('langToggle');
  
  // Функция, которая применяет переводы
  function applyLanguage(lang) {
    // Проверяем, загрузился ли файл translations.js
    if (typeof translations === 'undefined') {
      console.error("ОШИБКА: Файл translations.js не подключен или в нем ошибка!");
      return;
    }

    // Ищем все элементы на странице с атрибутом data-i18n
    var elements = document.querySelectorAll('[data-i18n]');
    
    elements.forEach(function(el) {
      var key = el.getAttribute('data-i18n'); // Получаем ключ (например, "nav_home")
      
      // Если в словаре есть перевод для этого ключа
      if (translations[lang] && translations[lang][key]) {
        // Если это поле ввода (input), меняем placeholder (подсказку внутри)
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
          el.placeholder = translations[lang][key];
        } else {
          // Иначе меняем обычный текст
          el.textContent = translations[lang][key];
        }
      }
    });

    // Меняем надпись на самой кнопке
    if (langBtn) {
      langBtn.textContent = lang === 'ru' ? 'RU' : 'EN';
    }

    // Меняем язык страницы (важно для поисковиков)
    document.documentElement.lang = lang;
    
    // Запоминаем выбор в браузере
    localStorage.setItem('language', lang);
  }

  // Обработчик клика по кнопке языка
  if (langBtn) {
    langBtn.onclick = function() {
      // Узнаем текущий язык (если не сохранен, то 'ru')
      var currentLang = localStorage.getItem('language') || 'ru';
      // Переключаем на противоположный
      var newLang = currentLang === 'ru' ? 'en' : 'ru';
      // Применяем
      applyLanguage(newLang);
    };
  } else {
    console.error("Кнопка языка (langToggle) НЕ НАЙДЕНА в HTML!");
  }

  // При загрузке страницы сразу применяем сохраненный язык (или русский по умолчанию)
  var savedLang = localStorage.getItem('language') || 'ru';
  applyLanguage(savedLang);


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
