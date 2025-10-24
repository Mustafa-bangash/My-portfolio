document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const targetId = link.getAttribute('data-target');
    const target = document.getElementById(targetId);
    if (!target) return;
    isolateSection(target);
  });
});

document.getElementById('showAllBtn').addEventListener('click', () => {
  showAllSections();
});

document.getElementById('scrollDown').addEventListener('click', () => {
  const next = document.getElementById('about');
  if (next) {
    window.scrollTo({ top: next.offsetTop - 60, behavior: 'smooth' });
  }
});

function isolateSection(section) {
  document.documentElement.classList.add('isolated');
  document.querySelectorAll('.section').forEach(s => {
    s.classList.remove('is-visible');
  });
  section.classList.add('is-visible');
  section.classList.remove('hidden');
  section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  document.body.style.overflow = 'hidden';
  const navbar = document.querySelector('.navbar');
  navbar.style.background = "rgba(15, 23, 42, 0.95)";
}

function showAllSections() {
  document.documentElement.classList.remove('isolated');
  document.querySelectorAll('.section').forEach(s => {
    s.classList.remove('is-visible');
  });
  document.body.style.overflow = '';
  const sections = document.querySelectorAll('.hidden');
  sections.forEach(section => observer.observe(section));
  const navbar = document.querySelector('.navbar');
  navbar.style.background = "rgba(15, 23, 42, 0.8)";
}

window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.style.background = "rgba(15, 23, 42, 0.95)";
  } else {
    navbar.style.background = "rgba(15, 23, 42, 0.8)";
  }
});

const sections = document.querySelectorAll('.hidden');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      entry.target.classList.remove('hidden');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

sections.forEach(section => observer.observe(section));
