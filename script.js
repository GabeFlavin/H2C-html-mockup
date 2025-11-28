// Small JS helper: theme toggle and simple form handler
(function(){
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  const root = document.documentElement;
  const toggle = document.getElementById('toggleTheme');
  const saved = localStorage.getItem('theme');
  if(saved) document.documentElement.setAttribute('data-theme', saved);

  if(toggle){
    toggle.addEventListener('click', ()=>{
      const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', current);
      localStorage.setItem('theme', current);
      toggle.setAttribute('aria-pressed', current === 'dark');
    });
  }

  // Initialize Lenis smooth scroll for main window
  // direction can be: 'vertical', 'horizontal', or 'both'
  // gestureDirection can be: 'vertical', 'horizontal', or 'both'
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    direction: 'both', // 'vertical', 'horizontal', or 'both'
    gestureDirection: 'both', // 'vertical', 'horizontal', or 'both'
    smooth: true,
    mouseMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
    infinite: false,
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }

  requestAnimationFrame(raf);
})();
