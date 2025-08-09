const categoryButtons = document.querySelectorAll('.category-btn');
const navLinks = document.querySelectorAll('nav ul li a');

navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const url = link.getAttribute('href');
    window.location.href = url;
  });
});

categoryButtons.forEach(button => {
  button.addEventListener('click', () => {
    categoryButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    const category = button.dataset.category;
    let redirectUrl = '';
    
    // Define las URLs de redirección según la categoría
    switch (category) {
      case 'publico':
        redirectUrl = 'publico.html';
        break;
      case 'privado':
        redirectUrl = 'privado.html';
        break;
      case 'social':
        redirectUrl = 'social.html';
        break;
      default:
        redirectUrl = 'inicio.html'; 
    }
    
    // Redirige a la URL correspondiente
    window.location.href = redirectUrl;
    console.log(`Redirigiendo a: ${redirectUrl}`);
  });
});