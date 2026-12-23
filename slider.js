(() => {
  const slides = [
    {
      title: 'Rostov-on-Don, Admiral',
      city: 'Rostov-on-Don\nLCD admiral',
      area: '81 m²',
      time: '3.5 months',
      cost: 'Upon request',
      image: 'admiral.webp',
      alt: 'Two dark armchairs by the window in the Admiral apartment',
    },
    {
      title: 'Sochi Thieves',
      city: 'Sochi\nThieves',
      area: '105 m²',
      time: '4 months',
      cost: 'Upon request',
      image: 'sochi.webp',
      alt: 'Dining table and television in the Sochi apartment',
    },
    {
      title: 'Rostov-on-Don Patriotic',
      city: 'Rostov-on-Don\nPatriotic',
      area: '93 m²',
      time: '3 months',
      cost: 'Upon request',
      image: 'patriotic.webp',
      alt: 'Living room with a white media console in the Patriotic apartment',
    },
  ];

  const slider = document.querySelector('.project-slider');
  const linkList = slider.querySelector('.project-slider__links');
  const dotList = slider.querySelector('.project-slider__dots');
  const image = slider.querySelector('.project-slider__image');
  const fields = slider.querySelectorAll('[data-field]');
  const status = slider.querySelector('[role="status"]');
  const [previous, next] = slider.querySelectorAll('.project-slider__arrow');
  let currentIndex = 0;

  const links = [];
  const dots = [];

  slides.forEach((slide, index) => {
    const link = document.createElement('a');
    link.className = 'project-slider__link';
    link.href = '#project-details';
    link.textContent = slide.title;
    link.addEventListener('click', (event) => {
      event.preventDefault();
      showSlide(index);
    });
    linkList.append(link);
    links.push(link);

    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'project-slider__dot';
    dot.setAttribute('aria-label', slide.title);
    dot.addEventListener('click', () => showSlide(index));
    dotList.append(dot);
    dots.push(dot);
  });

  function showSlide(index) {
    currentIndex = (index + slides.length) % slides.length;
    const slide = slides[currentIndex];

    image.src = slide.image;
    image.alt = slide.alt;
    fields.forEach((field) => {
      field.textContent = slide[field.dataset.field];
    });

    links.forEach((link, index) => {
      const active = index === currentIndex;
      link.classList.toggle('is-active', active);
      if (active) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
      dots[index].classList.toggle('is-active', active);
      dots[index].setAttribute('aria-pressed', String(active));
    });

    status.textContent = `${slide.title}, project ${currentIndex + 1} of ${slides.length}`;
  }

  previous.addEventListener('click', () => showSlide(currentIndex - 1));
  next.addEventListener('click', () => showSlide(currentIndex + 1));
  slider.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showSlide(currentIndex + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });

  showSlide(0);
})();
