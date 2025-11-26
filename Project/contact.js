$(document).ready(function() {
  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }
  function validatePhone(phone) {
    const re = /^[+\d][\d\s\-]{5,}$/;
    return re.test(phone);
  }
  $('#contactForm').submit(function(event) {
    event.preventDefault(); 
    $('#formMessage').removeClass('success').text('');
    const firstName = $('#firstName').val().trim();
    const lastName = $('#lastName').val().trim();
    const phone = $('#phone').val().trim();
    const email = $('#email').val().trim();
    if (!firstName || !lastName || !phone || !email) {
      $('#formMessage').text('Please fill in all required fields.');
      return;
    }
    if (!validateEmail(email)) {
      $('#formMessage').text('Please enter a valid email address.');
      return;
    }
    if (!validatePhone(phone)) {
      $('#formMessage').text('Please enter a valid phone number.');
      return;
    }
    if (!validatePhone(phone)) {
      $('#formMessage').text('Please enter a valid phone number.');
      return;
    }
    $('#formMessage').addClass('success').text('Thank you for reaching out! We will get back to you shortly.');
    $('#contactForm')[0].reset();
  });
});