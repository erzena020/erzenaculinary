document.addEventListener('DOMContentLoaded', function() {
  // 1. Тема
  var themeBtn = document.getElementById('themeToggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', function() {
      document.body.classList.toggle('dark-theme');
      themeBtn.textContent = document.body.classList.contains('dark-theme') ? '☀️' : '🌙';
    });
  }

  // 2. Шрифт
  var fontInc = document.getElementById('fontIncrease');
  var fontDec = document.getElementById('fontDecrease');
  var currentSize = 16;

  if (fontInc) {
    fontInc.addEventListener('click', function() {
      if (currentSize < 24) {
        currentSize += 2;
        document.documentElement.style.fontSize = currentSize + 'px';
      }
    });
  }
  if (fontDec) {
    fontDec.addEventListener('click', function() {
      if (currentSize > 12) {
        currentSize -= 2;
        document.documentElement.style.fontSize = currentSize + 'px';
      }
    });
  }

  // 3. Язык
  var langBtn = document.getElementById('langToggle');
  if (langBtn) {
    var isRu = true;
    langBtn.addEventListener('click', function() {
      isRu = !isRu;
      langBtn.textContent = isRu ? 'RU' : 'EN';
      alert(isRu ? 'Язык: Русский' : 'Language: English');
    });
  }
});
