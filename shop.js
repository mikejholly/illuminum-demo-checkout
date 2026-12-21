const total = orderTotal(48);
document.querySelector('#total').textContent = '$' + total;
document.querySelector('button').onclick = () => {
  document.querySelector('main').textContent = 'Demo order placed for $' + total + '.';
};
