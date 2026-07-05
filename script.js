// Mobilni meni
  const burger = document.getElementById('burger');
  const mobileMenu = document.getElementById('mobileMenu');
  burger.addEventListener('click', () => {
    const isOpen = mobileMenu.style.display === 'flex';
    mobileMenu.style.display = isOpen ? 'none' : 'flex';
    burger.setAttribute('aria-expanded', String(!isOpen));
  });
  mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    mobileMenu.style.display = 'none';
  }));

  // Scroll reveal
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => io.observe(el));

  // Testimonials slider
  const testimonials = [
    { text: "Naručila sam buket u poslednji čas za majčin rođendan i stigao je u roku od sat vremena, lepši nego na slici.", name: "Jovana Petrović", role: "Vrnjačka Banja" },
    { text: "Cvetni luk za naše venčanje je bio potpuno onako kako smo zamislili — pažnja na svaki detalj se osetila.", name: "Marko i Ana", role: "Mladenci, 2025." },
    { text: "Redovno poručujem za kancelariju i uvek je sveže. Osoblje pamti šta volimo i predloži novo kad im kažemo priliku.", name: "Nikola Đorđević", role: "Hotel Fontana" }
  ];
  let tIndex = 0;
  const tText = document.getElementById('tText');
  const tName = document.getElementById('tName');
  const tRole = document.getElementById('tRole');
  const tDots = document.getElementById('tDots');

  testimonials.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.setAttribute('aria-label', 'Prikaz preporuke ' + (i + 1));
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => showTestimonial(i));
    tDots.appendChild(dot);
  });

  function showTestimonial(i) {
    tIndex = i;
    const t = testimonials[i];
    const slide = document.getElementById('tSlide');
    slide.style.opacity = 0;
    setTimeout(() => {
      tText.textContent = t.text;
      tName.textContent = t.name;
      tRole.textContent = t.role;
      slide.style.opacity = 1;
    }, 200);
    [...tDots.children].forEach((d, idx) => d.classList.toggle('active', idx === i));
  }

  document.getElementById('tSlide').style.transition = 'opacity .3s ease';
  setInterval(() => {
    showTestimonial((tIndex + 1) % testimonials.length);
  }, 6000);

  // Forma za porudžbinu (bez backend-a — samo potvrda)
  const form = document.getElementById('orderForm');
  const note = document.getElementById('formNote');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    note.classList.add('show');
    form.querySelector('.form-submit').textContent = 'Poslato ✓';
    setTimeout(() => {
      form.reset();
    }, 300);
  });