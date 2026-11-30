document.addEventListener('DOMContentLoaded', () => {

    const menu = document.querySelector('.c-nav__mobile');
    const logo = document.querySelector('.c-nav__logo');
    const toggle = document.querySelector('.c-nav__menu-burger');
    const overlay = document.querySelector('.c-nav__menu-overlay');
    const panel = document.querySelector('#mobile-menu');

    if (!menu || !toggle || !overlay || !panel) {
        return;
    }

    const openMenu = () => {
        menu.classList.add('is-open');
        toggle.classList.add('is-animate');
        overlay.classList.add('is-visible');
        toggle.setAttribute('aria-expanded', 'true');
        toggle.setAttribute('aria-label', 'Fermer le menu');
        panel.setAttribute('aria-hidden', 'false');
        panel.inert = false;
        document.body.style.overflow = 'hidden';
        panel.querySelector('a')?.focus();
    };
    
    const closeMenu = () => {
        menu.classList.remove('is-open');
        toggle.classList.remove('is-animate');
        overlay.classList.remove('is-visible');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Ouvrir le menu');
        panel.setAttribute('aria-hidden', 'true');
        panel.inert = true;
        document.body.style.overflow = '';
        toggle.focus();
    };
    

    toggle.addEventListener('click', () => {
        const isOpen = menu.classList.contains('is-open');
        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    overlay.addEventListener('click', closeMenu);

    const menuLinks = menu.querySelectorAll('a');
    menuLinks.forEach((link) => {
        link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && menu.classList.contains('is-open')) {
            closeMenu();
        }
    });

});