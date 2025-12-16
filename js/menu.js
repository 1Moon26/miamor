const cards = document.querySelectorAll('.heart-card');

cards.forEach(card => {
  card.addEventListener('click', () => {
    const link = card.dataset.link;
    window.location.href = link;
  });
});
