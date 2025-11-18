const header = document.getElementById('header');
let isScrolled = false;

function handleScroll() {
  const scrollY = window.scrollY;
  if (scrollY > 50 && !isScrolled) {
    header.classList.add('scrolled');
    isScrolled = true;
  } else if (scrollY <= 50 && isScrolled) {
    header.classList.remove('scrolled');
    isScrolled = false;
  }
}

window.addEventListener('scroll', handleScroll);

const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const menuIcon = document.getElementById('menu-icon');
const closeIcon = document.getElementById('close-icon');
let isMobileMenuOpen = false;

function toggleMobileMenu() {
  isMobileMenuOpen = !isMobileMenuOpen;
  if (isMobileMenuOpen) {
    mobileMenu.classList.remove('hidden');
    menuIcon.classList.add('hidden');
    closeIcon.classList.remove('hidden');
  } else {
    mobileMenu.classList.add('hidden');
    menuIcon.classList.remove('hidden');
    closeIcon.classList.add('hidden');
  }
}

mobileMenuBtn.addEventListener('click', toggleMobileMenu);

function scrollToSection(sectionId) {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
    if (isMobileMenuOpen) {
      toggleMobileMenu();
    }
  }
}

document.querySelectorAll('.nav-link, .mobile-nav-link, .btn[data-section], .scroll-btn').forEach(link => {
  link.addEventListener('click', (e) => {
    const sectionId = link.getAttribute('data-section');
    if (sectionId) {
      e.preventDefault();
      scrollToSection(sectionId);
    }
  });
});

const projectsCarousel = document.getElementById('projects-carousel');
const projectCards = document.querySelectorAll('.project-card');
const projectPrevBtn = document.getElementById('project-prev');
const projectNextBtn = document.getElementById('project-next');
let focusedIndex = 1;

function updateProjectCards() {
  projectCards.forEach((card, index) => {
    card.setAttribute('data-index', index === focusedIndex ? '1' : (index < focusedIndex ? '0' : '2'));
  });
  
  const focusedCard = projectCards[focusedIndex];
  if (focusedCard) {
    focusedCard.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }
}

function focusProject(index) {
  focusedIndex = index;
  updateProjectCards();
}

function handlePrev() {
  const prevIndex = (focusedIndex - 1 + projectCards.length) % projectCards.length;
  focusProject(prevIndex);
}

function handleNext() {
  const nextIndex = (focusedIndex + 1) % projectCards.length;
  focusProject(nextIndex);
}

projectPrevBtn.addEventListener('click', handlePrev);
projectNextBtn.addEventListener('click', handleNext);

updateProjectCards();

let scrollTimeout;
projectsCarousel.addEventListener('scroll', () => {
  clearTimeout(scrollTimeout);
  scrollTimeout = setTimeout(() => {
    const carouselRect = projectsCarousel.getBoundingClientRect();
    const carouselCenter = carouselRect.left + carouselRect.width / 2;
    
    let closestIndex = 0;
    let closestDistance = Infinity;
    
    projectCards.forEach((card, index) => {
      const cardRect = card.getBoundingClientRect();
      const cardCenter = cardRect.left + cardRect.width / 2;
      const distance = Math.abs(cardCenter - carouselCenter);
      
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });
    
    if (closestIndex !== focusedIndex) {
      focusedIndex = closestIndex;
      updateProjectCards();
    }
  }, 100);
});

const contactForm = document.getElementById('contact-form');
const toast = document.getElementById('toast');

function showToast() {
  toast.classList.remove('hidden');
  setTimeout(() => {
    toast.classList.add('hidden');
  }, 3000);
}

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const formData = {
    name: document.getElementById('name').value,
    email: document.getElementById('email').value,
    message: document.getElementById('message').value
  };
  
  console.log('Form submitted:', formData);
  
  showToast();
  
  contactForm.reset();
});

const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

document.querySelectorAll('.section-header, .about-text, .highlights-grid, .skill-card, .contact-form-card, .contact-info').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

document.addEventListener('DOMContentLoaded', () => {
  handleScroll();
  
  updateProjectCards();
});

