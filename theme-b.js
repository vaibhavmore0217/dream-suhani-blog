;try{


(function(){
  /* LENIS SMOOTH SCROLL */
  var lenis = null;
  if (!window.matchMedia('(max-width:900px), (pointer:coarse)').matches) {
    lenis = new Lenis({ duration: 1.2, easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); }, smooth: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);
  }
  gsap.registerPlugin(ScrollTrigger);

  /* Stats counter */
  document.querySelectorAll('.lg-stat-num').forEach(function(el){
    var target=parseInt(el.textContent.replace(/[^0-9]/g,''))||0;
    var suffix=el.textContent.replace(/[0-9]/g,'');
    ScrollTrigger.create({trigger:el,start:'top 85%',once:true,
      onEnter:function(){
        gsap.from(el,{textContent:0,duration:2,ease:'power1.out',snap:{textContent:1},
          onUpdate:function(){el.textContent=Math.ceil(parseFloat(el.textContent))+suffix;}
        });
      }
    });
  });

  /* Magnetic buttons */
  document.querySelectorAll('.lg-mh-btn-prim,.lg-mh-btn-out,.lg-feat-link').forEach(function(btn){
    btn.addEventListener('mousemove',function(e){
      var rect=btn.getBoundingClientRect();
      var x=e.clientX-rect.left-rect.width/2;
      var y=e.clientY-rect.top-rect.height/2;
      gsap.to(btn,{x:x*0.3,y:y*0.3,duration:0.3,ease:'power2.out'});
    });
    btn.addEventListener('mouseleave',function(){
      gsap.to(btn,{x:0,y:0,duration:0.5,ease:'elastic.out(1,0.3)'});
    });
  });
})();


}catch(e){console.error(e)}
;try{

(function(){var t=document.querySelector('.lg-timeline');if(!t||t.getAttribute('data-dt'))return;t.setAttribute('data-dt','1');function el(tag,cls,txt){var e=document.createElement(tag);e.className=cls;if(txt)e.textContent=txt;return e}var M=[[1,0,'Hi, I just filled the contact form and shared my story 📝'],[0,0,'Got it! Everything you wrote stays completely private 🔒'],[0,1,'Our team is reading your situation carefully to prepare the best advice 💭'],[1,1,'Thank you! When will I hear back?'],[0,2,'Within 3-4 days you will get a caring, genuine reply 💌'],[0,3,'Till then, join our family on Telegram and Instagram ❤️'],[1,3,'Joined! Feels like family already 🥰']];var T=['9:40','9:40','9:41','9:42','9:43','9:43','9:44'];var S=['Fill Form','Team Reviews','We Reply','Join Family'];var w=el('div','dt-wrap'),p=el('div','dt-ph'),h=el('div','dt-head'),b=el('div','dt-body'),sb=el('div','dt-steps'),chips=[];h.appendChild(el('span','dt-av','D'));h.appendChild(el('span','dt-nm','Dream Team'));h.appendChild(el('span','dt-st','online'));p.appendChild(h);p.appendChild(b);S.forEach(function(s,i){var c=el('span','dt-step');c.appendChild(el('b','',String(i+1)));var tx=el('span','dt-tx');tx.appendChild(el('span','dt-sn',s));var od=t.querySelectorAll('.lg-tl-desc')[i];if(od){tx.appendChild(el('span','dt-sd',od.textContent.trim()))}c.appendChild(tx);sb.appendChild(c);chips.push(c)});w.appendChild(p);w.appendChild(sb);t.parentNode.insertBefore(w,t);t.classList.add('dt-hide');function setStep(i){chips.forEach(function(c,k){if(k===i){c.classList.add('dt-act')}else{c.classList.remove('dt-act')}})}function add(m,i){var x=el('div','dt-msg '+(m[0]?'dt-me':'dt-them'),m[2]);x.setAttribute('data-t',T[i]+(m[0]?' ✓✓':''));b.appendChild(x)}if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){M.forEach(add);w.classList.add('dt-in');return}var ty=el('div','dt-typing');[0,1,2].forEach(function(){ty.appendChild(document.createElement('i'))});function run(){while(b.firstChild){b.removeChild(b.firstChild)}var d=600;M.forEach(function(m,i){setTimeout(function(){ty.className='dt-typing '+(m[0]?'dt-r':'dt-l');b.appendChild(ty);setStep(m[1])},d);d+=1000;setTimeout(function(){if(ty.parentNode){ty.parentNode.removeChild(ty)}add(m,i)},d);d+=800});setTimeout(run,d+4500)}if('IntersectionObserver' in window){new IntersectionObserver(function(en,ob){if(en[0].isIntersecting){ob.disconnect();w.classList.add('dt-in');run()}},{threshold:.25}).observe(w)}else{w.classList.add('dt-in');run()}})();

}catch(e){console.error(e)}
;try{

(function(){var d=document,h=d.documentElement;var tabs=[].slice.call(d.querySelectorAll('.dv-tab'));function sel(t){tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on?'true':'false');x.tabIndex=on?0:-1;var p=d.getElementById(x.getAttribute('aria-controls'));if(p){p.hidden=!on}})}if(tabs.length){sel(tabs[0]);tabs.forEach(function(t,i){t.addEventListener('click',function(){sel(t)});t.addEventListener('keydown',function(e){if(e.key==='ArrowRight'||e.key==='ArrowLeft'){var n=tabs[(i+(e.key==='ArrowRight'?1:tabs.length-1))%tabs.length];sel(n);n.focus()}})})}var rm=window.matchMedia('(prefers-reduced-motion: reduce)').matches;if('IntersectionObserver' in window&&!rm){h.classList.add('dv-js');var io=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){e.target.classList.add('dv-in');io.unobserve(e.target)}})},{threshold:.15});[].forEach.call(d.querySelectorAll('.dv-rv'),function(el){io.observe(el)})}})();
(function(){if(!('IntersectionObserver' in window))return;if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;var ps=[].slice.call(document.querySelectorAll('.lg-testi-text'));ps.forEach(function(p,idx){if(p.getAttribute('data-ty'))return;p.setAttribute('data-ty','1');var nodes=[].slice.call(p.childNodes).filter(function(n){return n.nodeType===3?n.nodeValue.trim().length>0:false});if(!nodes.length)return;var full=nodes.map(function(n){return n.nodeValue});p.style.visibility='hidden';var caret=document.createElement('span');caret.className='dt-caret';new IntersectionObserver(function(en,ob){if(!en[0].isIntersecting)return;ob.disconnect();p.style.minHeight=p.offsetHeight+'px';nodes.forEach(function(n){n.nodeValue=''});p.style.visibility='visible';var k=0,i=0;function step(){if(k>=nodes.length){if(caret.parentNode){caret.parentNode.removeChild(caret)}return}var n=nodes[k];if(i===0){p.insertBefore(caret,n.nextSibling)}i+=1;n.nodeValue=full[k].slice(0,i);if(i>=full[k].length){k+=1;i=0}setTimeout(step,26)}setTimeout(step,300+(idx%3)*450)},{threshold:.4}).observe(p)})})();

}catch(e){console.error(e)}
;try{

(function(){var c=document.getElementById('ContactForm1'),s=document.getElementById('Stats1');if(c&&s&&!c.contains(s))c.appendChild(s)})();

}catch(e){console.error(e)}
