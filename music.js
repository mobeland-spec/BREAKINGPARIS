(function(){
  var audio = new Audio('audio/music.mp3');
  audio.loop = true;
  audio.volume = 0.45;
  window.menezMusic = audio;

  function startMusic(){
    if(window.menezHold) return;
    audio.play().catch(function(){});
  }

  // Start after intro ends or is skipped
  var intro = document.getElementById('intro');
  if(intro){
    var obs = new MutationObserver(function(){
      if(intro.classList.contains('off')){
        startMusic();
        obs.disconnect();
      }
    });
    obs.observe(intro, {attributes:true, attributeFilter:['class']});
  }

  // Also try after user interaction
  document.addEventListener('click', function once(){
    startMusic();
    document.removeEventListener('click', once);
  }, {once:true});
})();
