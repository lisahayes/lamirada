(function(){
  var root=document.documentElement;
  var drawer=document.getElementById('mob-drawer');
  var overlay=document.getElementById('mob-overlay');
  var openBtn=document.getElementById('menu-btn');
  var closeBtn=document.getElementById('drawer-close');
  var BP=768;
  function openD(){drawer.classList.add('open');overlay.classList.add('open');drawer.setAttribute('aria-hidden','false');openBtn.setAttribute('aria-expanded','true');root.style.overflow='hidden';closeBtn.focus();}
  function closeD(){drawer.classList.remove('open');overlay.classList.remove('open');drawer.setAttribute('aria-hidden','true');openBtn.setAttribute('aria-expanded','false');root.style.overflow='';}
  if(drawer&&openBtn){
    openBtn.addEventListener('click',openD);
    closeBtn.addEventListener('click',closeD);
    overlay.addEventListener('click',closeD);
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&drawer.classList.contains('open'))closeD();});
    var mq=window.matchMedia('(min-width:'+BP+'px)');
    var onMq=function(e){if(e.matches)closeD();};
    if(mq.addEventListener)mq.addEventListener('change',onMq);else if(mq.addListener)mq.addListener(onMq);
  }
  var qs=document.querySelectorAll('.faq-q');
  for(var i=0;i<qs.length;i++){
    qs[i].addEventListener('click',function(){
      var a=document.getElementById(this.getAttribute('aria-controls'));
      var open=this.getAttribute('aria-expanded')==='true';
      this.setAttribute('aria-expanded',open?'false':'true');
      a.style.maxHeight=open?'0px':(a.scrollHeight+24)+'px';
    });
  }
})();
