document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('payment-form');
  if (!form) return;

  const statusEl = document.getElementById('payment-status');
  const selectedCourse = JSON.parse(
    localStorage.getItem('selectedCourse') || 'null'
  );
  const infoEl = document.getElementById('selected-course-info');

  if (selectedCourse && infoEl) {
    infoEl.textContent = `You are about to enroll in "${selectedCourse.title}" for $${selectedCourse.price.toFixed(
      2
    )}.`;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const cardNumber = document.getElementById('card-number').value.trim();
    const cardName = document.getElementById('card-name').value.trim();
    const cardExpiry = document.getElementById('card-expiry').value.trim();
    const cardCvv = document.getElementById('card-cvv').value.trim();

    if (!cardNumber || !cardName || !cardExpiry || !cardCvv) {
      statusEl.textContent = 'Please fill all payment fields.';
      statusEl.className = 'payment-status text-danger';
      return;
    }

    statusEl.textContent = 'Processing Payment...';
    statusEl.className = 'payment-status';

    const payBtn = document.getElementById('pay-btn');
    payBtn.disabled = true;

    setTimeout(function () {
      if (selectedCourse) {
        enrollCurrentUserInCourse(selectedCourse);
      }
      statusEl.textContent = 'Payment Successful. Redirecting...';
      statusEl.className = 'payment-status text-success';

      setTimeout(function () {
        window.location.href = 'success.html';
      }, 800);
    }, 2000);
  });
});

