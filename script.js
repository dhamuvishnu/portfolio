document.addEventListener('DOMContentLoaded', () => {

    // --- GTA "MISSION PASSED" Toast Helper ---
    const missionToast = document.getElementById('mission-toast');
    const triggerMissionToast = (titleText, subText) => {
        if (!missionToast) return;
        missionToast.querySelector('.mission-title').textContent = titleText;
        missionToast.querySelector('.mission-sub').textContent = subText;
        missionToast.classList.add('show');
        setTimeout(() => {
            missionToast.classList.remove('show');
        }, 3800);
    };

    // --- GTA 6 Animated Entrance Splash Controller ---
    const entranceOverlay = document.getElementById('gta-entrance');
    const loaderFill = document.getElementById('loader-fill');
    const loaderPercent = document.getElementById('loader-percent');
    const loaderStatus = document.getElementById('loader-status-text');
    const enterBtn = document.getElementById('enter-portfolio-btn');

    if (entranceOverlay && loaderFill && loaderPercent) {
        let progress = 0;
        const statusMessages = [
            'LOADING LEONIDA ASSETS...',
            'SYNCING ORACLE 19C SCHEMAS...',
            'VERIFYING CREDENTIALS...',
            'WELCOME TO VICE SECTOR VI'
        ];

        const dismissEntrance = () => {
            if (entranceOverlay.classList.contains('dismissed')) return;
            entranceOverlay.classList.add('dismissed');
            document.body.classList.remove('entrance-locked');
            setTimeout(() => {
                triggerMissionToast('WELCOME, VISHNU D.', 'SESSION ACTIVE • VICE PORTFOLIO VI');
            }, 500);
        };

        const loadTimer = setInterval(() => {
            progress += Math.floor(Math.random() * 8) + 4;
            if (progress >= 100) {
                progress = 100;
                clearInterval(loadTimer);
                loaderFill.style.width = '100%';
                loaderPercent.textContent = '100%';
                if (loaderStatus) loaderStatus.textContent = statusMessages[3];
                setTimeout(dismissEntrance, 650);
            } else {
                loaderFill.style.width = `${progress}%`;
                loaderPercent.textContent = `${progress}%`;
                if (loaderStatus) {
                    const msgIndex = Math.min(2, Math.floor(progress / 34));
                    loaderStatus.textContent = statusMessages[msgIndex];
                }
            }
        }, 110);

        if (enterBtn) {
            enterBtn.addEventListener('click', () => {
                clearInterval(loadTimer);
                loaderFill.style.width = '100%';
                loaderPercent.textContent = '100%';
                dismissEntrance();
            });
        }
    }

    // --- Mobile Navigation Toggle ---
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenu && navLinks) {
        mobileMenu.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileMenu.classList.toggle('is-active');
            
            if (navLinks.classList.contains('active')) {
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '100%';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.backgroundColor = 'rgba(9, 5, 18, 0.97)';
                navLinks.style.padding = '2rem';
                navLinks.style.borderBottom = '1px solid var(--border-color)';
            } else {
                navLinks.style.display = 'none';
            }
        });
    }

    // --- GTA Wanted Level & Active Link Highlight on Scroll ---
    const sections = document.querySelectorAll('section, footer');
    const navItems = document.querySelectorAll('.nav-links a');
    const wantedStars = document.querySelectorAll('#wanted-stars i');

    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (window.pageYOffset >= (sectionTop - 220)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            const href = item.getAttribute('href');
            if (href && href.startsWith('#') && href.slice(1) === current) {
                item.classList.add('active');
            }
        });

        if (wantedStars.length > 0) {
            const scrollPercent = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
            const activeCount = Math.min(5, Math.max(1, Math.ceil(scrollPercent / 20)));
            wantedStars.forEach((star, index) => {
                if (index < activeCount) {
                    star.classList.add('active');
                } else {
                    star.classList.remove('active');
                }
            });
        }
    });

    // --- Smooth Scroll for "View My Work" Button ---
    const viewWorkBtn = document.querySelector('a[href="#portfolio"]');
    if (viewWorkBtn) {
        viewWorkBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector('#portfolio');
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // --- Toast Triggers for Resume & Contact Form ---
    const resumeBtn = document.getElementById('resume-btn');
    if (resumeBtn) {
        resumeBtn.addEventListener('click', () => {
            triggerMissionToast('DOSSIER ACCESSED', 'RESPECT +50 • OPENING RESUME FILE');
        });
    }

    const contactForm = document.getElementById('vice-contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', () => {
            triggerMissionToast('MISSION PASSED!', 'RESPECT +100 • DISPATCHING MESSAGE');
        });
    }

    // --- Full Screen Lightbox Modal Logic (Certificates Page) ---
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeBtn = document.querySelector('.lightbox-close');
    const certImages = document.querySelectorAll('.gallery-item .image-container img');

    if (lightbox && lightboxImg) {
        certImages.forEach(img => {
            img.parentElement.addEventListener('click', () => {
                lightbox.classList.add('show');
                lightbox.style.display = 'flex';
                lightboxImg.src = img.src;
                lightboxImg.alt = img.alt;
                document.body.style.overflow = 'hidden';
            });
        });

        const closeLightbox = () => {
            lightbox.classList.remove('show');
            setTimeout(() => {
                lightbox.style.display = 'none';
            }, 300);
            document.body.style.overflow = 'auto';
        };

        if (closeBtn) closeBtn.addEventListener('click', closeLightbox);

        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && lightbox.classList.contains('show')) {
                closeLightbox();
            }
        });
    }
});
});
