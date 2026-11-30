document.addEventListener('DOMContentLoaded', function() {

    window.addEventListener('scroll', () => {

        header.classList.toggle('is-scrolled', window.scrollY > 5);
        
    });
    
});