const buttons = document.querySelectorAll('.btn-dark');

buttons.forEach(button => {
  button.addEventListener('click', () => {
    alert('Product added to cart successfully');
  });
});