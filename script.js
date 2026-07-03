const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

const phrases = [
  'Ethical Hacking',
  'Digital Investigations',
  'Network Security',
  'Incident Response',
  'Security Awareness'
];

const typingTarget = document.querySelector('.typing-text');
if (typingTarget) {
  let phraseIndex = 0;
  let charIndex = 0;
  let deleting = false;

  const typeLoop = () => {
    const current = phrases[phraseIndex];
    typingTarget.textContent = deleting
      ? current.slice(0, charIndex--)
      : current.slice(0, charIndex++);

    if (!deleting && charIndex === current.length + 1) {
      deleting = true;
      setTimeout(typeLoop, 900);
      return;
    }

    if (deleting && charIndex === 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
    }

    setTimeout(typeLoop, deleting ? 50 : 100);
  };

  typeLoop();
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll('.reveal').forEach((section) => observer.observe(section));

const form = document.getElementById('contactForm');
const formMessage = document.querySelector('.form-message');

if (form && formMessage) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const name = formData.get('name');
    formMessage.textContent = `Thanks, ${name || 'there'}! Your message is ready to be sent.`;
    form.reset();
  });
}
