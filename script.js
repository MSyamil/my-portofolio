/**
 * MAIN PORTFOLIO INTERACTION SCRIPT
 */

// Project Data for Modals
const projectsData = [
  {
    title: "Cinematch",
    category: "Web Application",
    status: "Active Deployment",
    client: "College Project",
    duration: "1 Month",
    image: "assets/projek1.png",
    tags: ["Laravel", "Tailwind", "MySQL", "AHP", "SAW", "TMDB API", "Biometric Login"],
    description: `
      <h4>System Architecture & Overview</h4>
      <p>Aplikasi rekomendasi film interaktif yang membantu pengguna menemukan film terbaik sesuai dengan suasana hati mereka secara real-time. Dengan mengintegrasikan API TMDB, aplikasi ini menggunakan algoritma AHP (Analytical Hierarchy Process) dan SAW (Simple Additive Weighting) untuk menghitung skor kecocokan film berdasarkan keseimbangan antara penilaian kritikus (Critics Rating) dan popularitas global (Global Hype). Aplikasi ini juga sudah mendukung biometric login (face id & fingerprint).</p>
      
      <h4>The Challenge</h4>
      <p>Pengguna sering kesulitan menemukan saran film yang baru (belum pengguna tonton).</p>
      
      <h4>The Solution</h4>
      <p>Mengintegrasikan API TMDB dengan algoritma AHP-SAW untuk menghitung skor kecocokan film berdasarkan keseimbangan antara penilaian kritikus dan popularitas global untuk mempermudah menemukan saran film, serta menambahkan biometric login (face ID & fingerprint) untuk personalisasi yang lebih aman dan cepat.</p>
    `,
    github: "https://github.com/MSyamil",
    live: "https://cinematch.free.nf/"
  },
  {
    title: "SITAROP",
    category: "Web Application",
    status: "Active Deployment",
    client: "College Project",
    duration: "1 Month",
    image: "assets/projek2.png",
    tags: ["Laravel", "Tailwind", "MySQL", "Canvas API", "Handwriting Validation", "Audio Feedback"],
    description: `
      <h4>System Architecture & Overview</h4>
      <p>Aplikasi pembelajaran interaktif berbasis web yang dirancang khusus untuk anak-anak usia dini (PAUD/TK) agar dapat belajar menulis (huruf, angka, hijaiyah) dan berhitung dengan cara yang menyenangkan, ramah anak, dan mudah dipantau oleh guru maupun orang tua. Aplikasi ini menggabungkan latihan stimulasi motorik halus (menulis langsung di layar sentuh memakai jari atau stylus) dengan umpan balik visual dan audio yang ceria untuk memotivasi anak dalam belajar.</p>
      
      <h4>The Challenge</h4>
      <p>Anak usia dini (PAUD/TK) butuh media belajar menulis dan berhitung yang interaktif, namun kebanyakan aplikasi belajar yang ada kurang ramah anak dan sulit dipantau progresnya oleh guru/orang tua.</p>
      
      <h4>The Solution</h4>
      <p>Membangun aplikasi web dengan sistem validasi tulisan tangan berlapis (multi-layer handwriting validation) yang mendeteksi goresan langsung di layar sentuh, dilengkapi umpan balik audio-visual yang ceria untuk memotivasi anak sekaligus memudahkan pemantauan hasil belajar.</p>
    `,
    github: "https://github.com/MSyamil",
    live: "http://sitarop.rf.gd/login"
  },
  {
    title: "Generative AI Black Box Testing",
    category: "Web Application",
    status: "Active Deployment",
    client: "College Project",
    duration: "1 Week",
    image: "assets/projek3.png",
    tags: ["Streamlit", "Python", "Playwright", "Gemini API", "GPT API", "Vision LLM", "QA Automation"],
    description: `
      <h4>System Architecture & Overview</h4>
      <p>Aplikasi otomatisasi pengujian web (QA Automation) berbasis kecerdasan buatan. Aplikasi ini menggunakan teknologi Vision LLM (Gemini & GPT) dan Playwright untuk menjalankan skenario pengujian secara mandiri (autonomous), membuat skrip pengujian lewat instruksi bahasa alami, serta mendeteksi dan memperbaiki selector kode yang rusak secara otomatis (Self-Healing).</p>
      
      <h4>The Challenge</h4>
      <p>Pengujian aplikasi web secara manual memakan waktu lama dan rentan human error, terutama saat terjadi perubahan kecil pada struktur halaman (selector) yang membuat skrip pengujian lama gagal berjalan.</p>
      
      <h4>The Solution</h4>
      <p>Mengembangkan agent otomatisasi berbasis Vision LLM (Gemini & GPT) dan Playwright yang mampu menjalankan skenario pengujian dari instruksi bahasa alami, serta mendeteksi dan memperbaiki selector yang rusak secara otomatis (self-healing).</p>
    `,
    github: "https://github.com/MSyamil",
    live: "https://msyamil-jksi-py-app-aftado.streamlit.app/"
  }
];

document.addEventListener('DOMContentLoaded', () => {
  
  /* ==========================================================================
     THEME TOGGLER
     ========================================================================== */
  const themeToggle = document.getElementById('theme-toggle');
  
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      document.body.classList.toggle('theme-light');
      const isLight = document.body.classList.contains('theme-light');
      
      // Update Lucide Icon in theme button
      const icon = themeToggle.querySelector('i');
      if (icon) {
        if (isLight) {
          icon.setAttribute('data-lucide', 'moon');
        } else {
          icon.setAttribute('data-lucide', 'sparkles');
        }
        lucide.createIcons();
      }
    });
  }

  /* ==========================================================================
     MOBILE NAVIGATION MENU
     ========================================================================== */
  const mobileToggle = document.getElementById('mobile-toggle');
  const navLinks = document.getElementById('nav-links');

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      const isOpen = navLinks.classList.contains('open');
      const icon = mobileToggle.querySelector('i');
      if (icon) {
        icon.setAttribute('data-lucide', isOpen ? 'x' : 'menu');
        lucide.createIcons();
      }
    });

    // Close menu when clicking link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        const icon = mobileToggle.querySelector('i');
        if (icon) {
          icon.setAttribute('data-lucide', 'menu');
          lucide.createIcons();
        }
      });
    });
  }

  /* ==========================================================================
     HERO TEXT TYPEWRITER ANIMATION
     ========================================================================== */
  const typingSpan = document.getElementById('typing-text');
  const words = ["Front-End Developer", "Full Stack Developer", "Web Developer", "AI Enthusiast"];
  let wordIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function typeEffect() {
    if (!typingSpan) return;
    
    const currentWord = words[wordIdx];
    
    if (isDeleting) {
      typingSpan.textContent = currentWord.substring(0, charIdx - 1);
      charIdx--;
      typingSpeed = 50;
    } else {
      typingSpan.textContent = currentWord.substring(0, charIdx + 1);
      charIdx++;
      typingSpeed = 100;
    }

    if (!isDeleting && charIdx === currentWord.length) {
      typingSpeed = 2000; // Pause at end of word
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      wordIdx = (wordIdx + 1) % words.length;
      typingSpeed = 500; // Pause before starting next word
    }

    setTimeout(typeEffect, typingSpeed);
  }

  setTimeout(typeEffect, 1000);

  /* ==========================================================================
     PARTICLE CANVAS BACKGROUND
     ========================================================================== */
  const canvas = document.getElementById('particles-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particlesArray = [];
    let mouse = { x: null, y: null, radius: 100 };

    window.addEventListener('mousemove', (e) => {
      mouse.x = e.x;
      mouse.y = e.y;
    });

    window.addEventListener('mouseout', () => {
      mouse.x = null;
      mouse.y = null;
    });

    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    }
    window.addEventListener('resize', resizeCanvas);
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    class Particle {
      constructor(x, y, directionX, directionY, size, color) {
        this.x = x;
        this.y = y;
        this.directionX = directionX;
        this.directionY = directionY;
        this.size = size;
        this.color = color;
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
        ctx.fillStyle = this.color;
        ctx.fill();
      }
      update() {
        if (this.x > canvas.width || this.x < 0) {
          this.directionX = -this.directionX;
        }
        if (this.y > canvas.height || this.y < 0) {
          this.directionY = -this.directionY;
        }

        // Mouse collision interaction
        if (mouse.x !== null && mouse.y !== null) {
          let dx = mouse.x - this.x;
          let dy = mouse.y - this.y;
          let distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < mouse.radius + this.size) {
            if (mouse.x < this.x && this.x < canvas.width - this.size * 10) {
              this.x += 2;
            }
            if (mouse.x > this.x && this.x > this.size * 10) {
              this.x -= 2;
            }
            if (mouse.y < this.y && this.y < canvas.height - this.size * 10) {
              this.y += 2;
            }
            if (mouse.y > this.y && this.y > this.size * 10) {
              this.y -= 2;
            }
          }
        }

        this.x += this.directionX;
        this.y += this.directionY;
        this.draw();
      }
    }

    function initParticles() {
      particlesArray = [];
      const numberOfParticles = Math.floor((canvas.width * canvas.height) / 14000);
      const isLightTheme = document.body.classList.contains('theme-light');
      const particleColor = isLightTheme ? 'rgba(37, 99, 235, 0.12)' : 'rgba(0, 240, 255, 0.12)';
      
      for (let i = 0; i < numberOfParticles; i++) {
        let size = Math.random() * 2 + 1;
        let x = Math.random() * (canvas.width - size * 2) + size;
        let y = Math.random() * (canvas.height - size * 2) + size;
        let directionX = (Math.random() * 0.4) - 0.2;
        let directionY = (Math.random() * 0.4) - 0.2;

        particlesArray.push(new Particle(x, y, directionX, directionY, size, particleColor));
      }
    }

    function animateParticles() {
      requestAnimationFrame(animateParticles);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Update color based on theme changes dynamically
      const isLightTheme = document.body.classList.contains('theme-light');
      const particleColor = isLightTheme ? 'rgba(37, 99, 235, 0.12)' : 'rgba(0, 240, 255, 0.12)';
      const lineColor = isLightTheme ? 'rgba(37, 99, 235, 0.04)' : 'rgba(0, 240, 255, 0.04)';

      for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].color = particleColor;
        particlesArray[i].update();
      }
      
      // Draw connection lines
      for (let a = 0; a < particlesArray.length; a++) {
        for (let b = a; b < particlesArray.length; b++) {
          let dx = particlesArray[a].x - particlesArray[b].x;
          let dy = particlesArray[a].y - particlesArray[b].y;
          let distance = Math.sqrt(dx*dx + dy*dy);

          if (distance < 120) {
            ctx.strokeStyle = lineColor;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
            ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
            ctx.stroke();
          }
        }
      }
    }

    initParticles();
    animateParticles();
  }

  /* ==========================================================================
     ACTIVE SECTION NAVBAR OBSERVER & SKILL PROGRESS ANIMS
     ========================================================================== */
  const sections = document.querySelectorAll('section');
  const navItems = document.querySelectorAll('.nav-item');
  const progressBars = document.querySelectorAll('.skill-progress-bar');

  const sectionObserverOptions = {
    root: null,
    threshold: 0.25,
    rootMargin: "-80px 0px 0px 0px"
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        
        // Update navbar links active status
        navItems.forEach(item => {
          if (item.getAttribute('data-section') === id) {
            item.classList.add('active');
          } else {
            item.classList.remove('active');
          }
        });

        // Trigger skill progress bars when about section is viewed
        if (id === 'about') {
          progressBars.forEach(bar => {
            const width = bar.style.width;
            // Temporarily set to 0 then animate to target
            bar.style.width = '0%';
            setTimeout(() => {
              bar.style.width = width;
            }, 100);
          });
        }
      }
    });
  }, sectionObserverOptions);

  sections.forEach(section => sectionObserver.observe(section));

  /* ==========================================================================
     PORTFOLIO GRID FILTER SYSTEM
     ========================================================================== */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle button active state
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterVal = btn.getAttribute('data-filter');

      // Grid filter logic
      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterVal === 'all' || category === filterVal) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  /* ==========================================================================
     PORTFOLIO DETAILS MODAL POPUP
     ========================================================================== */
  const modal = document.getElementById('project-modal');
  const modalContent = document.getElementById('modal-detail-content');
  const modalClose = document.getElementById('modal-close-btn');

  // Attach click listener to analyze / view buttons
  document.querySelectorAll('.view-details-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const projIndex = parseInt(btn.getAttribute('data-project'));
      const proj = projectsData[projIndex];
      if (!proj) return;

      // Populate content
      modalContent.innerHTML = `
        <img src="${proj.image}" alt="${proj.title}" class="modal-image">
        
        <div class="modal-meta-grid">
          <div class="modal-title-area">
            <h3>${proj.title}</h3>
            <div class="project-tags">
              ${proj.tags.map(t => `<span>${t}</span>`).join('')}
            </div>
          </div>
          <div class="modal-specs">
            <div>
              <span class="spec-label">Category:</span>
              <span class="spec-val">${proj.category}</span>
            </div>
            <div>
              <span class="spec-label">Status:</span>
              <span class="spec-val">${proj.status}</span>
            </div>
            <div>
              <span class="spec-label">Client:</span>
              <span class="spec-val">${proj.client}</span>
            </div>
            <div>
              <span class="spec-label">Duration:</span>
              <span class="spec-val">${proj.duration}</span>
            </div>
          </div>
        </div>

        <div class="modal-body-text">
          ${proj.description}
        </div>

        <div class="modal-links">
          <a href="${proj.github}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
            <i data-lucide="github"></i> Source Code
          </a>
          <a href="${proj.live}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
            <i data-lucide="external-link"></i> Launch System
          </a>
        </div>
      `;

      // Re-trigger Lucide Icons inside modal
      lucide.createIcons();

      // Show Modal
      modal.classList.add('active');
      document.body.style.overflow = 'hidden'; // Lock body scroll
    });
  });

  // Close triggers
  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }
  
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal();
      }
    });
  }

  // Close modal via ESC key
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });

  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto'; // Unlock body scroll
  }

  /* ==========================================================================
     CONTACT FORM TELEMETRY SIMULATION
     ========================================================================== */
  const contactForm = document.getElementById('contact-form');
  const consoleOverlay = document.getElementById('form-console-overlay');
  const step1 = document.getElementById('console-step-1');
  const step2 = document.getElementById('console-step-2');
  const step3 = document.getElementById('console-step-3');
  const step4 = document.getElementById('console-step-4');
  const consoleResetBtn = document.getElementById('console-reset-btn');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Clear previous inputs from textfields
      const name = document.getElementById('form-name').value;
      const email = document.getElementById('form-email').value;
      const subject = document.getElementById('form-subject').value;
      const message = document.getElementById('form-message').value;

      // Validate inputs are filled
      if (!name || !email || !subject || !message) return;

      // Show mock transmission console overlays
      consoleOverlay.classList.remove('hidden');

      // Start the Web3Forms submission in parallel
      const formData = new FormData(contactForm);
      const submitPromise = fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });
      
      // Telemetry sequence timing
      setTimeout(() => {
        step2.classList.remove('hidden');
      }, 1000);

      setTimeout(() => {
        step3.classList.remove('hidden');
      }, 2000);

      setTimeout(() => {
        submitPromise
          .then(res => res.json())
          .then(data => {
            if (data.success) {
              step4.innerHTML = `<span class="text-green">200 SUCCESS</span>: Message transmitted successfully!`;
            } else {
              step4.innerHTML = `<span class="text-danger">500 ERROR</span>: Submission failed: ${data.message}`;
            }
          })
          .catch(err => {
            step4.innerHTML = `<span class="text-danger">ERROR</span>: Network communication failure.`;
          })
          .finally(() => {
            step4.classList.remove('hidden');
            consoleResetBtn.classList.remove('hidden');
          });
      }, 3000);
    });
  }

  if (consoleResetBtn) {
    consoleResetBtn.addEventListener('click', () => {
      // Reset form fields
      contactForm.reset();
      
      // Hide console lines
      step2.classList.add('hidden');
      step3.classList.add('hidden');
      step4.classList.add('hidden');
      consoleResetBtn.classList.add('hidden');
      consoleOverlay.classList.add('hidden');
    });
  }
});
