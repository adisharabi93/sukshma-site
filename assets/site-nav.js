/* Shared site menu for adi-sukshma.com. One file, injected on every page. */
(function(){
  if(document.getElementById('sk-nav'))return;
  var today=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Jerusalem'}).format(new Date());
  var MENU=[
    {label:'הסטודיו',items:[
      {t:'יוגה ופילאטיס בקבוצות',h:'/yoga-pilates-rishon-lezion'},
      {t:'יוגה להריון',h:'/pregnancy-yoga-rishon-lezion'},
      {t:'שיעורים פרטיים',h:'/private-yoga-pilates-rishon-lezion'},
      {t:'מערכת שעות והרשמה',h:'https://studio.adi-sukshma.com'}]},
    {label:'הקליניקה',items:[
      {t:'ליווי איורוודי',h:'/ayurveda-rishon-lezion'},
      {t:'עיסוי איורוודי לנשים',h:'/ayurvedic-massage-women'},
      {t:'ניקוי איורוודי',h:'/articles/ayurvedic-cleanse'}]},
    {label:'אירועים מיוחדים',items:[
      {t:'ערב נשים · 24.12',h:'/new-year-women-evening',until:'2026-12-24'},
      {t:'ין יוגה וסאונד הילינג · 9.1',h:'/yin-sound-healing',until:'2027-01-09'}]},
    {label:'מי אני',h:'/about'},
    {label:'מאמרים',h:'/articles'}
  ];
  MENU.forEach(function(g){if(g.items)g.items=g.items.filter(function(i){return !i.until||i.until>=today})});
  MENU=MENU.filter(function(g){return !g.items||g.items.length});
  var path=location.pathname.replace(/\/$/,'')||'/';
  function cur(h){return h.charAt(0)==='/'&&(h===path||h+'/'===location.pathname)}
  var css='#sk-nav{position:sticky;top:0;z-index:60;background:rgba(244,236,221,.96);backdrop-filter:blur(8px);border-bottom:1px solid #D8CAB1;font-family:Heebo,system-ui,sans-serif;direction:rtl;color:#2B1D16}'+
  '#sk-nav *{box-sizing:border-box}#sk-nav .in{max-width:1120px;margin:0 auto;padding:10px 18px;display:flex;align-items:center;gap:14px}'+
  '#sk-nav .brand{font-family:"Varela Round",Heebo,sans-serif;font-size:24px;color:#2B1D16;text-decoration:none;margin-inline-end:auto;display:inline-flex;align-items:center;gap:8px}#sk-nav .brand span{letter-spacing:.14em;font-size:21px}#sk-nav .brand img{width:44px;height:44px;flex:none;display:block}'+
  '#sk-nav ul{list-style:none;margin:0;padding:0}#sk-nav .top{display:flex;align-items:center;gap:4px}'+
  '#sk-nav .top>li{position:relative}#sk-nav .top>li>a,#sk-nav .top>li>button{display:block;background:none;border:0;font:inherit;font-size:16px;color:#2B1D16;text-decoration:none;padding:10px 12px;border-radius:10px;cursor:pointer}'+
  '#sk-nav .top>li>a:hover,#sk-nav .top>li>button:hover,#sk-nav .top>li>button[aria-expanded=true]{background:#EADFCB}'+
  '#sk-nav .top>li>button::after{content:"";display:inline-block;width:6px;height:6px;border:solid currentColor;border-width:0 1.5px 1.5px 0;transform:rotate(45deg);margin-inline-start:8px;vertical-align:3px}'+
  '#sk-nav .sub{position:absolute;top:100%;inset-inline-start:0;min-width:230px;background:#FBF6EC;border:1px solid #D8CAB1;border-radius:16px;padding:8px;box-shadow:0 18px 40px -20px rgba(43,29,22,.4);display:none}'+
  '#sk-nav li.open>.sub{display:block}#sk-nav .sub a{display:block;padding:10px 12px;border-radius:10px;color:#2B1D16;text-decoration:none;font-size:16px}#sk-nav .sub a:hover{background:#EADFCB}'+
  '#sk-nav a[aria-current=page]{color:#A24E2E;font-weight:700}'+
  '#sk-nav .cta{background:#A24E2E;color:#F4ECDD;text-decoration:none;font-weight:700;font-size:15px;padding:10px 18px;border-radius:999px;white-space:nowrap}#sk-nav .cta:hover{background:#8F4327}'+
  '#sk-nav .burger{display:none;background:none;border:1.5px solid #2B1D16;border-radius:10px;width:44px;height:44px;cursor:pointer;padding:0}#sk-nav .burger span{display:block;width:20px;height:2px;background:#2B1D16;margin:4px auto}'+
  '#sk-nav a:focus-visible,#sk-nav button:focus-visible{outline:3px solid #D69A3A;outline-offset:2px}'+
  '@media (max-width:860px){#sk-nav .burger{display:block}#sk-nav .menu{display:none;position:absolute;top:100%;inset-inline:0;background:#F4ECDD;border-bottom:1px solid #D8CAB1;max-height:calc(100vh - 64px);overflow:auto;padding:8px 18px 18px}'+
  '#sk-nav.on .menu{display:block}#sk-nav .top{flex-direction:column;align-items:stretch}#sk-nav .top>li>a,#sk-nav .top>li>button{width:100%;text-align:right;font-size:18px;padding:12px 6px}'+
  '#sk-nav .sub{position:static;display:block;box-shadow:none;border:0;background:none;padding:0 14px 6px}#sk-nav .top>li>button::after{display:none}#sk-nav .top>li>button{font-weight:700;color:#A24E2E;cursor:default}#sk-nav .top>li>button:hover{background:none}#sk-nav .cta{font-size:14px;padding:9px 14px}}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  var h='<div class="in"><a class="brand" href="/"><img src="/assets/logo-mark.svg" alt="" width="44" height="44"><span lang="en" dir="ltr">SUKSHMA</span></a><div class="menu"><ul class="top">';
  MENU.forEach(function(g,i){
    if(g.items){h+='<li><button type="button" aria-expanded="false" aria-controls="sk-sub-'+i+'">'+g.label+'</button><ul class="sub" id="sk-sub-'+i+'">'+g.items.map(function(it){return '<li><a href="'+it.h+'"'+(cur(it.h)?' aria-current="page"':'')+'>'+it.t+'</a></li>'}).join('')+'</ul></li>'}
    else h+='<li><a href="'+g.h+'"'+(cur(g.h)?' aria-current="page"':'')+'>'+g.label+'</a></li>';
  });
  h+='</ul></div><a class="cta" href="https://studio.adi-sukshma.com">להרשמה</a><button class="burger" type="button" aria-label="תפריט" aria-expanded="false"><span></span><span></span><span></span></button></div>';
  var nav=document.createElement('nav');nav.id='sk-nav';nav.setAttribute('aria-label','תפריט האתר');nav.innerHTML=h;
  document.body.insertBefore(nav,document.body.firstChild);
  var tops=nav.querySelectorAll('.top>li>button');
  function closeAll(except){tops.forEach(function(b){if(b!==except){b.setAttribute('aria-expanded','false');b.parentNode.classList.remove('open')}})}
  tops.forEach(function(b){b.addEventListener('click',function(e){e.stopPropagation();if(matchMedia('(max-width:860px)').matches)return;var o=b.getAttribute('aria-expanded')!=='true';closeAll(b);b.setAttribute('aria-expanded',o);b.parentNode.classList.toggle('open',o)})});
  document.addEventListener('click',function(){closeAll()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){closeAll();nav.classList.remove('on');burger.setAttribute('aria-expanded','false')}});
  var burger=nav.querySelector('.burger');burger.addEventListener('click',function(){var o=!nav.classList.contains('on');nav.classList.toggle('on',o);burger.setAttribute('aria-expanded',o)});
})();
