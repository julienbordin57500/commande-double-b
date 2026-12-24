/* Intro à l'ouverture de l'appli (2026-11-13) : le burger de l'icône se monte étage par étage dans le carré,
   ~1,4 s, une seule fois par lancement (sessionStorage), touche = passer. Pas d'intro si « réduire les animations ». */
(function(){
  try{if(sessionStorage.getItem("2b-intro"))return;sessionStorage.setItem("2b-intro","1")}catch{return}
  if(matchMedia("(prefers-reduced-motion: reduce)").matches||document.visibilityState==="hidden")return;
  const css=`#intro2b{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;background:radial-gradient(120% 80% at 50% 45%,#2d2722 0%,#13100d 70%);transition:opacity .28s ease;-webkit-tap-highlight-color:transparent}
#intro2b.out{opacity:0}
#intro2b .box{display:grid;justify-items:center;gap:18px;transition:transform .32s cubic-bezier(.3,.7,.4,1)}
#intro2b.out .box{transform:scale(1.06)}
#intro2b .ico{width:136px;height:136px;border-radius:31px;overflow:hidden;box-shadow:0 18px 44px rgba(0,0,0,.45),0 0 0 1px rgba(242,165,22,.18);animation:i2bIn .32s cubic-bezier(.2,.8,.3,1.15) both}
#intro2b svg{display:block;width:100%;height:100%}
#intro2b .l{animation:i2bDrop .42s cubic-bezier(.3,.9,.35,1.18) both}
#intro2b .glow{animation:i2bGlow .6s ease-out .95s both}
#intro2b .nom{font:700 22px/1 "Bricolage Grotesque","Avenir Next",system-ui,sans-serif;letter-spacing:.01em;color:#fff4dc;animation:i2bTxt .4s ease-out .75s both}
#intro2b .nom b{color:#ffc54d}
@keyframes i2bIn{from{opacity:0;transform:scale(.82)}}
@keyframes i2bDrop{from{transform:translateY(-470px)}}
@keyframes i2bGlow{0%{opacity:0}40%{opacity:1}100%{opacity:0}}
@keyframes i2bTxt{from{opacity:0;transform:translateY(6px)}}`;
  const d=(i)=>`style="animation-delay:${120+i*95}ms"`;
  const html=`<style>${css}</style><div class="box"><div class="ico"><svg viewBox="0 0 512 512" aria-hidden="true">
<defs><linearGradient id="i2bF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d2722"/><stop offset="1" stop-color="#13100d"/></linearGradient>
<linearGradient id="i2bP" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc54d"/><stop offset="1" stop-color="#ee9812"/></linearGradient>
<radialGradient id="i2bH" cx=".5" cy=".52" r=".5"><stop offset="0" stop-color="#f2a516" stop-opacity=".22"/><stop offset="1" stop-color="#f2a516" stop-opacity="0"/></radialGradient>
<radialGradient id="i2bG" cx=".5" cy=".55" r=".5"><stop offset="0" stop-color="#ffc54d" stop-opacity=".45"/><stop offset="1" stop-color="#ffc54d" stop-opacity="0"/></radialGradient></defs>
<rect width="512" height="512" fill="url(#i2bF)"/><rect width="512" height="512" fill="url(#i2bH)"/>
<rect class="glow" width="512" height="512" fill="url(#i2bG)"/>
<path class="l" ${d(0)} d="M120 366H392C392 394 371 412 342 412H170C141 412 120 394 120 366Z" fill="url(#i2bP)"/>
<rect class="l" ${d(1)} x="106" y="310" width="300" height="46" rx="23" fill="#7a4120"/>
<g class="l" ${d(2)}><rect x="106" y="254" width="300" height="46" rx="23" fill="#7a4120"/>
<path d="M112 298H400L384 318L364 306L338 334L314 306L272 322L248 306L214 330L190 306L156 320L136 306Z" fill="#ffd54a"/></g>
<g class="l" ${d(3)}><path d="M116 226C116 152 180 106 256 106C332 106 396 152 396 226C396 237 388 244 377 244H135C124 244 116 237 116 226Z" fill="url(#i2bP)"/></g>
</svg></div><div class="nom">Double <b>B</b></div></div>`;
  const el=document.createElement("div");el.id="intro2b";el.setAttribute("aria-hidden","true");el.innerHTML=html;
  (document.body||document.documentElement).appendChild(el);
  let fini=false;
  const fin=()=>{if(fini)return;fini=true;el.classList.add("out");setTimeout(()=>el.remove(),340)};
  el.addEventListener("pointerdown",fin);
  setTimeout(fin,1250);
})();
/* Profils Double B : Julien, Eric, Thierry, Claire.
   Choisi une fois par téléphone, gardé ensuite. Barre « Changer de profil » en haut de chaque page. */
(function(){
  const KEY="2b-profil";
  const SKIN="#f3c9a4",SKIN_D="#e2ae86",INK="#2a211b";
  const face=(brows)=>`<ellipse cx="38" cy="56" rx="5" ry="6.5" fill="${SKIN_D}"/><ellipse cx="82" cy="56" rx="5" ry="6.5" fill="${SKIN_D}"/>
    <rect x="52" y="74" width="16" height="14" rx="5" fill="${SKIN_D}"/>
    <ellipse cx="60" cy="53" rx="23" ry="26" fill="${SKIN}"/>
    <circle cx="51" cy="55" r="2.7" fill="${INK}"/><circle cx="69" cy="55" r="2.7" fill="${INK}"/>
    <circle cx="45.5" cy="62" r="3.4" fill="#f29c8f" opacity=".45"/><circle cx="74.5" cy="62" r="3.4" fill="#f29c8f" opacity=".45"/>
    <path d="M46 47.5 Q51 44.5 56 47.5 M64 47.5 Q69 44.5 74 47.5" stroke="${brows}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <path d="M51.5 66 Q60 73 68.5 66" stroke="${INK}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
  const body=(shirt)=>`<path d="M16 122 C18 98 36 87 60 87 C84 87 102 98 104 122Z" fill="${shirt}"/><path d="M50 87 L60 98 L70 87" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2.5" stroke-linejoin="round"/>`;
  const AV={
    julien:{nom:"Julien",bg:"#fde7b5",svg:()=>body("#f2a516")+face("#b8892e")+
      `<path d="M36 52 C33 30 46 21 61 21 C77 21 88 31 85 52 C83 43 78 37 70 35 C66 40 56 41 49 38 C44 41 39 46 36 52Z" fill="#e7bd55"/>
       <path d="M49 38 C55 30 68 28 78 33 C70 31 60 33 55 38Z" fill="#f6d77f"/>`},
    eric:{nom:"Eric",bg:"#dfe8f5",svg:()=>body("#2f5d9e")+face("#8f8f8f")+
      `<path d="M36 56 C31 31 45 21 60 21 C76 21 90 31 84 56 C83 47 81 41 77 38 C68 34 52 34 43 38 C39 42 37 48 36 56Z" fill="#c3c3c3"/>
       <path d="M43 38 C50 31 64 29 74 33" stroke="#e2e2e2" stroke-width="3" fill="none" stroke-linecap="round"/>
       <path d="M53 41 Q60 39.5 67 41" stroke="${SKIN_D}" stroke-width="1.3" fill="none" stroke-linecap="round"/>`},
    thierry:{nom:"Thierry",bg:"#dcefe2",svg:()=>body("#2f7d4f")+face("#6b5544")+
      `<ellipse cx="51" cy="35" rx="9" ry="4.2" fill="#fff" opacity=".55" transform="rotate(-22 51 35)"/>
       <circle cx="64" cy="31" r="1.8" fill="#fff" opacity=".5"/>`},
    claire:{nom:"Claire",bg:"#f4e3ee",svg:()=>`<path d="M33 58 C29 31 44 19 60 19 C76 19 91 31 87 58 C89 75 88 90 84 104 L36 104 C32 90 31 75 33 58Z" fill="#5b3620"/>`+body("#b0457a")+face("#4a2c1a")+
      `<path d="M36 52 C35 31 47 22 60 22 C74 22 86 31 84 52 C80 41 72 35 61 37 C55 41 45 44 36 52Z" fill="#6b4226"/>
       <path d="M52 27 C60 23 72 25 78 32" stroke="#8a5a36" stroke-width="2.4" fill="none" stroke-linecap="round"/>
       <circle cx="37.5" cy="66" r="2" fill="#f2a516"/><circle cx="82.5" cy="66" r="2" fill="#f2a516"/>
       <path d="M53 67.5 Q60 72.5 67 67.5" stroke="#c0485d" stroke-width="2.6" fill="none" stroke-linecap="round"/>`}
  };
  let uid=0;
  const avatar=(id,size)=>{const a=AV[id];const c="pc"+(++uid);return `<svg viewBox="0 0 120 120" width="${size}" height="${size}" aria-hidden="true"><defs><clipPath id="${c}"><circle cx="60" cy="60" r="60"/></clipPath></defs><circle cx="60" cy="60" r="60" fill="${a.bg}"/><g clip-path="url(#${c})">${a.svg()}</g></svg>`};
  const get=()=>{try{const v=localStorage.getItem(KEY);return AV[v]?v:null}catch{return null}};
  const set=v=>{try{localStorage.setItem(KEY,v)}catch{}};

  const css=`
  /* ===== Style commun de toutes les pages de l'équipe (refonte du 2026-11-09, sur le modèle de la page Aujourd'hui) =====
     Couleurs plus chaudes, ombres douces, en-têtes plus compacts. Injecté après le style de chaque page : il gagne. */
  :root{--bg:#f5f2ea;--surface:#fffdf8;--sunken:#f1ece1;--line:#e6dfd0;--fg:#1f1b14;--muted:#71695a;--accent-soft:#fcefd2;
    --sh2b:0 1px 0 rgba(60,40,0,.04),0 8px 22px -14px rgba(60,40,0,.25)}
  @media (prefers-color-scheme:dark){:root{--bg:#13110d;--surface:#1d1a15;--sunken:#17150f;--line:#302b22;--fg:#f4efe3;--muted:#a59d8c;--accent-soft:#3a2e12;
    --sh2b:0 1px 0 rgba(0,0,0,.3),0 10px 24px -14px rgba(0,0,0,.7)}}
  body{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}
  .pbox::before,.npan .nbx::before{content:"";display:block;flex:none;width:42px;height:5px;border-radius:3px;background:var(--line,#e6e1d5);margin:0 auto 4px}
  .npan .nbx::before{margin-top:8px;margin-bottom:-6px}
  .sk{display:block;height:14px;border-radius:7px;margin:6px 0;background:linear-gradient(90deg,var(--sunken),var(--line),var(--sunken));background-size:200% 100%;animation:sk2b 1.3s linear infinite}
  .sk.big{height:30px;width:40%;border-radius:9px}
  @keyframes sk2b{to{background-position:-200% 0}}
  @media (prefers-reduced-motion:reduce){.sk{animation:none}}
  header.top{gap:12px;align-items:center}
  header.top .logo{display:none}   /* comme sur Aujourd'hui : le titre seul, plus d'espace pour le contenu */
  header.top{margin-top:6px}
  header.top h1,header.head h1{font-size:32px;letter-spacing:-.8px;line-height:1.05}
  header.top .titles p,header.top .titles .date,header.top .ti p{font-size:14px;margin-top:4px}
  .pbar{height:58px;line-height:1.2;font-size:16px;box-sizing:border-box;display:flex;align-items:center;gap:10px;max-width:680px;margin:0 auto 10px;padding:6px 6px 6px 8px;background:var(--surface,#fff);border:1px solid var(--line,#e6e1d5);border-radius:16px}
  .pbar .who{display:flex;align-items:center;gap:10px;flex:1;min-width:0;font-weight:700;font-size:17px}
  .pbar .who small{display:block;font-size:12px;font-weight:600;color:var(--muted,#6f695d);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .pbar .who>div{min-width:0}
  .pbar button{height:44px;border-radius:12px;border:1px solid var(--line,#e6e1d5);background:var(--sunken,#f9f7f2);color:var(--fg,#1d1b17);font:inherit;font-weight:600;font-size:15px;padding:0 14px;cursor:pointer}
  .pick{position:fixed;inset:0;z-index:50;background:var(--bg,#f4f2ec);overflow:auto;display:flex;flex-direction:column;align-items:center;padding:max(28px,env(safe-area-inset-top)) 18px calc(28px + env(safe-area-inset-bottom));animation:pIn .25s ease-out}
  .biglogo{display:flex;align-items:center;gap:14px;justify-content:center}
  .biglogo img{width:84px;height:84px;border-radius:20px;box-shadow:0 6px 18px rgba(0,0,0,.18)}
  .biglogo .bl-n{font-family:"Bricolage Grotesque",system-ui,sans-serif;font-weight:700;font-size:40px;line-height:1;letter-spacing:-.5px;color:var(--fg,#1d1b17);text-align:left}
  .biglogo .bl-n b{color:#f2a516}
  .biglogo .bl-t{font-family:"Figtree",system-ui,sans-serif;font-weight:700;font-size:11px;letter-spacing:.2em;margin-top:7px;color:var(--fg,#1d1b17);text-align:left}
  .biglogo .bl-t b{color:#f2a516}
  .pick .lg{width:min(300px,78vw);height:auto;margin-top:6px}
  .pick .tag{font-family:"Figtree",system-ui,sans-serif;font-weight:700;font-size:14px;letter-spacing:.24em;color:var(--fg,#1d1b17);margin-top:8px;text-align:center}
  .pick .tag b{color:#f2a516}
  .pick h2{font-family:"Bricolage Grotesque",system-ui,sans-serif;font-size:30px;font-weight:700;margin:30px 0 6px;text-align:center}
  .pick p{margin:0 0 18px;color:var(--muted,#6f695d);font-size:16px;text-align:center}
  .pick .cards{display:grid;grid-template-columns:repeat(4,minmax(0,160px));gap:14px;width:100%;justify-content:center}
  @media (max-width:560px){.pick .cards{grid-template-columns:1fr;max-width:360px;margin:0 auto}}
  .pick .card{display:flex;flex-direction:column;align-items:center;gap:10px;padding:18px 12px;border-radius:22px;border:2px solid var(--line,#e6e1d5);background:var(--surface,#fff);font:inherit;cursor:pointer;color:var(--fg,#1d1b17);transition:transform .15s ease,border-color .15s ease}
  @media (max-width:560px){.pick .card{flex-direction:row;padding:12px 16px;gap:16px}}
  .pick .card span{font-family:"Bricolage Grotesque",system-ui,sans-serif;font-size:24px;font-weight:700}
  .pick .card.cur{border-color:#f2a516;box-shadow:0 0 0 4px rgba(242,165,22,.25)}
  .pick .card:active{transform:scale(.97)}
  .pick .cancel{margin-top:22px;height:50px;border-radius:14px;border:1px solid var(--line,#e6e1d5);background:var(--surface,#fff);font:inherit;font-weight:600;padding:0 22px;color:var(--fg,#1d1b17)}
  @keyframes pIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
  @media (prefers-reduced-motion:reduce){.pick{animation:none}}

  /* Finitions communes aux 4 onglets : boutons qui réagissent au doigt, ombres douces, fenêtres qui glissent */
  html{-webkit-tap-highlight-color:transparent}
  body{background-image:radial-gradient(900px 340px at 50% -180px,color-mix(in srgb,var(--accent,#f2a516) 13%,transparent),transparent 70%);background-repeat:no-repeat}
  button,a,input,select,textarea,label,[role=button]{touch-action:manipulation}
  button,.btn,.apps a,[role=button]{transition:scale .12s ease,background-color .2s ease,color .2s ease,box-shadow .2s ease,border-color .2s ease,opacity .2s ease}
  button:not(:disabled):active,.apps a:active,[role=button]:active{scale:.97}
  .btn:not(:disabled):active,.pnew:active,.pcard:active,.ev:active{scale:.985}
  input,select,textarea{transition:border-color .15s ease,box-shadow .15s ease}
  .btn:not(.soft):not(.del):not(.danger):not(.confirm){background-image:linear-gradient(180deg,rgba(255,255,255,.22),rgba(255,255,255,0));box-shadow:inset 0 1px 0 rgba(255,255,255,.35),0 6px 14px -8px color-mix(in srgb,var(--accent,#f2a516) 90%,#000)}
  .btn.danger{box-shadow:0 6px 14px -8px var(--danger,#c23a2b)}
  .apps a[aria-current="page"]{background-image:linear-gradient(180deg,rgba(255,255,255,.25),rgba(255,255,255,0));box-shadow:inset 0 1px 0 rgba(255,255,255,.35),0 4px 12px -6px color-mix(in srgb,var(--accent,#f2a516) 90%,#000)}
  .tabs button[aria-selected="true"],.vue button[aria-selected="true"]{box-shadow:0 4px 12px -6px rgba(0,0,0,.45)}
  .pbar,.apps,.tabs,.vue,.month,.sup,.panel,.pcard,.tblcard,.kpi,.chartbox,section.day,.ln,.pempty,.qres,.add,.cmd-sup,.mode,.cal,details.card,.pv{box-shadow:var(--sh2b)}
  .pbar svg{border-radius:50%;box-shadow:0 0 0 2px var(--surface,#fff),0 0 0 4px color-mix(in srgb,var(--accent,#f2a516) 55%,transparent)}
  .sheet:not([hidden]),.modal{animation:fIn .18s ease-out}
  .sheet:not([hidden])>.box,.sheet:not([hidden])>.sh,.modal>.box{animation:upIn .28s cubic-bezier(.2,.85,.25,1)}
  .toast:not([hidden]){animation:tIn .26s cubic-bezier(.2,.85,.25,1);box-shadow:0 10px 26px -8px rgba(0,0,0,.45)}
  /* Sonnette des notifications */
  .pbar .bell{position:relative;width:46px;height:44px;padding:0;display:grid;place-items:center;flex:none}
  .pbar .bell svg{width:26px;height:26px;border-radius:0;box-shadow:none}
  .pbar .bell .w{opacity:0}
  .pbar .bell.has{background:var(--accent-soft,#fdf1d6);border-color:color-mix(in srgb,var(--accent,#f2a516) 60%,transparent);color:var(--fg,#1d1b17)}
  .pbar .bell.has .w{opacity:1}
  .pbar .bell.has svg{animation:ring 2.4s ease-in-out 1}
  .pbar .bell .nb{position:absolute;top:-6px;right:-6px;min-width:22px;height:22px;padding:0 6px;border-radius:11px;background:#d63a2a;color:#fff;font-size:13px;font-weight:700;line-height:22px;text-align:center;box-shadow:0 0 0 2px var(--surface,#fff)}
  @keyframes ring{0%,40%,100%{transform:rotate(0)}5%{transform:rotate(-14deg)}10%{transform:rotate(12deg)}15%{transform:rotate(-9deg)}20%{transform:rotate(6deg)}25%{transform:rotate(-3deg)}}
  @media (max-width:400px){.pbar .chg .lg{display:none}}
  @media (max-width:400px){.pbar{gap:6px}.pbar .chg{padding:0 10px}.pbar .bell{width:42px}}
  /* Paramètres : notifications du téléphone */
  .rg .rgb{overflow:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;padding:0 16px 20px;display:flex;flex-direction:column;gap:10px}
  .rg h4{margin:4px 0 0;font-family:"Bricolage Grotesque",system-ui,sans-serif;font-size:19px;font-weight:700}
  .rg .rgbt{height:56px;border-radius:16px;border:0;background:var(--accent,#f2a516);color:var(--accent-ink,#2a1d00);font:inherit;font-weight:700;font-size:17px;cursor:pointer}
  .rg .rgbt.soft{background:var(--surface,#fff);color:var(--fg,#1d1b17);border:1px solid var(--line,#e6e1d5);height:50px;font-size:16px}
  .rg .rgok{padding:12px 14px;border-radius:14px;background:#e3f2e8;color:#2f7d4f;font-weight:700;font-size:16px}
  .rg .rginfo{padding:12px 14px;border-radius:14px;background:var(--accent-soft,#fdf1d6);color:var(--fg,#1d1b17);font-size:15.5px;line-height:1.45}
  .rg small.rgh{color:var(--muted,#6f695d);font-size:14px;text-align:center}
  .rg .rgl{display:flex;align-items:center;gap:12px;padding:14px;border-radius:16px;border:1px solid var(--line,#e6e1d5);background:var(--surface,#fff);cursor:pointer}
  .rg .rgt{flex:1;min-width:0}.rg .rgt b{display:block;font-size:17px;font-weight:700}.rg .rgt small{display:block;color:var(--muted,#6f695d);font-size:14px;line-height:1.35;margin-top:3px}
  .rg .rgs{position:relative;width:56px;height:32px;flex:none}
  .rg .rgs input{position:absolute;opacity:0;inset:0;width:100%;height:100%;margin:0;cursor:pointer}
  .rg .rgs i{position:absolute;inset:0;border-radius:16px;background:var(--line,#e6e1d5);transition:background .15s}
  .rg .rgs i::after{content:"";position:absolute;left:3px;top:3px;width:26px;height:26px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.25);transition:transform .15s}
  .rg .rgs input:checked+i{background:#2f8a4a}
  .rg .rgs input:checked+i::after{transform:translateX(24px)}
  .rg .rgs input:focus-visible+i{outline:3px solid var(--accent,#f2a516);outline-offset:2px}
  .rg .rgn{margin:2px 4px 0;color:var(--muted,#6f695d);font-size:14px;line-height:1.4;text-align:center}
  .npan{position:fixed;inset:0;z-index:45;background:rgba(10,8,4,.5);display:flex;align-items:flex-end;justify-content:center;animation:fIn .18s ease-out;font-family:"Figtree",system-ui,sans-serif}
  .npan .nbx{background:var(--bg,#f4f2ec);color:var(--fg,#1d1b17);width:100%;max-width:560px;max-height:88vh;border-radius:24px 24px 0 0;display:flex;flex-direction:column;animation:upIn .28s cubic-bezier(.2,.85,.25,1);padding-bottom:env(safe-area-inset-bottom,0px)}
  @media (min-width:700px){.npan{align-items:flex-start;justify-content:flex-end;padding:70px 24px}.npan .nbx{border-radius:24px;max-width:440px;max-height:80vh}}
  .npan .nh{display:flex;align-items:center;gap:10px;padding:16px 16px 10px}
  .npan .nh h3{flex:1;margin:0;font-family:"Bricolage Grotesque",system-ui,sans-serif;font-size:24px;font-weight:700}
  .npan .nx{width:46px;height:46px;border-radius:14px;border:1px solid var(--line,#e6e1d5);background:var(--surface,#fff);color:var(--fg,#1d1b17);font-size:22px;font-weight:600}
  .npan .nall{margin:0 16px 10px;height:48px;border-radius:14px;border:1px solid var(--line,#e6e1d5);background:var(--surface,#fff);color:var(--fg,#1d1b17);font:inherit;font-weight:700;font-size:16px}
  .npan .nl{overflow:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;padding:0 12px 16px;display:flex;flex-direction:column;gap:8px}
  .npan .niw{position:relative}
  .npan .nd{position:absolute;right:8px;top:50%;transform:translateY(-50%);width:40px;height:40px;border-radius:12px;border:0;background:transparent;color:var(--muted,#6f695d);font-size:18px;font-weight:700;display:grid;place-items:center;z-index:1}
  .npan .nd:active{background:color-mix(in srgb,var(--fg,#1d1b17) 8%,transparent)}
  .npan .ni{display:flex;align-items:center;gap:12px;width:100%;text-align:left;padding:12px 52px 12px 12px;min-height:68px;border-radius:16px;border:1px solid var(--line,#e6e1d5);background:var(--surface,#fff);color:var(--fg,#1d1b17);font:inherit;position:relative}
  .npan .ni .ic{flex:none;width:44px;height:44px;border-radius:13px;display:grid;place-items:center;font-size:22px;background:var(--sunken,#f9f7f2)}
  .npan .ni .tx{flex:1;min-width:0}
  .npan .ni b{display:block;font-size:16px;font-weight:600;line-height:1.25;overflow-wrap:anywhere}
  .npan .ni small{display:block;font-size:13.5px;color:var(--muted,#6f695d);margin-top:3px;line-height:1.3}
  .npan .ni.new{border-color:color-mix(in srgb,var(--accent,#f2a516) 55%,transparent);background:color-mix(in srgb,var(--accent,#f2a516) 10%,var(--surface,#fff))}
  .npan .ni .ic{position:relative}
  .npan .ni.new b{font-weight:700}
  .npan .ni.new .ic::after{content:"";position:absolute;top:-3px;right:-3px;width:12px;height:12px;border-radius:50%;background:#d63a2a;box-shadow:0 0 0 2px var(--surface,#fff)}
  .npan .ne{text-align:center;color:var(--muted,#6f695d);padding:30px 16px 40px;font-size:16px;line-height:1.45}
  .npan .ne b{display:block;font-size:44px;margin-bottom:8px}
  /* Barre d'onglets en bas (refonte 2026-11-14) : une bulle flottante, comme sur l'iPhone ; une seule pastille glisse sous l'onglet ouvert.
     Plus de rond par icône ni d'effet « pop » : rien ne clignote quand on change d'onglet. */
  body{padding-bottom:calc(96px + env(safe-area-inset-bottom,0px))!important}
  .bnav{position:fixed;left:50%;bottom:calc(10px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:15;width:min(430px,calc(100% - 20px));
    border-radius:30px;background:color-mix(in srgb,var(--surface,#fff) 80%,transparent);-webkit-backdrop-filter:blur(20px) saturate(1.7);backdrop-filter:blur(20px) saturate(1.7);
    border:1px solid color-mix(in srgb,var(--line,#e6e1d5) 75%,transparent);box-shadow:0 12px 32px -14px rgba(30,20,5,.45),0 2px 6px -2px rgba(30,20,5,.12);
    font-family:"Figtree",system-ui,sans-serif}
  .bnav .in{position:relative;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));padding:5px}
  .bnav .bul{position:absolute;top:5px;bottom:5px;left:5px;width:calc((100% - 10px) / 5);border-radius:24px;background:color-mix(in srgb,var(--fg,#1d1b17) 8%,transparent);
    transform:translateX(calc(var(--i,0) * 100%));transition:transform .34s cubic-bezier(.3,1.2,.5,1);pointer-events:none}
  .bnav .bul.sans{transition:none}
  .bnav a{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;min-height:54px;border-radius:24px;text-decoration:none;
    color:var(--muted,#6f695d);font-size:10.5px;font-weight:600;letter-spacing:-.1px;line-height:1.15;white-space:nowrap;outline:none;min-width:0;padding:0;background:none;box-shadow:none;-webkit-tap-highlight-color:transparent;
    transition:color .2s ease,transform .15s ease}
  .bnav a:focus,.bnav a:focus-visible{outline:none}.bnav a:focus-visible{box-shadow:inset 0 0 0 2px var(--accent,#f2a516)}
  .bnav a:active{transform:scale(.93)}
  .bnav .bic{display:grid;place-items:center;width:30px;height:28px;margin:0;padding:0;border:0;border-radius:0;background:none;box-shadow:none}
  .bnav .bic svg{position:static;width:24px;height:24px;transform:none;opacity:1;color:inherit}
  .bnav a[aria-current="page"]{color:var(--fg,#1d1b17)}
  @media (max-width:360px){.bnav a{font-size:9.5px;letter-spacing:-.2px}}
  .bnav .bdot{position:absolute;top:3px;left:calc(50% + 6px);min-width:17px;height:17px;padding:0 5px;border-radius:9px;background:var(--accent,#f2a516);color:var(--accent-ink,#2a1d00);font-size:10.5px;font-weight:600;line-height:17px;text-align:center;box-shadow:0 0 0 2px color-mix(in srgb,var(--surface,#fff) 90%,transparent)}
  .bnav a[aria-current="page"] .bdot{display:none}
  /* Elle s'efface en descendant et revient dès qu'on remonte ou qu'on s'arrête (2026-11-14) */
  .bnav{transition:transform .3s cubic-bezier(.3,.7,.25,1),opacity .25s ease}
  .bnav.cache{transform:translate(-50%,calc(100% + 26px));opacity:.4;pointer-events:none}
  @media (prefers-reduced-motion:reduce){.bnav{transition:opacity .2s ease}.bnav.cache{transform:translateX(-50%);opacity:0}}
  /* Changement d'onglet en douceur (transition native du navigateur, rien n'attend plus longtemps) :
     la page glisse un peu dans le sens de l'onglet touché et apparaît en fondu ; barres du haut et du bas immobiles. */
  @view-transition{navigation:none}
  .pbar{view-transition-name:pbar}
  ::view-transition-group(bnav),::view-transition-group(pbar),::view-transition-old(bnav),::view-transition-new(bnav),::view-transition-old(pbar),::view-transition-new(pbar){animation:none}
  ::view-transition-old(bnav),::view-transition-old(pbar){display:none}
  ::view-transition-new(bnav),::view-transition-new(pbar){mix-blend-mode:normal}
  /* 19/12/2026 : plus AUCUNE transition entre les pages (Julien). Elles faisaient clignoter la barre du bas en blanc et décaler la pastille. */
  /* 19/12/2026 (Julien : « trop lent ») : glissé court et léger ; l'ancienne page s'efface vite, la nouvelle glisse un peu. Aucune ombre (coûteuse sur iPhone). */
  /* 19/12/2026 (Julien : « enlève-le, ça marche très bien comme ça ») : plus aucun glissé entre les pages, la page change d'un coup */
  ::view-transition-old(root),::view-transition-new(root){animation:none!important}
  @keyframes vtOut{to{opacity:0}} @keyframes vtIn{from{opacity:0}}
  @keyframes vtOutG{to{opacity:0;transform:translateX(-24px)}} @keyframes vtInD{from{opacity:0;transform:translateX(40px)}}
  @keyframes vtOutD{to{opacity:0;transform:translateX(24px)}} @keyframes vtInG{from{opacity:0;transform:translateX(-40px)}}
  @media (prefers-reduced-motion:reduce){::view-transition-group(*),::view-transition-old(*),::view-transition-new(*){animation:none!important}}
  .toast{bottom:calc(96px + env(safe-area-inset-bottom,0px))!important}
  /* 19/12/2026 (Julien adore le verre liquide de l'iPhone) : barre du bas en verre plus vivant, pastille en lentille de verre, messages en verre */
  .bnav{background:color-mix(in srgb,var(--surface,#fff) 34%,transparent);-webkit-backdrop-filter:blur(14px) saturate(2.2);backdrop-filter:blur(14px) saturate(2.2);
    border:1px solid rgba(255,255,255,.55);box-shadow:inset 0 1px 0 rgba(255,255,255,.75),inset 0 -1px 0 rgba(255,255,255,.18),0 14px 34px -14px rgba(30,20,5,.45),0 2px 6px -2px rgba(30,20,5,.12)}
  .bnav .bul{background:rgba(255,255,255,.62);border:1px solid rgba(255,255,255,.85);box-shadow:inset 0 1px 0 #fff,0 4px 12px -6px rgba(30,20,5,.3)}
  /* La barre ne bouge jamais d'une page à l'autre : mêmes tailles partout, quoi que dise la page (Julien voyait les icônes grossir ou rétrécir) */
  .bnav a,.bnav a:active{transform:none!important;scale:none!important;font-size:10.5px!important;transition:color .15s ease!important}
  .bnav .bic{width:30px!important;height:28px!important}
  .bnav .bic svg{position:static!important;width:24px!important;height:24px!important;transform:none!important;margin:0!important}
  .bnav a:active .bic{opacity:.6}
  .toast{color:#fff!important;background:color-mix(in srgb,#1d1b17 70%,transparent)!important;-webkit-backdrop-filter:blur(20px) saturate(1.8);backdrop-filter:blur(20px) saturate(1.8);border:1px solid rgba(255,255,255,.18);box-shadow:inset 0 1px 0 rgba(255,255,255,.2),0 12px 30px -12px rgba(0,0,0,.45)}
  @media (prefers-color-scheme:dark){.bnav{background:color-mix(in srgb,var(--surface,#1d1a15) 55%,transparent);border-color:rgba(255,255,255,.14);box-shadow:inset 0 1px 0 rgba(255,255,255,.16),0 14px 34px -14px rgba(0,0,0,.6)}
    .bnav .bul{background:rgba(255,255,255,.14);border-color:rgba(255,255,255,.22);box-shadow:inset 0 1px 0 rgba(255,255,255,.25)}}
  @media (prefers-reduced-motion:reduce){.bnav .bul,.bnav a{transition:none}}
  /* Croix de fermeture : en haut à droite de chaque fenêtre, reste visible quand on fait défiler */
  .xclose{position:sticky;top:0;float:right;align-self:flex-end;flex:none;z-index:6;width:46px;height:46px;margin:-6px -6px -40px 10px;border-radius:14px;border:1.5px solid var(--line,#e6e1d5);background:var(--surface,#fff);color:var(--fg,#1d1b17);font:inherit;font-size:20px;font-weight:700;display:grid;place-items:center;box-shadow:0 2px 10px rgba(0,0,0,.1);cursor:pointer}
  .box>.xclose+h2,.box>.xclose+h3,.box>.xclose+b,.box>.xclose+div:first-of-type>h3{padding-right:52px}
  .pick .xclose{position:fixed;top:max(14px,env(safe-area-inset-top,0px));right:16px;float:none;margin:0;z-index:51}
  .xconf{position:fixed;inset:0;z-index:90;background:rgba(10,8,4,.5);display:flex;align-items:center;justify-content:center;padding:20px;font-family:"Figtree",system-ui,sans-serif}
  .xconf .b{background:var(--surface,#fff);color:var(--fg,#1d1b17);border-radius:22px;padding:20px;max-width:380px;width:100%;display:flex;flex-direction:column;gap:10px}
  .xconf b{font-size:20px;font-family:"Bricolage Grotesque",system-ui,sans-serif}
  .xconf p{margin:0 0 4px;color:var(--muted,#6f695d);font-size:16px}
  .xconf button{height:54px;border-radius:15px;border:0;font:inherit;font-weight:700;font-size:17px;cursor:pointer}
  .xconf .s{background:var(--accent,#f2a516);color:var(--accent-ink,#2a1d00)} .xconf .y{background:var(--sunken,#f9f7f2);color:#c23a2b;border:1px solid var(--line,#e6e1d5)} .xconf .n{height:44px!important;font-size:15px!important;background:transparent!important;border:0!important;color:var(--muted,#6f695d)!important} .xconf .n{background:var(--sunken,#f9f7f2);color:var(--fg,#1d1b17);border:1px solid var(--line,#e6e1d5)}
  @keyframes fIn{from{opacity:0}to{opacity:1}}
  @keyframes upIn{from{opacity:.4;transform:translateY(28px)}to{opacity:1;transform:none}}
  @keyframes tIn{from{opacity:0;transform:translate(-50%,12px)}to{opacity:1;transform:translate(-50%,0)}}
  @media (prefers-reduced-motion:reduce){.sheet,.modal,.sheet>.box,.sheet>.sh,.modal>.box,.toast{animation:none!important}button:active,.apps a:active{scale:none}}
/* ---------- 19/12/2026 (Julien : « un peu fade ») : relief, jaune du logo, titres affirmés, barre du haut en noir ---------- */
:root{--bg:#efe6d6;--surface:#fffefb;--line:#e3d7c2;--accent:#f7b32f;--accent-ink:#1c1c1c;--encre:#1c1c1c;
  --relief:0 3px 0 #ddd0b8,0 12px 26px -18px rgba(70,45,5,.45)}
@media (prefers-color-scheme:dark){:root{--bg:#111;--surface:#1c1a16;--line:#2e2a23;--relief:0 3px 0 #000,0 12px 26px -18px rgba(0,0,0,.8)}}
body{background:var(--bg)}
/* 1. relief : les cadres se détachent du fond */
.tile,.card,.apps,.tabs,.vue,.month,.sup,.panel,.pcard,.tblcard,.kpi,.chartbox,section.day,.ln,.pempty,.qres,.add,.cmd-sup,.mode,.cal,details.card,.pv,.goal{box-shadow:var(--relief)!important;border-color:var(--line)}
.tile:active,.card:active{transform:translateY(2px);box-shadow:0 1px 0 #ddd0b8!important}
/* 2. le jaune du logo, seule couleur vive */
.bnav .bul{background:var(--accent)!important;border-color:transparent!important;box-shadow:inset 0 -3px 0 #c98a12,inset 0 1px 0 rgba(255,255,255,.5)!important}
.bnav a[aria-current="page"]{color:var(--encre)!important}
.tile .big.num{color:#9a6704}
.hyg.todo .big.num{color:var(--danger)}
/* 3. titres affirmés */
h1,h2,h3{font-family:"Bricolage Grotesque",system-ui,sans-serif;color:var(--fg);letter-spacing:-.02em}
.hello h1{font-size:34px;line-height:1.05;font-weight:800}
.tile h3,.tile b,.card h2,.card h3{font-weight:700}
/* 4. barre du haut en noir, liseré jaune */
.pbar{background:var(--encre)!important;border:0!important;color:#f4eee3;box-shadow:inset 0 -3px 0 var(--accent),0 10px 24px -14px rgba(0,0,0,.5)!important;padding-bottom:9px!important}
.pbar .who{color:#fff}.pbar .who small{color:rgba(244,238,227,.6)!important}
.pbar button,.pbar .chg,.pbar .bell{background:rgba(255,255,255,.08)!important;border:1px solid rgba(255,255,255,.14)!important;color:#f4eee3!important;box-shadow:none!important}
.pbar .bell.has{background:var(--accent)!important;color:var(--encre)!important}
/* renforcé */
@media (prefers-color-scheme:light){:root{--bg:#eadfca;--line:#ddcfb6;--relief:0 4px 0 #d3c3a5,0 14px 28px -18px rgba(70,45,5,.5)}}
/* Mode nuit (19/12, corrigé) : on garde le fond sombre d'origine, relief noir discret, chiffres en jaune */
@media (prefers-color-scheme:dark){:root{--bg:#13110d;--surface:#1d1a15;--line:#302b22;--relief:0 3px 0 #000,0 12px 24px -16px rgba(0,0,0,.8)}
  .tile .big.num{color:var(--accent)}.pbar{background:#000!important}.hero{background:#000!important}
  .tile .ic,.card .ic{background:color-mix(in srgb,var(--accent) 16%,var(--surface))!important;color:var(--accent)!important}}
.hero{background:var(--encre)!important;box-shadow:inset 0 -4px 0 var(--accent),0 14px 28px -16px rgba(0,0,0,.55)!important}
.hero::after{display:none!important}
.hero .opill{background:rgba(255,255,255,.06)!important;border-color:rgba(255,255,255,.14)!important}
.tile .ic,.card .ic{background:color-mix(in srgb,var(--accent) 22%,var(--surface))!important;color:var(--encre)!important}
.hyg.todo .ic{background:var(--danger)!important;color:#fff!important}
.tile h3,.card h2{font-size:19px!important}
.tile .big.num{font-size:40px}
/* 19/12/2026 : la barre du haut ne dépasse JAMAIS de l'écran (avec l'œil, elle était trop large : toute la page s'élargissait
   et la barre du bas se décalait différemment selon la page) */
html,body{overflow-x:clip}
.pbar{max-width:min(680px,100%)!important;min-width:0;gap:6px!important;overflow:hidden}
.pbar .who{min-width:0;flex:1 1 auto;overflow:hidden}.pbar .who>div{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pbar .bell,.pbar .oeil{width:40px!important;height:40px!important;flex:none}
@media (max-width:430px){.pbar .who small{display:none!important}.pbar .chg{padding:0 8px!important}}
/* Œil : masquer le chiffre d'affaires global (Julien) */
.pbar .oeil{width:42px;height:44px;flex:none;display:grid;place-items:center;padding:0;border-radius:12px}
.pbar .oeil svg{width:24px;height:24px}.pbar .oeil .barre{opacity:0;transition:opacity .2s}.pbar .oeil.on .barre{opacity:1}
.pbar .oeil.on{background:var(--accent)!important;color:var(--encre)!important}
html.masque-ca :is(#kpis .kpi:first-child b,.goal .gbig b,.goal .gbig small,.gyr .gl b,.gly,#sRep,#rep .rl .v,.wkhero .big,#goal .row+.row,.cmpt:first-of-type .cmpl:is(:nth-child(3),:nth-child(4),:nth-child(5),:nth-child(7)) :is(.a,.b,.d)){filter:blur(9px);user-select:none;-webkit-user-select:none}
:is(#kpis .kpi b,.goal .gbig,.gyr .gl b,#goal .row){transition:filter .25s ease}
/* « Changer de profil » : tout petit, on ne s'en sert presque jamais */
.pbar .chg{height:30px!important;min-height:0!important;padding:0 10px!important;font-size:12.5px!important;font-weight:600!important;color:rgba(244,238,227,.65)!important;background:transparent!important;border-color:rgba(255,255,255,.12)!important;border-radius:9px!important}
.pbar .chg .lg{display:none!important}
`;
  const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

  function picker(canCancel){
    const cur=get();const m=document.createElement("div");m.className="pick";m.setAttribute("role","dialog");m.setAttribute("aria-label","Choisis ton profil");
    m.innerHTML=`<div class="biglogo"><img src="icone-appli.svg" alt="" width="84" height="84"><div><div class="bl-n">Double <b>B</b></div><div class="bl-t">COMMANDE <b>·</b> DEVIS <b>·</b> ANALYSE</div></div></div>
      <h2>Qui es-tu ?</h2><p>Touche ton prénom. C'est retenu sur ce téléphone.</p>
      <div class="cards">${Object.keys(AV).map(id=>`<button class="card${id===cur?" cur":""}" data-p="${id}">${avatar(id,96)}<span>${AV[id].nom}</span></button>`).join("")}</div>
      ${canCancel?`<button class="cancel" type="button">Annuler</button><button class="xclose" type="button" aria-label="Fermer">✕</button>`:""}`;
    document.body.appendChild(m);document.documentElement.style.overflow="hidden";
    m.addEventListener("click",e=>{
      const b=e.target.closest("[data-p]");
      if(b){const changed=b.dataset.p!==cur;set(b.dataset.p);document.documentElement.style.overflow="";m.remove();
        if(changed&&cur)location.reload();else{bar();tour()}return}
      if(e.target.closest(".cancel,.xclose")){document.documentElement.style.overflow="";m.remove()}
    });
  }
  function bar(){
    const id=get();if(!id)return;
    let b=document.getElementById("pbar")||document.querySelector(".pbar");
    if(!b){const wrap=document.querySelector(".wrap:not([hidden]):not(.gate)")||document.querySelector("#app");if(!wrap)return;b=document.createElement("div");b.className="pbar";wrap.prepend(b)}
    b.innerHTML=`<div class="who">${avatar(id,40)}<div>${AV[id].nom}<small>Profil sur ce téléphone</small></div></div><button type="button" class="chg">Changer<span class="lg"> de profil</span></button>${id==="julien"?`<button type="button" class="oeil" aria-label="Masquer le chiffre d'affaires"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><path class="barre" d="M4 4l16 16"/></svg></button>`:""}<button type="button" class="bell" aria-label="Notifications">${BELL}<span class="nb" hidden></span></button><button type="button" class="bell gear" aria-label="Paramètres">${GEAR}</button>`;
    b.querySelector(".chg").onclick=()=>picker(true);
    // 19/12/2026 (Julien) : l'œil masque le chiffre d'affaires global (pour montrer l'appli à des amis), sur son profil seulement
    const oe=b.querySelector(".oeil");const masque=v=>{document.documentElement.classList.toggle("masque-ca",v);if(oe){oe.classList.toggle("on",v);oe.setAttribute("aria-pressed",v);oe.setAttribute("aria-label",v?"Montrer le chiffre d'affaires":"Masquer le chiffre d'affaires")}};
    if(oe){let v=false;try{v=localStorage.getItem("2b-masque")==="1"}catch{}masque(v);oe.onclick=()=>{const n=!document.documentElement.classList.contains("masque-ca");try{localStorage.setItem("2b-masque",n?"1":"0")}catch{}masque(n)}}
    else document.documentElement.classList.remove("masque-ca");
    b.querySelector(".bell:not(.gear)").onclick=()=>Notifs.open();
    b.querySelector(".gear").onclick=()=>reglages();
    Notifs.badge();Notifs.start();Notes.start();Push.sync();
  }
  /* Visite de bienvenue : une seule fois par téléphone, ou depuis Paramètres. Le tuto animé est dans visite.js, chargé à la demande */
  function tour(revoir){
    if(!revoir)try{if(localStorage.getItem("2b-visite"))return;localStorage.setItem("2b-visite","1")}catch{return}
    const go=()=>window.Visite.ouvrir({nom:AV[get()]?AV[get()].nom:"",avatar:AV[get()]?avatar(get(),36):"",ic:IC,tabs:TABS});
    if(window.Visite){go();return}
    const x=document.createElement("script");x.src="visite.js";x.onload=go;document.head.appendChild(x);
  }
  /* ---------- Notifications internes (pas d'alerte sur le téléphone) ----------
     Un ajout dans Événements, un événement confirmé ou annulé, et un rappel la veille.
     Jamais pour ses propres actions. Lu / non lu retenu pour chaque profil. */
  const BELL=`<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8V5.5M13 5.5h6"/><path d="M5.5 22a10.5 10.5 0 0 1 21 0"/><path d="M3.5 22h25v3.2h-25z"/><path d="M11 15.5a6.5 6.5 0 0 1 3-3" opacity=".6"/><path class="w" d="M2.5 11.5l2 1.3M29.5 11.5l-2 1.3M5.5 6.8l1.6 1.8M26.5 6.8l-1.6 1.8"/></svg>`;
  const API="https://kokjumjhpasxxxrpspng.supabase.co/rest/v1/rpc/",PUB="sb_publishable_HIJXH1eJ_CP-A4G3AecDKg_NbBUD0m2";
  const code=()=>{try{return localStorage.getItem("commande2b-code")}catch{return null}};
  async function call(fn,args){const r=await fetch(API+fn,{method:"POST",headers:{"apikey":PUB,"Content-Type":"application/json"},body:JSON.stringify({p_code:code(),...args})});
    if(!r.ok)throw new Error("net");const t=await r.text();return t?JSON.parse(t):null}
  const ESC=x=>String(x??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c]));
  const NK=()=>"2b-notifs-"+get();
  /* Notification effacée : elle glisse et s'estompe, les suivantes remontent */
  function cut(block){return new Promise(res=>{
    if(!block||matchMedia("(prefers-reduced-motion: reduce)").matches){block&&block.remove();res();return}
    // le panneau est accroché en bas : on mesure d'avance de combien il raccourcit (dh) et de combien les suivantes remontent (h)
    const c="cubic-bezier(.32,.72,0,1)",liste=block.parentElement,boite=liste.parentElement,suite=[];for(let x=block.nextElementSibling;x;x=x.nextElementSibling)suite.push(x);
    const pos=()=>suite[0]?suite[0].getBoundingClientRect().top-boite.getBoundingClientRect().top:0,h0=boite.offsetHeight,s0=pos(),sc=liste.scrollTop;block.style.display="none";
    const dh=h0-boite.offsetHeight,h=s0-pos();block.style.display="";liste.scrollTop=sc;
    block.style.pointerEvents="none";block.animate([{opacity:1,transform:"none"},{opacity:0,transform:"translateX(48px)"}],{duration:200,easing:"ease-in",fill:"forwards"});
    const va=(x,d)=>x.animate([{transform:"translateY(0)"},{transform:`translateY(${d}px)`}],{duration:280,delay:90,easing:c,fill:"forwards"}),a=suite.map(x=>va(x,-h));if(dh)a.push(va(boite,dh));
    Promise.race([Promise.all(a.map(x=>x.finished.catch(()=>{}))),new Promise(r=>setTimeout(r,a.length?800:200))]).then(()=>{block.remove();a.forEach(x=>x.cancel());res()})})}
  /* ---------- Notes adressées (« Pour qui ? » dans Événements) ----------
     Une note cochée pour quelqu'un s'affiche en grand à l'ouverture de l'appli, jusqu'à « J'ai vu ».
     L'auteur voit ensuite « ✓ Vu par … » sur la note. */
  const NV_NOMS={julien:"Julien",eric:"Eric",thierry:"Thierry",claire:"Claire"};
  const Notes={busy:false,
    css(){if(document.getElementById("nvu-css"))return;const st=document.createElement("style");st.id="nvu-css";st.textContent=`
.nvu{position:fixed;inset:0;z-index:120;background:rgba(12,10,6,.62);display:flex;align-items:center;justify-content:center;padding:20px;-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px)}
.nvu .nvb{background:var(--surface,#fffdf8);color:var(--fg,#1d1a14);width:100%;max-width:420px;border-radius:26px;padding:26px 22px 20px;box-shadow:0 24px 60px rgba(0,0,0,.35);display:flex;flex-direction:column;gap:14px;text-align:center;animation:nvIn .38s cubic-bezier(.2,1.3,.4,1) both}
.nvu .pin{font-size:44px;line-height:1;margin:0 auto;animation:nvPin .9s ease .3s both}
.nvu .de{font-size:13px;font-weight:700;letter-spacing:.06em;text-transform:none;color:var(--muted,#7a7366)}
.nvu .tx{font-size:22px;font-weight:700;line-height:1.3;white-space:pre-wrap;overflow-wrap:anywhere}
.nvu .qd{font-size:15px;font-weight:600;color:var(--muted,#7a7366)}
.nvu .nb2{font-size:13px;font-weight:600;color:var(--muted,#7a7366)}
.nvu .ok{height:62px;border:0;border-radius:18px;background:#1f8a4c;color:#fff;font:inherit;font-size:19px;font-weight:700;margin-top:6px;box-shadow:0 5px 0 #146236;transition:transform .08s,box-shadow .08s}
.nvu .ok:active{transform:translateY(4px);box-shadow:0 1px 0 #146236}
.nvu .ok:disabled{opacity:.7}
@keyframes nvIn{from{opacity:0;transform:scale(.86) translateY(14px)}to{opacity:1;transform:none}}
@keyframes nvPin{0%{transform:translateY(-14px) rotate(-18deg);opacity:0}55%{transform:translateY(2px) rotate(6deg);opacity:1}100%{transform:none}}
@media (prefers-reduced-motion:reduce){.nvu .nvb,.nvu .pin{animation:none}}`;document.head.appendChild(st)},
    async check(){if(this.busy||!get()||!code()||document.querySelector(".nvu"))return;this.busy=true;
      try{const l=await call("notes_a_voir",{p_profil:get()});if(Array.isArray(l)&&l.length)this.show(l)}catch{}this.busy=false},
    show(l){this.css();let i=0;const m=document.createElement("div");m.className="nvu";m.setAttribute("role","alertdialog");m.setAttribute("aria-label","Note pour toi");
      const draw=()=>{const n=l[i];const d=n.jour?new Date(n.jour+"T00:00"):null;
        const jr=d?d.toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"}):"";
        m.innerHTML=`<div class="nvb"><div class="pin" aria-hidden="true">📌</div>
          <div class="de">Note de ${ESC(NV_NOMS[n.cree_par]||"l'équipe")} pour toi</div>
          <div class="tx">${ESC(n.client)}</div>
          ${jr?`<div class="qd">📅 ${ESC(jr.charAt(0).toUpperCase()+jr.slice(1))}${n.heure?" · "+ESC(n.heure):""}</div>`:""}
          ${l.length>1?`<div class="nb2">Note ${i+1} sur ${l.length}</div>`:""}
          <button class="ok" type="button">J'ai vu ✓</button></div>`;
        const b=m.querySelector(".ok");b.onclick=async()=>{b.disabled=true;
          try{await call("note_vue",{p_id:n.id,p_profil:get()})}catch{b.disabled=false;b.textContent="Pas de connexion, réessaie";return}
          if(navigator.vibrate)navigator.vibrate(15);i++;if(i<l.length)draw();else m.remove()};
        setTimeout(()=>b.focus({preventScroll:true}),400)};
      draw();document.body.appendChild(m)},
    start(){if(this.on)return;this.on=true;setTimeout(()=>this.check(),1800);
      setInterval(()=>{if(document.visibilityState==="visible")this.check()},60000);
      document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")this.check()})}};
  const Notifs={list:[],t:null,
    load(){try{this.list=JSON.parse(localStorage.getItem(NK())||"[]")}catch{this.list=[]}},
    save(){try{localStorage.setItem(NK(),JSON.stringify(this.list))}catch{}},
    unread(){return this.list.filter(n=>!n.lu).length},
    badge(){if(!this.list.length)this.load();const k=this.unread();
      document.querySelectorAll(".pbar .bell:not(.gear)").forEach(b=>{const nb=b.querySelector(".nb");nb.hidden=!k;nb.textContent=k>9?"9+":k;b.classList.toggle("has",k>0);
        b.setAttribute("aria-label",k?`Notifications : ${k} non lue${k>1?"s":""}`:"Notifications")});document.dispatchEvent(new CustomEvent("2b-notifs",{detail:k}))},
    async refresh(force){if(!get()||!code())return;
      try{const t=+localStorage.getItem("2b-notifs-t")||0;if(!force&&Date.now()-t<60000)return;localStorage.setItem("2b-notifs-t",String(Date.now()))}catch{}
      try{const l=await call("notifs_liste",{p_profil:get()});if(Array.isArray(l)){this.list=l;this.save();this.badge();if(document.querySelector(".npan"))this.draw()}}catch{}},
    start(){if(this.t)return;this.refresh();this.t=setInterval(()=>{if(document.visibilityState==="visible")this.refresh()},60000);
      document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")this.refresh()})},
    read(ids){const p=get();this.list.forEach(n=>{if(!ids||ids.includes(n.id))n.lu=true});this.save();this.badge();if(document.querySelector(".npan"))this.draw();
      call("notifs_lire",{p_profil:p,p_ids:ids||null}).catch(()=>{})},
    text(n){
      if(n.quoi==="temp")return {ic:"🌡️",t:`Températures du ${n.ev_type==="soir"?"soir":"matin"} pas encore relevées`,det:n.client==="vitrine"?"Vitrine salle":`Frigos et congélateurs : ${n.client} faits`};
      if(n.quoi==="nettoyage")return {ic:"🧽",t:"Nettoyage des frigos à faire cette semaine",det:n.client||""};
      if(n.quoi==="bilan")return {ic:"📊",t:"Ta semaine au Double B",det:n.client||""};
      const T={privatisation:["🏠","privatisation"],traiteur:["🚚","traiteur"],theme:["🎉","soirée à thème"],note:["📌","pense-bête"]}[n.ev_type]||["📅","événement"];
      const today=new Date();today.setHours(0,0,0,0);const d=n.jour?new Date(n.jour+"T00:00"):null;const diff=d?Math.round((d-today)/864e5):null;
      const quand=diff===0?"aujourd'hui":diff===1?"demain":d?d.toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"}):"";
      const det=[quand&&quand.charAt(0).toUpperCase()+quand.slice(1),n.heure,n.personnes?n.personnes+" pers.":""].filter(Boolean).join(" · ");
      const c=`« ${ESC(n.client||"Sans nom")} »`;let ic=T[0],t;
      if(n.quoi==="nouveau")t=n.ev_type==="note"?`Nouveau pense-bête : ${c}`:`Nouvelle ${T[1]} : ${c}`;
      else if(n.quoi==="confirme"){ic="✅";t=`Confirmé : ${T[1]} ${c}`}
      else if(n.quoi==="annule"){ic="❌";t=`Annulé : ${T[1]} ${c}`}
      else{ic="⏰";t=n.ev_type==="note"?`Pense-bête du jour : ${c}`:(diff===1?`Demain : ${T[1]} ${c}`:`Rappel : ${T[1]} ${c}`)}
      return {ic,t,det}},
    async erase(id){const w=document.querySelector(`.npan [data-w="${CSS.escape(id)}"]`);
      this.list=this.list.filter(n=>n.id!==id);this.save();this.badge();
      call("notifs_effacer",{p_profil:get(),p_id:id}).catch(()=>{});
      try{navigator.vibrate&&navigator.vibrate(15)}catch{}
      await cut(w);if(this.list.length)return;
      const b=document.querySelector(".npan .nbx"),h=b?b.offsetHeight:0;this.draw();const d=b?b.offsetHeight-h:0;
      if(d>0&&!matchMedia("(prefers-reduced-motion: reduce)").matches)b.animate([{transform:`translateY(${d}px)`},{transform:"none"}],{duration:280,easing:"cubic-bezier(.32,.72,0,1)"})},
    ago(s){const m=Math.round((Date.now()-new Date(s))/60000);if(m<1)return "à l'instant";if(m<60)return `il y a ${m} min`;const h=Math.round(m/60);if(h<24)return `il y a ${h} h`;
      const j=Math.round(h/24);return j===1?"hier":`il y a ${j} jours`},
    draw(){const m=document.querySelector(".npan");if(!m)return;const k=this.unread();
      m.querySelector(".nall").hidden=!k;
      m.querySelector(".nl").innerHTML=this.list.length?this.list.map(n=>{const x=this.text(n);const qui=n.par?(AV[n.par]?AV[n.par].nom:n.par):"Rappel automatique";
        return `<div class="niw" data-w="${ESC(n.id)}"><button type="button" class="ni${n.lu?"":" new"}" data-n="${ESC(n.id)}"><span class="ic" aria-hidden="true">${x.ic}</span><span class="tx"><b>${x.t}</b><small>${ESC(x.det)}</small><small>${ESC(qui)} · ${this.ago(n.le)}</small></span></button><button type="button" class="nd" data-del="${ESC(n.id)}" aria-label="Effacer cette notification">✕</button></div>`}).join("")
        :`<div class="ne"><b>🛎️</b>Rien de nouveau pour l'instant.<br>Quand quelqu'un ajoute un événement, tu le verras ici.</div>`},
    open(){if(document.querySelector(".npan"))return;const m=document.createElement("div");m.className="npan";m.setAttribute("role","dialog");m.setAttribute("aria-label","Notifications");
      m.innerHTML=`<div class="nbx"><div class="nh"><h3>Notifications</h3><button type="button" class="nx" aria-label="Fermer">✕</button></div><button type="button" class="nall">✓ Tout marquer comme lu</button><div class="nl"></div></div>`;
      document.body.appendChild(m);document.documentElement.style.overflow="hidden";this.draw();this.refresh(true);
      const close=()=>{m.remove();document.documentElement.style.overflow=""};
      m.addEventListener("click",e=>{if(e.target===m||e.target.closest(".nx")){close();return}
        if(e.target.closest(".nall")){this.read(null);return}
        const dl=e.target.closest("[data-del]");if(dl){this.erase(dl.dataset.del);return}
        const b=e.target.closest("[data-n]");if(!b)return;const n=this.list.find(x=>x.id===b.dataset.n);if(!n)return;
        if(!n.lu)this.read([n.id]);close();
        if(n.quoi==="bilan"){if(/chiffres\.html$/.test(location.pathname)&&window.semOpen)semOpen(new Date(n.jour+"T12:00"));else location.href="chiffres.html#semaine";return}
        if(n.quoi==="temp"||n.quoi==="nettoyage"){location.href="hygiene.html#t=temp"+(n.quoi==="nettoyage"?"&n=1":"");return}
        const h=`ev=${encodeURIComponent(n.ev||"")}&j=${encodeURIComponent(n.jour||"")}`;
        if(/evenements\.html$/.test(location.pathname))location.hash=h;else location.href="evenements.html#"+h});
      document.addEventListener("keydown",function k(e){if(e.key==="Escape"){close();document.removeEventListener("keydown",k)}})}
  };
  /* ---------- Barre d'onglets du bas ---------- */
  const IC={
    jour:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="4"/><path d="M12 4.5v1.5M4.5 13H6M18 13h1.5M6.7 7.7l1 1M17.3 7.7l-1 1"/><path d="M3 20h18"/></svg>`,
    cmd:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 10h17l-1.8 8.6a2 2 0 0 1-2 1.6H7.3a2 2 0 0 1-2-1.6z"/><path d="M8 10l3.2-6M16 10l-3.2-6"/><path d="M9.5 14v2.5M14.5 14v2.5"/></svg>`,
    menu:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4.5" y="3" width="15" height="18" rx="2.5"/><path d="M8 14.5a4 4 0 0 1 8 0zM7.5 14.5h9M12 9.5v1"/><path d="M9 17.8h6"/></svg>`,
    chif:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h16"/><rect x="5.5" y="12" width="3" height="5" rx="1"/><rect x="10.5" y="9" width="3" height="8" rx="1"/><rect x="15.5" y="6" width="3" height="11" rx="1"/><path d="M5 8.5l4.5-3.5 3 1.5 5-3.5"/></svg>`,
    ev:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M12 12.6l1.1 2.1 2.3.4-1.7 1.6.4 2.3-2.1-1.1-2.1 1.1.4-2.3-1.7-1.6 2.3-.4z" fill="currentColor" stroke-width="1"/></svg>`};
  const TABS=[["accueil.html","jour","Aujourd'hui"],["./","cmd","Commande"],["menus.html","menu","Menus"],["chiffres.html","chif","Chiffres"],["evenements.html","ev","Événements"]];
  function nav(){
    if(document.querySelector(".bnav"))return;
    const here=(location.pathname.split("/").pop()||"index.html");
    const cur=h=>h==="./"?(here==="index.html"||here===""):here===h;
    let n=0;try{const c=JSON.parse(localStorage.getItem("commande2b-cache")||"null");if(c&&c.produits)n=c.produits.filter(p=>p.acommander).length}catch{}
    try{n+=(JSON.parse(localStorage.getItem("commande2b-courses")||"[]")||[]).filter(c=>c.v&&!c.f).length}catch{}   // liste de courses validée : ce qu'il reste à prendre
    const b=document.createElement("nav");b.className="bnav";b.setAttribute("aria-label","Parties de l'appli");
    const ix=Math.max(0,TABS.findIndex(([h])=>cur(h)));
    b.innerHTML=`<div class="in"><span class="bul sans" style="--i:${ix}" aria-hidden="true"></span>${TABS.map(([h,i,l])=>`<a href="${h}"${cur(h)?' aria-current="page"':""}><span class="bic">${IC[i]}</span>${i==="cmd"&&n?`<span class="bdot">${n>99?"99+":n}</span>`:""}<span>${l}</span></a>`).join("")}</div>`;
    document.body.appendChild(b);requestAnimationFrame(()=>b.querySelector(".bul").classList.remove("sans"));
  }
  // Onglet touché : il s'allume tout de suite, sans attendre que la page suivante arrive ; on retient le sens (gauche / droite) pour la transition
  document.addEventListener("click",e=>{const a=e.target.closest(".bnav a");if(!a)return;
    if(a.getAttribute("aria-current")){e.preventDefault();window.scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});return}
    const all=[...document.querySelectorAll(".bnav a")],from=all.findIndex(x=>x.getAttribute("aria-current")),to=all.indexOf(a);
    try{sessionStorage.setItem("2b-sens",to>from?"droite":"gauche")}catch{}
    document.querySelectorAll(".bnav a[aria-current]").forEach(x=>x.removeAttribute("aria-current"));a.setAttribute("aria-current","page");
    const bu=a.closest(".in").querySelector(".bul");if(bu)bu.style.setProperty("--i",to)});   // la pastille glisse tout de suite vers l'onglet touché
  // Le sens est lu en haut de chaque page (petit script dans <head>) : la transition démarre avant le chargement de ce fichier
  addEventListener("pageshow",e=>{if(e.persisted){document.querySelectorAll(".bnav").forEach(b=>b.remove());nav()}});
  // Mises à jour : on vérifie s'il y a une nouvelle version quand on revient dans l'appli
  document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&navigator.serviceWorker)navigator.serviceWorker.getRegistration().then(r=>r&&r.update()).catch(()=>{})});
  // La barre du bas reste TOUJOURS là (elle se cachait pendant la saisie et, sur iPhone, pouvait rester cachée).
  // Après la fermeture du clavier, on recale l'écran (bug connu de l'iPhone : les éléments fixes peuvent rester décalés),
  // et on la recrée si jamais elle manquait (retour de veille, rotation, retour en arrière).
  /* Barre qui s'efface en descendant : cachée seulement pendant qu'on fait défiler vers le bas, loin du haut de la page ;
     elle revient en remontant, à l'arrêt du défilement (0,35 s), en bas de page, et toujours quand on touche un champ. Jamais coincée. */
  (function(){let last=scrollY,t=null;
    const bar=()=>document.querySelector(".bnav");
    const montre=()=>{const b=bar();if(b)b.classList.remove("cache")};
    const tape=()=>{const a=document.activeElement;return a&&a.matches&&a.matches("input,textarea,select,[contenteditable]")};
    const fenetre=()=>[...document.querySelectorAll(".modal,.sheet,.npan")].some(e=>!e.hidden&&getComputedStyle(e).display!=="none");   // une fenêtre vraiment ouverte
    addEventListener("scroll",()=>{const y=scrollY,d=y-last,b=bar();if(!b){last=y;return}
      const fin=y+innerHeight>=document.documentElement.scrollHeight-40;
      if(d>6&&y>120&&!fin&&!tape()&&!fenetre())b.classList.add("cache");
      else if(d<-4||y<=120||fin)b.classList.remove("cache");
      if(Math.abs(d)>2)last=y;
      clearTimeout(t);t=setTimeout(montre,350)},{passive:true});
    ["focusin","pageshow","resize"].forEach(ev=>addEventListener(ev,montre,{passive:true}));document.addEventListener("visibilitychange",montre);
  })();
  const ensureNav=()=>{let ok=false;try{ok=!!localStorage.getItem("commande2b-code")}catch{}if(ok&&!document.getElementById("gate")?.offsetParent&&!document.querySelector(".bnav"))nav()};
  document.addEventListener("focusout",()=>setTimeout(()=>{window.scrollTo(window.scrollX,window.scrollY);ensureNav()},80));
  ["resize","orientationchange","pageshow"].forEach(ev=>addEventListener(ev,ensureNav));
  document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")ensureNav()});
  /* ---------- Croix ✕ sur toutes les fenêtres ----------
     Ajoutée automatiquement à chaque fenêtre qui s'ouvre (événement, article, prix, relevé, devis, confirmations…).
     Elle ferme tout de suite si rien n'est en attente. On ne demande que s'il reste une saisie pas encore enregistrée :
     on compare les champs à ce qu'ils étaient avant le premier appui dans la fenêtre (ou après le dernier enregistrement,
     Profil.saved). Un prix enregistré puis la case vidée = rien en attente = pas de message. */
  const BOXES=".sheet>.box,.modal>.box";
  let xPending=false;
  new MutationObserver(()=>{if(xPending)return;xPending=true;requestAnimationFrame(()=>{xPending=false;
    document.querySelectorAll(BOXES).forEach(box=>{if(box.querySelector(":scope>.xclose"))return;const b=document.createElement("button");b.type="button";b.className="xclose";b.setAttribute("aria-label","Fermer");b.textContent="✕";box.prepend(b)})})})
    .observe(document.documentElement,{childList:true,subtree:true});
  const etat=box=>[...box.querySelectorAll("input,select,textarea,[aria-pressed],[contenteditable=true]")].filter(el=>!el.closest("[data-nodirty]")).map(el=>
    el.type==="checkbox"||el.type==="radio"?el.checked:el.hasAttribute("aria-pressed")&&!/^(INPUT|SELECT|TEXTAREA)$/.test(el.tagName)?el.getAttribute("aria-pressed"):el.isContentEditable?el.textContent:el.value).join("\u0001");
  const base=new WeakMap();
  // photo des champs au premier appui (les valeurs chargées après l'ouverture sont donc déjà là)
  const prendre=e=>{const box=e.target.closest&&e.target.closest(BOXES);if(box&&!base.has(box))base.set(box,etat(box))};
  document.addEventListener("pointerdown",prendre,true);document.addEventListener("focusin",prendre,true);
  const enAttente=box=>base.has(box)&&base.get(box)!==etat(box);
  const saved=el=>{const box=el&&(el.closest?el.closest(BOXES)||el.querySelector(BOXES):null);if(box)base.set(box,etat(box))};
  // le bouton qui enregistre : le premier bouton principal de la fenêtre (Enregistrer, Valider, Noter…)
  const btnSave=box=>[...box.querySelectorAll("button.btn,button.save,button[type=submit]")].find(b=>!b.matches(".soft,.danger,.ghost,.xclose,[data-close],[data-c],[data-n],.cancel")&&!b.disabled&&b.offsetParent&&!/^\s*(annuler|fermer|supprimer)/i.test(b.textContent));
  function xConfirm(box,ov,fn){const sv=btnSave(box);const m=document.createElement("div");m.className="xconf";m.setAttribute("role","alertdialog");
    m.innerHTML=`<div class="b"><b>Enregistrer avant de fermer ?</b><p>Tu as tapé quelque chose qui n'est pas encore enregistré.</p>${sv?`<button type="button" class="s">Enregistrer</button>`:""}<button type="button" class="y">Ne pas enregistrer</button><button type="button" class="n">Continuer à modifier</button></div>`;
    m.addEventListener("click",e=>{if(e.target===m)m.remove()});
    m.querySelector(".y").onclick=()=>{m.remove();fn()};m.querySelector(".n").onclick=()=>m.remove();
    // « Enregistrer » : on enregistre ; si la fenêtre reste ouverte (fiche article), on la laisse pour montrer le résultat
    if(sv)m.querySelector(".s").onclick=()=>{m.remove();sv.click()};
    document.body.appendChild(m)}
  document.addEventListener("click",e=>{const x=e.target.closest(".xclose");if(!x||x.closest(".pick"))return;e.preventDefault();e.stopPropagation();
    const box=x.parentElement,ov=box.closest(".sheet,.modal");if(!ov)return;
    const close=()=>{const c=[...box.querySelectorAll("button,[role=button]")].find(b=>b!==x&&(b.matches("[data-close],[data-c],[data-n],.cancel")||/^\s*(annuler|fermer)\s*$/i.test(b.textContent)));
      if(c)c.click();else ov.dispatchEvent(new MouseEvent("click",{bubbles:true}));   // comme un appui à côté de la fenêtre
      setTimeout(()=>{if(ov.isConnected){ov.remove();if(!document.querySelector(".sheet,.modal"))document.documentElement.style.overflow=""}},60)};
    if(enAttente(box))xConfirm(box,ov,close);else close()},true);


  /* ---------- Jours d'ouverture ----------
     Semaine habituelle (par défaut : fermé samedi, dimanche et lundi soir) + changements au jour près, modifiables par tous
     à tout moment. Un événement (privatisation, traiteur) ouvre son service tout seul. Mode vacances (24/12/2026) : tout est
     fermé du premier jour à la veille de la reprise, puis la semaine habituelle revient seule. Quand c'est fermé, l'appli ne rappelle
     ni les relevés d'hygiène ni les chiffres. La base décide (_ouvert) ; ici une copie gardée sur le téléphone. */
  const SEM0={"1":{midi:true,soir:false},"2":{midi:true,soir:true},"3":{midi:true,soir:true},"4":{midi:true,soir:true},"5":{midi:true,soir:true},"6":{midi:false,soir:false},"7":{midi:false,soir:false}};
  const JN=["","Lundi","Mardi","Mercredi","Jeudi","Vendredi","Samedi","Dimanche"];
  const isoJ=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
  const dowJ=j=>String(new Date(j+"T12:00:00").getDay()||7);
  const plusJ=(j,n)=>{const d=new Date(j+"T12:00:00");d.setDate(d.getDate()+n);return isoJ(d)};
  const ecartJ=(a,b)=>Math.round((new Date(b+"T12:00:00")-new Date(a+"T12:00:00"))/864e5);
  const longJ=j=>new Date(j+"T12:00:00").toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"}).replace(/ 1 /," 1er ");
  const SOLEIL=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4a9 9 0 0 1 9 8.5H3A9 9 0 0 1 12 4Z"/><path d="M12 4c-2.4 2-3.6 4.8-3.6 8.5M12 4c2.4 2 3.6 4.8 3.6 8.5M12 2.5V4M12 12.5V19a2 2 0 0 0 4 0"/></svg>`;   // parasol
  const Ouverture={d:null,longJ,ecartJ,parasol:SOLEIL,
    lire(){if(!this.d){try{this.d=JSON.parse(localStorage.getItem("2b-horaires")||"null")}catch{}}return this.d},
    garder(){try{localStorage.setItem("2b-horaires",JSON.stringify(this.d))}catch{}document.dispatchEvent(new CustomEvent("2b-horaires"))},
    async load(){try{const d=await call("horaires_etat",{});if(d&&d.jours){this.d=d;this.garder()}}catch{}return this.d},
    sem(){const d=this.lire();return (d&&d.semaine)||SEM0},
    jour(j){const d=this.lire();const x=d&&d.jours&&d.jours.find(r=>r.jour===j);if(x)return x;
      const s=this.vacances(j)?{midi:false,soir:false}:this.sem()[dowJ(j)]||{midi:true,soir:true};return {jour:j,midi:s.midi,soir:s.soir,x_midi:null,x_soir:null,ev:null}},
    ouvert(j,service){return !!this.jour(j)[service]},
    // les vacances en cours ce jour-là ; les prochaines ; le vrai jour de réouverture (si la reprise tombe un jour fermé d'habitude)
    vacances(j){const d=this.lire();return (d&&d.vacances||[]).find(v=>j>=v.debut&&j<v.reprise)||null},
    aVenir(){const d=this.lire(),a=isoJ(new Date());return (d&&d.vacances||[]).filter(v=>v.reprise>a)},
    rouvre(r){for(let i=0;i<14;i++){const j=plusJ(r,i),s=this.sem()[dowJ(j)];if(!s||s.midi||s.soir)return j}return r},
    // le dernier jour où l'on était ouvert, avant la date donnée (pour « Hier » : vendredi quand on est lundi)
    dernierOuvert(avant){const d=new Date(avant+"T12:00:00");for(let i=1;i<=40;i++){d.setDate(d.getDate()-1);const x=this.jour(isoJ(d));if(x.midi||x.soir)return isoJ(d)}return null},
    async changer(j,midi,soir){const x=this.jour(j),avant={...x};Object.assign(x,{midi,soir,x_midi:midi,x_soir:soir});
      const d=this.lire();if(d&&d.jours&&!d.jours.includes(x))d.jours.push(x);this.garder();
      try{await call("ouverture_jour",{p_jour:j,p_midi:midi,p_soir:soir,p_par:get()});await this.load()}
      catch{Object.assign(x,avant);this.garder();this.toast("Pas enregistré : vérifie la connexion")}},   // pas de réseau : on revient comme avant
    async remettre(j){try{await call("ouverture_jour",{p_jour:j,p_midi:null,p_soir:null});await this.load()}catch{this.toast("Pas enregistré : vérifie la connexion")}},
    async semaine(s){const d=this.lire()||{},avant=d.semaine;d.semaine=s;this.d=d;this.garder();
      try{await call("horaires_semaine",{p_semaine:s});await this.load()}catch{d.semaine=avant;this.garder();this.toast("Pas enregistré : vérifie la connexion")}},
    async poser(debut,reprise,id,fermerEv){try{const r=await call("vacances_poser",{p_debut:debut,p_reprise:reprise,p_id:id||null,p_fermer_ev:fermerEv??null,p_par:get()});
      if(r&&r.ok)await this.load();return r||{erreur:"reseau"}}catch{return {erreur:"reseau"}}},
    async arreter(id){try{await call("vacances_arreter",{p_id:id});await this.load();return true}catch{this.toast("Pas enregistré : vérifie la connexion");return false}},
    // petite question par-dessus (même fenêtre que « Enregistrer avant de fermer ? ») : rend la clé du bouton touché, ou null
    question(titre,texte,choix){return new Promise(ok=>{const m=document.createElement("div");m.className="xconf";m.setAttribute("role","alertdialog");
      m.innerHTML=`<div class="b"><b>${titre}</b><p>${texte}</p>${choix.map(([k,t,c])=>`<button type="button" class="${c}" data-q="${k}">${t}</button>`).join("")}<button type="button" class="n" data-q="">Retour</button></div>`;
      m.addEventListener("click",e=>{const b=e.target.closest("[data-q]");if(!b&&e.target!==m)return;m.remove();ok(b&&b.dataset.q||null)});document.body.appendChild(m)})},
    toast(t){const el=document.createElement("div");el.className="ouvt";el.textContent=t;document.body.appendChild(el);setTimeout(()=>el.remove(),2600)},
    // petites pastilles Midi / Soir : vert = ouvert, gris barré = fermé
    pills(x,attr){return ["midi","soir"].map(s=>`<button type="button" class="opill${x[s]?" on":""}" ${attr} data-s="${s}" aria-pressed="${!!x[s]}" aria-label="${s==="midi"?"Midi":"Soir"} : ${x[s]?"ouvert":"fermé"}">${s==="midi"?"☀️ Midi":"🌙 Soir"}<small>${x[s]?"ouvert":"fermé"}</small></button>`).join("")},
    // Bloc « Mode vacances » en haut de la fenêtre : V = formulaire ouvert (dates tapées), sinon le bouton ou les vacances prévues
    resume(V){const n=ecartJ(V.debut||V.reprise,V.reprise);if(!V.debut||!V.reprise||!(n>0))return {ko:"Le jour de reprise doit être après le premier jour fermé."};
      if(V.reprise<=isoJ(new Date()))return {ko:"Le jour de reprise est déjà passé."};if(n>120)return {ko:"C'est trop long : 4 mois au maximum."};
      const r=this.rouvre(V.reprise);return {ok:`Fermé du <b>${longJ(V.debut)}</b> au <b>${longJ(plusJ(V.reprise,-1))}</b>, soit ${n} jour${n>1?"s":""}. Réouverture <b>${longJ(r)}</b>.${r!==V.reprise?` Le ${longJ(V.reprise)}, c'est fermé d'habitude.`:""}`}},
    blocVac(V){
      if(V){const s=this.resume(V);return `<div class="ovac form"><div class="ovt"><i>${SOLEIL}</i><b>${V.id?"Changer les dates":"Mode vacances"}</b></div>
          <div class="ovd"><label>Premier jour fermé<input type="date" data-v="debut" value="${V.debut}"></label><label>On reprend le<input type="date" data-v="reprise" value="${V.reprise}"></label></div>
          <div class="ovc">${[1,2,3].map(n=>`<button type="button" data-sem="${n}" aria-pressed="${ecartJ(V.debut,V.reprise)===n*7}">${n} semaine${n>1?"s":""}</button>`).join("")}</div>
          <p class="ovr${s.ko?" ko":""}" aria-live="polite">${s.ko||s.ok}</p>
          <button type="button" class="ovgo" data-vac="ok"${s.ko?" disabled":""}>${V.id?"Enregistrer ces dates":"Fermer pendant ces dates"}</button>
          <button type="button" class="ovn" data-vac="non">Annuler</button></div>`}
      const a=isoJ(new Date()),L=this.aVenir();
      return L.map(v=>{const now=v.debut<=a;return `<div class="ovac on"><div class="ovt"><i>${SOLEIL}</i><b>${now?"En vacances":"Vacances prévues"}</b></div>
          <p class="ovr">Fermé du <b>${longJ(v.debut)}</b> au <b>${longJ(plusJ(v.reprise,-1))}</b>. Réouverture <b>${longJ(this.rouvre(v.reprise))}</b>.</p>
          <div class="ovb"><button type="button" data-vac="mod" data-id="${v.id}">Changer les dates</button><button type="button" data-vac="stop" data-id="${v.id}">${now?"Reprendre plus tôt":"Annuler"}</button></div></div>`}).join("")
        +`<button type="button" class="ovac ovo" data-vac="new"><i>${SOLEIL}</i><span><b>${L.length?"Prévoir d'autres vacances":"Mode vacances"}</b><small>Fermer plusieurs jours d'un coup</small></span><em aria-hidden="true">›</em></button>`},
    ouvrir(){
      let V=null,envoi=false;
      const m=document.createElement("div");m.className="ouvx";document.documentElement.style.overflow="hidden";
      const fermer=()=>{m.remove();document.documentElement.style.overflow=""};
      const draw=()=>{const auj=new Date();const L=[];
        for(let i=0;i<21;i++){const d=new Date(auj);d.setDate(d.getDate()+i);const j=isoJ(d),x=this.jour(j);
          const lab=i===0?"Aujourd'hui":i===1?"Demain":d.toLocaleDateString("fr-FR",{weekday:"short",day:"numeric",month:"short"});
          const modif=x.x_midi!=null||x.x_soir!=null,vac=this.vacances(j);
          L.push(`<div class="orow${modif?" mod":""}${d.getDay()===1&&i?" sep":""}"><span class="od"><b>${ESC(lab)}</b>${x.ev?`<small>🎉 ${ESC(x.ev)}</small>`:modif?`<small>changé pour ce jour</small>`:vac?`<small>vacances</small>`:""}</span>${this.pills(x,`data-j="${j}"`)}${modif?`<button type="button" class="orz" data-reset="${j}" aria-label="Revenir à l'habitude pour ce jour">↺</button>`:`<span class="orz0"></span>`}</div>`)}
        const S=this.sem();
        m.innerHTML=`<div class="ob" role="dialog" aria-label="Jours d'ouverture"><div class="oh"><b>Jours d'ouverture</b><button type="button" class="ox" aria-label="Fermer">✕</button></div>
          ${this.blocVac(V)}
          <p class="op">Touche <b>Midi</b> ou <b>Soir</b> pour ouvrir ou fermer. Quand c'est fermé, l'appli ne rappelle ni les relevés d'hygiène ni les chiffres.</p>
          <h4>Les 3 prochaines semaines</h4><div class="olist">${L.join("")}</div>
          <h4>Semaine habituelle</h4><p class="op">Elle s'applique à toutes les semaines, sauf aux jours changés au-dessus.</p>
          <div class="olist">${[1,2,3,4,5,6,7].map(k=>`<div class="orow"><span class="od"><b>${JN[k]}</b></span>${this.pills(S[k]||{midi:true,soir:true},`data-dow="${k}"`)}<span class="orz0"></span></div>`).join("")}</div>
          <button type="button" class="ofin">Fermer</button></div>`};
      draw();document.body.appendChild(m);
      const redraw=()=>{const y=m.querySelector(".ob").scrollTop;draw();m.querySelector(".ob").scrollTop=y};
      document.addEventListener("2b-horaires",()=>{if(m.isConnected)redraw()});
      m.addEventListener("click",async e=>{const t=e.target;
        if(t===m||t.closest(".ox,.ofin")){fermer();return}
        const sm=t.closest("[data-sem]");if(sm){V.reprise=plusJ(V.debut||isoJ(new Date()),7*sm.dataset.sem);V.debut=V.debut||isoJ(new Date());redraw();return}
        const vb=t.closest("[data-vac]");if(vb){const k=vb.dataset.vac,v=this.aVenir().find(x=>String(x.id)===vb.dataset.id);
          if(k==="new"){const a=isoJ(new Date()),L=this.aVenir(),d=L.length?L.map(x=>x.reprise).sort().pop():a;V={id:null,debut:d,reprise:plusJ(d,7)};redraw()}
          else if(k==="mod"&&v){V={id:v.id,debut:v.debut,reprise:v.reprise};redraw()}
          else if(k==="non"){V=null;redraw()}
          else if(k==="stop"&&v){const now=v.debut<=isoJ(new Date());
            const r=await this.question(now?"Reprendre dès aujourd'hui ?":"Annuler ces vacances ?",now?"Les horaires habituels reviennent tout de suite. Pour un autre jour, touche plutôt « Changer les dates ».":"Tous ces jours reprennent les horaires habituels.",[["oui",now?"Oui, on reprend aujourd'hui":"Oui, annuler ces vacances","s"]]);
            if(r&&await this.arreter(v.id)){redraw();this.toast(now?"C'est noté, on reprend aujourd'hui":"Vacances annulées")}}
          else if(k==="ok"&&!envoi){envoi=true;vb.disabled=true;vb.textContent="Un instant…";
            let r=await this.poser(V.debut,V.reprise,V.id);
            if(r.evenements){const q=await this.question("Il y a des réservations ces jours-là",r.evenements.map(e=>`${ESC({privatisation:"Privatisation",traiteur:"Traiteur",theme:"Soirée à thème"}[e.type]||"Événement")}${e.client?` ${ESC(e.client)}`:""}, ${longJ(e.jour)}`).join("<br>"),[["garder","Garder ces services ouverts","s"],["fermer","Fermer aussi ces jours","y"]]);
              r=q?await this.poser(V.debut,V.reprise,V.id,q==="fermer"):null}
            envoi=false;
            if(r&&r.ok){const f=plusJ(V.reprise,-1);V=null;this.toast(`C'est noté, fermé jusqu'au ${longJ(f)}`)}
            else if(r)this.toast({chevauche:"Ces dates touchent d'autres vacances : change plutôt leurs dates",dates:"Vérifie les dates",introuvable:"Ces vacances n'existent plus"}[r.erreur]||"Pas enregistré : vérifie la connexion");
            redraw()}
          return}
        const r=t.closest("[data-reset]");if(r){await this.remettre(r.dataset.reset);redraw();return}
        const p=t.closest(".opill");if(!p)return;const s=p.dataset.s;
        if(p.dataset.j){const x=this.jour(p.dataset.j);const v={midi:x.midi,soir:x.soir};v[s]=!v[s];this.changer(p.dataset.j,v.midi,v.soir);redraw()}
        else if(p.dataset.dow){const S=JSON.parse(JSON.stringify(this.sem()));S[p.dataset.dow][s]=!S[p.dataset.dow][s];this.semaine(S);redraw()}});
      // dates tapées : on ne redessine que la phrase, sinon le calendrier du téléphone se refermerait
      m.addEventListener("input",e=>{const i=e.target.closest("[data-v]");if(!i||!V)return;const n=ecartJ(V.debut||V.reprise,V.reprise);V[i.dataset.v]=i.value;
        if(i.dataset.v==="debut"&&i.value&&n>0&&V.reprise<=i.value){V.reprise=plusJ(i.value,n);m.querySelector('[data-v="reprise"]').value=V.reprise}
        const s=this.resume(V),r=m.querySelector(".ovac.form .ovr");r.innerHTML=s.ko||s.ok;r.classList.toggle("ko",!!s.ko);m.querySelector(".ovgo").disabled=!!s.ko;
        m.querySelectorAll("[data-sem]").forEach(b=>b.setAttribute("aria-pressed",!!(V.debut&&V.reprise)&&ecartJ(V.debut,V.reprise)===7*b.dataset.sem))});
    }};
  const ostyle=document.createElement("style");ostyle.textContent=`
  .opill{flex:none;width:84px;height:48px;border-radius:13px;border:1.5px solid var(--line,#e6e1d5);background:var(--sunken,#f9f7f2);color:var(--muted,#6f695d);font:inherit;font-weight:700;font-size:14px;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.1;cursor:pointer;transition:background .15s,border-color .15s}
  .opill small{font-size:11.5px;font-weight:600;opacity:.85}
  .opill:not(.on) small{text-decoration:line-through}
  .opill.on{background:color-mix(in srgb,#2f8a4a 14%,var(--surface,#fff));border-color:#2f8a4a;color:#1f6a37}
  @media (prefers-color-scheme:dark){.opill.on{color:#8fd4a3}}
  .ouvx{position:fixed;inset:0;z-index:80;background:rgba(10,8,4,.5);display:flex;align-items:flex-end;justify-content:center;font-family:"Figtree",system-ui,sans-serif}
  .ob{background:var(--surface,#fff);color:var(--fg,#1d1b17);width:100%;max-width:560px;max-height:92vh;overflow:auto;border-radius:24px 24px 0 0;padding:16px 16px calc(18px + env(safe-area-inset-bottom,0px));display:flex;flex-direction:column;gap:8px}
  .ob>*{flex:none}
  .oh{display:flex;align-items:center;justify-content:space-between;gap:10px}
  .oh b{font-family:"Bricolage Grotesque",system-ui,sans-serif;font-size:21px}
  .ox{width:46px;height:46px;border-radius:14px;border:1.5px solid var(--line,#e6e1d5);background:var(--surface,#fff);color:var(--fg,#1d1b17);font:inherit;font-size:20px;font-weight:700}
  .op{margin:0;color:var(--muted,#6f695d);font-size:14.5px}
  .ob h4{margin:10px 0 0;font-size:12.5px;text-transform:none;letter-spacing:.06em;color:var(--muted,#6f695d)}
  .olist{border:1px solid var(--line,#e6e1d5);border-radius:16px;overflow:hidden}
  .orow{display:flex;align-items:center;gap:6px;padding:8px 8px 8px 12px;border-top:1px solid var(--line,#e6e1d5)}
  .orow:first-child{border-top:0} .orow.sep{border-top:2px solid var(--line,#e6e1d5)}
  .orow.mod{background:color-mix(in srgb,var(--accent,#f2a516) 8%,var(--surface,#fff))}
  .od{flex:1;min-width:0}.od b{display:block;font-size:15px;text-transform:capitalize}.od small{display:block;font-size:12.5px;color:var(--muted,#6f695d);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .orz,.orz0{flex:none;width:34px;height:34px}
  .orz{border-radius:10px;border:1px solid var(--line,#e6e1d5);background:var(--surface,#fff);color:var(--muted,#6f695d);font:inherit;font-size:17px;font-weight:700}
  .ofin{height:52px;border-radius:15px;border:1px solid var(--line,#e6e1d5);background:var(--sunken,#f9f7f2);color:var(--fg,#1d1b17);font:inherit;font-weight:700;font-size:16px;margin-top:6px}
  /* Mode vacances */
  .ovac{border:1px solid var(--line,#e6e1d5);border-radius:18px;background:var(--surface,#fff);padding:14px;display:flex;flex-direction:column;gap:12px;color:var(--fg,#1d1b17);font:inherit;text-align:left}
  .ovac.on,.ovac.form{background:var(--accent-soft,#fdf1d6);border-color:color-mix(in srgb,var(--accent,#f2a516) 55%,transparent)}
  .ovac i{flex:none;width:40px;height:40px;border-radius:12px;background:var(--accent,#f2a516);color:var(--accent-ink,#2a1d00);display:grid;place-items:center}
  .ovac i svg{width:22px;height:22px}
  .ovt{display:flex;align-items:center;gap:12px}
  .ovt b,.ovo b{font-family:"Bricolage Grotesque",system-ui,sans-serif;font-size:18px;font-weight:700}
  .ovo{flex-direction:row;align-items:center;cursor:pointer;width:100%}
  .ovo span{flex:1;min-width:0}.ovo b,.ovo small{display:block}.ovo small{color:var(--muted,#6f695d);font-size:14px}.ovo em{font-style:normal;font-size:22px;color:var(--muted,#6f695d)}
  .ovd{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px}
  .ovd label{display:flex;flex-direction:column;gap:4px;font-size:14px;font-weight:600;color:var(--muted,#6f695d)}
  .ovd input{width:100%;min-width:0;height:50px;box-sizing:border-box;border-radius:13px;border:1.5px solid var(--line,#e6e1d5);background:var(--surface,#fff);color:var(--fg,#1d1b17);font:inherit;font-size:16px;font-weight:600;padding:0 8px;-webkit-appearance:none;appearance:none}
  .ovc{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
  .ovc button,.ovb button{height:44px;border-radius:13px;border:1.5px solid var(--line,#e6e1d5);background:var(--surface,#fff);color:var(--fg,#1d1b17);font:inherit;font-weight:700;font-size:14px;cursor:pointer}
  .ovc button[aria-pressed="true"]{border-color:var(--fg,#1d1b17);background:var(--fg,#1d1b17);color:var(--bg,#fff)}
  .ovb{display:grid;grid-template-columns:1fr 1fr;gap:8px}
  .ovr{margin:0;font-size:16px;line-height:1.4}.ovr.ko{color:#c23a2b;font-weight:600}
  @media (prefers-color-scheme:dark){.ovr.ko{color:#ff9a8c}}
  .ovgo{height:54px;border-radius:15px;border:0;background:var(--accent,#f2a516);color:var(--accent-ink,#2a1d00);font:inherit;font-weight:700;font-size:17px;cursor:pointer}
  .ovgo:disabled{opacity:.45}
  .ovn{height:44px;border:0;background:transparent;color:var(--muted,#6f695d);font:inherit;font-weight:700;font-size:15px;cursor:pointer;margin:-6px 0 -4px}
  .ouvt{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(96px + env(safe-area-inset-bottom,0px));z-index:95;background:var(--fg,#1d1b17);color:var(--bg,#fff);padding:11px 16px;border-radius:12px;font-weight:600;width:max-content;max-width:calc(100vw - 32px);box-sizing:border-box;text-align:center}
  @media (max-width:360px){.opill{width:74px}}`;
  document.head.appendChild(ostyle);

  /* ---------- Fermeture en douceur, partout ----------
     Quand une page retire une fenêtre (m.remove()), une copie inerte prend sa place le temps de redescendre. La vraie fenêtre disparaît
     tout de suite : rien ne change pour le code des pages. La copie vit dans un « shadow root » (avec les mêmes styles) : aucun
     querySelector de la page ne la voit, donc ni doublon d'identifiant, ni page figée trop longtemps. */
  const FEN=".sheet,.modal,.npan,.pick,.xconf,.ouvx,.nvu,.tour",DOUX="cubic-bezier(.4,0,.2,1)",retire=Element.prototype.remove;
  const calme=matchMedia("(prefers-reduced-motion: reduce)"),styles=new WeakMap();let tiree=null;
  const feuilles=()=>[...document.querySelectorAll("style")].map(x=>{let f=styles.get(x);if(!f){f=new CSSStyleSheet();f.replaceSync(x.textContent);styles.set(x,f)}return f});
  function doux(m){
    if(calme.matches||document.hidden||m.hidden||!m.isConnected||!m.animate||!("adoptedStyleSheets" in Document.prototype))return;
    const cs=getComputedStyle(m),box=m.querySelector(":scope>.box,:scope>.sh,:scope>.pbox,:scope>.nbx,:scope>.ob,:scope>.b,:scope>.nvb"),r=(box||m).getBoundingClientRect();
    if(cs.display==="none"||!r.width)return;
    const c=m.cloneNode(true),A=[m,...m.querySelectorAll("*")],B=[c,...c.querySelectorAll("*")],defile=[];
    A.forEach((x,i)=>{if(x.scrollTop||x.scrollLeft)defile.push([B[i],x.scrollTop,x.scrollLeft]);   // ce qui était tapé, coché ou défilé reste tel quel
      if(/^(INPUT|TEXTAREA|SELECT)$/.test(x.tagName)&&x.type!=="file"){B[i].value=x.value;if("checked" in x)B[i].checked=x.checked}
      else if(x.tagName==="CANVAS")try{B[i].getContext("2d").drawImage(x,0,0)}catch{}
      else if(x.tagName==="IFRAME"){B[i].removeAttribute("srcdoc");B[i].removeAttribute("src")}});
    const hote=document.createElement("div"),ombre=hote.attachShadow({mode:"open"}),h=document.documentElement.cloneNode(false),b=document.body.cloneNode(false);
    hote.className="part-doux";hote.inert=true;hote.setAttribute("aria-hidden","true");
    h.style.cssText=b.style.cssText="display:contents!important";b.append(c);h.append(b);ombre.append(h);
    try{const fixe=new CSSStyleSheet();fixe.replaceSync("*,*::before,*::after{animation:none!important;transition:none!important}");ombre.adoptedStyleSheets=[...feuilles(),fixe]}catch{return}
    c.style.pointerEvents="none";document.body.append(hote);defile.forEach(([x,t,l])=>{x.scrollTop=t;x.scrollLeft=l});
    const cb=box?B[A.indexOf(box)]:c,plein=!box||(r.height>=innerHeight-2&&r.width>=innerWidth-2)||box.classList.contains("sh"),bas=!plein&&r.bottom>=innerHeight-3,o={duration:420,easing:DOUX,fill:"forwards"};
    let fin;
    if(plein)fin=c.animate([{transform:"none",opacity:1},{transform:"translateY(40px)",opacity:0}],{...o,duration:300});
    else{
      if(tiree&&m.contains(tiree))cb.style.visibility="hidden";   // déjà descendue avec le doigt : seul le voile s'efface
      else if(bas)cb.animate([{transform:"none"},{transform:`translateY(${Math.ceil(innerHeight-r.top)+30}px)`}],o);
      else cb.animate([{transform:"none",opacity:1},{transform:"translateY(10px) scale(.96)",opacity:0}],{...o,duration:280});
      fin=c.animate([{backgroundColor:cs.backgroundColor},{backgroundColor:"rgba(10,8,4,0)"}],{...o,easing:"ease-out"})}
    const ote=()=>retire.call(hote);fin.onfinish=ote;setTimeout(ote,900);
  }
  Element.prototype.remove=function(){if(this.matches(FEN))try{doux(this)}catch{}retire.call(this)};
  (window.requestIdleCallback||(f=>setTimeout(f,600)))(()=>{try{feuilles()}catch{}});   // styles prêts d'avance : la première fermeture est aussi fluide

  /* ---------- Fenêtre ouverte = arrière-plan figé ----------
     Sur iPhone, « overflow:hidden » ne suffit pas : arrivé en haut ou en bas d'une fiche (ou en touchant une zone qui ne défile
     pas), le doigt faisait défiler la page derrière. Tant qu'une fenêtre est ouverte, on fige la page à sa place
     (position fixe) et on la remet exactement où elle était à la fermeture. Seul le contenu de la fenêtre défile. */
  const OVERLAYS=".sheet:not([hidden]),.modal:not([hidden]),.pick,.npan,.xconf,.ouvx,.tour";
  let figeY=null;
  function figer(){
    const ouvert=!!document.querySelector(OVERLAYS),b=document.body;
    if(ouvert&&figeY===null){figeY=window.scrollY;
      Object.assign(b.style,{position:"fixed",top:-figeY+"px",left:"0",right:"0",width:"100%"})}
    else if(!ouvert&&figeY!==null){const y=figeY;figeY=null;
      Object.assign(b.style,{position:"",top:"",left:"",right:"",width:""});window.scrollTo(0,y)}
  }
  new MutationObserver(figer).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:["hidden"]});
  const fstyle=document.createElement("style");
  fstyle.textContent=`.sheet,.modal,.pick,.npan,.xconf,.ouvx{overscroll-behavior:contain}
  .sheet>.box,.modal>.box,.ob,.npan .nl{overscroll-behavior:contain;-webkit-overflow-scrolling:touch}`;
  document.head.appendChild(fstyle);

  function ensure(){nav();if(!get())picker(false);else{bar();tour()}}
  /* ---------- Notifications du téléphone (même appli fermée) ----------
     Rappel des relevés d'hygiène (14 h / 21 h si pas faits, jamais quand c'est fermé) et rappel d'événement la veille à 10 h.
     Envoyées par le serveur (Supabase, toutes les 5 min), une seule fois par contrôle ou événement.
     Sur iPhone : seulement avec l'appli posée sur l'écran d'accueil. */
  const GEAR=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>`;
  const b64u=s=>{const p="=".repeat((4-s.length%4)%4);const r=atob((s+p).replace(/-/g,"+").replace(/_/g,"/"));return Uint8Array.from(r,c=>c.charCodeAt(0))};
  const Push={
    PUB:"BPZ56UYav4HDeqBDTsh1PD31OfV9qnB80yDXn1kQaMj0Nt06VCv8ZApQ6DcSjKpSGzg4Leen3YF8vpRRYQ_PrIY",
    FN:"https://kokjumjhpasxxxrpspng.supabase.co/functions/v1/rappels",
    prefs(){const d={hygiene:true,evenements:true,bilan:true};try{return {...d,...JSON.parse(localStorage.getItem("2b-push")||"{}")}}catch{return d}},
    setPrefs(p){try{localStorage.setItem("2b-push",JSON.stringify(p))}catch{}},
    ios:/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1),
    standalone:()=>matchMedia("(display-mode: standalone)").matches||navigator.standalone===true,
    ok:()=>"serviceWorker" in navigator&&"PushManager" in window&&"Notification" in window,
    async sub(){if(!this.ok())return null;const r=await navigator.serviceWorker.getRegistration();return r?await r.pushManager.getSubscription():null},
    async etat(){
      if(!this.ok())return this.ios&&!this.standalone()?"installer":"impossible";
      if(Notification.permission==="denied")return "bloque";
      const s=await this.sub().catch(()=>null);return s&&Notification.permission==="granted"?"actif":"inactif"},
    async envoyer(s){const p=this.prefs();await call("push_abonner",{p_abo:s.toJSON(),p_profil:get(),p_hygiene:p.hygiene,p_evenements:p.evenements,p_bilan:p.bilan})},
    async activer(){
      const perm=await Notification.requestPermission();if(perm!=="granted")return false;
      const r=await navigator.serviceWorker.ready;let s=await r.pushManager.getSubscription();
      if(!s)s=await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64u(this.PUB)});
      await this.envoyer(s);try{localStorage.setItem("2b-push-t",String(Date.now()))}catch{}return true},
    async essai(){const s=await this.sub();if(!s)return false;
      const r=await fetch(this.FN,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({code:code(),essai:s.endpoint})});
      const d=await r.json().catch(()=>({}));return !!d.ok},
    // Une fois par jour : le serveur garde la bonne adresse du téléphone (elle peut changer)
    async sync(){try{if(!this.ok()||Notification.permission!=="granted")return;const t=+localStorage.getItem("2b-push-t")||0;if(Date.now()-t<864e5)return;
      const s=await this.sub();if(!s)return;await this.envoyer(s);localStorage.setItem("2b-push-t",String(Date.now()))}catch{}}
  };
  const ETAT={
    actif:`<div class="rgok">✓ Activées sur ce téléphone</div><button class="rgbt soft" type="button" data-essai>Envoyer une notification d'essai</button>`,
    inactif:`<button class="rgbt" type="button" data-on>🔔 Activer les notifications</button><small class="rgh">Le téléphone va demander : réponds « Autoriser ».</small>`,
    installer:`<div class="rginfo"><b>Sur iPhone, une étape avant :</b> pose l'appli sur l'écran d'accueil. Dans Safari, touche <b>Partager</b> (le carré avec la flèche ⬆️), puis <b>« Sur l'écran d'accueil »</b>. Ouvre ensuite l'appli depuis son icône et reviens ici.</div>`,
    bloque:`<div class="rginfo">Les notifications sont bloquées pour l'appli. Pour les remettre : <b>Réglages</b> du téléphone → <b>Notifications</b> → <b>Double B</b> → Autoriser.</div>`,
    impossible:`<div class="rginfo">Ce téléphone (ou ce navigateur) ne permet pas les notifications.</div>`};
  async function reglages(){
    const m=document.createElement("div");m.className="npan rg";
    const p=Push.prefs();
    const row=(k,t,d)=>`<label class="rgl"><span class="rgt"><b>${t}</b><small>${d}</small></span><span class="rgs"><input type="checkbox" data-k="${k}"${p[k]?" checked":""} aria-label="${t}"><i></i></span></label>`;
    m.innerHTML=`<div class="nbx" role="dialog" aria-label="Paramètres"><div class="nh"><h3>Paramètres</h3><button class="nx" type="button" data-x aria-label="Fermer">✕</button></div>
      <div class="rgb"><h4>🔔 Notifications sur ce téléphone</h4><div id="rgEtat" style="display:flex;flex-direction:column;gap:8px"></div>
      ${row("hygiene","🌡️ Relevés d'hygiène","À 14 h et à 21 h, seulement si les températures ne sont pas notées. Et quand un produit en cellule approche des 2 heures.")}
      ${row("evenements","📅 Événements","La veille à 10 h : privatisation ou traiteur prévu le lendemain.")}
      ${row("bilan","📊 Bilan de la semaine","Le lundi à 8 h : le chiffre, les clients et la meilleure journée de la semaine passée.")}
      <p class="rgn" id="rgMsg">Une seule notification par contrôle ou par événement. Rien pour les commandes.</p>
      <button class="rgbt soft" type="button" data-visite>Revoir la visite de bienvenue</button></div></div>`;
    document.body.appendChild(m);
    const msg=t=>{const el=m.querySelector("#rgMsg");el.textContent=t};
    const etat=async()=>{m.querySelector("#rgEtat").innerHTML=ETAT[await Push.etat()]};etat();
    m.addEventListener("click",async e=>{
      if(e.target===m||e.target.closest("[data-x]")){m.remove();return}
      if(e.target.closest("[data-visite]")){m.remove();tour(true);return}
      const on=e.target.closest("[data-on]");
      if(on){on.disabled=true;on.textContent="Un instant…";
        try{const ok=await Push.activer();await etat();msg(ok?"C'est activé ✓ Touche « Envoyer une notification d'essai » pour vérifier.":"Pas autorisé : rien ne sera envoyé sur ce téléphone.")}
        catch{on.disabled=false;on.textContent="🔔 Activer les notifications";msg("Pas de réseau : réessaie dans un instant.")}return}
      const es=e.target.closest("[data-essai]");
      if(es){es.disabled=true;es.textContent="Envoi…";
        try{const ok=await Push.essai();msg(ok?"Envoyée ✓ Elle arrive dans quelques secondes.":"L'essai n'est pas parti : touche « Activer » à nouveau.");if(!ok){await Push.sub().then(s=>s&&s.unsubscribe()).catch(()=>{});await etat()}}
        catch{msg("Pas de réseau : réessaie dans un instant.")}
        if(es.isConnected){es.disabled=false;es.textContent="Envoyer une notification d'essai"}return}
    });
    m.addEventListener("change",async e=>{const k=e.target.dataset.k;if(!k)return;
      const q=Push.prefs();q[k]=e.target.checked;Push.setPrefs(q);
      try{const s=await Push.sub();if(s&&Notification.permission==="granted")await Push.envoyer(s);msg(e.target.checked?"Activé ✓":"Coupé : plus de notification de ce type.")}
      catch{msg("Pas de réseau : le choix sera envoyé plus tard.");try{localStorage.removeItem("2b-push-t")}catch{}}});
  }
  /* Onglets du bas : le navigateur prépare la page dès que le doigt se pose (là où il sait le faire), l'arrivée est immédiate */
  try{if(HTMLScriptElement.supports&&HTMLScriptElement.supports("speculationrules")){const sp=document.createElement("script");sp.type="speculationrules";
    sp.textContent=JSON.stringify({prerender:[{where:{selector_matches:".bnav a"},eagerness:"moderate"}]});document.head.appendChild(sp)}}catch{}
  /* Fenêtres du bas : on les ferme en les tirant vers le bas depuis leur haut (comme sur le téléphone).
     Relâché assez bas, ou d'un geste vif : même effet qu'un appui à côté de la fenêtre (les garde-fous « Quitter sans enregistrer ? » restent). */
  let dg=null;
  document.addEventListener("touchstart",e=>{if(e.touches.length!==1)return;const box=e.target.closest(".pbox,.npan .nbx");if(!box)return;
    const t=e.touches[0];if(t.clientY-box.getBoundingClientRect().top>60)return;dg={box,y:t.clientY,dy:0,t:Date.now()}},{passive:true});
  document.addEventListener("touchmove",e=>{if(!dg)return;dg.dy=Math.max(0,e.touches[0].clientY-dg.y);if(dg.dy>6){dg.box.style.transition="none";dg.box.style.transform=`translateY(${dg.dy}px)`}},{passive:true});
  const dgEnd=()=>{if(!dg)return;const {box,dy,t}=dg;dg=null;if(dy<=6)return;
    if(dy>120||(dy>45&&Date.now()-t<260)){box.style.transition="transform .18s ease-in";box.style.transform="translateY(105%)";
      setTimeout(()=>{const back=box.parentElement;box.style.transition="";box.style.transform="";if(back){tiree=box;back.dispatchEvent(new MouseEvent("click",{bubbles:true}));tiree=null}},175)}
    else{box.style.transition="transform .22s cubic-bezier(.2,.85,.25,1)";box.style.transform="";setTimeout(()=>{box.style.transition=""},240)}};
  document.addEventListener("touchend",dgEnd,{passive:true});document.addEventListener("touchcancel",dgEnd,{passive:true});
  /* Un chiffre qui monte en douceur jusqu'à sa valeur (premier affichage seulement) */
  window.countUp=(el,to,fmt,ms=750)=>{if(!el||!isFinite(to))return;
    if(matchMedia("(prefers-reduced-motion: reduce)").matches){el.textContent=fmt(to);return}
    const t0=performance.now();const step=t=>{const k=Math.min(1,(t-t0)/ms);el.textContent=fmt(to*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(step)};el.textContent=fmt(0);requestAnimationFrame(step)};
  window.Profil={doux,reglages,push:Push,ouverture:Ouverture,saved,get,ensure,avatar,notifs:Notifs,noms:Object.fromEntries(Object.entries(AV).map(([k,v])=>[k,v.nom]))};
  let hasCode=false;try{hasCode=!!localStorage.getItem("commande2b-code")}catch{}
  if(hasCode)nav();
  if(hasCode&&!document.getElementById("gate"))ensure();   // l'écran Commande l'appelle lui-même après le code
  else if(get())bar();                                      // barre remplie tout de suite : rien ne bouge à l'affichage
})();

/* ===== Un peu de vie (2026-11-14) : confettis pour les belles nouvelles, chiffre sur l'icône ===== */
(function(){
  /* Message des fêtes (les couleurs par onglet ont été retirées le 2026-11-14 : jugées « cheap ») */
  const st=document.createElement("style");
  st.textContent=`
  .fete-msg{position:fixed;left:50%;top:calc(14px + env(safe-area-inset-top,0px));transform:translate(-50%,-20px);opacity:0;z-index:2147482500;
    background:var(--fg,#1f1b14);color:var(--bg,#f5f2ea);font:700 16px/1.25 "Figtree",system-ui,sans-serif;padding:12px 18px;border-radius:16px;
    box-shadow:0 14px 30px -10px rgba(0,0,0,.45);text-align:center;max-width:calc(100% - 32px);transition:opacity .3s ease,transform .35s cubic-bezier(.2,1.3,.4,1);pointer-events:none}
  .fete-msg.on{opacity:1;transform:translate(-50%,0)}`;
  document.head.appendChild(st);

  /* 2. Confettis : Fete.go("message") ; Fete.once(clé, "message") une seule fois par téléphone (seulement quand l'objectif du mois est dépassé : décidé le 2026-11-14) */
  const COL=["#f2a516","#ffd54a","#e8622c","#d43c70","#2b78db","#7a52d6","#21976a","#ffffff"];
  const calme=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;
  function message(t){if(!t)return;const m=document.createElement("div");m.className="fete-msg";m.setAttribute("role","status");m.textContent=t;document.body.appendChild(m);
    requestAnimationFrame(()=>requestAnimationFrame(()=>m.classList.add("on")));setTimeout(()=>{m.classList.remove("on");setTimeout(()=>m.remove(),400)},3200)}
  function pluie(){const c=document.createElement("canvas"),W=innerWidth,H=innerHeight,r=Math.min(2,devicePixelRatio||1);
    c.width=W*r;c.height=H*r;c.style.cssText="position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2147482400";document.body.appendChild(c);
    const g=c.getContext("2d");g.scale(r,r);
    const P=Array.from({length:110},(_,i)=>{const gauche=i%2===0;return {x:gauche?-10:W+10,y:H*.62+Math.random()*H*.2,vx:(gauche?1:-1)*(4+Math.random()*7),vy:-(9+Math.random()*8),
      w:6+Math.random()*6,h:3+Math.random()*4,a:Math.random()*6.28,va:(Math.random()-.5)*.35,col:COL[i%COL.length]}});
    const t0=performance.now();
    (function f(t){const dt=Math.min(2,(t-(f.l||t))/16.7);f.l=t;g.clearRect(0,0,W,H);const age=t-t0;
      P.forEach(p=>{p.vy+=.32*dt;p.vx*=Math.pow(.985,dt);p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=p.va*dt;
        g.save();g.globalAlpha=Math.max(0,1-Math.max(0,age-1700)/700);g.translate(p.x,p.y);g.rotate(p.a);g.fillStyle=p.col;g.fillRect(-p.w/2,-p.h/2,p.w,p.h*Math.abs(Math.cos(p.a*1.7)));g.restore()});
      if(age<2400)requestAnimationFrame(f);else c.remove()})(t0);
    try{navigator.vibrate&&navigator.vibrate([30,60,30])}catch{}}
  window.Fete={
    go(t){message(t);if(!calme())pluie()},
    once(k,t){try{const K="2b-fete-"+k;if(localStorage.getItem(K))return false;localStorage.setItem(K,"1")}catch{return false}
      setTimeout(()=>this.go(t),600);return true}
  };

  /* 3. Chiffre sur l'icône de l'appli = nouveautés non lues de la sonnette (aussi mis à jour par sw.js à chaque notification) */
  function icone(n){try{if("setAppBadge" in navigator){n>0?navigator.setAppBadge(n).catch(()=>{}):navigator.clearAppBadge().catch(()=>{})}}catch{}
    try{caches.open("2b-meta").then(c=>c.put("badge",new Response(String(n||0)))).catch(()=>{})}catch{}}
  document.addEventListener("2b-notifs",e=>icone(+e.detail||0));
})();

/* ---------- Unslop (02/12/2026, demandé par Julien) : émojis décoratifs → icônes fines, partout sauf documents et mails ----------
   Ne touche que l'affichage (jamais les données, les champs de saisie, les menus PDF ni la prospection). ✓ ✕ ⚠ restent. */
(()=>{if(/prospection|menus|desinscription|carte\.html/.test(location.pathname))return;
const I={"🎉": "<path d=\"M5.8 11.3 2 22l10.7-3.79\"/><path d=\"M11 13c1.93 1.93 2.83 4.17 2 5-.83.83-3.07-.07-5-2-1.93-1.93-2.83-4.17-2-5 .83-.83 3.07.07 5 2Z\"/><path d=\"M15 2h.01M22 8h.01M22 20h.01M4 3h.01M14 10l1.4-1.4A2 2 0 0 1 18 8.5\"/>", "🍔": "<path d=\"M4 11a8 7 0 0 1 16 0z\"/><path d=\"M3 15h18\"/><path d=\"M4 18h16v1a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z\"/>", "✨": "<path d=\"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z\"/>", "🏆": "<path d=\"M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.7V17c0 .6-.5 1-1 1.2C7.9 18.8 7 20.2 7 22M14 14.7V17c0 .6.5 1 1 1.2 1.1.6 2 2 2 3.8\"/><path d=\"M18 2H6v7a6 6 0 0 0 12 0z\"/>", "❄": "<path d=\"M12 2v20M4.9 6l14.2 12M4.9 18 19.1 6M9 4l3 2 3-2M9 20l3-2 3 2\"/>", "📊": "<path d=\"M3 3v18h18\"/><path d=\"M8 17v-5M13 17V7M18 17v-8\"/>", "📈": "<path d=\"M3 3v18h18\"/><path d=\"m7 15 4-4 3 3 6-6\"/>", "📌": "<path d=\"M12 17v5\"/><path d=\"M9 10.8a2 2 0 0 1-1.1 1.8l-1.8.9A2 2 0 0 0 5 15.2V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.8a2 2 0 0 0-1.1-1.7l-1.8-.9A2 2 0 0 1 15 10.8V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z\"/>", "📍": "<path d=\"M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/>", "📅": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M16 2v4M8 2v4M3 10h18\"/>", "🗓": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M16 2v4M8 2v4M3 10h18\"/>", "🌙": "<path d=\"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z\"/>", "☀": "<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4\"/>", "🎁": "<rect x=\"3\" y=\"8\" width=\"18\" height=\"4\" rx=\"1\"/><path d=\"M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5\"/>", "🚚": "<path d=\"M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2M15 18H9M19 18h2a1 1 0 0 0 1-1v-3.6a1 1 0 0 0-.2-.6l-3.5-4.4A1 1 0 0 0 17.5 8H14\"/><circle cx=\"17\" cy=\"18\" r=\"2\"/><circle cx=\"7\" cy=\"18\" r=\"2\"/>", "✏": "<path d=\"M4 20h4L19 9l-4-4L4 16z\"/><path d=\"m14 6 4 4\"/>", "🍽": "<path d=\"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7\"/>", "🏠": "<path d=\"M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z\"/>", "✅": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"m8 12 3 3 5-6\"/>", "📝": "<path d=\"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z\"/><path d=\"M14 2v6h6M16 13H8M16 17H8\"/>", "📄": "<path d=\"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z\"/><path d=\"M14 2v6h6\"/>", "🧾": "<path d=\"M4 2v20l3-2 2 2 3-2 3 2 2-2 3 2V2l-3 2-2-2-3 2-3-2-2 2z\"/><path d=\"M8 9h8M8 13h6\"/>", "📋": "<rect x=\"8\" y=\"2\" width=\"8\" height=\"4\" rx=\"1\"/><path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M9 12h6M9 16h4\"/>", "📞": "<path d=\"M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.6 2.8.7a2 2 0 0 1 1.7 2z\"/>", "📲": "<rect x=\"5\" y=\"2\" width=\"14\" height=\"20\" rx=\"2\"/><path d=\"M12 18h.01\"/>", "🎂": "<path d=\"M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1M2 21h20M7 8v3M12 8v3M17 8v3M7 4h.01M12 4h.01M17 4h.01\"/>", "🕘": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 6v6l-4 2\"/>", "🕒": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 6v6l4 2\"/>", "🗑": "<path d=\"M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\"/>", "👥": "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/><path d=\"M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8\"/>", "👤": "<circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21a8 8 0 0 1 16 0\"/>", "🔔": "<path d=\"M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.9 1.9 0 0 0 3.4 0\"/>", "🛎": "<path d=\"M3 18h18M5 18a7 7 0 0 1 14 0M12 8V5M10 5h4\"/>", "💰": "<circle cx=\"8\" cy=\"8\" r=\"6\"/><path d=\"M18.1 10.4A6 6 0 1 1 10.3 18M7 6h1v4\"/>", "💶": "<rect x=\"2\" y=\"6\" width=\"20\" height=\"12\" rx=\"2\"/><circle cx=\"12\" cy=\"12\" r=\"2\"/><path d=\"M6 12h.01M18 12h.01\"/>", "🔒": "<rect x=\"3\" y=\"11\" width=\"18\" height=\"11\" rx=\"2\"/><path d=\"M7 11V7a5 5 0 0 1 10 0v4\"/>", "🎯": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><circle cx=\"12\" cy=\"12\" r=\"6\"/><circle cx=\"12\" cy=\"12\" r=\"2\"/>", "💬": "<path d=\"M21 12a8 8 0 0 1-11.7 7.1L4 20.5l1.3-4.8A8 8 0 1 1 21 12z\"/>", "✉": "<rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\"/><path d=\"m22 7-10 6L2 7\"/>", "🌡": "<path d=\"M14 4v10.5a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0z\"/>", "🧊": "<rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"3\"/><path d=\"M9 9h.01M15 15h.01\"/>", "🏷": "<path d=\"M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4z\"/><circle cx=\"7.5\" cy=\"7.5\" r=\".5\"/>", "🏁": "<path d=\"M4 22V4M4 4h14l-3 4 3 4H4\"/>", "🔎": "<circle cx=\"11\" cy=\"11\" r=\"8\"/><path d=\"m21 21-4.3-4.3\"/>", "🛒": "<circle cx=\"8\" cy=\"21\" r=\"1\"/><circle cx=\"19\" cy=\"21\" r=\"1\"/><path d=\"M2 2h3l2.7 12.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6\"/>", "🔄": "<path d=\"M21 12a9 9 0 0 1-15 6.7L3 16M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M3 21v-5h5\"/>", "🔥": "<path d=\"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.4-.5-2-1-3-1-2.1-.2-4 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.2.4-2.3 1-3a2.5 2.5 0 0 0 2.5 2.5z\"/>", "🍳": "<circle cx=\"11\" cy=\"12\" r=\"7\"/><circle cx=\"11\" cy=\"12\" r=\"2.5\"/><path d=\"m16 17 6 5\"/>", "🍲": "<path d=\"M2 12h20M4 12a8 8 0 0 0 16 0M7 8c0-1 1-1 1-2s-1-1-1-2M12 8c0-1 1-1 1-2s-1-1-1-2M17 8c0-1 1-1 1-2s-1-1-1-2\"/>", "🥡": "<path d=\"M4 8h16l-2 13H6zM4 8l2-5h12l2 5M10 3l-1 5M14 3l1 5\"/>", "🍟": "<path d=\"M5 10h14l-2 11H7zM8 10V3M11 10V2M14 10V3M17 10V5M6 5v5\"/>", "🍸": "<path d=\"M8 22h8M12 11v11M3 3h18l-9 8z\"/>", "🥂": "<path d=\"M8 22h8M12 15v7M7 2h10l-1 7a4 4 0 0 1-8 0z\"/>", "🍰": "<path d=\"M3 20h18V11L3 15zM3 15l15-8 3 4M12 7V4\"/>", "🧽": "<rect x=\"3\" y=\"7\" width=\"18\" height=\"10\" rx=\"2\"/><path d=\"M7 11h.01M12 13h.01M16 10h.01\"/>", "🎄": "<path d=\"m12 2-6 9h3l-4 6h14l-4-6h3zM12 17v5\"/>", "🎶": "<path d=\"M9 18V5l12-2v13\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"18\" cy=\"16\" r=\"3\"/>", "📂": "<path d=\"M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.7-.9l-.8-1.2A2 2 0 0 0 7.9 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z\"/>"};
const re=new RegExp("("+Object.keys(I).join("|")+")\uFE0F?","gu");
const ic=k=>'<svg class="emj" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+I[k]+'</svg>';
const es=t=>t.replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
const ok=n=>{const p=n.parentElement;return p&&!p.closest("textarea,input,select,option,script,style,svg,title,[contenteditable],.noemj")};
function passe(root){if(!root)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),L=[];let n;
  while((n=w.nextNode())){re.lastIndex=0;if(re.test(n.data)&&ok(n))L.push(n);}
  L.forEach(n=>{re.lastIndex=0;const s=document.createElement("span");s.innerHTML=es(n.data).replace(re,(m,k)=>ic(k));n.replaceWith(...s.childNodes);});}
const st=document.createElement("style");st.textContent=".emj{display:inline-block;vertical-align:-.14em;flex:none;opacity:.85}";document.head.appendChild(st);
let t=null;const go=()=>{t=null;passe(document.body);};
const mo=new MutationObserver(()=>{if(!t)t=requestAnimationFrame(go);});
const lance=()=>{go();mo.observe(document.body,{childList:true,subtree:true,characterData:true});};
document.readyState==="loading"?document.addEventListener("DOMContentLoaded",lance):lance();})();
