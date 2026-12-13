// The portrait and deck render with the page, even on devices without WebGL.
(() => {
  const port = document.querySelector('.port');
  const pet = port.querySelector('.pet');
  const portrait = port.querySelector('.friends');
  const status = port.querySelector('[role="status"]');
  const sky = document.querySelector('.painting');
  const dust = port.querySelector('.stardust');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const poses = JSON.parse(port.dataset.poses);
  const captions = [
    '',
    'The kitten gives you a high five.',
    'The kitten and duckling yawn together.',
    'The kitten cuddles the duckling.',
    'The kitten offers you a daisy.',
    'The kitten salutes in a yellow sun hat.',
    'The kitten puts on a headset and waves.',
    'The kitten covers one eye and peeks out.',
    'The kitten winks and offers a pink heart.'
  ];

  // Decode the next pose before changing frames. A late download must
  // never replace a newer tap, or leave a broken portrait on the page.
  const images = [portrait];
  function load(i) {
    if (!images[i]) {
      const img = new Image();
      img.src = poses[i];
      images[i] = img;
    }
    return images[i];
  }
  let index = 0, generation = 0, rest;
  const next = () => (index % (poses.length - 1)) + 1;
  function show(i) {
    portrait.src = poses[i];
    port.dataset.action = String(i);
    status.textContent = captions[i];
  }
  async function react(i) {
    const token = ++generation;
    clearTimeout(rest);
    try {
      await load(i).decode();
    } catch {
      images[i] = null;
      if (token === generation) show(0);
      return;
    }
    if (token !== generation) return;
    show(i);
    if (!reduce.matches) {
      dust.querySelectorAll('i').forEach(star => {
        star.animate([
          { transform:'scale(1)' },
          { transform:'scale(1.52) rotate(20deg)', offset:.28 },
          { transform:'scale(1)' }
        ], {duration:580, easing:'ease-out'});
      });
    }
    rest = setTimeout(() => show(0), 2400);
    if (!navigator.connection?.saveData) load(next());
  }
  pet.hidden = false;
  pet.addEventListener('click', () => {
    index = next();
    react(index);
  });
  function prepare() {
    if (!navigator.connection?.saveData) load(next());
  }
  pet.addEventListener('focus', prepare);
  pet.addEventListener('pointerenter', prepare);

  // Gently brushing the kitten's forehead elicits a cuddle.
  let strokes = 0;
  pet.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch' || reduce.matches) return;
    const box = port.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width;
    const y = (event.clientY - box.top) / box.height;
    dust.style.setProperty('--drift-x', (x - .5) * 5 + '%');
    dust.style.setProperty('--drift-y', (y - .5) * 5 + '%');
    if (x > .32 && x < .56 && y > .22 && y < .34) {
      strokes += Math.abs(event.movementX);
      if (strokes > box.width * .38 && !Number(port.dataset.action)) {
        strokes = 0;
        react(3);
      }
    } else strokes = 0;
  });
  pet.addEventListener('pointerleave', () => {
    strokes = 0;
    dust.style.removeProperty('--drift-x');
    dust.style.removeProperty('--drift-y');
  });

  for(let i=0;i<72;i++){
    const dot=document.createElement('i');
    dot.style.cssText='--x:'+((i*31.78+4)%100)+'%;--y:'+((i*i*37.54+9)%92)+'%;--delay:-'+(i*.35)+'s';
    sky.appendChild(dot);
  }
})();
