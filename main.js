
    
    document.getElementById('year').textContent = new Date().getFullYear();
    
    const mobileToggle = document.getElementById('mobileToggle');
    const navLinks = document.getElementById('navLinks');
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      if (navLinks.classList.contains('active')) {
        mobileToggle.innerHTML = '<i class="fas fa-times"></i>';
      } else {
        mobileToggle.innerHTML = '<i class="fas fa-bars"></i>';
      }
    });
    




    document.querySelectorAll('.nav-links a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileToggle.innerHTML = '<i class="fas fa-bars"></i>';
      });
    });




  
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        
        if (targetId === '#') return;
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          window.scrollTo({
            top: targetElement.offsetTop - 90,
            behavior: 'smooth'
          });
          
          setTimeout(() => {
            updateActiveLink(targetId);
          }, 500);
          
          navLinks.classList.remove('active');
          mobileToggle.innerHTML = '<i class="fas fa-bars"></i>';
        }
      });
    });
    function updateActiveLink(targetId) {
      document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === targetId) {
          link.classList.add('active');
        }
      });
    }
    
    const sections = document.querySelectorAll('.section');
    const observerOptions = {
      threshold: 0.2,
      rootMargin: '0px 0px -100px 0px'
    };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          
          if (entry.target.id === 'skills') {
            setTimeout(() => {
              document.querySelectorAll('.progress-bar').forEach(bar => {
                bar.style.width = bar.getAttribute('data-width');
              });
            }, 400);
          }
        }
      });
    }, observerOptions);
    sections.forEach(section => {
      observer.observe(section);
    });
    
    let currentSection = 'home';
    const sectionIds = Array.from(sections).map(section => section.id);
    window.addEventListener('scroll', () => {
      const scrollPos = window.scrollY + 120;
      sectionIds.forEach(id => {
        const section = document.getElementById(id);
        if (section && section.offsetTop <= scrollPos && (section.offsetTop + section.offsetHeight) > scrollPos) {
          currentSection = id;
        }
      });
      document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
          link.classList.add('active');
        }
      });
      
      const backToTop = document.getElementById('backToTop');
      if (window.scrollY > 600) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    });
  
    document.getElementById('backToTop').addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
    
    const contactForm = document.getElementById('contactForm');
    const successMessage = document.getElementById('successMessage');
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      successMessage.style.display = 'block';
      
      successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
      
      setTimeout(() => {
        contactForm.reset();
      }, 1000);
      
      setTimeout(() => {
        successMessage.style.display = 'none';
      }, 5000);
    });
    
    document.getElementById('home').classList.add('visible');
    
    const typedText = document.querySelector('.typed-text');
    const text = "Chamika Kolambage";
    typedText.textContent = "";
    let i = 0;
    const typeWriter = () => {
      if (i < text.length) {
        typedText.textContent += text.charAt(i);
        i++;
        setTimeout(typeWriter, 150);
      }
    };
    
    setTimeout(typeWriter, 1000);
  