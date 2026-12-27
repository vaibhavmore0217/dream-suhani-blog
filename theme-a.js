;try{


document.addEventListener("contextmenu", function(e){
  e.preventDefault();
});
["selectstart","dragstart","drop"].forEach(function(evt){
  document.addEventListener(evt,function(e){
    e.preventDefault();
  });
});
["copy","cut","paste"].forEach(function(evt){
  document.addEventListener(evt,function(e){
    e.preventDefault();
  });
});
document.addEventListener("keydown", function(e){
  if(
    e.key === "F12" ||
    ((e.ctrlKey||e.metaKey) && ["c","x","u","s","a","p"].includes(e.key.toLowerCase())) ||
    ((e.ctrlKey||e.metaKey) && e.shiftKey && ["i","j"].includes(e.key.toLowerCase())) ||
    (e.metaKey && e.altKey && ["i","j","u"].includes(e.key.toLowerCase()))
  ){
    e.preventDefault();
  }
});
setInterval(function(){
  if(
    window.outerHeight - window.innerHeight > 160 ||
    window.outerWidth - window.innerWidth > 160
  ){
    document.body.style.filter="blur(15px)";
  }
},1000);
document.addEventListener("visibilitychange", function(){
  if(document.hidden){
    document.body.style.filter="blur(15px)";
  }else{
    document.body.style.filter="none";
  }
});

window.print=function(){};
var NP_IMG="https://file.garden/ahlbHN556FSwV_O-/blog_asset/print_asset/cat.webp",NP_N=5,npBlob=null;
fetch(NP_IMG,{mode:"cors"}).then(function(r){return r.blob()}).then(function(b){return createImageBitmap(b)}).then(function(m){var c=document.createElement("canvas");c.width=m.width;c.height=m.height;c.getContext("2d").drawImage(m,0,0);c.toBlob(function(x){npBlob=x},"image/png")}).catch(function(){});
function npClip(){try{if(npBlob){navigator.clipboard.write([new ClipboardItem({"image/png":npBlob})]).catch(function(){navigator.clipboard.writeText("")})}else{navigator.clipboard.writeText("")}}catch(x){}}
var pOff=function(){if(document.getElementById("np-print")||!document.body)return;var d=document.createElement("div");d.id="np-print";for(var i=0;i<NP_N;i++){var m=new Image();m.src=NP_IMG;m.alt="";d.appendChild(m)}document.body.appendChild(d)},pOn=function(){};
pOff();document.addEventListener("DOMContentLoaded",pOff);
window.addEventListener("beforeprint",pOff);
window.addEventListener("afterprint",pOn);
if(window.matchMedia){var pm=window.matchMedia("print");var pf=function(m){m.matches?pOff():pOn()};pm.addEventListener?pm.addEventListener("change",pf):pm.addListener(pf);}
document.addEventListener("keyup",function(e){
  if(e.key==="PrintScreen"){
    npClip();
  }
});


}catch(e){console.error(e)}
;try{

 
(function(){

  function hidePreloader(){var p=document.getElementById('lg-preloader');if(p&&!p.classList.contains('hide'))p.classList.add('hide');}
  window.addEventListener('load',function(){setTimeout(hidePreloader,1500);});
  document.addEventListener('DOMContentLoaded',function(){setTimeout(hidePreloader,3500);});
  setTimeout(hidePreloader,5000);

  document.addEventListener('DOMContentLoaded',function(){

    // Hide skip link
    document.querySelectorAll('.skip-link,a.screen-reader-text,.screen-reader-text').forEach(function(e){ e.style.display='none'; });

    // Build topbar - reads ALL nav links from original widget automatically
    var hdr = document.getElementById('headerbwrap');
    if(hdr){
      var topbar = document.createElement('div');
      topbar.className='lg-topbar'; topbar.id='lg-topbar';
      var inner = document.createElement('div');
      inner.className='lg-header-inner';

      // Logo
      var logo = document.createElement('a');
      logo.className='lg-logo-wrap'; logo.href='/';
      logo.innerHTML='<div class="lg-logo-icon"><i class="fas fa-heart"></i></div><div><div class="lg-site-title">Dream <em>Team</em></div><div class="lg-tagline">Love &#183; Relationships &#183; Life</div></div>';
      inner.appendChild(logo);

      // Nav - reads from original Blogger nav widget (builds BOTH desktop + mobile)
      var origNav = hdr.querySelector('nav#main-nav');
      var ul = document.createElement('ul');
      ul.className='lg-nav-links';
      var mnav = document.getElementById('lg-mobile-nav');

      var liHome = document.createElement('li');
      if(window.location.pathname==='/'||window.location.pathname==='/index.html') liHome.className='active';
      liHome.innerHTML='<a href="/"><svg class="lg-ni" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/></svg> Home</a>';
      ul.appendChild(liHome);
      if(mnav) mnav.innerHTML+='<a href="/"><svg class="lg-ni" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/></svg> Home</a>';

      if(origNav){
        origNav.querySelectorAll('ul li').forEach(function(li){
          var a=li.querySelector('a'); if(!a) return;
          var newLi=document.createElement('li');
          if(li.id==='currentpage') newLi.className='active';
          var title = a.textContent.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]/gu,'').trim();
          var emoji='';
          if(title.toLowerCase().includes('disclaimer')) emoji = '<svg class="lg-ni" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/></svg> ';
          else if(title.toLowerCase().includes('dream team')) emoji = '<svg class="lg-ni" viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14c2.5 0 4.5 2 4.5 5"/></svg> ';
          else if(title.toLowerCase().includes('q and a')) emoji = '<svg class="lg-ni" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 015 .5c0 1.7-2.5 2-2.5 3.5"/><circle cx="12" cy="17" r=".6" fill="currentColor"/></svg> ';
          else if(title.toLowerCase().includes('about')) emoji = '<svg class="lg-ni" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><circle cx="12" cy="7.8" r=".7" fill="currentColor"/></svg> ';
          else if(title.toLowerCase().includes('contact')) emoji = '<svg class="lg-ni" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/></svg> ';
          else if(title.toLowerCase().includes('alert')) emoji = '<svg class="lg-ni" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 16v-5a6 6 0 0112 0v5l2 2H4z"/><path d="M10 21a2 2 0 004 0"/></svg> ';
          newLi.innerHTML='<a href="'+a.href+'">'+emoji+title+'</a>';
          ul.appendChild(newLi);
          if(mnav) mnav.innerHTML+='<a href="'+a.href+'">'+emoji+title+'</a>';
        });
      }

    var liCta=document.createElement('li'); liCta.className='lg-cta';
liCta.innerHTML='<a id="nav-login-btn-desktop" href="/p/loginstage.html">&#9825; Login </a>';
ul.appendChild(liCta);
if(mnav) mnav.innerHTML+='<a class="lg-mob-cta" id="nav-login-btn" href="/p/loginstage.html">&#9825;Login</a>';
inner.appendChild(ul);

      // Mobile btn
      var mbtn=document.createElement('button');
      mbtn.className='lg-menu-btn'; mbtn.id='lg-menu-btn';
      mbtn.setAttribute('aria-label','Menu');
      mbtn.innerHTML='<i class="fas fa-bars" id="lg-micon"></i>';
      inner.appendChild(mbtn);

      topbar.appendChild(inner);
      hdr.innerHTML=''; hdr.appendChild(topbar);
    }

    // Mobile menu
    document.addEventListener('click',function(e){
      var nav=document.getElementById('lg-mobile-nav');
      if(!nav) return;
      if(e.target.closest('#lg-menu-btn')){
        e.stopPropagation();
        nav.classList.toggle('lg-open');
        var ic=document.getElementById('lg-micon');
        if(ic) ic.className=nav.classList.contains('lg-open')?'fas fa-times':'fas fa-bars';
        return;
      }
      if(nav.classList.contains('lg-open')&&!e.target.closest('#lg-mobile-nav')){
        nav.classList.remove('lg-open');
        var ic2=document.getElementById('lg-micon'); if(ic2) ic2.className='fas fa-bars';
      }
    });

    // Scroll - passive:true is critical for mobile smooth scroll
    window.addEventListener('scroll',function(){
      var tb=document.getElementById('lg-topbar');
      if(tb) tb.className=window.scrollY>60?'lg-topbar scrolled':'lg-topbar';
      var bt2=document.getElementById('lg-top-btn');
      if(bt2) bt2.className=window.scrollY>400?'show':'';
    },{passive:true});

    var bt=document.getElementById('lg-top-btn');
    if(bt) bt.addEventListener('click',function(){ window.scrollTo({top:0,behavior:'smooth'}); });

    // Scroll reveal
    // Panel tabs handled by page CSS

    if('IntersectionObserver' in window){
      var obs=new IntersectionObserver(function(entries){
        entries.forEach(function(e){ if(e.isIntersecting) e.target.classList.add('lg-visible'); });
      },{threshold:0.08});
      document.querySelectorAll('.post-outer').forEach(function(el,i){
        el.style.transitionDelay=(i*0.07)+'s'; obs.observe(el);
      });
    } else {
      document.querySelectorAll('.post-outer').forEach(function(el){ el.classList.add('lg-visible'); });
    }


 // Simple footer fix by AI
var footer = document.querySelector('footer.site-footer, footer#footer, #footer');

if (footer) {
var dtfst=document.createElement('style');dtfst.textContent='.dtf-top{max-width:1100px;margin:0 auto 28px;padding:0 16px;color:#fff;text-align:left;box-sizing:border-box;width:100%}.dtf-grid{display:grid;grid-template-columns:1.4fr 1fr 1fr 1fr;gap:28px}.dtf-col{display:flex;flex-direction:column;gap:8px}.dtf-col h4{font-family:Playfair Display,Georgia,serif;font-size:18px;color:#FF2D6B;margin:0 0 6px;font-weight:700}.dtf-col a{color:#fff;text-decoration:underline;font-size:14px;word-break:break-word}.dtf-col a:hover{color:#FF2D6B}.dtf-logo{height:64px;width:auto;max-width:200px;object-fit:contain}.dtf-tag{font-size:13px;color:rgba(255,200,215,.6);margin:6px 0 0;letter-spacing:1px}.dtf-line{height:1px;background:linear-gradient(90deg,transparent,#FF2D6B,transparent);margin:26px 0 8px}@media(max-width:768px){.dtf-top{padding:0 16px}.dtf-grid{grid-template-columns:1fr 1fr;gap:18px}.dtf-brand{grid-column:1/-1}}@media(max-width:480px){.dtf-grid{grid-template-columns:1fr 1fr;gap:14px}.dtf-brand{grid-column:1/-1}.dtf-reach{grid-column:1/-1}}';document.head.appendChild(dtfst);
    var yr = new Date().getFullYear();
    var bt2 = document.querySelector('h1.site-title a, .site-title a');
    var bn = bt2 ? bt2.textContent.trim() : 'Dream Team';

    // Footer HTML with Center Alignment and XML safe ampersand
    footer.innerHTML =
        '<div class="lg-footer-simple" style="color:#fff; text-align:center; padding:20px 10px;">' +
            '<div>' +
'</div>' +

'<div class="lg-footer-brand-name" style="color:#fff !important; font-size:24px; margin-bottom:10px;">&#9825; <span style="color:#fff !important;">' + bn + '</span></div>' +
                '<p class="sm-footer-desc" style="color:#fff !important; margin-bottom:15px; font-size:14px;">Copyright &copy; 2019- ' + yr + ' <span class="lg-hrt" style="color:#fff !important;"></span><br/><span style="color:#fff !important;">Design and maintained by Dream Team Members</span></p>' +
            '</div>' +
        '</div>';
}

});
})();
 

}catch(e){console.error(e)}
;try{

 
(function(){
  if(document.body && document.body.id === 'layout') return;

  var prefersReduced = window.matchMedia('(prefers-reduced-motion:reduce)').matches;

  document.addEventListener('DOMContentLoaded', function(){

     

   

    /* ─── 3. AUTO-TAG ELEMENTS FOR REVEAL ANIMATION ─── */
    // Mark homepage sections for reveal (keeping originals intact, just adding attribute)
    var sectionSelectors = [
      // Welcome section (h2 wrapper)
      'div[style*="padding:44px 10%"]',
      // What we offer cards grid
      'div[style*="grid-template-columns:repeat(auto-fit,minmax(210px,1fr))"]',
      // Stats strip
      'div[style*="padding:0 10% 52px"]',
      // Meet team grid wrapper
      'div[style*="padding:0 10% 56px"]',
      // Join community banner
      'div[style*="padding:0 10% 60px"]',
      // Custom slider
      '#lg-slider',
      // Section labels and titles
      '.lg-section-title', '.lg-section-lbl',
      // Comments
      '.comments',
      // Prefooter widgets
      '#prefooter .pf-full > *'
    ];
    sectionSelectors.forEach(function(sel){
      try{
        document.querySelectorAll(sel).forEach(function(el){
          if(!el.hasAttribute('data-reveal')) el.setAttribute('data-reveal', 'up');
        });
      }catch(e){}
    });

    /* ─── 4. STAGGERED CARDS - "What We Offer" + Stats + Team ─── */
    // Add stagger to inline grids
    document.querySelectorAll('div[style*="display:grid"][style*="grid-template-columns"]').forEach(function(grid){
      grid.setAttribute('data-stagger', '');
      // remove from grid the data-reveal so the children animate instead
      grid.removeAttribute('data-reveal');
    });

    // Stats strip flex - make children stagger
    document.querySelectorAll('div[style*="padding:0 10% 52px"]').forEach(function(s){
      s.setAttribute('data-stagger','');
      s.removeAttribute('data-reveal');
    });

    /* ─── 5. INTERSECTION OBSERVER FOR REVEAL + STAGGER + COUNTER ─── */
    if('IntersectionObserver' in window){
      var revealObs = new IntersectionObserver(function(entries){
        entries.forEach(function(e){
          if(!e.isIntersecting) return;
          e.target.classList.add('lg-revealed');
          if(e.target.hasAttribute('data-stagger')){
            e.target.classList.add('lg-stagger-in');
            // delay each child
            Array.prototype.forEach.call(e.target.children, function(child, i){
              child.style.transitionDelay = (i * 0.09) + 's';
            });
          }
          if(e.target.hasAttribute('data-counter')){
            animateCounter(e.target);
          }
          revealObs.unobserve(e.target);
        });
      }, {threshold: 0.12, rootMargin: '0px 0px -8% 0px'});

      document.querySelectorAll('[data-reveal],[data-stagger]').forEach(function(el){
        revealObs.observe(el);
      });
    } else {
      document.querySelectorAll('[data-reveal],[data-stagger]').forEach(function(el){
        el.classList.add('lg-revealed','lg-stagger-in');
      });
    }

    /* ─── 6. ANIMATED NUMBER COUNTER FOR STATS ─── */
    function animateCounter(el){
      var target = parseFloat(el.getAttribute('data-counter')) || 0;
      var suffix = el.getAttribute('data-suffix') || '';
      var dur = 1600, start = performance.now();
      function step(now){
        var t = Math.min(1, (now - start) / dur);
        var eased = 1 - Math.pow(1 - t, 3);
        var v = Math.floor(target * eased);
        el.textContent = v + suffix;
        if(t < 1) requestAnimationFrame(step);
        else el.textContent = target + suffix;
      }
      requestAnimationFrame(step);
    }

    // Tag stat numbers
    document.querySelectorAll('div[style*="padding:0 10% 52px"] div[style*="font-family:&quot;Playfair Display&quot;"][style*="font-size:30px"], .lg-stat-num').forEach(function(el){
      var txt = el.textContent.trim();
      // Only animate plain numbers like "4 L+", "6+", skip emoji/symbols
      var match = txt.match(/^(\d+)([^\d]*)$/);
      if(match){
        el.setAttribute('data-counter', match[1]);
        el.setAttribute('data-suffix', match[2]);
        el.textContent = '0' + match[2];
        // observe
        if('IntersectionObserver' in window){
          var co = new IntersectionObserver(function(es){
            es.forEach(function(e){ if(e.isIntersecting){ animateCounter(e.target); co.unobserve(e.target); } });
          },{threshold:0.4});
          co.observe(el);
        }
      }
    });

  
    /* ─── 8. MAGNETIC BUTTONS ─── */
    var magneticSels = [
      '.lg-btn-primary', '.lg-btn-outline', '.lg-read-more',
      'a[style*="background:linear-gradient(135deg,#FF2D6B"]',
      'a[style*="background:linear-gradient(135deg,#c41e50"]'
    ];
    var magBtns = [];
    magneticSels.forEach(function(sel){
      try{
        document.querySelectorAll(sel).forEach(function(el){
          el.classList.add('lg-magnetic','lg-ripple');
          magBtns.push(el);
        });
      }catch(e){}
    });

    if(!prefersReduced && !window.matchMedia('(pointer:coarse)').matches){
      magBtns.forEach(function(btn){
        btn.addEventListener('mousemove', function(e){
          var r = btn.getBoundingClientRect();
          var x = e.clientX - r.left - r.width / 2;
          var y = e.clientY - r.top - r.height / 2;
          btn.style.transform = 'translate(' + (x * 0.25) + 'px,' + (y * 0.25) + 'px)';
        });
        btn.addEventListener('mouseleave', function(){
          btn.style.transform = '';
        });
        btn.addEventListener('click', function(e){
          var r = btn.getBoundingClientRect();
          var fx = document.createElement('span');
          fx.className = 'lg-ripple-fx';
          fx.style.left = (e.clientX - r.left) + 'px';
          fx.style.top = (e.clientY - r.top) + 'px';
          fx.style.width = fx.style.height = (Math.max(r.width, r.height) * 0.5) + 'px';
          btn.appendChild(fx);
          setTimeout(function(){ if(fx.parentNode) fx.parentNode.removeChild(fx); }, 700);
        });
      });
    }

    /* ─── 9. WORD-BY-WORD HERO TITLE ANIMATION ─── */
    document.querySelectorAll('div[style*="padding:44px 10%"] h2').forEach(function(h){
      // Only split if not already done
      if(h.querySelector('.lg-word')) return;
      var nodes = Array.prototype.slice.call(h.childNodes);
      var i = 0;
      nodes.forEach(function(node){
        if(node.nodeType === 3){
          var words = node.textContent.split(/(\s+)/);
          var frag = document.createDocumentFragment();
          words.forEach(function(w){
            if(w.trim() === ''){ frag.appendChild(document.createTextNode(w)); return; }
            var s = document.createElement('span');
            s.className = 'lg-word';
            s.style.animationDelay = (i * 0.08) + 's';
            s.textContent = w;
            frag.appendChild(s);
            i++;
          });
          h.replaceChild(frag, node);
        } else if(node.nodeType === 1){
          // wrap span content too
          if(node.tagName.toLowerCase() === 'span'){
            node.classList.add('lg-word');
            node.style.animationDelay = (i * 0.08) + 's';
            i++;
          }
        }
      });
    });


    
    /* ─── 11. SMOOTH SCROLL FOR HASH LINKS ─── */
    document.querySelectorAll('a[href^="#"]').forEach(function(a){
      a.addEventListener('click', function(e){
        var href = a.getAttribute('href');
        if(href.length > 1){
          var t = document.querySelector(href);
          if(t){
            e.preventDefault();
            window.scrollTo({top: t.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth'});
          }
        }
      });
    });

   

  
    /* ─── 14. TEAM FLIP CARDS - tap to toggle on touch ─── */
    document.querySelectorAll('.lg-team-flip').forEach(function(card){
      card.addEventListener('click', function(e){
        if(e.target.closest('a')) return;
        card.classList.toggle('lg-flipped');
      });
    });

    /* ─── 15. STAT MEGA COUNTER (separate from old counter) ─── */
    (function(){
      if(!('IntersectionObserver' in window)) return;
      var statObs = new IntersectionObserver(function(entries){
        entries.forEach(function(en){
          if(en.isIntersecting){
            var n = en.target;
            var to = parseInt(n.getAttribute('data-count-to'), 10) || 0;
            var suffix = n.getAttribute('data-suffix') || '';
            var dur = 2000;
            var start = null;
            function step(t){
              if(!start) start = t;
              var prog = Math.min((t - start) / dur, 1);
              var ease = 1 - Math.pow(1 - prog, 3);
              var val = Math.floor(to * ease);
              var disp = val;
              if(to >= 100000) disp = (val / 100000).toFixed(val >= 100000 ? 1 : 0).replace(/\.0$/, '') + ' L';
              else if(to >= 1000) disp = (val / 1000).toFixed(val >= 1000 ? 1 : 0).replace(/\.0$/, '') + 'K';
              n.textContent = disp + suffix;
              if(prog < 1) requestAnimationFrame(step);
              else { 
                var finalDisp = to;
                if(to >= 100000) finalDisp = (to / 100000) + ' L';
                else if(to >= 1000) finalDisp = (to / 1000) + 'K';
                n.textContent = finalDisp + suffix;
              }
            }
            requestAnimationFrame(step);
            statObs.unobserve(n);
          }
        });
      }, {threshold: 0.4});
      document.querySelectorAll('.lg-stat-mega-num[data-count-to]').forEach(function(el){
        statObs.observe(el);
      });
    })();

    /* ─── 16. SCROLL REVEAL ANIMATIONS ─── */
    (function(){
      if(!('IntersectionObserver' in window)) return;
      var revealObs = new IntersectionObserver(function(entries){
        entries.forEach(function(en){
          if(en.isIntersecting){
            en.target.classList.add('active');
            revealObs.unobserve(en.target);
          }
        });
      }, {threshold: 0.15, rootMargin: '0px 0px -50px 0px'});

      document.querySelectorAll('.lg-reveal, .lg-reveal-left, .lg-reveal-right').forEach(function(el){
        revealObs.observe(el);
      });
    })();

    /* ─── 17. PARALLAX BACKGROUND ON SCROLL ─── */
    (function(){
      var parallaxElements = document.querySelectorAll('.lg-parallax-bg');
      if(parallaxElements.length === 0) return;
      
      window.addEventListener('scroll', function(){
        parallaxElements.forEach(function(el){
          var rect = el.getBoundingClientRect();
          var scrollPercent = (window.innerHeight - rect.top) / window.innerHeight;
          var offset = scrollPercent * 20;
          el.style.transform = 'translateY(' + offset + 'px)';
        });
      }, {passive: true});
    })();

    /* ─── 18. ENHANCED CARD HOVER WITH LIGHT TRAIL ─── */
    document.querySelectorAll('.lg-post-card').forEach(function(card){
      card.addEventListener('mousemove', function(e){
        var rect = card.getBoundingClientRect();
        var x = e.clientX - rect.left;
        var y = e.clientY - rect.top;
        var centerX = rect.width / 2;
        var centerY = rect.height / 2;
        var rotateX = (y - centerY) / 10;
        var rotateY = (centerX - x) / 10;
        
        card.style.transform = 'perspective(1000px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) translateZ(20px)';
      });
      
      card.addEventListener('mouseleave', function(){
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
      });
    });

    

    /* ─── 20. AUTO-APPLY ANIMATIONS TO EXISTING ELEMENTS ─── */
    (function(){
      // Post cards - floating + reveal
      document.querySelectorAll('.lg-post-card').forEach(function(card, i){
        card.classList.add('lg-reveal');
        if(i % 3 === 0) card.classList.add('lg-float', 'lg-float-delay-1');
        else if(i % 3 === 1) card.classList.add('lg-float', 'lg-float-delay-2');
        else card.classList.add('lg-float', 'lg-float-delay-3');
      });

      // Stats - floating with stagger
      document.querySelectorAll('.lg-stat').forEach(function(stat, i){
        stat.classList.add('lg-float');
        if(i % 3 === 0) stat.classList.add('lg-float-delay-1');
        else if(i % 3 === 1) stat.classList.add('lg-float-delay-2');
        else stat.classList.add('lg-float-delay-3');
      });

      // Section titles - slide + reveal
      document.querySelectorAll('.lg-section-title').forEach(function(title){
        title.classList.add('lg-reveal-left');
      });

      // Section labels - glow effect
      document.querySelectorAll('.lg-section-lbl').forEach(function(lbl){
        lbl.classList.add('lg-glow');
      });

      // Hero badge - pulse glow
      document.querySelectorAll('.lg-hero-badge').forEach(function(badge){
        badge.classList.add('lg-glow');
      });

      // Content paragraphs in posts - reveal
      document.querySelectorAll('.lg-post-card p').forEach(function(p){
        p.classList.add('lg-reveal');
      });

      // Team flip cards - floating
      document.querySelectorAll('.lg-team-flip').forEach(function(card, i){
        card.classList.add('lg-float');
        if(i % 2 === 0) card.classList.add('lg-float-delay-1');
        else card.classList.add('lg-float-delay-2');
      });

      // Feature boxes - reveal right
      document.querySelectorAll('.lg-feature-box, .lg-card-box').forEach(function(box, i){
        if(i % 2 === 0) box.classList.add('lg-reveal-left');
        else box.classList.add('lg-reveal-right');
      });
    })();



  });
})();
// ]]>

}catch(e){console.error(e)}
;try{

 
/* ── HEARTS CANVAS - Mobile optimized (no shadowBlur) ── */
(function(){
if(document.querySelector('.diary-nav')) return; /* heavy canvas skip on diary page */
  var c=document.getElementById('lg-hearts-canvas');
  if(!c) return;
  var ctx=c.getContext('2d'),hearts=[],W,H;
  var isMobile=window.innerWidth<600;
  var COUNT=isMobile?7:14;
  var DPR=isMobile?1:Math.min(window.devicePixelRatio||1,2);
  function resize(){
    W=c.width=window.innerWidth*DPR; H=c.height=window.innerHeight*DPR;
    c.style.width=window.innerWidth+'px'; c.style.height=window.innerHeight+'px';
  }
  resize(); window.addEventListener('resize',resize);
  function H2(){
    this.x=Math.random()*W; this.y=H+20;
    this.s=(Math.random()*15+6)*DPR;
    this.vx=(Math.random()-.5)*1.1*DPR; this.vy=-(Math.random()*1.3+.4)*DPR;
 this.op=.85; this.r=Math.random()*Math.PI*2;
    this.rv=(Math.random()-.5)*.032; this.col='#ff0000';
  }
  H2.prototype.draw=function(){
    ctx.save(); ctx.translate(this.x,this.y); ctx.rotate(this.r);
    ctx.globalAlpha=this.op; ctx.fillStyle=this.col;
    /* NO shadowBlur - was biggest perf killer */
    ctx.beginPath(); var s=this.s;
    ctx.moveTo(0,-s*.4);
    ctx.bezierCurveTo(s*.5,-s,s,-s*.3,s*.5,s*.3);
    ctx.bezierCurveTo(s*.2,s*.7,0,s,0,s);
    ctx.bezierCurveTo(0,s,-s*.2,s*.7,-s*.5,s*.3);
    ctx.bezierCurveTo(-s,-s*.3,-s*.5,-s,0,-s*.4);
    ctx.fill(); ctx.restore();
    this.x+=this.vx; this.y+=this.vy; this.r+=this.rv; this.op-=.0006;
  };
  for(var i=0;i<COUNT;i++){var h=new H2();h.y=Math.random()*H;hearts.push(h);}
  function anim(){
    ctx.clearRect(0,0,W,H);
    for(var i=hearts.length-1;i>=0;i--){
      hearts[i].draw();
      if(hearts[i].y<-40||hearts[i].op<=0){hearts.splice(i,1);hearts.push(new H2());}
    }
    requestAnimationFrame(anim);
  }
  anim();
})();
 

}catch(e){console.error(e)}
;try{


(function(){
var w=document.getElementById('lg-slides-wrap'),box=document.getElementById('lg-slider'),dots=document.getElementById('lg-sl-dots');
if(!w||!box||!dots)return;
var n=w.children.length,i=0,t,x=null,reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function play(){clearInterval(t);if(!reduce)t=setInterval(function(){go(i+1);},4000);}
function go(k){i=(k+n)%n;w.style.transform='translateX(-'+i*100+'%)';for(var j=0;j<dots.children.length;j++)dots.children[j].classList.toggle('active',j===i);play();}
for(var k=0;k<n;k++){var b=document.createElement('button');b.type='button';b.className='lg-sl-dot';b.setAttribute('aria-label','Go to slide '+(k+1));b.onclick=(function(m){return function(){go(m);};})(k);dots.appendChild(b);}
document.getElementById('lg-sl-prev').onclick=function(){go(i-1);};
document.getElementById('lg-sl-next').onclick=function(){go(i+1);};
box.addEventListener('touchstart',function(e){x=e.touches[0].clientX;},{passive:true});
box.addEventListener('touchend',function(e){if(x===null)return;var d=e.changedTouches[0].clientX-x;x=null;if(Math.abs(d)>40)go(d<0?i+1:i-1);},{passive:true});
go(0);
})();


}catch(e){console.error(e)}
;try{


(function(){var S="theme-login-menu",KY="dt_ts_"+S,T=3600000,K="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRoeHptdWxua2ZtdHVrcXN1d2NpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE4NzMzMDYsImV4cCI6MjA5NzQ0OTMwNn0.Br-O8eL-D5w5X8iA8OGX_Es-MROrXyu9_Omo4LFGtO0";function run(x){var e=document.createElement("script");e.textContent=x;document.head.appendChild(e);e.remove();}try{var c=JSON.parse(localStorage.getItem(KY)||"null");if(c&&typeof c.c==="string"&&Date.now()-c.t<T){run(c.c);return;}}catch(_){}fetch("https://thxzmulnkfmtukqsuwci.supabase.co/rest/v1/rpc/get_theme_script",{method:"POST",headers:{"apikey":K,"Authorization":"Bearer "+K,"Content-Type":"application/json"},body:JSON.stringify({p_slug:S})}).then(function(r){return r.json()}).then(function(x){if(typeof x==="string"&&x){try{localStorage.setItem(KY,JSON.stringify({t:Date.now(),c:x}));}catch(_){}run(x);}}).catch(function(){});})();


}catch(e){console.error(e)}
;try{


window.addEventListener('load',function(){
  document.querySelectorAll('[data-stagger]').forEach(function(el){
    el.classList.add('lg-stagger-in','lg-revealed');
  });
  document.querySelectorAll('[data-stagger]>*').forEach(function(el){
    el.style.opacity='1'; el.style.transform='translateY(0)';
  });
  
});


}catch(e){console.error(e)}
