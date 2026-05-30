
(function(){
 var h=document.querySelector('header');
 window.addEventListener('scroll',function(){h.classList.toggle('sc',window.scrollY>50);});
 var b=document.querySelector('.burger'),m=document.querySelector('.mob');
 if(b)b.addEventListener('click',function(){m.classList.toggle('open');});
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.08});
 document.querySelectorAll('.fade').forEach(function(el){io.observe(el);});
 // popup after 10s (once per visitor)
 var ov=document.getElementById('ov');
 function seen(){try{return localStorage.getItem('as_pop')==='1';}catch(e){return false;}}
 function mark(){try{localStorage.setItem('as_pop','1');}catch(e){}}
 if(ov&&!seen()){setTimeout(function(){ov.classList.add('show');},10000);}
 function closePop(){if(ov){ov.classList.remove('show');mark();}}
 var xb=document.getElementById('pclose');if(xb)xb.addEventListener('click',closePop);
 if(ov)ov.addEventListener('click',function(e){if(e.target===ov)closePop();});
 // lead -> whatsapp
 window.sendLead=function(ids,thanksId){
  var map=[['Name','ln'],['Phone','lp'],['Email','le'],['Date of Birth','ld'],['City','lc'],['Inquiry','lm']];
  var d={};ids.forEach(function(p){var el=document.getElementById(p[1]);if(el)d[p[0]]=el.value;});
  if(!d['Name']||!d['Phone']){var er=document.getElementById('lerr');if(er){er.style.display='block';}return;}
  var lines=[];map.forEach(function(p){var k=p[0];if(d[k]&&String(d[k]).trim())lines.push(k+': '+d[k]);});
  var msg='New Consultation Inquiry — AstroShare.in%0A%0A'+encodeURIComponent(lines.join('\n'));
  window.open('https://wa.me/919991727010?text='+msg,'_blank');
  if(thanksId){var t=document.getElementById(thanksId),f=document.getElementById(thanksId+'_form');
   if(t)t.style.display='block';if(f)f.style.display='none';}
  mark();
 };
})();
