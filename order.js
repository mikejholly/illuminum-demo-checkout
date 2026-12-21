const delivery = {
  standard: { label: 'Standard shipping', timing: '3–5 business days', fee: 6 },
  express: { label: 'Express shipping', timing: '1–2 business days', fee: 14 },
  pickup: { label: 'Studio pickup', timing: 'Ready tomorrow after 10 am', fee: 0 },
};

function quote(subtotal, method) {
  if (!Object.hasOwn(delivery, method)) throw new RangeError('Unknown delivery method');
  const option = delivery[method];
  return { ...option, subtotal, total: subtotal + option.fee };
}

if (typeof module !== 'undefined') module.exports = { delivery, quote };
