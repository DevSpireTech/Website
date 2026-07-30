/**
 * DevSpireTech - Corporate Interactive Engine
 * Controls Theme Toggle, Animations, Dynamic Filters, Modals, Estimator & Form Interactions
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- 1. Theme Management (Light / Dark Mode) ---
  const themeToggleBtn = document.getElementById('theme-toggle');
  const brandLogo = document.getElementById('brand-logo');
  const faviconLink = document.getElementById('favicon');

  // Check saved preference or default to Dark mode (or system preference)
  const savedTheme = localStorage.getItem('devspiretech_theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  let currentTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');

  // Function to apply theme
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    currentTheme = theme;
    localStorage.setItem('devspiretech_theme', theme);

    // Update logos according to background contrast:
    // On Dark Theme (#0A1016), we use light-colored logo text (light-logo.png)
    // On Light Theme (#FAFBFB), we use dark-colored logo text (dark-logo.png)
    if (brandLogo) {
      if (theme === 'dark') {
        brandLogo.src = 'light-logo.png';
      } else {
        brandLogo.src = 'dark-logo.png';
      }
    }

    if (faviconLink) {
      if (theme === 'dark') {
        faviconLink.href = 'light-logo-favicon.png';
      } else {
        faviconLink.href = 'dark-logo-favicon.png';
      }
    }
  }

  // Initial call
  applyTheme(currentTheme);

  // Toggle button click listener
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
      applyTheme(nextTheme);
      showToast(`Switched to ${nextTheme.toUpperCase()} mode`);
    });
  }

  // --- 2. Header Scroll Effect & Mobile Nav ---
  const header = document.querySelector('.header');
  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const navMenu = document.getElementById('nav-menu');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  if (mobileMenuToggle && navMenu) {
    mobileMenuToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const icon = mobileMenuToggle.querySelector('i');
      if (icon) {
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-xmark');
      }
    });

    // Close menu when clicking nav link
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = mobileMenuToggle.querySelector('i');
        if (icon) {
          icon.classList.add('fa-bars');
          icon.classList.remove('fa-xmark');
        }
      });
    });
  }

  // --- 3. Technology Matrix Tabs ---
  const tabButtons = document.querySelectorAll('.tab-btn');
  const techCards = document.querySelectorAll('.tech-card');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const category = btn.getAttribute('data-category');

      techCards.forEach(card => {
        if (category === 'all' || card.getAttribute('data-category') === category) {
          card.style.display = 'flex';
          card.style.animation = 'fadeIn 0.4s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // --- 4. Portfolio Filterable Grid ---
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioCards = document.querySelectorAll('.portfolio-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      portfolioCards.forEach(card => {
        if (filter === 'all' || card.getAttribute('data-category') === filter) {
          card.style.display = 'flex';
          card.style.animation = 'fadeIn 0.4s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // --- 5. Service Modal Popup ---
  const serviceCards = document.querySelectorAll('.service-card');
  const modalOverlay = document.getElementById('modal-overlay');
  const modalCloseBtn = document.getElementById('modal-close');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalDetailsList = document.getElementById('modal-details-list');

  const serviceData = {
    'custom-software': {
      title: 'Enterprise Custom Software Development',
      desc: 'We engineer robust, multi-tenant SaaS platforms, enterprise ERP systems, and microservices tailored to high-scale organizational demands.',
      highlights: [
        'Domain-Driven Design (DDD) & Clean Microservices Architecture',
        'High-concurrency database optimizations (.NET Core, Node.js, PostgreSQL, SQL Server)',
        'DevOps CI/CD pipelines with automated security audits',
        'End-to-end API integrations & legacy software modernization'
      ]
    },
    'ai-ml': {
      title: 'AI & Machine Learning Engineering',
      desc: 'Harness cutting-edge Artificial Intelligence, Large Language Models (LLMs), predictive analytics, and computer vision to supercharge business productivity.',
      highlights: [
        'Custom RAG (Retrieval-Augmented Generation) & Private Enterprise Chatbots',
        'Automated document processing & OCR extraction models',
        'Predictive analytics algorithms for financial & operational forecasting',
        'MLOps model deployment, fine-tuning, and performance monitoring'
      ]
    },
    'web-cloud': {
      title: 'Modern Web & Cloud Native Engineering',
      desc: 'Build lightning-fast, SEO-optimized web applications with resilient cloud infrastructure on AWS, Azure, or Google Cloud Platform.',
      highlights: [
        'Single-Page & Server-Side Rendered Applications (React, Next.js, Vue)',
        'Serverless architecture, Lambda functions, and Edge API gateways',
        'Containerization with Docker & Kubernetes orchestrations',
        'Zero-downtime blue/green deployment configurations'
      ]
    },
    'mobile': {
      title: 'Cross-Platform Mobile Application Development',
      desc: 'Deliver seamless, responsive, high-performance mobile experiences across iOS and Android from a unified codebase.',
      highlights: [
        'Native-feel performance using Flutter and React Native framework',
        'Offline-first data syncing & encrypted local SQLite/Watermelon DB',
        'Biometric authentication, push notification gateways & payment SDKs',
        'App Store and Google Play deployment management'
      ]
    },
    'ui-ux': {
      title: 'UI/UX Design & Product Strategy',
      desc: 'Transform complex user workflows into intuitive, visually mesmerizing digital products that drive maximum user adoption.',
      highlights: [
        'Comprehensive User Journey Mapping & Interactive Wireframing',
        'Scalable Design System Creation (Tokens, Components, Micro-interactions)',
        'A/B Testing, Usability Audits, and Accessibility (WCAG 2.1) compliance',
        'High-fidelity Figma prototypes ready for instant development handover'
      ]
    },
    'devops-qa': {
      title: 'DevOps & Automated Quality Assurance',
      desc: 'Guarantee 99.99% system reliability through continuous integration, automated testing suites, and proactive cloud infrastructure monitoring.',
      highlights: [
        'Infrastructure as Code (IaC) via Terraform & Ansible',
        'Automated E2E testing (Cypress, Playwright, Selenium)',
        'Real-time application monitoring with Prometheus & Grafana',
        'Penetration testing & OWASP Top 10 vulnerability remediation'
      ]
    }
  };

  serviceCards.forEach(card => {
    const link = card.querySelector('.service-link');
    const serviceId = card.getAttribute('data-service-id');

    if (link && serviceData[serviceId]) {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const data = serviceData[serviceId];
        modalTitle.textContent = data.title;
        modalDesc.textContent = data.desc;

        modalDetailsList.innerHTML = data.highlights.map(item => `
          <li style="margin-bottom: 0.75rem; display: flex; align-items: center; gap: 0.75rem; color: var(--text-secondary);">
            <i class="fa-solid fa-circle-check" style="color: var(--brand-teal);"></i>
            <span>${item}</span>
          </li>
        `).join('');

        modalOverlay.classList.add('active');
      });
    }
  });

  if (modalCloseBtn && modalOverlay) {
    modalCloseBtn.addEventListener('click', () => {
      modalOverlay.classList.remove('active');
    });

    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        modalOverlay.classList.remove('active');
      }
    });
  }

  // --- 6. Interactive Scope & Cost Estimator ---
  const checkboxBtns = document.querySelectorAll('.checkbox-btn');
  const estimatorScaleSelect = document.getElementById('project-scale');
  const estBudgetSpan = document.getElementById('est-budget');
  const estTimeSpan = document.getElementById('est-time');

  let selectedServices = ['web'];

  checkboxBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      btn.classList.toggle('selected');
      const serviceVal = btn.getAttribute('data-value');

      if (btn.classList.contains('selected')) {
        if (!selectedServices.includes(serviceVal)) selectedServices.push(serviceVal);
      } else {
        selectedServices = selectedServices.filter(s => s !== serviceVal);
      }
      calculateEstimate();
    });
  });

  if (estimatorScaleSelect) {
    estimatorScaleSelect.addEventListener('change', calculateEstimate);
  }

  function calculateEstimate() {
    let basePrice = selectedServices.length * 4500;
    let baseWeeks = selectedServices.length * 3;

    if (selectedServices.length === 0) {
      basePrice = 0;
      baseWeeks = 0;
    }

    const scaleFactor = parseFloat(estimatorScaleSelect ? estimatorScaleSelect.value : 1);
    const finalBudget = Math.round(basePrice * scaleFactor);
    const finalWeeks = Math.max(2, Math.round(baseWeeks * (scaleFactor * 0.8)));

    if (estBudgetSpan) {
      estBudgetSpan.textContent = finalBudget > 0 ? `$${finalBudget.toLocaleString()} - $${Math.round(finalBudget * 1.35).toLocaleString()}` : '$0';
    }
    if (estTimeSpan) {
      estTimeSpan.textContent = finalWeeks > 0 ? `${finalWeeks} - ${finalWeeks + 3} Weeks` : 'N/A';
    }
  }

  calculateEstimate();

  // --- 7. Contact Form Handling ---
  const contactForm = document.getElementById('quote-contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;

      submitBtn.disabled = true;
      submitBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Processing Request...`;

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        contactForm.reset();
        showToast('Thank you! Your project request has been submitted to DevSpireTech. Our team will contact you within 24 hours.');
      }, 1400);
    });
  }

  // --- 8. Animated Counters ---
  const counterElements = document.querySelectorAll('.metric-number');
  let animated = false;

  function checkCounters() {
    if (animated) return;
    const heroSection = document.querySelector('.hero');
    if (!heroSection) return;

    const rect = heroSection.getBoundingClientRect();
    if (rect.top <= window.innerHeight && rect.bottom >= 0) {
      animated = true;
      counterElements.forEach(counter => {
        const target = parseFloat(counter.getAttribute('data-target'));
        const suffix = counter.getAttribute('data-suffix') || '';
        let count = 0;
        const speed = target / 50;

        const updateCount = () => {
          count += speed;
          if (count < target) {
            counter.textContent = (target % 1 !== 0 ? count.toFixed(1) : Math.ceil(count)) + suffix;
            setTimeout(updateCount, 25);
          } else {
            counter.textContent = target + suffix;
          }
        };
        updateCount();
      });
    }
  }

  window.addEventListener('scroll', checkCounters);
  checkCounters();

  // --- Toast Function ---
  function showToast(message) {
    let toast = document.getElementById('toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'toast';
      toast.className = 'toast';
      document.body.appendChild(toast);
    }
    toast.innerHTML = `<i class="fa-solid fa-circle-check" style="color: var(--brand-teal); font-size: 1.2rem;"></i> <span>${message}</span>`;
    toast.classList.add('show');

    setTimeout(() => {
      toast.classList.remove('show');
    }, 4000);
  }
});

// CSS FadeIn animation keyframe inject
const styleSheet = document.createElement('style');
styleSheet.innerHTML = `
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;
document.head.appendChild(styleSheet);
