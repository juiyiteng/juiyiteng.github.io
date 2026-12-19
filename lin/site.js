
(function(){
  var b=document.querySelector('.burger'),n=document.querySelector('nav');
  if(b){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o);b.textContent=o?'關閉':'選單';});}

  // 訂閱表單（預覽版：只顯示成功畫面，不送出資料）
  document.querySelectorAll('form.subform').forEach(function(f){
    f.addEventListener('submit',function(ev){
      ev.preventDefault();
      var v=f.querySelector('input').value.trim();
      if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)){f.querySelector('input').focus();return;}
      var d=document.createElement('div');d.className='ok';
      d.innerHTML='<b>訂閱成功</b>歡迎信會寄到 '+v.replace(/</g,'&lt;')+'。';
      var s=f.parentNode.querySelector('small');if(s)s.remove();
      f.replaceWith(d);
    });
  });

  // 影片：點縮圖才載入播放器
  document.querySelectorAll('button.yt').forEach(function(y){
    y.addEventListener('click',function(){
      var i=document.createElement('iframe');
      i.src='https://www.youtube-nocookie.com/embed/'+y.dataset.id+'?autoplay=1&rel=0';
      i.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      i.allowFullscreen=true;i.title=y.dataset.title||'影片';
      y.innerHTML='';y.appendChild(i);
    });
  });

  // 篩選（知識頁、影音頁共用）
  var list=document.querySelector('[data-list]');
  if(list){
    var items=[].slice.call(list.children),chips=[].slice.call(document.querySelectorAll('.chip')),
        q=document.querySelector('.search'),cnt=document.querySelector('.count'),empty=document.querySelector('.empty'),cur='all';
    function apply(){
      var k=q?q.value.trim().toLowerCase():'',n=0;
      items.forEach(function(it){
        var ok=(cur==='all'||it.dataset.cat===cur)&&(!k||it.textContent.toLowerCase().indexOf(k)>-1);
        it.style.display=ok?'':'none';if(ok)n++;
      });
      if(cnt)cnt.textContent='共 '+n+' '+(list.dataset.unit||'篇');
      if(empty)empty.style.display=n?'none':'block';
    }
    function pick(c){cur=c;chips.forEach(function(x){var on=x.dataset.cat===c;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on);});apply();}
    chips.forEach(function(c){c.addEventListener('click',function(){pick(c.dataset.cat);history.replaceState(null,'',c.dataset.cat==='all'?location.pathname:'#'+c.dataset.cat);});});
    if(q)q.addEventListener('input',apply);
    function fromHash(){var h=location.hash.slice(1);pick(chips.some(function(c){return c.dataset.cat===h;})?h:'all');}
    window.addEventListener('hashchange',fromHash);fromHash();
  }

  // 報名視窗（預覽版：三步驟示範，不送出資料）
  var m=document.querySelector('.modal:not(.nmodal)');
  if(m){
    var step=1,course='';
    function show(s){step=s;m.querySelectorAll('[data-step]').forEach(function(p){p.style.display=(+p.dataset.step===s)?'block':'none';});
      m.querySelectorAll('.steps span').forEach(function(x,i){x.classList.toggle('on',i<s);});}
    document.querySelectorAll('[data-signup]').forEach(function(bn){bn.addEventListener('click',function(){
      course=bn.dataset.signup;m.querySelectorAll('.cname').forEach(function(x){x.textContent=course;});
      m.querySelector('.price').textContent=bn.dataset.price||'';
      show(1);m.classList.add('open');m.querySelector('input').focus();});});
    function close(){m.classList.remove('open');}
    m.addEventListener('click',function(ev){if(ev.target===m||ev.target.hasAttribute('data-close'))close();});
    document.addEventListener('keydown',function(ev){if(ev.key==='Escape')close();});
    m.querySelector('[data-next="2"]').addEventListener('click',function(){
      var nm=m.querySelector('#su-name').value.trim(),em=m.querySelector('#su-email').value.trim(),er=m.querySelector('.err');
      if(!nm||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){er.style.display='block';return;}
      er.style.display='none';m.querySelector('.cmail').textContent=em;show(2);});
    m.querySelector('[data-next="3"]').addEventListener('click',function(){show(3);});
    m.querySelector('[data-back]').addEventListener('click',function(){show(1);});
  }

  // 開課通知
  var nm=document.querySelector('.nmodal');
  if(nm){
    document.querySelectorAll('[data-notify]').forEach(function(bn){bn.addEventListener('click',function(){
      nm.querySelectorAll('.nname').forEach(function(x){x.textContent=bn.dataset.notify;});
      nm.querySelector('.nform').style.display='';nm.querySelector('.ndone').style.display='none';
      nm.classList.add('open');nm.querySelector('input').focus();});});
    nm.addEventListener('click',function(ev){if(ev.target===nm||ev.target.hasAttribute('data-close'))nm.classList.remove('open');});
    document.addEventListener('keydown',function(ev){if(ev.key==='Escape')nm.classList.remove('open');});
    nm.querySelector('[data-send]').addEventListener('click',function(){
      var em=nm.querySelector('#nt-email').value.trim(),er=nm.querySelector('.err');
      if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){er.style.display='block';return;}
      er.style.display='none';nm.querySelector('.nmail').textContent=em;
      nm.querySelector('.nform').style.display='none';nm.querySelector('.ndone').style.display='';});
  }

  // 專家名錄篩選
  var dir=document.querySelector('.dir');
  if(dir){
    var sels=[].slice.call(document.querySelectorAll('.filters select'));
    function f(){var a=sels[0].value,p=sels[1].value,n=0;
      [].slice.call(dir.children).forEach(function(d){var ok=(!a||d.dataset.area===a)&&(!p||d.dataset.pro===p);d.style.display=ok?'':'none';if(ok)n++;});
      document.querySelector('.dircount').textContent='符合 '+n+' 位';}
    sels.forEach(function(s){s.addEventListener('change',f);});f();
  }
})();
