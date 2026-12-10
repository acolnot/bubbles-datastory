// card carousel: show one card at a time; arrows go to the previous/next card and wrap around
document.querySelectorAll('.carousel').forEach(carousel => {
  const cards = carousel.querySelectorAll('.data-card');
  let current = 0;                                    // index of the card on screen

  function show(i) {
    current = (i + cards.length) % cards.length;      // wrap: -1 -> last card, length -> 0
    cards.forEach((card, j) => card.classList.toggle('active', j === current));
  }

  carousel.querySelectorAll('.carousel__btn').forEach(btn =>
    btn.addEventListener('click', () => show(current + Number(btn.dataset.dir))));

  show(0);                                            // start on the first card (NASDAQ)
});