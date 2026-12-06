 document.addEventListener('DOMContentLoaded', () => {

  // Плавная прокрутка к разделам сайта

  document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener('click', event => {

      const target = document.querySelector(link.getAttribute('href'));

      if (target) {

        event.preventDefault();

        target.scrollIntoView({ behavior: 'smooth' });

      }

    });

  });

  // Подстановка выбранного товара в форму заказа

  document.querySelectorAll('[data-product]').forEach(button => {

    button.addEventListener('click', () => {

      const productSelect = document.querySelector('#product');

      if (productSelect) {

        productSelect.value = button.dataset.product;

        document.querySelector('#order')?.scrollIntoView({

          behavior: 'smooth'

        });

      }

    });

  });

});