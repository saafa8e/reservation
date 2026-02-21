document.getElementById('reservationForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent the default form submission

    // Simple validation
    const fullName = document.getElementById('fullName').value;
    const email = document.getElementById('email').value;
    const reservationDate = document.getElementById('reservationDate').value;
    const eventTime = document.getElementById('eventTime').value;
    const numberOfSeats = document.getElementById('numberOfSeats').value;
    const reservationType = document.querySelector('input[name="reservationType"]:checked');
    const eventCategory = document.getElementById('eventCategory').value;

    if (!fullName || !email || !reservationDate || !eventTime || !numberOfSeats || !reservationType || !eventCategory) {
        alert('Veuillez remplir tous les champs obligatoires.');
        return;
    }

    // If validation passes, show a confirmation message
    alert('Réservation soumise avec succès !');

    // Optionally, reset the form
    this.reset();
});