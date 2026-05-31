document.addEventListener('DOMContentLoaded', () => {
  initLoadingScreen();
  initMobileMenu();
  initStickyHeader();
  initScrollSpy();
  initTypingEffect();
  initParticlesBackground();
  initPortfolioFilter();
  initStatsCounter();
  initCursorGlow();
  initScrollReveal();
  initContactForm();
  initScrollToTop();
});

/**
 * High-tech Loading Screen
 */
function initLoadingScreen() {
  const loadingScreen = document.getElementById('loading-screen');
  const progressBar = document.getElementById('loader-progress');
  
  if (!loadingScreen || !progressBar) return;
  
  let progress = 0;
  const intervalTime = 12; // Speed of loader bar
  
  const loader = setInterval(() => {
    progress += Math.floor(Math.random() * 5) + 2; // Incremental steps
    if (progress >= 100) {
      progress = 100;
      clearInterval(loader);
      
      // Delay slightly for visual effect then fade out loader
      setTimeout(() => {
        loadingScreen.classList.add('fade-out');
        // Enable scrolling after loading is complete
        document.body.style.overflowY = 'auto';
      }, 400);
    }
    progressBar.style.width = `${progress}%`;
  }, intervalTime);
  
  // Disable body scroll while loading
  document.body.style.overflowY = 'hidden';
}

/**
 * Mobile Navigation Toggle Menu
 */
function initMobileMenu() {
  const burger = document.getElementById('mobile-menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!burger || !navMenu) return;

  burger.addEventListener('click', () => {
    burger.classList.toggle('open');
    navMenu.classList.toggle('open');
  });

  // Close menu when a link is clicked
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      burger.classList.remove('open');
      navMenu.classList.remove('open');
    });
  });
}

/**
 * Sticky Header Navigation Effect and Scroll Progress
 */
function initStickyHeader() {
  const header = document.getElementById('main-nav');
  const scrollProgress = document.getElementById('scroll-progress');
  if (!header) return;

  window.addEventListener('scroll', () => {
    // Sticky header toggle
    if (window.scrollY > 50) {
      header.classList.add('sticky');
    } else {
      header.classList.remove('sticky');
    }
    
    // Scroll progress bar logic
    if (scrollProgress) {
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (window.scrollY / windowHeight) * 100;
      scrollProgress.style.width = `${scrolled}%`;
    }
  });
}

/**
 * ScrollSpy: Highlight active section in navigation menu
 */
function initScrollSpy() {
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link:not(.btn-nav-contact)');
  
  if (!sections.length || !navLinks.length) return;

  const observerOptions = {
    root: null,
    rootMargin: '-30% 0px -60% 0px', // Trigger close to screen center
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => observer.observe(section));
}

/**
 * Typing Effect / Carousel for Hero rotating text
 */
function initTypingEffect() {
  const typingText = document.getElementById('typing-text');
  if (!typingText) return;
  
  const roles = [
    "AI/ML Engineer",
    "Generative AI Developer",
    "Computer Vision Engineer",
    "Full Stack AI Developer"
  ];
  
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;
  
  function type() {
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
      typingText.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50; // Deleting is faster
    } else {
      typingText.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 120; // Natural typing speed
    }
    
    if (!isDeleting && charIndex === currentRole.length) {
      // Pause at full word
      typingSpeed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingSpeed = 300; // Small pause before next word
    }
    
    setTimeout(type, typingSpeed);
  }
  
  // Start the typing loop
  setTimeout(type, 1000);
}

/**
 * Neural Network Particle Background Canvas
 */
function initParticlesBackground() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  let particles = [];
  let animationFrameId;
  
  // Fit canvas size
  function resizeCanvas() {
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;
  }
  
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);
  
  // Mouse position tracking inside canvas
  let mouse = { x: null, y: null, radius: 120 };
  canvas.parentElement.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });
  
  canvas.parentElement.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });
  
  // Particle Class
  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + 1;
      this.baseSpeedX = Math.random() * 0.4 - 0.2;
      this.baseSpeedY = Math.random() * 0.4 - 0.2;
      this.speedX = this.baseSpeedX;
      this.speedY = this.baseSpeedY;
    }
    
    update() {
      // Basic movement
      this.x += this.speedX;
      this.y += this.speedY;
      
      // Collision detection with canvas edges
      if (this.x < 0 || this.x > canvas.width) this.speedX = -this.speedX;
      if (this.y < 0 || this.y > canvas.height) this.speedY = -this.speedY;
      
      // Mouse interaction (push away slightly)
      if (mouse.x !== null && mouse.y !== null) {
        let dx = this.x - mouse.x;
        let dy = this.y - mouse.y;
        let distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < mouse.radius) {
          const force = (mouse.radius - distance) / mouse.radius;
          const angle = Math.atan2(dy, dx);
          this.x += Math.cos(angle) * force * 1.5;
          this.y += Math.sin(angle) * force * 1.5;
        }
      }
    }
    
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(139, 92, 246, 0.4)';
      ctx.fill();
    }
  }
  
  // Initialize particles
  const particleCount = Math.min(60, Math.floor((canvas.width * canvas.height) / 15000));
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }
  
  // Connect particles drawing lines
  function drawLines() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        let dx = particles[i].x - particles[j].x;
        let dy = particles[i].y - particles[j].y;
        let distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 110) {
          // Adjust opacity based on distance
          const opacity = (110 - distance) / 110 * 0.15;
          ctx.strokeStyle = `rgba(6, 182, 212, ${opacity})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
  }
  
  // Animation Loop
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    particles.forEach(particle => {
      particle.update();
      particle.draw();
    });
    
    drawLines();
    animationFrameId = requestAnimationFrame(animate);
  }
  
  animate();
}

/**
 * Portfolio Items Filter Mechanics
 */
function initPortfolioFilter() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.project-card');

  if (!filterButtons.length || !portfolioItems.length) return;

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Toggle button active classes
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      const filterValue = button.getAttribute('data-filter');

      portfolioItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');

        if (filterValue === 'all' || itemCategory === filterValue) {
          // Show items
          item.parentElement.style.display = 'block';
          setTimeout(() => {
            item.parentElement.style.opacity = '1';
            item.parentElement.style.transform = 'scale(1)';
          }, 50);
        } else {
          // Hide items
          item.parentElement.style.opacity = '0';
          item.parentElement.style.transform = 'scale(0.92)';
          setTimeout(() => {
            item.parentElement.style.display = 'none';
          }, 350);
        }
      });
    });
  });
}

/**
 * Animated Statistics increment counter
 */
function initStatsCounter() {
  const statsSection = document.querySelector('.about-stats');
  if (!statsSection) return;
  
  const stats = [
    { id: 'stat-projects', target: 5, suffix: '+' },
    { id: 'stat-hackathons', target: 3, suffix: '' },
    { id: 'stat-certs', target: 2, suffix: '+' },
    { id: 'stat-hours', target: 100, suffix: '%' }
  ];
  
  let started = false;
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !started) {
        started = true;
        stats.forEach(stat => {
          const el = document.getElementById(stat.id);
          if (!el) return;
          
          let current = 0;
          const duration = 1200; // Counter animation duration in ms
          const increment = stat.target / (duration / 16); // ~60fps
          
          function updateCounter() {
            current += increment;
            if (current >= stat.target) {
              el.textContent = `${stat.target}${stat.suffix}`;
            } else {
              el.textContent = `${Math.floor(current)}${stat.suffix}`;
              requestAnimationFrame(updateCounter);
            }
          }
          
          updateCounter();
        });
      }
    });
  }, { threshold: 0.1 });
  
  observer.observe(statsSection);
}

/**
 * Custom Interactive Cursor Glow tracking mouse movements
 */
function initCursorGlow() {
  const glow = document.getElementById('cursor-glow');
  if (!glow) return;
  
  document.addEventListener('mousemove', (e) => {
    glow.style.left = `${e.clientX}px`;
    glow.style.top = `${e.clientY}px`;
  });
}

/**
 * Scroll Reveal Animations (fade-in scroll observe)
 */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');
  if (!revealElements.length) return;
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target); // Trigger only once
      }
    });
  }, {
    threshold: 0.05,
    rootMargin: '0px 0px -50px 0px' // Trigger slightly before scrolling element fully enters viewport
  });
  
  revealElements.forEach(el => observer.observe(el));
}

/**
 * Contact Form validation and submit handling with futuristic simulated response
 */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const subject = document.getElementById('subject');
    const message = document.getElementById('message');

    let isValid = true;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Reset styles
    [name, email, subject, message].forEach(input => {
      if (input) input.style.borderColor = 'rgba(255, 255, 255, 0.08)';
    });

    if (name && !name.value.trim()) {
      name.style.borderColor = 'rgba(236, 72, 153, 0.5)';
      isValid = false;
    }
    
    if (email && (!email.value.trim() || !emailRegex.test(email.value.trim()))) {
      email.style.borderColor = 'rgba(236, 72, 153, 0.5)';
      isValid = false;
    }

    if (subject && !subject.value.trim()) {
      subject.style.borderColor = 'rgba(236, 72, 153, 0.5)';
      isValid = false;
    }

    if (message && !message.value.trim()) {
      message.style.borderColor = 'rgba(236, 72, 153, 0.5)';
      isValid = false;
    }

    if (isValid) {
      // Replace button text with loading indicator
      const submitBtn = form.querySelector('.btn-submit');
      const originalText = submitBtn.textContent;
      
      submitBtn.textContent = 'Transmitting Data...';
      submitBtn.disabled = true;
      submitBtn.style.opacity = '0.7';

      setTimeout(() => {
        alert('Data Packets Synced! Thank you for initializing a connection, Harish T will respond shortly.');
        form.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        submitBtn.style.opacity = '1';
      }, 1500);
    }
  });
}

/**
 * Scroll to top element handling (back-to-top toggle)
 */
function initScrollToTop() {
  const scrollBtn = document.getElementById('scroll-to-top');
  if (!scrollBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      scrollBtn.classList.add('show');
    } else {
      scrollBtn.classList.remove('show');
    }
  });

  scrollBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}
