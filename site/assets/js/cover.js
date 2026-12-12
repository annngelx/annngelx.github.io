// The idle and reaction posters are renders of the same rig. Keep the page
// interactive on battery savers, during scene startup and without WebGL.
(() => {
  const port = document.querySelector('.port');
  const stage = port.querySelector('canvas');
  const pet = port.querySelector('button');
  const poster = port.querySelector('img');
  const reaction = port.querySelector('[role="status"]');
  const sky = document.querySelector('.painting');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const reactions = [
    '',
    'The kitten gives you a high five.',
    'The kitten yawns.',
    'The kitten cuddles the duckling.',
    'The kitten offers you a daisy.',
    'The kitten nods in a yellow sun hat.',
    'The kitten puts on a headset and waves.',
    'The kitten covers its eyes and peeks out.',
    'The kitten winks and sends a pink heart.'
  ];
  let index=0, timer, running=false, close=false;
  const pictures = JSON.parse(port.dataset.poses);
  function speak(i) {
    reaction.textContent = reactions[i];
    port.dataset.action=String(i);
    if(!port.classList.contains('online')) poster.src=pictures[i];
    if(!i)poster.src=pictures[0];
  }
  pet.addEventListener('click',()=>{
    index=index%(reactions.length-1)+1;
    speak(index);
    port.dispatchEvent(new CustomEvent('pet',{detail:index}));
    clearTimeout(timer);
    timer=setTimeout(()=>{speak(0);port.dispatchEvent(new Event('rest'));},2250);
  });
  function activate() {
    if(!close || running || reduce.matches || navigator.connection?.saveData)return;
    running=true;
    import(new URL(port.dataset.model, document.baseURI).href)
      .then(({launch})=>launch(stage))
      .catch(()=>{ running=false; port.classList.remove('online'); });
  }
  reduce.addEventListener('change',activate);
  const approach=new IntersectionObserver(([entry])=>{
    close=entry.intersectionRatio>=.14;
    if(close)activate();
  },{threshold:.14});
  if(['#about','#writing','#main'].includes(location.hash)){
    // Let the browser settle on the linked section before testing visibility.
    document.documentElement.style.scrollBehavior='auto';
    addEventListener('load',()=>requestAnimationFrame(()=>requestAnimationFrame(()=>{
      document.documentElement.style.removeProperty('scroll-behavior');
      approach.observe(port);
    })),{once:true});
  }else approach.observe(port);
  // The dust has three independent depths. Position it once, animate via CSS.
  for(let i=0;i<72;i++){
    const dot=document.createElement('i');
    dot.style.cssText='--x:'+((i*31.78+4)%100)+'%;--y:'+((i*i*37.54+9)%92)+'%;--delay:-'+(i*.35)+'s';
    sky.appendChild(dot);
  }
})();
