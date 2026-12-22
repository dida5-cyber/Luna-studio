// SERVICE CARD SELECTION
const selectButtons = document.querySelectorAll('.btn-select');
const serviceSelect = document.getElementById('serviceSelect');

selectButtons.forEach(function(button) {
  button.addEventListener('click', function() {
    const serviceName = button.getAttribute('data-service');
    serviceSelect.value = serviceName;
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
  });
});

// TIME SLOT SELECTION
const timeSlotButtons = document.querySelectorAll('.time-slot');
const selectedTimeInput = document.getElementById('selectedTime');

timeSlotButtons.forEach(function(button) {
  button.addEventListener('click', function() {
    timeSlotButtons.forEach(function(btn) {
      btn.classList.remove('selected');
    });
    button.classList.add('selected');
    selectedTimeInput.value = button.getAttribute('data-time');
  });
});

// FORM SUBMISSION
const bookingForm = document.getElementById('bookingForm');
const confirmationCard = document.getElementById('confirmationCard');
const confRef = document.getElementById('confRef');
const confDetails = document.getElementById('confDetails');

const formError = document.getElementById('formError');

bookingForm.addEventListener('submit', function(event) {
  event.preventDefault();
  const service = serviceSelect.value;
  const date = document.getElementById('dateInput').value;
  const time = selectedTimeInput.value;
  const name = document.getElementById('nameInput').value.trim();
  const email = document.getElementById('emailInput').value.trim();
  const phone = document.getElementById('phoneInput').value.trim();

  const missing = [];
  if (!service) missing.push('service');
  if (!date) missing.push('date');
  if (!time) missing.push('time slot');
  if (!name) missing.push('name');
  if (!email) missing.push('email');
  if (!phone) missing.push('phone');

  document.querySelectorAll('.invalid').forEach(function(el) {
    el.classList.remove('invalid');
  });

  if (missing.length > 0) {
    formError.textContent = 'Please fill in: ' + missing.join(', ') + '.';
    formError.classList.remove('hidden');
    if (!service) serviceSelect.classList.add('invalid');
    if (!date) document.getElementById('dateInput').classList.add('invalid');
    if (!name) document.getElementById('nameInput').classList.add('invalid');
    if (!email) document.getElementById('emailInput').classList.add('invalid');
    if (!phone) document.getElementById('phoneInput').classList.add('invalid');
    return;
  }

  formError.classList.add('hidden');

  const refCode = 'LUNA-' + Math.random().toString(36).substring(2, 8).toUpperCase();
  const booking = { ref: refCode, service: service, date, time: time, name: name, email: email, phone: phone };
  fetch('/api/bookings', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(booking)
  });
  confRef.innerHTML = '<strong>Reference:</strong> ' + refCode;
  confDetails.innerHTML = '<strong>Service:</strong> ' + service + '<br><strong>Date:</strong> ' + date + '<br><strong>Time:</strong> ' + time + '<br><strong>Name:</strong> ' + name + '<br><strong>Email:</strong> ' + email + '<br><strong>Phone:</strong> ' + phone;

  bookingForm.classList.add('hidden');
  confirmationCard.classList.remove('hidden');
});

// MAKE ANOTHER BOOKING
document.getElementById('newBookingBtn').addEventListener('click', function() {
  bookingForm.reset();
  selectedTimeInput.value = '';
  timeSlotButtons.forEach(function(btn) {
    btn.classList.remove('selected');
  });
  confirmationCard.classList.add('hidden');
  bookingForm.classList.remove('hidden');
});

document.querySelectorAll('.faq-question').forEach(function(btn) {
  btn.addEventListener('click', function() {
    btn.parentElement.classList.toggle('open');
  });
});

document.getElementById('navToggle').addEventListener('click', function() {
  document.getElementById('navLinks').classList.toggle('open');
});

document.querySelectorAll('.nav-links a').forEach(function(link) {
  link.addEventListener('click', function() {
    document.getElementById('navLinks').classList.remove('open');
  });
});