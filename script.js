// Initialize Lucide Icons
if (window.lucide) {
  lucide.createIcons();
}

// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// ==========================================
// THEME TOGGLE LOGIC (LocalStorage Saved)
// ==========================================
const themeToggleBtn = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('chaiva-theme') || 'dark';

document.documentElement.setAttribute('data-theme', savedTheme);

if (themeToggleBtn) {
  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('chaiva-theme', newTheme);

    gsap.fromTo(themeToggleBtn, 
      { scale: 0.8 }, 
      { scale: 1, duration: 0.4, ease: "back.out(2)" }
    );
  });
}

// Navbar Scroll Background Effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Mobile Drawer Navigation Toggle
const mobileToggle = document.getElementById('mobileToggle');
const mobileMenu = document.getElementById('mobileMenu');
const mobileLinks = document.querySelectorAll('.mobile-link');
let isMenuOpen = false;

if (mobileToggle && mobileMenu) {
  mobileToggle.addEventListener('click', () => {
    isMenuOpen = !isMenuOpen;
    if (isMenuOpen) {
      mobileMenu.classList.add('active');
      document.body.style.overflow = 'hidden';
    } else {
      mobileMenu.classList.remove('active');
      document.body.style.overflow = 'auto';
    }
  });

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('active');
      document.body.style.overflow = 'auto';
      isMenuOpen = false;
    });
  });
}

// ==========================================
// RESPONSIVE GSAP ANIMATIONS (matchMedia)
// ==========================================

ScrollTrigger.matchMedia({

  // ----------------------------------------
  // 1. DESKTOP & TABLET (Screen Width >= 768px)
  // ----------------------------------------
  "(min-width: 768px)": function() {

    // Hero Load Timeline
    const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });

    heroTl
      .from("#navbar", { y: -100, opacity: 0, duration: 1 })
      .from(".hero-elem", { y: 40, opacity: 0, stagger: 0.2, duration: 0.8 }, "-=0.5")
      .from("#chaiCup", { x: 150, opacity: 0, scale: 0.75, duration: 1.2, ease: "back.out(1.2)" }, "-=1.0")
      .from(".float-item", { scale: 0, opacity: 0, stagger: 0.15, duration: 0.6, ease: "back.out(1.5)" }, "-=0.6");

    // Continuous Floating Spices Animation
    gsap.to(".ing-cardamom", { y: -12, rotation: 5, duration: 2.5, repeat: -1, yoyo: true, ease: "sine.inOut" });
    gsap.to(".ing-cinnamon", { y: 10, rotation: -5, duration: 3, repeat: -1, yoyo: true, ease: "sine.inOut" });
    gsap.to(".ing-star", { y: -15, rotation: 10, duration: 2.8, repeat: -1, yoyo: true, ease: "sine.inOut" });
    gsap.to(".ing-leaf", { y: 12, rotation: -8, duration: 3.2, repeat: -1, yoyo: true, ease: "sine.inOut" });

    // Desktop Mouse Move Parallax
    const heroVisual = document.getElementById('heroVisualContainer');
    let onMouseMove;
    if (heroVisual) {
      onMouseMove = (e) => {
        const { clientX, clientY } = e;
        const xPos = (clientX / window.innerWidth - 0.5) * 20;
        const yPos = (clientY / window.innerHeight - 0.5) * 20;

        gsap.to(heroVisual, {
          x: xPos,
          y: yPos,
          duration: 1,
          ease: "power1.out"
        });
      };
      document.addEventListener('mousemove', onMouseMove);
    }

    // About Section Reveal
    gsap.from(".about-image-wrapper", {
      scrollTrigger: { 
        trigger: ".about-section", 
        start: "top 85%",
        once: true
      },
      x: -60, 
      opacity: 0, 
      duration: 0.9,
      clearProps: "all"
    });

    gsap.from(".about-content", {
      scrollTrigger: { 
        trigger: ".about-section", 
        start: "top 85%",
        once: true
      },
      x: 60, 
      opacity: 0, 
      duration: 0.9,
      clearProps: "all"
    });

    // Menu Cards Reveal
    gsap.from(".menu-card", {
      scrollTrigger: { 
        trigger: ".menu-section", 
        start: "top 85%",
        once: true
      },
      y: 40, 
      opacity: 0, 
      stagger: 0.12, 
      duration: 0.7, 
      ease: "power2.out",
      clearProps: "all"
    });

    // Why Choose Us Cards Reveal
    gsap.from(".why-card", {
      scrollTrigger: { 
        trigger: ".why-section", 
        start: "top 85%",
        once: true
      },
      y: 40, 
      opacity: 0, 
      stagger: 0.12, 
      duration: 0.7, 
      ease: "power2.out",
      clearProps: "all"
    });

    // Process / Story Cards Reveal (Fix for fade issue)
    gsap.from(".story-card", {
      scrollTrigger: { 
        trigger: ".story-section", 
        start: "top 85%",
        once: true
      },
      y: 40, 
      opacity: 0, 
      stagger: 0.15, 
      duration: 0.7, 
      ease: "power2.out",
      clearProps: "all"
    });

    // Testimonial Cards Reveal (Fix for fade issue)
    gsap.from(".testimonial-card", {
      scrollTrigger: { 
        trigger: ".testimonial-section", 
        start: "top 85%",
        once: true
      },
      y: 40, 
      opacity: 0, 
      stagger: 0.15, 
      duration: 0.7, 
      ease: "power2.out",
      clearProps: "all"
    });

    return () => {
      if (onMouseMove) document.removeEventListener('mousemove', onMouseMove);
    };
  },

  // ----------------------------------------
  // 2. MOBILE DEVICES (Screen Width < 768px)
  // ----------------------------------------
  "(max-width: 767px)": function() {

    const heroTlMobile = gsap.timeline({ defaults: { ease: "power2.out" } });

    heroTlMobile
      .from("#navbar", { y: -30, opacity: 0, duration: 0.6 })
      .from(".hero-elem", { y: 20, opacity: 0, stagger: 0.1, duration: 0.5 })
      .from("#chaiCup", { opacity: 0, y: 20, duration: 0.8 }, "-=0.3")
      .from(".float-item", { opacity: 0, duration: 0.4, stagger: 0.1 }, "-=0.4");

    gsap.from(".about-image-wrapper, .about-content", {
      scrollTrigger: { trigger: ".about-section", start: "top 90%", once: true },
      y: 20, opacity: 0, duration: 0.6, stagger: 0.15, clearProps: "all"
    });

    gsap.from(".menu-card", {
      scrollTrigger: { trigger: ".menu-section", start: "top 90%", once: true },
      y: 20, opacity: 0, stagger: 0.1, duration: 0.5, clearProps: "all"
    });

    gsap.from(".why-card", {
      scrollTrigger: { trigger: ".why-section", start: "top 90%", once: true },
      y: 20, opacity: 0, stagger: 0.1, duration: 0.5, clearProps: "all"
    });

    gsap.from(".story-card", {
      scrollTrigger: { trigger: ".story-section", start: "top 90%", once: true },
      y: 20, opacity: 0, stagger: 0.1, duration: 0.5, clearProps: "all"
    });

    gsap.from(".testimonial-card", {
      scrollTrigger: { trigger: ".testimonial-section", start: "top 90%", once: true },
      y: 20, opacity: 0, stagger: 0.1, duration: 0.5, clearProps: "all"
    });
  },

  // ----------------------------------------
  // 3. COMMON ANIMATIONS (All Devices)
  // ----------------------------------------
  "all": function() {

    // Marquee Loop
    const marqueeTrack = document.getElementById('marqueeTrack');
    if (marqueeTrack) {
      gsap.to(marqueeTrack, {
        xPercent: -50,
        repeat: -1,
        duration: 18,
        ease: "none"
      });
    }

    // Rising Steam Lines
    gsap.to(".steam-line", {
      y: -40,
      opacity: 0,
      duration: 2,
      repeat: -1,
      stagger: 0.6,
      ease: "power1.out"
    });

    // Stat Number Counter
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(stat => {
      const target = +stat.getAttribute('data-target');
      ScrollTrigger.create({
        trigger: stat,
        start: "top 90%",
        once: true,
        onEnter: () => {
          gsap.to(stat, {
            innerText: target,
            duration: 1.5,
            snap: { innerText: 1 },
            ease: "power1.out",
            onUpdate: function() {
              if (target === 25) {
                stat.innerText = Math.ceil(stat.innerText) + "K+";
              } else if (target === 10) {
                stat.innerText = Math.ceil(stat.innerText) + "+";
              }
            }
          });
        }
      });
    });

    // CTA Reveal
    gsap.from(".cta-content", {
      scrollTrigger: { trigger: ".cta-section", start: "top 85%", once: true },
      opacity: 0,
      y: 20,
      duration: 0.8,
      clearProps: "all"
    });
  }

});


window.addEventListener('load', () => {
  ScrollTrigger.refresh();
});