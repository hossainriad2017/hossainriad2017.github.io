document.addEventListener('DOMContentLoaded', () => {
  // Active navigation
  const links = document.querySelectorAll('.nav-links a');
  links.forEach(link => {
    link.addEventListener('click', () => {
      links.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    });
  });

  // Dark mode toggle (requires .theme-toggle in HTML)
  const toggle = document.querySelector('.theme-toggle');
  if (toggle) {
    toggle.addEventListener('click', () => {
      document.body.classList.toggle('dark-mode');
      const icon = toggle.querySelector('i');
      if (icon) {
        icon.classList.toggle('fa-moon');
        icon.classList.toggle('fa-sun');
      }
    });
  }

  // Animated counters
  const stats = document.querySelectorAll('.stat h2');
  const observer = new IntersectionObserver(entries => {
    if (!entries[0].isIntersecting) return;
    stats.forEach(stat => {
      const target = parseInt(stat.textContent, 10);
      if (isNaN(target)) return;
      let value = 0;
      const step = Math.max(1, Math.ceil(target / 80));
      const timer = setInterval(() => {
        value += step;
        if (value >= target) {
          stat.textContent = target + '+';
          clearInterval(timer);
        } else {
          stat.textContent = value + '+';
        }
      }, 25);
    });
    observer.disconnect();
  });
  const section = document.querySelector('.quick-stats');
  if (section) observer.observe(section);

  // Scroll reveal
  document.querySelectorAll('section').forEach(el => {
    el.style.opacity = 0;
    el.style.transform = 'translateY(40px)';
    el.style.transition = 'all .8s ease';
  });

  const reveal = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = 1;
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('section').forEach(el => reveal.observe(el));

  // Back to top button
  const btn = document.createElement('button');
  btn.id = 'backToTop';
  btn.textContent = '↑';
  btn.style.cssText = 'position:fixed;right:20px;bottom:20px;padding:12px 16px;border:none;border-radius:50%;display:none;cursor:pointer;';
  document.body.appendChild(btn);

  window.addEventListener('scroll', () => {
    btn.style.display = window.scrollY > 300 ? 'block' : 'none';
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});
