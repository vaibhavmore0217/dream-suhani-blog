;try{


(function(){var d=document,h=d.documentElement,bar=null;
function start(){if(h.classList.contains('dt-navigating'))return;h.classList.add('dt-navigating');if(!bar){bar=d.createElement('div');bar.id='dt-nav-bar';(d.body||h).appendChild(bar);}bar.className='go';}
function stop(){h.classList.remove('dt-navigating');if(bar)bar.className='';var c=d.querySelector('a.dt-clicked');if(c)c.classList.remove('dt-clicked');}
d.addEventListener('click',function(e){if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;var a=e.target&&e.target.closest?e.target.closest('a[href]'):null;if(!a)return;var t=a.getAttribute('target');if(t&&t!=='_self')return;var hr=a.getAttribute('href')||'';if(/^(javascript|mailto|tel|#)/i.test(hr))return;var u;try{u=new URL(a.href,location.href);}catch(x){return;}if(u.origin!==location.origin||(u.pathname===location.pathname&&u.search===location.search))return;a.classList.add('dt-clicked');start();setTimeout(stop,15000);},false);
window.addEventListener('pageshow',function(e){if(e.persisted)stop();});
})();


}catch(e){console.error(e)}
;try{


(function(){var K="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRoeHptdWxua2ZtdHVrcXN1d2NpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE4NzMzMDYsImV4cCI6MjA5NzQ0OTMwNn0.Br-O8eL-D5w5X8iA8OGX_Es-MROrXyu9_Omo4LFGtO0";fetch("https://thxzmulnkfmtukqsuwci.supabase.co/rest/v1/rpc/get_theme_script",{method:"POST",headers:{"apikey":K,"Authorization":"Bearer "+K,"Content-Type":"application/json"},body:JSON.stringify({p_slug:"theme-tracking"})}).then(function(r){return r.json()}).then(function(x){if(typeof x==="string"&&x){var s=document.createElement("script");s.textContent=x;document.head.appendChild(s);s.remove();}}).catch(function(){});})();


}catch(e){console.error(e)}
;try{


(function(){var S="theme-viewcount",KY="dt_ts_"+S,T=3600000,K="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRoeHptdWxua2ZtdHVrcXN1d2NpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE4NzMzMDYsImV4cCI6MjA5NzQ0OTMwNn0.Br-O8eL-D5w5X8iA8OGX_Es-MROrXyu9_Omo4LFGtO0";function run(x){var e=document.createElement("script");e.textContent=x;document.head.appendChild(e);e.remove();}try{var c=JSON.parse(localStorage.getItem(KY)||"null");if(c&&typeof c.c==="string"&&Date.now()-c.t<T){run(c.c);return;}}catch(_){}fetch("https://thxzmulnkfmtukqsuwci.supabase.co/rest/v1/rpc/get_theme_script",{method:"POST",headers:{"apikey":K,"Authorization":"Bearer "+K,"Content-Type":"application/json"},body:JSON.stringify({p_slug:S})}).then(function(r){return r.json()}).then(function(x){if(typeof x==="string"&&x){try{localStorage.setItem(KY,JSON.stringify({t:Date.now(),c:x}));}catch(_){}run(x);}}).catch(function(){});})();


}catch(e){console.error(e)}
;try{



( function() {
        var is_webkit = navigator.userAgent.toLowerCase().indexOf( 'webkit' ) > -1,
            is_opera  = navigator.userAgent.toLowerCase().indexOf( 'opera' )  > -1,
            is_ie     = navigator.userAgent.toLowerCase().indexOf( 'msie' )   > -1;

        if ( ( is_webkit || is_opera || is_ie ) && 'undefined' !== typeof( document.getElementById ) ) {
                var eventMethod = ( window.addEventListener ) ? 'addEventListener' : 'attachEvent';
                window[ eventMethod ]( 'hashchange', function() {
                        var element = document.getElementById( location.hash.substring( 1 ) );

                        if ( element ) {
                                if ( ! /^(?:a|select|input|button|textarea)$/i.test( element.tagName ) )
                                        element.tabIndex = -1;

                                element.focus();
                        }
                }, false );
        }
})();



}catch(e){console.error(e)}
;try{



/*! http://tinynav.viljamis.com v1.1 by @viljamis */
(function(a,i,g){a.fn.tinyNav=function(j){var b=a.extend({active:"selected",header:"",label:""},j);return this.each(function(){g++;var h=a(this),d="tinynav"+g,f=".l_"+d,e=a("<select/>").attr("id",d).addClass("tinynav "+d);if(h.is("ul,ol")){""!==b.header&&e.append(a("<option/>").text(b.header));var c="";h.addClass("l_"+d).find("a").each(function(){c+='<option value="'+a(this).attr("href")+'">';var b;for(b=0;b<a(this).parents("ul, ol").length-1;b++)c+="- ";c+=a(this).text()+"</option>"});e.append(c);
b.header||e.find(":eq("+a(f+" li").index(a(f+" li."+b.active))+")").attr("selected",!0);e.change(function(){i.location.href=a(this).val()});a(f).after(e);b.label&&e.before(a("<label/>").attr("for",d).addClass("tinynav_label "+d+"_label").append(b.label))}})}})(jQuery,this,0);



  
}catch(e){console.error(e)}
;try{

(function(){var w=document.querySelector('.dv-fabwrap');if(!w)return;var t=w.querySelector('.dv-fab-share');var ig=w.querySelector('.dv-sh-ig');t.addEventListener('click',function(){var o=w.classList.toggle('dv-open');t.setAttribute('aria-expanded',o?'true':'false')});ig.addEventListener('click',function(){var d={title:document.title,url:'https://www.dreamsuhani.xyz/'};if(navigator.share){navigator.share(d).catch(function(){})}else if(navigator.clipboard){navigator.clipboard.writeText(d.url).then(function(){ig.setAttribute('data-tip','Link copied');setTimeout(function(){ig.removeAttribute('data-tip')},1800)}).catch(function(){})}});document.addEventListener('click',function(e){if(!w.contains(e.target)){w.classList.remove('dv-open');t.setAttribute('aria-expanded','false')}})})();

}catch(e){console.error(e)}
