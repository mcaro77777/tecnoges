const currentDirection = document.documentElement.dataset.direction;
document.querySelector(`[data-preview="${currentDirection}"]`)?.setAttribute('aria-current', 'page');

const productImage = document.getElementById('product-image');
const productViews = document.querySelectorAll('[data-product-view]');

productViews.forEach((view) => {
  view.addEventListener('click', () => {
    productImage.src = view.dataset.image;
    productImage.alt = view.dataset.alt;
    productViews.forEach((option) => option.setAttribute('aria-pressed', String(option === view)));

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      productImage.getAnimations().forEach((animation) => animation.cancel());
      productImage.animate([{ opacity: 0.7 }, { opacity: 1 }], { duration: 200, easing: 'ease-out' });
    }
  });
});