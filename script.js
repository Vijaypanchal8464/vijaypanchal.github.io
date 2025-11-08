// Smooth Scroll Animation
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// Contact Form Validation
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  const response = document.getElementById('response');

  if (!name || !email || !message) {
    response.style.color = 'red';
    response.textContent = '❌ Please fill out all fields!';
    return;
  }

  if (!email.includes('@')) {
    response.style.color = 'red';
    response.textContent = '⚠️ Invalid email address!';
    return;
  }

  response.style.color = 'green';
  response.textContent = '✅ Message sent successfully!';
  this.reset();
});
