window.HK_RADIO={"nazwa": "Concord Radio", "utwory": [{"t": "Himiko Hikari", "a": "Chronicles of Himiko", "s": 179.67, "u": "https://andree.is/himiko/muzyka/Himiko_Hikari.mp3", "z": "radio/Himiko_Hikari.mp3"}, {"t": "Bulkhead", "a": "Mia Kangur", "s": 599.61, "u": "https://andree.is/himiko/muzyka/Bulkhead.mp3", "z": "radio/Bulkhead.mp3"}, {"t": "Last Light of Home", "a": "Chronicles of Himiko", "s": 207.33, "u": "https://andree.is/himiko/muzyka/Last_Light_of_Home.mp3", "z": "radio/Last_Light_of_Home.mp3"}, {"t": "Signal", "a": "Chronicles of Himiko", "s": 184.53, "u": "https://andree.is/himiko/muzyka/Signal.mp3", "z": "radio/Signal.mp3"}, {"t": "Through the Void", "a": "Chronicles of Himiko", "s": 222.54, "u": "https://andree.is/himiko/muzyka/Through_the_Void.mp3", "z": "radio/Through_the_Void.mp3"}, {"t": "The Kessler Cascade", "a": "Chronicles of Himiko", "s": 149.24, "u": "https://andree.is/himiko/muzyka/The_Kessler_Cascade.mp3", "z": "radio/The_Kessler_Cascade.mp3"}, {"t": "Second Orbit", "a": "Chronicles of Himiko", "s": 460.04, "u": "https://andree.is/himiko/muzyka/Second_Orbit.mp3", "z": "radio/Second_Orbit.mp3"}, {"t": "Home", "a": "Chronicles of Himiko", "s": 158.69, "u": "https://andree.is/himiko/muzyka/Home.mp3", "z": "radio/Home.mp3"}, {"t": "We Are the Strangers", "a": "Chronicles of Himiko", "s": 207.54, "u": "https://andree.is/himiko/muzyka/We_Are_the_Strangers.mp3", "z": "radio/We_Are_the_Strangers.mp3"}, {"t": "Dos Mundos", "a": "Chronicles of Himiko", "s": 205.04, "u": "https://andree.is/himiko/muzyka/Dos_Mundos.mp3", "z": "radio/Dos_Mundos.mp3"}, {"t": "Golem", "a": "Tomáš Procházka", "s": 604.24, "u": "https://andree.is/himiko/muzyka/Golem.mp3", "z": "radio/Golem.mp3"}, {"t": "Heard", "a": "Chronicles of Himiko", "s": 222.04, "u": "https://andree.is/himiko/muzyka/Heard.mp3", "z": "radio/Heard.mp3"}, {"t": "The Fusion Pilot", "a": "Chronicles of Himiko", "s": 185.39, "u": "https://andree.is/himiko/muzyka/The_Fusion_Pilot.mp3", "z": "radio/The_Fusion_Pilot.mp3"}, {"t": "Pulsar", "a": "Chronicles of Himiko", "s": 156.87, "u": "https://andree.is/himiko/muzyka/Pulsar.mp3", "z": "radio/Pulsar.mp3"}, {"t": "The First Summer Without Ice", "a": "Chronicles of Himiko", "s": 145.37, "u": "https://andree.is/himiko/muzyka/The_First_Summer_Without_Ice.mp3", "z": "radio/The_First_Summer_Without_Ice.mp3"}, {"t": "The Plague of Adults", "a": "Chronicles of Himiko", "s": 202.03, "u": "https://andree.is/himiko/muzyka/The_Plague_of_Adults.mp3", "z": "radio/The_Plague_of_Adults.mp3"}, {"t": "The Burning of the North", "a": "Chronicles of Himiko", "s": 184.84, "u": "https://andree.is/himiko/muzyka/The_Burning_of_the_North.mp3", "z": "radio/The_Burning_of_the_North.mp3"}, {"t": "Cinder Station and the First Child", "a": "Chronicles of Himiko", "s": 209.03, "u": "https://andree.is/himiko/muzyka/Cinder_Station_and_the_First_Child.mp3", "z": "radio/Cinder_Station_and_the_First_Child.mp3"}], "opis": ["Music from the world of Himiko, around the clock. Everyone who tunes in hears the same moment.", "The music is composed in code, with the help of AI.", "Instrument samples: FluidR3 by Frank Wen, FluidR3Mono by Michael Cowgill, MuseScore_General by S. Christian Collins (MIT License).", "Solo viola samples (modified): Sonatina Symphonic Orchestra by Mattias Westlund, CC Sampling Plus 1.0 (creativecommons.org/licenses/sampling+/1.0).", "Instrument samples: VSCO 2 Community Edition by Versilian Studios (CC0).", "Solo cello samples: Karoryfer x bigcat cello, performed by Kamila Borowiak (CC0)."]};(function(){'use strict';
// strona otwarta w ramce: radio gra piętro wyżej, więc tutaj drugiego nie ma (także w oknie modelu 3D w teczce)
if(window.parent!==window){try{if(parent.HK_RADIO_OKNO)parent.HK_RADIO_OKNO(window)}catch(e){}return}
var D=window.HK_RADIO,L=D&&D.utwory;if(!L||!L.length||document.getElementById('hk-radio'))return;
var T=L.reduce(function(s,x){return s+x.s},0),A=null,I=-1,ON=false,CZEKA=false,SLYCHAC=false,ZLE=0,ZAPAS=false,ZEGAR=0;
function mem(v){try{if(v===undefined)return sessionStorage.getItem('hk-radio');sessionStorage.setItem('hk-radio',v)}catch(e){return null}}
function teraz(){var t=(Date.now()/1000)%T,i=0;while(i<L.length-1&&t>=L[i].s){t-=L[i].s;i++}return[i,t]}   // zegar: wszyscy słyszą to samo w tej samej chwili
var GLOS=1;try{var g=parseFloat(localStorage.getItem('hk-radio-glos'));if(g>=0&&g<=1)GLOS=g}catch(e){}   // głośność zapamiętana na tym urządzeniu
var B=document.createElement('div');B.id='hk-radio';B.setAttribute('role','region');B.setAttribute('aria-label',D.nazwa);
B.innerHTML='<button type="button" class="r-on" aria-pressed="false"><svg class="r-ps" viewBox="0 0 24 24" aria-hidden="true"><path class="r-pl" d="M7 4.5v15l12.5-7.5z"/><path class="r-st" d="M6 6h12v12H6z"/></svg><span class="r-n"></span><span class="r-ik" aria-hidden="true"><i></i><i></i><i></i></span></button><button type="button" class="r-v" aria-expanded="false" aria-label="Volume" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.6L12 18.6V5.4L7.6 9.5z"/><path class="r-fa" d="M15 8.8a4.6 4.6 0 0 1 0 6.4M17.6 6a8.4 8.4 0 0 1 0 12"/></svg></button><button type="button" class="r-i" aria-expanded="false" aria-label="About this radio" hidden>i</button><div class="r-o" hidden></div>';
document.body.appendChild(B);
var P=B.querySelector('.r-on'),N=B.querySelector('.r-n'),Q=B.querySelector('.r-i'),O=B.querySelector('.r-o'),V=B.querySelector('.r-v'),G=null,RAMA=null;
function rysuj(){B.classList.toggle('gra',ON&&!CZEKA&&SLYCHAC);B.classList.toggle('on',ON);B.classList.toggle('r-czeka',ON&&CZEKA);P.setAttribute('aria-pressed',ON?'true':'false');Q.hidden=!ON;V.hidden=!ON||!G;if(!ON){O.hidden=true;Q.setAttribute('aria-expanded','false');suwak(false)}
 N.textContent=!ON?D.nazwa:CZEKA?'Tap anywhere to resume':!SLYCHAC?'Tuning in…':L[I].t+' · '+L[I].a;P.setAttribute('aria-label',(ON&&!CZEKA?'Stop ':'Play ')+D.nazwa+(ON&&SLYCHAC?', now playing '+L[I].t:''))}
function suwak(t){B.classList.toggle('r-glos',t);V.setAttribute('aria-expanded',t?'true':'false')}
function cisza(){[document,RAMA&&RAMA.contentDocument].forEach(function(d){if(d)[].forEach.call(d.querySelectorAll('video,audio'),function(v){if(!v.paused&&!v.muted)v.pause()})})}
function nieGra(){clearTimeout(ZEGAR);if(!ON||CZEKA)return;if(!ZAPAS&&L[I].z){ZAPAS=true;graj()}else if(++ZLE<4)ZEGAR=setTimeout(graj,3000);else{wylacz();N.textContent='Radio is off the air'}}   // serwer milczy: kopia ze strony, a gdy i ona nie gra, radio mówi to wprost
function graj(){clearTimeout(ZEGAR);SLYCHAC=false;var k=teraz(),x=L[k[0]];ON=true;I=k[0];
 if(!A){A=new Audio();A.preload='auto';A.addEventListener('ended',function(){ZLE=0;setTimeout(graj,300)});
  A.addEventListener('error',function(){if(ON)nieGra()});
  A.addEventListener('timeupdate',function(){if(ON&&!SLYCHAC&&!A.paused&&A.currentTime>0){clearTimeout(ZEGAR);SLYCHAC=true;ZLE=0;CZEKA=false;rysuj()}})}
 A.volume=GLOS;A.src=ZAPAS&&x.z?x.z:x.u;ZEGAR=setTimeout(nieGra,ZAPAS?15000:6000);
 A.addEventListener('loadedmetadata',function(){var t=teraz();if(t[0]===I&&t[1]>2)try{A.currentTime=Math.min(t[1],A.duration-1)}catch(e){}},{once:true});
 var p=A.play();if(p&&p.catch)p.catch(function(e){if(e&&e.name==='NotAllowedError'){clearTimeout(ZEGAR);CZEKA=true;rysuj()}});rysuj()}
function wylacz(){clearTimeout(ZEGAR);ON=false;SLYCHAC=false;CZEKA=false;if(A){A.pause();A.removeAttribute('src');A.load()}rysuj()}
P.addEventListener('click',function(){if(ON&&!CZEKA){mem('0');wylacz()}else{mem('1');CZEKA=false;ZLE=0;cisza();graj()}});
V.addEventListener('click',function(){suwak(!B.classList.contains('r-glos'));O.hidden=true;Q.setAttribute('aria-expanded','false')});
Q.addEventListener('click',function(){suwak(false);O.hidden=!O.hidden;Q.setAttribute('aria-expanded',O.hidden?'false':'true')});
// film albo inny dźwięk na stronie ma pierwszeństwo: radio milknie
function film(e){if(ON&&e.target!==A&&!e.target.muted){mem('0');wylacz()}}
document.addEventListener('play',film,true);
var h=document.createElement('b');h.textContent=D.nazwa;O.appendChild(h);

(function(){var p=document.createElement('audio');try{p.volume=.5}catch(e){}if(p.volume!==.5)return;G=document.createElement('label');G.className='r-g';G.innerHTML=V.innerHTML+'<input type="range" min="0" max="100" step="1" aria-label="Volume">';var s=G.lastChild;s.value=Math.round(GLOS*100);
 s.addEventListener('input',function(){GLOS=s.value/100;if(A)A.volume=GLOS;try{localStorage.setItem('hk-radio-glos',GLOS)}catch(e){}});B.insertBefore(G,Q)})();
D.opis.forEach(function(t){var p=document.createElement('p');p.textContent=t;O.appendChild(p)});
addEventListener('scroll',function(){B.classList.toggle('r-mini',(window.scrollY||0)>200)},{passive:true});

function dotyk(e){if(ON&&CZEKA&&e.key!=='Escape'&&!B.contains(e.target)&&!(e.target.closest&&e.target.closest('video,audio'))){CZEKA=false;ZLE=0;graj()}}
['click','keydown'].forEach(function(z){document.addEventListener(z,dotyk,true)});

var W=window,H=document.documentElement,MIEJSCE=0,TYT='',PILNUJ=0,KOL=[],rAF=W.requestAnimationFrame,ZRAMKI=!!(history.state&&history.state.hkR),TU0=location.pathname+location.search;
function nasza(u){return u.origin===location.origin&&/(\/|\.html)$/.test(u.pathname)}
function wejdz(u){MIEJSCE=W.scrollY||0;TYT=document.title;RAMA=document.createElement('iframe');RAMA.id='hk-okno';RAMA.title='Page';RAMA.setAttribute('allow','autoplay; fullscreen; web-share; clipboard-write');RAMA.src=u;
 W.requestAnimationFrame=function(f){KOL.push(f);return 0};   // schowana strona (np. model 3D) nie rysuje i nie zjada baterii
 H.classList.add('hk-w-oknie');document.body.appendChild(RAMA);PILNUJ=setInterval(adres,250)}
function adres(){try{var w=RAMA.contentWindow,h=w.location.href,t=w.document.title;if(h==='about:blank')return;if(h!==location.href)history.replaceState(history.state,'',h);if(t&&t!==document.title)document.title=RAMA.title=t}catch(e){}}
function wyjdz(){clearInterval(PILNUJ);RAMA.remove();RAMA=null;H.classList.remove('hk-w-oknie');W.requestAnimationFrame=rAF;KOL.splice(0).forEach(function(f){rAF.call(W,f)});document.title=TYT;W.scrollTo(0,MIEJSCE)}
W.HK_STRONA=function(a){var u;try{u=new URL(a,document.baseURI)}catch(e){return false}   // true = strona otwarta w ramce, wołający nic już nie robi
 if(!ON||CZEKA||RAMA||!nasza(u)||u.pathname+u.search===location.pathname+location.search)return false;history.pushState({hkR:1},'',u.href);wejdz(u.href);return true};
W.HK_RADIO_OKNO=function(w){var d=w.document;d.addEventListener('play',film,true);['click','keydown'].forEach(function(z){d.addEventListener(z,dotyk,true)});
 d.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(a&&!a.target&&/^http/.test(a.protocol)&&a.origin!==location.origin)a.target='_top'},true)};   // cudza strona nie otwiera się w ramce
W.addEventListener('click',function(e){if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;var a=e.target.closest&&e.target.closest('a[href]');
 if(a&&(!a.target||a.target==='_self')&&!a.hasAttribute('download')&&W.HK_STRONA(a.href))e.preventDefault()});
W.addEventListener('popstate',function(e){var r=!!(e.state&&e.state.hkR);
 if(RAMA){if(r)e.stopImmediatePropagation();else wyjdz();return}   // cofnięcie wewnątrz ramki robi przeglądarka; cofnięcie przed ramkę odsłania stronę, z której wyszedł czytelnik
 if(r){e.stopImmediatePropagation();if(ON&&!CZEKA)wejdz(location.href);else location.reload()}
 else if(ZRAMKI&&location.pathname+location.search!==TU0&&!document.getElementById('home-view'))location.reload()},true);
W.addEventListener('hashchange',function(e){if(RAMA)e.stopImmediatePropagation()},true);
rysuj();if(mem()==='1')graj();   // grało przed odświeżeniem: gra dalej od tej samej chwili; nie grało: cisza
})();
