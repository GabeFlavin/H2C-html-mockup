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

  const form = document.getElementById('contact');
  if(form){
    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      const data = new FormData(form);
      // In a real app, send `data` via fetch to your API
      console.log('Form submitted', Object.fromEntries(data.entries()));
      alert('Thanks! Form data printed to console.');
      form.reset();
    });
  }
})();
