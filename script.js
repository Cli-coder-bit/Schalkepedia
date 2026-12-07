
const sidebar = document.getElementById('sidebar');
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.querySelectorAll('.nav-link');

// Apertura e chiusura del menu
if (menuToggle && sidebar) {
  menuToggle.addEventListener('click', () => {
    sidebar.classList.toggle('open');
  });
}

// Chiude il menu dopo aver scelto una sezione
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    sidebar?.classList.remove('open');

    navLinks.forEach(item => {
      item.classList.remove('active');
    });

    link.classList.add('active');
  });
});

// Evidenzia la sezione attiva durante lo scorrimento
const sections = document.querySelectorAll('main section[id]');


function updateActiveLink() {
  let currentSection = 'home';

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 150;

    if (window.scrollY >= sectionTop) {
      currentSection = section.id;
    }
  });

  navLinks.forEach(link => {
    link.classList.toggle(
      'active',
      link.getAttribute('href') === `#${currentSection}`
    );
  });
}


  navLinks.forEach(link => {
    link.classList.toggle(
      'active',
      link.getAttribute('href') === `#${currentSection}`
    );
  });
}

window.addEventListener('scroll', updateActiveLink);
window.addEventListener('load', updateActiveLink);
