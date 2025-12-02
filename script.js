// Small JS helper: theme toggle and simple form handler
(function(){
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  const root = document.documentElement;
  const toggle = document.getElementById('toggleTheme');
  const saved = localStorage.getItem('theme');
  if(saved) document.documentElement.setAttribute('data-theme', saved);

  // Update icon visibility on page load
  function updateThemeIcon() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    if(toggle) {
      const sunIcon = toggle.querySelector('.theme-icon-sun');
      const moonIcon = toggle.querySelector('.theme-icon-moon');
      if(sunIcon && moonIcon) {
        if(currentTheme === 'dark') {
          sunIcon.style.display = 'none';
          moonIcon.style.display = 'block';
        } else {
          sunIcon.style.display = 'block';
          moonIcon.style.display = 'none';
        }
      }
    }
  }

  // Initial icon update
  updateThemeIcon();

  if(toggle){
    toggle.addEventListener('click', ()=>{
      const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', current);
      localStorage.setItem('theme', current);
      toggle.setAttribute('aria-pressed', current === 'dark');
      updateThemeIcon();
    });
  }

  // Initialize Lenis smooth scroll for main window
  // direction can be: 'vertical', 'horizontal', or 'both'
  // gestureDirection can be: 'vertical', 'horizontal', or 'both'
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    direction: 'vertical', // 'vertical', 'horizontal', or 'both'
    gestureDirection: 'vertical', // 'vertical', 'horizontal', or 'both'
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

  // Shared state and toggle function for table/content1 switching
  const tableView = document.querySelector('.table');
  const content1 = document.querySelector('.content1');
  let isAnimating = false;
  let currentContent = 'content1';

  // Initialize view state - show content1 by default, hide table
  if (tableView && content1) {
    gsap.set(tableView, { display: 'none', opacity: 0, autoAlpha: 0 });
    gsap.set(content1, { display: 'grid', opacity: 1, autoAlpha: 1 });
  }

  // Shared function to toggle between table and content1
  function toggleContentView() {
    if (!tableView || !content1 || isAnimating) return;
    
    isAnimating = true;
    const targetContent = currentContent === 'table' ? content1 : tableView;
    const hideContent = currentContent === 'table' ? tableView : content1;
    const careerTable = document.querySelector('.career-table');

    // Create timeline for smooth transition
    const tl = gsap.timeline({
      onComplete: () => {
        isAnimating = false;
        currentContent = currentContent === 'table' ? 'content1' : 'table';
        
        // Force scrollbar recalculation when table is shown
        if (currentContent === 'table' && careerTable) {
          // Force reflow to recalculate scroll dimensions
          void careerTable.offsetWidth;
          // Trigger scroll event to ensure scrollbar appears
          careerTable.scrollLeft = careerTable.scrollLeft;
        }
      }
    });

    // Fade out current content
    tl.to(hideContent, {
      opacity: 0,
      autoAlpha: 0,
      duration: 0.3,
      ease: 'power2.inOut',
      onComplete: () => {
        gsap.set(hideContent, { display: 'none' });
      }
    })
    // Show and fade in target content
    .set(targetContent, { 
      display: targetContent === tableView ? 'table' : 'grid',
      opacity: 0 
    })
    .to(targetContent, {
      opacity: 1,
      autoAlpha: 1,
      duration: 0.3,
      ease: 'power2.inOut',
      onComplete: () => {
        // Force scrollbar recalculation immediately when table becomes visible
        if (targetContent === tableView && careerTable) {
          // Force reflow to recalculate scroll dimensions
          void careerTable.offsetWidth;
          // Trigger scroll event to ensure scrollbar appears
          careerTable.scrollLeft = careerTable.scrollLeft;
        }
      }
    }, '-=0.1'); // Start slightly before previous animation ends
  }

  // GSAP toggle between table view and content1 on carosel-item click
  function initContentToggle() {
    const caroselItems = document.querySelectorAll('.carosel-item');
    if (!caroselItems.length || !tableView || !content1) return;

    let activeItem = null;

    caroselItems.forEach((item, index) => {
      item.style.cursor = 'pointer';
      
      // Set first item as active by default
      if (index === 0) {
        item.classList.add('active');
        activeItem = item;
      }
      
      item.addEventListener('click', () => {
        // Remove active state from previously active item
        if (activeItem) {
          activeItem.classList.remove('active');
        }
        
        // Add active state to clicked item
        item.classList.add('active');
        activeItem = item;
        
        // When a carousel item is clicked, ensure we are on the table view.
        // Only toggle if we're currently showing content1.
        if (currentContent === 'content1') {
          toggleContentView(); // switches back to table
        }
      });
    });
  }

  // Initialize content toggle when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initContentToggle);
  } else {
    initContentToggle();
  }

  // Smooth scrollbar height transition on hover using GSAP
  function initScrollbarHover() {
    const caroselCon = document.querySelector('.carosel-con');
    if (!caroselCon) return;

    // Set initial height
    caroselCon.style.setProperty('--scrollbar-height', '4px');
    
    let hoverTween = null;
    
    caroselCon.addEventListener('mouseenter', () => {
      if (hoverTween) hoverTween.kill();
      hoverTween = gsap.to(caroselCon, {
        '--scrollbar-height': '13px',
        duration: 0.3,
        ease: 'power2.out',
        immediateRender: false
      });
    });

    caroselCon.addEventListener('mouseleave', () => {
      if (hoverTween) hoverTween.kill();
      hoverTween = gsap.to(caroselCon, {
        '--scrollbar-height': '8px',
        duration: 0.6,
        ease: 'power2.out',
        immediateRender: false
      });
    });
  }

  // Initialize scrollbar hover when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initScrollbarHover);
  } else {
    initScrollbarHover();
  }

  // Make table rows clickable - toggle to content1 when clicked
  function initTableRowClicks() {
    const tableRows = document.querySelectorAll('.table tbody tr');
    if (!tableRows.length || !tableView || !content1) return;
    
    tableRows.forEach((row) => {
      row.addEventListener('click', (e) => {
        // Only toggle if we're currently showing the table
        if (currentContent === 'table') {
          toggleContentView();
        }
      });
    });
  }

  // Initialize table row clicks when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTableRowClicks);
  } else {
    initTableRowClicks();
  }

  // Toggle expanded class on carosel when expand-con is clicked with GSAP animation
  function initExpandToggle() {
    const expandCon = document.querySelector('.expand-con');
    const carosel = document.querySelector('.carosel');
    const expandIcon = expandCon?.querySelector('.expand-icon');
    const firstIconLine = expandCon?.querySelector('.expand-icon-line-line:first-child');
    
    if (!expandCon || !carosel || !expandIcon) return;
    
    let isExpanded = false;
    let animationTween = null;
    
    expandCon.addEventListener('click', () => {
      if (animationTween && animationTween.isActive()) return; // Prevent clicks during animation
      
      isExpanded = !isExpanded;
      
      // Kill any existing animation
      if (animationTween) animationTween.kill();
      
      // Update UI immediately
      if (isExpanded) {
        // Hide first icon line and change text to "collapse"
        if (firstIconLine) {
          firstIconLine.style.display = 'none';
        }
        // Find and update text node
        const textNode = Array.from(expandIcon.childNodes).find(node => 
          node.nodeType === Node.TEXT_NODE && node.textContent.trim() === 'expand'
        );
        if (textNode) {
          textNode.textContent = 'collapse';
        }
      } else {
        // Show first icon line and change text back to "expand"
        if (firstIconLine) {
          firstIconLine.style.display = '';
        }
        // Find and update text node
        const textNode = Array.from(expandIcon.childNodes).find(node => 
          node.nodeType === Node.TEXT_NODE && node.textContent.trim() === 'collapse'
        );
        if (textNode) {
          textNode.textContent = 'expand';
        }
      }
      
      // Fade out
      animationTween = gsap.to(carosel, {
        opacity: 0,
        duration: 0.3,
        ease: 'power2.in',
        onComplete: () => {
          // Toggle class while invisible
          if (isExpanded) {
            carosel.classList.add('expanded');
          } else {
            carosel.classList.remove('expanded');
          }
          
          // Fade back in
          gsap.to(carosel, {
            opacity: 1,
            duration: 0.5,
            ease: 'power2.out',
            onComplete: () => {
              animationTween = null;
            }
          });
        }
      });
    });
  }

  // Initialize expand toggle when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initExpandToggle);
  } else {
    initExpandToggle();
  }

  // Simple tab logic
  function initTabbedPanel() {
    const buttons = document.querySelectorAll('.tabbed-panel .tab-btn');
    const panes = document.querySelectorAll('.tabbed-panel .tab-pane');
    if (!buttons.length || !panes.length) return;

    buttons.forEach(btn => {
      btn.addEventListener('click', function() {
        // Remove active from all btns & panes
        buttons.forEach(b => b.classList.remove('active'));
        panes.forEach(pane => pane.classList.remove('active'));
        panes.forEach(pane => pane.style.display = 'none');
        // Activate clicked btn & pane
        btn.classList.add('active');
        const tabId = btn.getAttribute('data-tab');
        const pane = document.getElementById(tabId);
        if(pane) {
          pane.classList.add('active');
          pane.style.display = '';
        }
      });
    });
  }

  // Initialize tabbed panel when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTabbedPanel);
  } else {
    initTabbedPanel();
  }
})();
