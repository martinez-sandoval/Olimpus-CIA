const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');
if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });
  navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  }));
}

document.querySelectorAll('.filter').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    const selected = button.dataset.filter;
    document.querySelectorAll('.product-card').forEach(card => {
      card.classList.toggle('hidden', selected !== 'todos' && card.dataset.category !== selected);
    });
    document.querySelectorAll('.catalog-group').forEach(group => {
      const hasVisible = [...group.querySelectorAll('.product-card')].some(card => !card.classList.contains('hidden'));
      const isSpecial = group.dataset.group === 'especiales';
      group.classList.toggle('hidden', selected !== 'todos' && (isSpecial ? selected !== 'especiales' : !hasVisible));
    });
  });
});

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
  }), { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
} else document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
