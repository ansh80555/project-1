const appointmentForm = document.querySelector(".appointment-form");
const note = document.querySelector(".form-note");
const dateInput = document.querySelector('input[type="date"]');

if (dateInput) {
  const today = new Date();
  const offset = today.getTimezoneOffset() * 60000;
  dateInput.min = new Date(today.getTime() - offset).toISOString().slice(0, 10);
}

if (appointmentForm && note) {
  appointmentForm.addEventListener("submit", (event) => {
    event.preventDefault();
    note.textContent = "Thank you. Our clinic team will call you shortly to confirm your appointment.";
    appointmentForm.reset();
  });
}
