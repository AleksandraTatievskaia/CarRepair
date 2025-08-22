/* Активация бургер-меню */
function toggleMenu() {
  const burger = document.getElementById('burger');
  const menu = document.getElementById('mobileMenu');
  burger.classList.toggle('active');
  menu.classList.toggle('active');
}

/* Анимация полоски текста в секции о нас */
document.addEventListener('DOMContentLoaded', () => {
  const aboutText = document.querySelector('.about-text');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        aboutText.classList.add('active');
        observer.unobserve(aboutText); // Запускаем один раз
      }
    });
  }, { threshold: 0.1 }); // срабатывает когда 10% блока видно

  if (aboutText) {
    observer.observe(aboutText);
  }
});

document.addEventListener('DOMContentLoaded', function() {
  const aboutImage = document.querySelector('.about-image');

  // Появление при загрузке 
  setTimeout(() => {
    aboutImage.classList.add('visible');
  }, 300); // задержка 300мс для плавности
});

/* Сообщение об успешной отправки формы */
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  const thankYouMessage = document.getElementById('thankYouMessage');

  form.addEventListener('submit', function (e) {
    e.preventDefault(); // Останавливаем стандартную отправку формы

    // форма не должна быть пустой
    const name = form.name.value.trim();
    const phone = form.phone.value.trim();
    const description = form.description.value.trim();

    if (!name || !phone || !description) {
      alert('Пожалуйста, заполните все обязательные поля.');
      return;
    }

    const formData = new FormData(form);

    fetch(form.action, { // AJAX фоновый режим
      method: 'POST',
      body: formData,
      headers: {
          'X-Requested-With': 'XMLHttpRequest'
      }

    })
      .then(response => {
        if (response.ok) {
          thankYouMessage.style.display = 'block';

          // Скроем сообщение через 3 секунды
          setTimeout(() => {
            thankYouMessage.style.display = 'none';
          }, 3000);

          form.reset();
        } else {
          alert('Ошибка отправки. Попробуйте ещё раз.');
        }
      })
      .catch(error => {
        alert('Ошибка сервера.');
        console.error(error);
      });
  });
  
});

document.addEventListener('DOMContentLoaded', () => {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      item.classList.toggle('active');
    });
  });
});



