document.addEventListener('DOMContentLoaded', () => {

    /* ---------- 1. Фильтрация мастер-классов по кухне ---------- */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.masterclass-card');
    const emptyMessage = document.getElementById('emptyMessage');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const cuisine = btn.dataset.cuisine;
            let visibleCount = 0;

            cards.forEach(card => {
                const match = cuisine === 'all' || card.dataset.cuisine === cuisine;
                card.classList.toggle('hidden', !match);
                if (match) visibleCount++;
            });

            emptyMessage.classList.toggle('visible', visibleCount === 0);
        });
    });

    /* ---------- 2. Переключение темы ---------- */
    const themeToggle = document.getElementById('themeToggle');
    const savedTheme = localStorage.getItem('theme');

    if (savedTheme === 'dark') {
        document.body.classList.add('dark');
        themeToggle.textContent = '☀️';
    }

    themeToggle.addEventListener('click', () => {
        const isDark = document.body.classList.toggle('dark');
        themeToggle.textContent = isDark ? '☀️' : '🌙';
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });

    /* ---------- 3. Модальное окно записи ---------- */
    const modal = document.getElementById('modal');
    const modalClose = document.getElementById('modalClose');
    const modalText = document.getElementById('modalText');
    const modalToForm = document.getElementById('modalToForm');
    const masterclassSelect = document.getElementById('masterclass');

    document.querySelectorAll('.btn-book').forEach(btn => {
        btn.addEventListener('click', () => {
            const title = btn.dataset.title;
            modalText.textContent = `Вы записываетесь на мастер-класс «${title}».`;
            masterclassSelect.value = title;
            modal.classList.add('open');
        });
    });

    function closeModal() {
        modal.classList.remove('open');
    }

    modalClose.addEventListener('click', closeModal);

    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

    modalToForm.addEventListener('click', () => {
        closeModal();
        document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
    });

    /* ---------- 4. Валидация формы ---------- */
    const form = document.getElementById('bookingForm');
    const nameInput = document.getElementById('name');
    const phoneInput = document.getElementById('phone');
    const nameError = document.getElementById('nameError');
    const phoneError = document.getElementById('phoneError');
    const masterclassError = document.getElementById('masterclassError');
    const formSuccess = document.getElementById('formSuccess');

    function validateName() {
        const value = nameInput.value.trim();
        if (value.length < 2) {
            nameError.textContent = 'Введите имя (минимум 2 символа)';
            nameInput.classList.add('invalid');
            return false;
        }
        nameError.textContent = '';
        nameInput.classList.remove('invalid');
        return true;
    }

    function validatePhone() {
        const value = phoneInput.value.trim();
        const digits = value.replace(/\D/g, '');
        if (digits.length < 10) {
            phoneError.textContent = 'Введите корректный номер телефона';
            phoneInput.classList.add('invalid');
            return false;
        }
        phoneError.textContent = '';
        phoneInput.classList.remove('invalid');
        return true;
    }

    function validateMasterclass() {
        if (!masterclassSelect.value) {
            masterclassError.textContent = 'Выберите мастер-класс';
            masterclassSelect.classList.add('invalid');
            return false;
        }
        masterclassError.textContent = '';
        masterclassSelect.classList.remove('invalid');
        return true;
    }

    nameInput.addEventListener('input', validateName);
    phoneInput.addEventListener('input', validatePhone);
    masterclassSelect.addEventListener('change', validateMasterclass);

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const okName = validateName();
        const okPhone = validatePhone();
        const okMasterclass = validateMasterclass();

        if (okName && okPhone && okMasterclass) {
            formSuccess.classList.add('visible');
            form.reset();
            setTimeout(() => formSuccess.classList.remove('visible'), 5000);
        } else {
            formSuccess.classList.remove('visible');
        }
          // ==========================================
  // НОВЫЕ ФУНКЦИИ: ТЕМА, ЯЗЫК, ШРИФТ, НАВЕРХ
  // ==========================================

  // 1. Переключение темы
  var themeBtn = document.getElementById('themeToggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', function() {
      document.body.classList.toggle('dark-theme');
      if (document.body.classList.contains('dark-theme')) {
        themeBtn.textContent = '☀️';
        localStorage.setItem('theme', 'dark');
      } else {
        themeBtn.textContent = '🌙';
        localStorage.setItem('theme', 'light');
      }
    });
    
    // Проверяем сохраненную тему при загрузке
    if (localStorage.getItem('theme') === 'dark') {
      document.body.classList.add('dark-theme');
      themeBtn.textContent = '☀️';
    }
  }

  // 2. Изменение размера шрифта
  var currentFontSize = parseInt(localStorage.getItem('fontSize')) || 16;
  document.documentElement.style.fontSize = currentFontSize + 'px';

  var fontIncBtn = document.getElementById('fontIncrease');
  var fontDecBtn = document.getElementById('fontDecrease');

  function updateFontSize(change) {
    var newSize = currentFontSize + change;
    if (newSize >= 12 && newSize <= 24) {
      currentFontSize = newSize;
      document.documentElement.style.fontSize = currentFontSize + 'px';
      localStorage.setItem('fontSize', currentFontSize);
    }
  }

  if (fontIncBtn) fontIncBtn.addEventListener('click', function() { updateFontSize(2); });
  if (fontDecBtn) fontDecBtn.addEventListener('click', function() { updateFontSize(-2); });

  // 3. Переключение языка (Имитация)
  // Для реального перевода нужно использовать i18n или JSON-словари. 
  // Здесь мы просто меняем текст на кнопке и показываем уведомление.
  var langBtn = document.getElementById('langToggle');
  if (langBtn) {
    var isRu = true;
    langBtn.addEventListener('click', function() {
      isRu = !isRu;
      langBtn.textContent = isRu ? 'RU' : 'EN';
      showToast(isRu ? 'Язык переключен на русский' : 'Language switched to English');
      // Здесь в будущем можно добавить замену текстов на английские
    });
  }

  // 4. Кнопка "Наверх" (если она не была инициализирована ранее)
  // В вашем старом коде она уже есть, но если вы его переписывали, вот проверка:
  var toTopBtn = document.getElementById('toTop');
  if (toTopBtn && !toTopBtn.hasAttribute('data-init')) {
    toTopBtn.setAttribute('data-init', 'true');
    
    window.addEventListener('scroll', function() {
      if (window.scrollY > 300) {
        toTopBtn.classList.add('show');
      } else {
        toTopBtn.classList.remove('show');
      }
    });

    toTopBtn.addEventListener('click', function() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
    });
});
