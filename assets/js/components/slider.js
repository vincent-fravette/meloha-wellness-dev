
document.addEventListener('DOMContentLoaded', () => { // Attend que le HTML soit chargé avant d'initialiser la pagination.
    const slider = document.querySelector('.reviews__items'); // Récupère le conteneur défilant des témoignages.
    const pagination = document.querySelector('.reviews__pagination'); // Récupère le conteneur des points.
    if (!slider || !pagination) return; // Arrête le script si un élément nécessaire est absent.
    const cards = [...slider.querySelectorAll('.reviews__item-content')]; // Récupère tous les témoignages.
    if (!cards.length) return; // Arrête le script si aucun témoignage n'est présent.
    let cardsPerPage = 1; // Définit le nombre initial de témoignages par page.
    let dots = []; // Prépare le tableau qui contiendra les boutons de pagination.
    let pagePositions = []; // Prépare le tableau des positions de défilement de chaque page.

    const update = () => { // Identifie le point correspondant à la page actuellement visible.
        const active = pagePositions.reduce((best, position, index) => Math.abs(slider.scrollLeft - position) < Math.abs(slider.scrollLeft - pagePositions[best]) ? index : best, 0); // Recherche la position de page la plus proche du défilement actuel.
        dots.forEach((dot, index) => { // Parcourt tous les points de pagination.
            dot.classList.toggle('is-active', index === active); // Active visuellement le point de la page actuelle.
            dot.setAttribute('aria-current', index === active ? 'true' : 'false'); // Met à jour l'état accessible du point.
        }); // Termine la mise à jour des points.
    }; // Termine la fonction de mise à jour.

    const createPagination = () => { // Calcule le nombre de cartes par page et génère les points nécessaires.
        const style = getComputedStyle(slider); // Récupère les dimensions CSS réelles du slider.
        const gap = parseFloat(style.columnGap) || 0; // Récupère l'espace horizontal entre les témoignages.
        const padding = parseFloat(style.paddingLeft) + parseFloat(style.paddingRight); // Récupère les marges intérieures horizontales du slider.
        const cardWidth = cards[0].getBoundingClientRect().width; // Mesure la largeur réelle d'un témoignage.
        cardsPerPage = Math.max(1, Math.floor((slider.clientWidth - padding + gap) / (cardWidth + gap))); // Calcule combien de témoignages tiennent dans la zone visible.
        const pageCount = Math.ceil(cards.length / cardsPerPage); // Calcule le nombre total de pages.
        const maxScroll = slider.scrollWidth - slider.clientWidth; // Calcule la limite maximale du défilement horizontal.
        pagePositions = Array.from({ length: pageCount }, (_, index) => { // Calcule la position de départ de chaque groupe de témoignages.
            const card = cards[index * cardsPerPage]; // Récupère le premier témoignage du groupe.
            const position = slider.scrollLeft + card.getBoundingClientRect().left - slider.getBoundingClientRect().left - parseFloat(style.paddingLeft); // Calcule la position de défilement pour afficher le groupe.
            return Math.max(0, Math.min(maxScroll, position)); // Limite la position à la zone de défilement disponible.
        }); // Termine le calcul des positions des pages.
        pagination.replaceChildren(); // Supprime les anciens points avant de les recréer.
        dots = pagePositions.map((position, index) => { // Crée un point pour chaque groupe de témoignages.
            const dot = document.createElement('button'); // Crée un bouton de pagination.
            dot.type = 'button'; // Définit le bouton comme non-submit.
            dot.className = 'reviews__dot'; // Applique la classe CSS du point.
            dot.setAttribute('aria-label', `Afficher le groupe ${index + 1}`); // Ajoute un nom accessible au bouton.
            dot.addEventListener('click', () => slider.scrollTo({ left: pagePositions[index], behavior: 'smooth' })); // Défile vers le groupe correspondant au clic.
            pagination.append(dot); // Ajoute le point dans le conteneur de pagination.
            return dot; // Conserve le bouton pour actualiser son état.
        }); // Termine la création des points.
        update(); // Actualise immédiatement le point actif.
    }; // Termine la fonction de création de pagination.

    slider.addEventListener('scroll', update, { passive: true }); // Actualise le point actif pendant le défilement.
    window.addEventListener('resize', createPagination); // Recalcule les groupes lorsque la largeur de la fenêtre change.
    createPagination(); // Initialise les points selon la largeur réelle du slider.
}); // Termine l'initialisation de la pagination.