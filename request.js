(function(){
  var URL='https://airtable.com/embed/appGua4sF94LuVfZT/pagAkzguQWVf1h5MN/form';
  var m=document.createElement('div');
  m.className='req-modal'; m.setAttribute('role','dialog'); m.setAttribute('aria-modal','true'); m.setAttribute('aria-label','다른 지역 블로그 글 신청');
  m.innerHTML='<div class="req-box"><button class="req-close" type="button" aria-label="닫기">×</button><iframe title="다른 지역 신청 폼"></iframe></div>';
  document.body.appendChild(m);
  var f=m.querySelector('iframe');
  function open(){ if(!f.src) f.src=URL; m.classList.add('open'); }
  function close(){ m.classList.remove('open'); }
  document.querySelectorAll('.req-btn').forEach(function(b){ b.addEventListener('click',open); });
  m.querySelector('.req-close').addEventListener('click',close);
  m.addEventListener('click',function(e){ if(e.target===m) close(); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') close(); });
})();
