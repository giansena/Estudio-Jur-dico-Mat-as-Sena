document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Gracias por tu consulta. El Dr. se pondrá en contacto pronto.');
    this.reset();
});