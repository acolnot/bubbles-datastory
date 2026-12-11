const START = 1980, END = 2026;
const toPercent = year => (year - START) / (END - START) * 100 + '%';

const chapterLinks = document.querySelectorAll('.chapter-timeline a');
const yearEl = document.getElementById('current-year');
const marker = document.getElementById('marker');
const eraStops = document.querySelectorAll('.era-timeline__stop');

// chapter bar handling (sliding when scrolling and height changes)
function centreInBar(link) {
  const bar = link.parentElement;
  bar.scrollTo({
    left: link.offsetLeft - (bar.clientWidth - link.offsetWidth) / 2,
    behavior: 'smooth',
  });
}
const chapterBar = document.querySelector('.chapter-timeline');
new ResizeObserver(() => {
  document.documentElement.style.setProperty('--nav-h', chapterBar.offsetHeight + 'px');
}).observe(chapterBar);

// place each era stop on the line according to its year
eraStops.forEach(a => { a.style.left = toPercent(a.dataset.year); });

// run onEnter(element) when an element crosses the middle of the screen
function watch(selector, onEnter) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => { if (entry.isIntersecting) onEnter(entry.target); });
  }, { rootMargin: '-50% 0px -50% 0px' });
  document.querySelectorAll(selector).forEach(el => observer.observe(el));
}

// level 1: chapters -> highlight the top bar link
watch('.chapter', chapter => {
  chapterLinks.forEach(a => {
    const isCurrent = a.getAttribute('href') === '#' + chapter.id;
    a.classList.toggle('active', isCurrent);
    if (isCurrent) centreInBar(a);
  });
});

// level 2: eras -> update year, move arrow, highlight stop
watch('.era', era => {
  yearEl.textContent = era.dataset.year;
  marker.style.left = toPercent(era.dataset.year);
  eraStops.forEach(a => a.classList.toggle('active', a.dataset.year === era.dataset.year));
});