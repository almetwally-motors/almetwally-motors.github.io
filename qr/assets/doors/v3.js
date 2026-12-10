(function(){
  var C=window.MM_DOORS||{}, root=document.getElementById('mm3');
  if(!root||!C.door) return;
  var q=new URLSearchParams(location.search), forced=q.get('state');
  root.style.setProperty('--deg',(C.openDeg||-62)+'deg');
  root.style.setProperty('--half',((C.openDeg||-62)/2)+'deg');
  var b=C.box||{left:0,top:0,width:0,height:0};
  var door=root.querySelector('.mm3__door'), cab=root.querySelector('.mm3__cabin'),
      pan=root.querySelector('.mm3__panel'), sh=root.querySelector('.mm3__shadow'),
      dbox=root.querySelector('.mm3__doorbox');
  [cab,pan,sh,dbox].forEach(function(el){ if(!el) return;
    el.style.left=b.left+'%'; el.style.top=b.top+'%'; el.style.width=b.width+'%'; el.style.height=b.height+'%'; });
  function set(state){
    root.classList.remove('is-open','is-panel','is-half');
    door.style.transform='';
    var d=C.openDeg||-62;
    if(state==='half'){ root.classList.add('is-open','is-half'); }
    if(state==='open'||state==='panel'){ root.classList.add('is-open'); }

    if(state==='panel'){ setTimeout(function(){ root.classList.add('is-panel'); }, (C.panelDelay||0.7)*600); }
  }
  var timer=null;
  function toggle(){
    if(root.classList.contains('is-open')){ root.classList.remove('is-panel'); setTimeout(function(){ set('closed'); },120); }
    else { set('panel'); }
  }
  door.addEventListener('click',function(e){ e.stopPropagation(); toggle(); });
  document.addEventListener('click',function(){ if(root.classList.contains('is-open')) set('closed'); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') set('closed'); });
  if(q.get('instant')) root.classList.add('no-anim');
  if(forced) set(forced);
})();
