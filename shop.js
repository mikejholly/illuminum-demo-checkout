const form = document.querySelector('#checkout');
const receipt = document.querySelector('#receipt');
const pickup = document.querySelector('#pickup');
const subtotal = 48;
const price = amount => amount === 0 ? 'Free' : '$' + amount;

for (const [method, option] of Object.entries(delivery)) {
  const label = document.createElement('label');
  label.innerHTML = `
    <input type="radio" name="delivery" value="${method}" required>
    <span><strong>${option.label}</strong><small>${option.timing}</small></span>
    <b>${price(option.fee)}</b>`;
  label.querySelector('input').defaultChecked = method === 'standard';
  document.querySelector('#methods').append(label);
}

function refreshSummary() {
  const method = form.elements.delivery.value;
  const order = quote(subtotal, method);
  document.querySelector('#method').textContent = order.label;
  document.querySelector('#fee').textContent = price(order.fee);
  document.querySelector('#total').value = price(order.total);
  pickup.hidden = method !== 'pickup';
  return order;
}

form.addEventListener('change', refreshSummary);
window.addEventListener('pageshow', refreshSummary);
refreshSummary();

form.addEventListener('submit', event => {
  event.preventDefault();
  const order = refreshSummary();
  document.querySelector('#confirmation').textContent = order.label + ' · ' + price(order.total);
  document.querySelector('#instructions').textContent = pickup.hidden
    ? order.timing : order.timing + '. ' + pickup.textContent;
  form.hidden = true;
  receipt.hidden = false;
  receipt.focus();
});

receipt.querySelector('button').onclick = () => {
  receipt.hidden = true;
  form.hidden = false;
  form.querySelector(':checked').focus();
};
