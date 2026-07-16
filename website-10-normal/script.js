// ============================================
// INITIALIZE AOS (ANIMATE ON SCROLL)
// ============================================

AOS.init({
    duration: 800,
    easing: 'ease-in-out',
    once: false,
    mirror: true,
    offset: 50
});

// ============================================
// PARALLAX EFFECT
// ============================================

const parallaxElement = document.getElementById('parallax-bg');

window.addEventListener('scroll', () => {
    if (parallaxElement) {
        const scrollPosition = window.pageYOffset;
        parallaxElement.style.backgroundPosition = `center ${scrollPosition * 0.5}px`;
    }
});

// ============================================
// LIGHTBOX FUNCTIONALITY
// ============================================

const lightboxImages = [
    '360.webp',
    '41b5986bd68e7c67e7bb2063d2a06228.jpg',
    'images (1).jpg',
    'images.jpg',
    'IMG_20230422_142756.jpg',
    'wr-960.webp'
];

let currentImageIndex = 0;

function openLightbox(index) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.querySelector('.lightbox-img');

    if (!lightbox || !lightboxImg) {
        return;
    }

    currentImageIndex = index;
    lightboxImg.src = lightboxImages[index];
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';

    document.addEventListener('keydown', handleLightboxKeyboard);
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    if (!lightbox) {
        return;
    }

    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
    document.removeEventListener('keydown', handleLightboxKeyboard);
}

function nextLightbox() {
    currentImageIndex = (currentImageIndex + 1) % lightboxImages.length;
    document.querySelector('.lightbox-img').src = lightboxImages[currentImageIndex];
}

function prevLightbox() {
    currentImageIndex = (currentImageIndex - 1 + lightboxImages.length) % lightboxImages.length;
    document.querySelector('.lightbox-img').src = lightboxImages[currentImageIndex];
}

function handleLightboxKeyboard(e) {
    if (e.key === 'Escape') {
        closeLightbox();
    } else if (e.key === 'ArrowRight') {
        nextLightbox();
    } else if (e.key === 'ArrowLeft') {
        prevLightbox();
    }
}

// Close lightbox when clicking outside the image
const lightboxModal = document.getElementById('lightbox');
if (lightboxModal) {
    lightboxModal.addEventListener('click', function(e) {
        if (e.target === this) {
            closeLightbox();
        }
    });
}


// ============================================
// SMOOTH SCROLL ANCHOR NAVIGATION
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============================================
// TIMELINE STAGGER ANIMATION
// ============================================

const timelineItems = document.querySelectorAll('.timeline-item');

const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
        }
    });
}, observerOptions);

timelineItems.forEach((item, index) => {
    item.style.animationDelay = `${index * 0.1}s`;
    observer.observe(item);
});

// ============================================
// HERO SCROLL ANIMATION
// ============================================

const heroContent = document.querySelector('.hero-content');
const heroSection = document.getElementById('hero');

window.addEventListener('scroll', () => {
    if (window.pageYOffset < window.innerHeight) {
        const scrollAmount = window.pageYOffset;
        const opacity = 1 - (scrollAmount / window.innerHeight);
        
        if (heroContent) {
            heroContent.style.opacity = opacity;
            heroContent.style.transform = `translateY(${scrollAmount * 0.3}px)`;
        }
    }
});

// ============================================
// SCROLL PROGRESS INDICATOR (Optional)
// ============================================

function updateScrollProgress() {
    const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    
    // You can use this to update a progress bar if needed
    console.log(`Scroll Progress: ${scrollPercent.toFixed(2)}%`);
}

window.addEventListener('scroll', updateScrollProgress);

// ============================================
// GALLERY IMAGE PRELOADING
// ============================================

function preloadImages() {
    lightboxImages.forEach(src => {
        const img = new Image();
        img.src = src;
    });
}

// Preload images when page loads
window.addEventListener('load', preloadImages);

// ============================================
// RESPONSIVE MENU HANDLING (if added later)
// ============================================

// Placeholder for potential future navigation menu functionality

// ============================================
// PAGE LOAD ANIMATIONS
// ============================================

window.addEventListener('load', () => {
    // Trigger AOS refresh after images load
    AOS.refresh();
    
    // Add a small delay for better visual effect
    document.body.style.animation = 'fadeIn 0.5s ease-in';
});

// ============================================
// MEMORY CARD INTERACTION
// ============================================

const memoryCards = document.querySelectorAll('.memory-card');

memoryCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-8px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// ============================================
// GALLERY IMAGE ERROR HANDLING
// ============================================

const galleryImages = document.querySelectorAll('.gallery-img');

galleryImages.forEach(img => {
    img.addEventListener('error', function() {
        this.src = 'https://via.placeholder.com/300/ccc/999?text=Image+Not+Found';
        this.style.opacity = '0.6';
    });
});

// ============================================
// INTERSECTION OBSERVER FOR LAZY EFFECTS
// ============================================

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
});

document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0.95';
    sectionObserver.observe(section);
});

// ============================================
// KEYBOARD NAVIGATION FOR ACCESSIBILITY
// ============================================

document.addEventListener('keydown', (e) => {
    const lightbox = document.getElementById('lightbox');
    
    // Only handle keyboard in lightbox
    if (lightbox.classList.contains('active')) {
        if (e.key === 'ArrowRight') {
            e.preventDefault();
            nextLightbox();
        } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            prevLightbox();
        }
    }
});

// ============================================
// MOBILE TOUCH SWIPE FOR LIGHTBOX
// ============================================

let touchStartX = 0;
let touchEndX = 0;

const lightbox = document.getElementById('lightbox');

function handleSwipe() {
    if (touchEndX < touchStartX - 50) {
        nextLightbox();
    } else if (touchEndX > touchStartX + 50) {
        prevLightbox();
    }
}

lightbox.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
});

lightbox.addEventListener('touchend', e => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

// ============================================
// ENHANCED SCROLL ANIMATIONS
// ============================================

// Additional animation trigger for custom scroll effects
const animatedElements = document.querySelectorAll('[data-aos]');

const customObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, {
    threshold: 0.1
});

animatedElements.forEach(el => {
    customObserver.observe(el);
});

// ============================================
// DEBUG MODE (Comment out for production)
// ============================================

const isDebugMode = false;

if (isDebugMode) {
    console.log('Memorial Page Debug Mode Active');
    console.log('Images loaded:', lightboxImages.length);
    console.log('Timeline items:', timelineItems.length);
    console.log('Gallery items:', galleryImages.length);
    console.log('Memory cards:', memoryCards.length);
}
