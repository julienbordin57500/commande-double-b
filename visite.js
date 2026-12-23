/* Visite de bienvenue (23/12/2026) : un petit tuto animé, comme une vidéo. Un mini téléphone rejoue les vrais gestes de l'appli.
   Chargé seulement quand on en a besoin (première ouverture, ou Paramètres → « Revoir la visite »).
   Tout est en animations CSS : l'état normal de chaque élément est l'état FINAL, les images clés ne disent que d'où il part.
   La visite vit dans un « shadow root » : les styles des pages (.ca, .sem, .plus…) ne la déforment pas, et les siens n'en sortent pas.
   Donc : pause = animation-play-state, et sans animation (réglage du téléphone) chaque scène s'affiche terminée. */
(()=>{
const css=`*,*::before,*::after{box-sizing:border-box}button{cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;transition:scale .12s ease}button:not(:disabled):active{scale:.97}
.tour.vst{position:fixed;inset:0;z-index:60;background:#17140e;color:#f6f1e8;display:flex;flex-direction:column;align-items:stretch;justify-content:flex-start;gap:0;padding:max(14px,env(safe-area-inset-top)) 18px max(16px,env(safe-area-inset-bottom));font-family:"Figtree",system-ui,sans-serif;overflow:hidden;animation:vFo .35s ease-out}
@keyframes vFo{from{opacity:0}}
.vst .seg{display:flex;gap:5px;flex:none}
.vst .seg i{flex:1;height:4px;border-radius:2px;background:rgba(246,241,232,.22);overflow:hidden}
.vst .seg i::before{content:"";display:block;height:100%;width:100%;border-radius:2px;background:#f7b32f;transform:translateX(-101%)}
.vst .seg i.vu::before{transform:none}
.vst .seg i.la::before{transform:none;animation:vSeg var(--T) linear both}
@keyframes vSeg{from{transform:translateX(-101%)}}
.vst .haut{display:flex;justify-content:flex-end;flex:none}
.vst .tour-x{height:44px!important;min-height:0;padding:0 4px!important;border:0;background:none;color:rgba(246,241,232,.72);font:inherit;font-size:16px!important;font-weight:600!important}
.vst .scn{flex:1;min-height:0;display:grid;place-items:center}
.vst .zoom{width:calc(280px*var(--k));height:calc(392px*var(--k))}
.vst .tel{position:relative;width:280px;height:392px;transform:scale(var(--k));transform-origin:0 0;border-radius:34px;background:#f4eee3;color:#1c1c1c;overflow:hidden;box-shadow:0 0 0 7px #2d2820,0 0 0 8px #463f32;font-size:13px;line-height:1.25;user-select:none;-webkit-user-select:none}
.vst .txt{flex:none;text-align:center;min-height:128px;padding:16px 4px 4px}
.vst h3{color:#f6f1e8;margin:0 0 6px;font-family:"Bricolage Grotesque",system-ui,sans-serif;font-size:27px;font-weight:700;line-height:1.15;animation:vAp .5s cubic-bezier(.32,.72,0,1) both}
.vst p{margin:0 auto;max-width:360px;font-size:17px;line-height:1.42;color:rgba(246,241,232,.8);animation:vAp .5s cubic-bezier(.32,.72,0,1) .08s both}
.vst .cmds{flex:none;display:grid;grid-template-columns:56px 56px 1fr;gap:10px;width:100%;max-width:420px;margin:10px auto 0}
.vst .cmds button{height:56px;border-radius:17px;border:0;background:rgba(246,241,232,.12);color:#f6f1e8;font:inherit;font-size:17px;font-weight:700;display:grid;place-items:center;padding:0}
.vst .cmds button svg{width:24px;height:24px}
.vst .cmds .suite{background:#f7b32f;color:#1c1c1c}
.vst .cmds button:disabled{opacity:.35}
.vst.pause *,.vst.pause *::before{animation-play-state:paused!important}
.vst.calme,.vst.calme *,.vst.calme *::before{animation:none!important}
@keyframes vAp{from{opacity:0;transform:translateY(14px)}}
@keyframes vPo{from{opacity:0;transform:scale(.5)}60%{transform:scale(1.08)}}
@keyframes vDi{to{opacity:0}}
@keyframes vCoche{from{stroke-dashoffset:24}}
/* pièces du mini téléphone */
.tel .bt{height:46px;background:#1c1c1c;color:#f6f1e8;border-bottom:3px solid #f7b32f;display:flex;align-items:center;gap:8px;padding:0 16px;font-family:"Bricolage Grotesque",system-ui,sans-serif;font-size:17px;font-weight:700}
.tel .co{position:absolute;left:0;right:0;top:46px;bottom:62px;padding:12px;overflow:hidden}
.tel .ap{animation:vAp .5s cubic-bezier(.32,.72,0,1) var(--d,0s) both}
.tel .po{animation:vPo .42s cubic-bezier(.32,.72,0,1) var(--d,0s) both}
.tel .di{opacity:0;animation:vVu var(--e,1s) linear both}
@keyframes vVu{from,99.9%{opacity:1}to{opacity:0}}
.tel .ca{background:#fffdf8;border-radius:14px;padding:10px 12px;margin-bottom:8px;box-shadow:0 1px 0 #e4dac6,0 5px 12px -9px rgba(60,40,10,.5)}
.tel .ca b{font-size:14px;font-weight:700}.tel .ca small{display:block;font-size:12px;color:#6f695d;font-weight:500}
.tel .li2{display:flex;align-items:center;gap:8px}.tel .li2>span:first-child{flex:1;min-width:0}
.tel .ok{width:24px;height:24px;border-radius:50%;background:#2f7d4f;display:grid;place-items:center;flex:none}
.tel .ok svg{width:14px;height:14px}.tel .ok path{stroke-dasharray:24;animation:vCoche .3s ease-out calc(var(--d,0s) + .15s) both}
.tel .nv{position:absolute;left:10px;right:10px;bottom:9px;height:46px;border-radius:23px;background:#fffaf0;box-shadow:0 6px 16px -8px rgba(60,40,10,.6),0 0 0 1px #e8dec9;display:grid;grid-template-columns:repeat(5,1fr);padding:4px}
.tel .nv .bu{position:absolute;top:4px;bottom:4px;left:4px;width:calc((100% - 8px)/5);border-radius:19px;background:#f7b32f;transform:translateX(calc(var(--i)*100%))}
.tel .nv span{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:7.6px;font-weight:600;gap:1px;letter-spacing:-.1px}
.tel .nv svg{width:18px;height:18px}
.tel .dgt{position:absolute;left:0;top:0;width:36px;height:36px;margin:-18px 0 0 -18px;border-radius:50%;background:rgba(28,28,28,.3);box-shadow:0 0 0 2px rgba(255,255,255,.75),0 4px 10px rgba(0,0,0,.25);opacity:0;pointer-events:none;z-index:9}
/* 1. les cinq onglets */
.s0 .bu{animation:vOng 3.4s cubic-bezier(.32,.72,0,1) 1.1s both}
@keyframes vOng{from{transform:translateX(0)}18%{transform:translateX(100%)}38%{transform:translateX(200%)}58%{transform:translateX(300%)}78%{transform:translateX(400%)}to{transform:translateX(0)}}
.s0 .bj{height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px}
.s0 .bj img{width:92px;height:92px;border-radius:24px}
.s0 .bj b{font-family:"Bricolage Grotesque",system-ui,sans-serif;font-size:21px}
/* 2. aujourd'hui */
.s1 .noir{background:#1c1c1c;color:#f6f1e8}.s1 .noir small{color:rgba(246,241,232,.7)}
.s1 .duo{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.s1 .gros{font-family:"Bricolage Grotesque",system-ui,sans-serif;font-size:26px;font-weight:700;line-height:1}
/* 3. commande */
.s2 .ong{display:grid;grid-template-columns:1fr 1.25fr 1fr;gap:4px;background:#e9e0cd;border-radius:12px;padding:3px;margin-bottom:10px;position:relative}
.s2 .ong span{position:relative;height:30px;display:grid;place-items:center;font-size:11.5px;font-weight:600}
.s2 .ong .ac{position:absolute;top:3px;height:30px;border-radius:10px;background:#f7b32f;left:32%;width:37%;animation:vOac .4s cubic-bezier(.32,.72,0,1) 5s both}
@keyframes vOac{from{left:1.2%;width:29.5%}}
.s2 .pl{position:absolute;left:12px;right:12px;top:58px}
.s2 .pa{opacity:0;animation:vPa .4s cubic-bezier(.32,.72,0,1) 5s both}
@keyframes vPa{from{opacity:1;transform:none}to{opacity:0;transform:translateX(-40px)}}
.s2 .pb{animation:vPb .45s cubic-bezier(.32,.72,0,1) 5s both}
@keyframes vPb{from{opacity:0;transform:translateX(50px)}}
.s2 .plus{width:34px;height:34px;border-radius:11px;background:#f7b32f;display:grid;place-items:center;font-size:20px;font-weight:700;flex:none}
.s2 .q{position:relative;width:22px;height:22px;flex:none;font-size:17px;font-weight:700;text-align:center}
.s2 .q i{position:absolute;inset:0;font-style:normal}
.s2 .dgt{animation:vD2 8s cubic-bezier(.32,.72,0,1) both}
@keyframes vD2{0%,8%{opacity:0;transform:translate(180px,330px)}18%{opacity:1;transform:translate(239px,193px)}21%{opacity:1;transform:translate(239px,193px) scale(.78)}25%{opacity:1;transform:translate(239px,193px)}31%{opacity:1;transform:translate(239px,193px) scale(.78)}35%,44%{opacity:1;transform:translate(239px,193px)}58%{opacity:1;transform:translate(140px,76px)}62%{opacity:1;transform:translate(140px,76px) scale(.78)}67%{opacity:1;transform:translate(140px,76px)}74%,to{opacity:0;transform:translate(140px,96px)}}
/* 4. hygiène */
.s3 .deg{font-size:16px;font-weight:700}
.s3 .nf{position:absolute;left:8px;right:8px;top:8px;z-index:8;background:#fffdf8;border-radius:18px;padding:10px 12px;display:flex;gap:10px;align-items:center;box-shadow:0 14px 30px -10px rgba(30,20,0,.6),0 0 0 1px #e8dec9;animation:vNf .6s cubic-bezier(.32,.72,0,1) 4s both}
@keyframes vNf{from{transform:translateY(-120%)}}
.s3 .nf img{width:34px;height:34px;border-radius:9px;flex:none}.s3 .nf b{font-size:12.5px}.s3 .nf small{display:block;font-size:11.5px;color:#4d473b}
/* 5. menus */
.s4 .env{position:relative;height:42px;border-radius:13px;background:#f7b32f;display:grid;place-items:center;font-size:14px;font-weight:700;overflow:hidden}
.s4 .env i{grid-area:1/1;font-style:normal}
.s4 .env .ap2{animation:vAp .4s cubic-bezier(.32,.72,0,1) 5s both}
.s4 .ic{width:30px;height:30px;border-radius:10px;background:#f3e6c8;display:grid;place-items:center;flex:none}.s4 .ic svg{width:18px;height:18px}
.s4 .dgt{animation:vD4 7.5s cubic-bezier(.32,.72,0,1) both}
@keyframes vD4{0%,44%{opacity:0;transform:translate(220px,370px)}58%{opacity:1;transform:translate(140px,310px)}64%{opacity:1;transform:translate(140px,310px) scale(.78)}70%{opacity:1;transform:translate(140px,310px)}78%,to{opacity:0;transform:translate(150px,335px)}}
/* 6. chiffres */
.s5 .duo{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.s5 .val{display:flex;justify-content:space-between;font-size:12.5px;margin-top:7px}.s5 .val b{font-size:15px}
.s5 .bars{display:flex;align-items:flex-end;gap:8px;height:88px;margin-top:8px}
.s5 .bars i{flex:1;border-radius:6px 6px 3px 3px;background:#e9d9b3;height:var(--h);transform-origin:50% 100%;animation:vBa .7s cubic-bezier(.32,.72,0,1) var(--d) both}
.s5 .bars i:last-child{background:#f7b32f}
@keyframes vBa{from{transform:scaleY(.02)}}
/* 7. événements */
.s6 .sem{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin-bottom:4px}
.s6 .sem.pli{height:0;margin:0;opacity:0;overflow:hidden;animation:vPl .6s cubic-bezier(.32,.72,0,1) 2.6s both}
@keyframes vPl{from{height:36px;margin-bottom:4px;opacity:1}}
.s6 .j{height:36px;border-radius:9px;background:#efe7d8;font-size:11.5px;font-weight:600;text-align:center;padding-top:5px;position:relative}
.s6 .j.pale{opacity:.4}
.s6 .j u{position:absolute;left:6px;right:6px;bottom:6px;height:4px;border-radius:2px;background:var(--c)}
.s6 .j.ch::before{content:"";position:absolute;inset:0;border-radius:9px;background:#f7b32f;z-index:0;animation:vFo .3s ease-out 2.4s both}
.s6 .j.ch em{position:relative;font-style:normal}
.s6 .det{margin-top:8px;border-left:4px solid #c2410c;animation:vAp .55s cubic-bezier(.32,.72,0,1) 2.8s both}
.s6 .gp{position:absolute;right:16px;bottom:68px;width:46px;height:46px;border-radius:50%;background:#f7b32f;display:grid;place-items:center;font-size:27px;font-weight:600;box-shadow:0 8px 16px -6px rgba(90,60,0,.6);z-index:4}
.s6 .mn{position:absolute;right:16px;bottom:122px;z-index:4;display:flex;flex-direction:column;align-items:flex-end;gap:6px}
.s6 .mn span{background:#1c1c1c;color:#f6f1e8;border-radius:12px;padding:8px 12px;font-size:12.5px;font-weight:600;display:flex;gap:7px;align-items:center}
.s6 .mn span::before{content:"";width:9px;height:9px;border-radius:3px;background:var(--c)}
.s6 .dgt{animation:vD6 9s cubic-bezier(.32,.72,0,1) both}
@keyframes vD6{0%,10%{opacity:0;transform:translate(120px,340px)}22%{opacity:1;transform:translate(140px,156px)}26%{opacity:1;transform:translate(140px,156px) scale(.78)}30%{opacity:1;transform:translate(140px,156px)}38%,50%{opacity:0;transform:translate(155px,190px)}62%{opacity:1;transform:translate(241px,301px)}66%{opacity:1;transform:translate(241px,301px) scale(.78)}70%{opacity:1;transform:translate(241px,301px)}76%,to{opacity:0;transform:translate(241px,320px)}}
/* 8. la barre du haut */
.s7 .bt{height:62px;padding:0 12px;gap:10px;font-size:16px}.s7 .bt>span:nth-child(2){flex:1}
.s7 .bt .bo{position:relative;width:38px;height:38px;border-radius:12px;background:rgba(246,241,232,.12);display:grid;place-items:center}
.s7 .bt .bo svg{width:21px;height:21px}
.s7 .bt .bo em{position:absolute;top:-5px;right:-5px;min-width:18px;height:18px;border-radius:9px;background:#d63a2a;color:#fff;font:700 11px/18px "Figtree",system-ui,sans-serif;text-align:center}
.s7 .co{top:62px}
.s7 .ic{width:34px;height:34px;border-radius:11px;background:#f3e6c8;display:grid;place-items:center;flex:none}.s7 .ic svg{width:20px;height:20px}
.s7 .li2{align-items:center}`;
const tr=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const I={cloche:tr(`<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15z"/><path d="M10 21h4"/>`),roue:tr(`<circle cx="12" cy="12" r="3.2"/><path d="M12 3.5v2.3M12 18.2v2.3M3.5 12h2.3M18.2 12h2.3M6 6l1.6 1.6M16.4 16.4L18 18M18 6l-1.6 1.6M7.6 16.4L6 18"/>`),
  feuille:tr(`<path d="M7 3.5h7l4 4V20a.5.5 0 0 1-.5.5h-10.500a.5.5 0 0 1-.5-.5V4a.5.5 0 0 1 .5-.5z"/><path d="M9.500 12h6M9.500 15.500h6"/>`),
  ret:tr(`<path d="M14.500 5.500L8 12l6.500 6.500"/>`),pause:tr(`<path d="M9 6v12M15 6v12"/>`),lire:`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.500v13a.6.6 0 0 0 .9.5l10.400-6.500a.6.6 0 0 0 0-1L8.900 5a.6.6 0 0 0-.9.500z"/></svg>`};
const ok=d=>`<span class="ok po" style="--d:${d}s"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg></span>`;
const doigt=`<span class="dgt"></span>`;
let hote=null,m=null,i=0,o={};
const nav=n=>`<div class="nv"><i class="bu" style="--i:${n}"></i>${o.tabs.map(t=>`<span>${o.ic[t[1]]}${t[2]}</span>`).join("")}</div>`;
const ecran=(n,titre,html)=>`<div class="bt">${titre}</div><div class="co">${html}</div>${nav(n)}`;
const jour=(n,c)=>`<span class="j${n>30?" pale":""}${n===18?" ch":""}"><em style="font-style:normal">${n>30?n-30:n}</em>${c?`<u style="--c:${c}"></u>`:""}</span>`;
const sem=(d,pli,ev={})=>`<div class="sem${pli?" pli":""}">${[0,1,2,3,4,5,6].map(k=>jour(d+k,ev[d+k])).join("")}</div>`;
/* [durée en secondes, titre, texte, image] */
const S=()=>[
[6.500,o.nom?`Bienvenue ${o.nom}`:"Bienvenue","L'appli a 5 onglets, tout en bas. On fait le tour en une minute.",
  ecran(0,"Double B",`<div class="bj"><img class="po" style="--d:.2s" src="icon-192.png" alt=""><b class="ap" style="--d:.5s">Bonjour${o.nom?" "+o.nom:""}</b></div>`)],
[7.500,"Aujourd'hui","L'essentiel du jour : ce qui est ouvert, l'hygiène, ce qu'il faut commander et ce qui est prévu.",
  ecran(0,"Aujourd'hui",`<div class="ca noir ap" style="--d:.4s"><b>Aujourd'hui</b><small>Midi ouvert · Soir ouvert</small></div><div class="duo"><div class="ca ap" style="--d:1.300s"><small>Hygiène</small><span class="gros">7/7</span></div><div class="ca ap" style="--d:2.100s"><small>À commander</small><span class="gros">3</span></div></div><div class="ca ap" style="--d:3s"><small>Au programme</small><b>Anniversaire</b><small>19 h 00 · 30 personnes</small></div>`)],
[8,"Commande","Appuie sur + à côté de ce qui manque. Tout se retrouve dans « À commander ».",
  ecran(1,"Commande",`<div class="ong"><i class="ac"></i><span>Produits</span><span>À commander</span><span>Courses</span></div>
  <div class="pl pa">${["Tomates","Steaks","Frites"].map((x,k)=>`<div class="ca li2 ap" style="--d:${.2+k*.12}s"><span><b>${x}</b><small>${["Primeur","Boucher","Surgelés"][k]}</small></span>${k===1?`<span class="q"><i class="di" style="--e:2.500s;animation-delay:0s"><i class="po" style="--d:1.650s">1</i></i><i class="po" style="--d:2.500s">2</i></span>`:""}<span class="plus">+</span></div>`).join("")}</div>
  <div class="pl pb"><div class="ca"><small>Boucher</small><div class="li2" style="margin-top:4px"><span><b>Steaks</b></span><b>× 2</b></div></div></div>`)+doigt],
[8.500,"Températures et cellule","Dans « Hygiène », note les frigos. Si les notifications sont activées, le téléphone te prévient avant les 2 heures en cellule.",
  ecran(0,"Hygiène",[["Frigo 1","3°"],["Frigo 2","2°"],["Congélateur","−19°"]].map(([a,b],k)=>`<div class="ca li2 ap" style="--d:${.2+k*.12}s"><span><b>${a}</b></span><span class="deg po" style="--d:${1+k*.7}s">${b}</span>${ok(1.300+k*.7)}</div>`).join("")+`<div class="ca ap" style="--d:.600s"><small>Cellule</small><b>Sauce maison</b><small>Entrée à 14 h 00</small></div>`)
  +`<div class="nf"><img src="icon-192.png" alt=""><span><b>Cellule : pense à la sortie</b><small>Sauce : en cellule depuis 1 h 45.</small></span></div>`],
[7.500,"Menus","Un dossier par client : son menu, son devis et sa facture, prêts à envoyer.",
  ecran(2,"Devis et menus",`<div class="ca ap" style="--d:.200s"><small>Dossier client</small><b>Mme Exemple</b><small>Repas de famille · 40 personnes</small></div>${["Le menu","Le devis","La facture"].map((x,k)=>`<div class="ca li2 ap" style="--d:${.9+k*.500}s;padding:7px 12px"><i class="ic">${I.feuille}</i><span style="flex:1"><b>${x}</b></span>${k<2?ok(1.500+k*.500):""}</div>`).join("")}<div class="env ap" style="--d:2.600s"><i class="di" style="--e:4.900s">Envoyer au client</i><i class="ap2">Envoyé</i></div>`)+doigt],
[7.500,"Chiffres","Chaque jour, note les clients et la caisse du midi et du soir. Les totaux se font tout seuls.",
  ecran(3,"Chiffres",`<div class="duo">${[["Midi","38","540 €"],["Soir","52","910 €"]].map(([a,b,c],k)=>`<div class="ca ap" style="--d:${.2+k*.150}s"><b>${a}</b><div class="val"><span>Clients</span><b class="po" style="--d:${1+k*.900}s">${b}</b></div><div class="val"><span>Caisse</span><b class="po" style="--d:${1.400+k*.900}s">${c}</b></div></div>`).join("")}</div><div class="ca ap" style="--d:2.900s"><small>La semaine</small><div class="bars">${[48,62,40,70,95].map((h,k)=>`<i style="--h:${h}%;--d:${3.200+k*.140}s"></i>`).join("")}</div></div>`)],
[9,"Événements","Touche un jour pour voir le détail. Le gros + ajoute une privatisation, un traiteur ou un pense-bête.",
  ecran(4,"Événements",sem(1,1,{4:"#2f7d4f"})+sem(8,1,{12:"#2b5ea8"})+sem(15,0,{18:"#c2410c"})+sem(22,1,{27:"#c2410c"})+sem(29,1)+`<div class="ca det"><b>Anniversaire</b><small>Privatisation · 19 h 00 · 30 personnes</small></div>`)
  +`<div class="mn">${[["Privatisation","#e2703a"],["Traiteur extérieur","#6f9fe0"],["Pense-bête","#5fb886"]].map(([a,c],k)=>`<span class="ap" style="--c:${c};--d:${6.200-k*.080}s">${a}</span>`).join("")}</div><span class="gp">+</span>`+doigt],
[8,"C'est parti","Tout s'enregistre tout seul. Pour revoir cette visite : la roue, en haut à droite.",
  `<div class="bt"><span>${o.avatar||""}</span><span>${o.nom||"Double B"}</span><span class="bo po" style="--d:.500s">${I.cloche}<em class="po" style="--d:1.100s">2</em></span><span class="bo po" style="--d:.800s">${I.roue}</span></div><div class="co">
  <div class="ca li2 ap" style="--d:1.500s"><i class="ic">${I.cloche}</i><span style="flex:1"><b>La cloche</b><small>Ce que l'équipe vient d'ajouter</small></span></div><div class="ca li2 ap" style="--d:2.200s"><i class="ic">${I.roue}</i><span style="flex:1"><b>La roue</b><small>Active les notifications ici</small></span></div></div>${nav(0)}`]];
const calme=matchMedia("(prefers-reduced-motion: reduce)");
function taille(){if(m)m.style.setProperty("--k",Math.max(.7,Math.min(1.300,(innerHeight-330)/404,(innerWidth-60)/280)).toFixed(3))}
function dessine(){
  const l=S(),[T,t,p,h]=l[i],fin=i===l.length-1;m.style.setProperty("--T",T+"s");m.classList.remove("pause");
  m.querySelector(".seg").innerHTML=l.map((_,k)=>`<i class="${k<i?"vu":k===i?"la":""}"></i>`).join("");
  m.querySelector(".scn").innerHTML=`<div class="zoom"><div class="tel s${i} noemj" aria-hidden="true">${h}</div></div>`;
  m.querySelector(".txt").innerHTML=`<h3>${t}</h3><p>${p}</p>`;
  m.querySelector("[data-v=ret]").disabled=!i;m.querySelector("[data-v=suite]").textContent=fin?"Commencer":"Suivant";bouton();
}
function bouton(){const b=m.querySelector("[data-v=pause]"),p=m.classList.contains("pause");b.innerHTML=p?I.lire:I.pause;b.setAttribute("aria-label",p?"Reprendre":"Mettre en pause")}
function aller(n){if(!m)return;if(n>=S().length){fermer();return}i=Math.max(0,n);dessine()}
function fermer(){if(!m)return;const h=hote,x=m;hote=m=null;removeEventListener("resize",taille);
  const fin=()=>{h.className="";h.remove()};   // sans sa classe : la fermeture douce commune (profil.js) ne s'en mêle pas
  if(calme.matches||!x.animate){fin();return}
  h.style.pointerEvents="none";x.animate([{opacity:1,transform:"none"},{opacity:0,transform:"translateY(40px)"}],{duration:300,easing:"cubic-bezier(.4,0,.2,1)",fill:"forwards"}).onfinish=fin}
window.Visite={ouvrir(opt){
  if(m)return;o=opt;i=0;
  hote=document.createElement("div");hote.className="tour";hote.style.cssText="position:fixed;inset:0;z-index:60";
  const ombre=hote.attachShadow({mode:"open"}),st=document.createElement("style");st.textContent=css;ombre.append(st);
  m=document.createElement("div");m.className="tour vst"+(calme.matches?" calme":"");m.setAttribute("role","dialog");m.setAttribute("aria-modal","true");m.setAttribute("aria-label","Visite de bienvenue");
  m.innerHTML=`<div class="seg" aria-hidden="true"></div><div class="haut"><button class="tour-x" type="button" data-v="fin">Passer</button></div><div class="scn"></div><div class="txt" aria-live="polite"></div>
    <div class="cmds"><button type="button" data-v="ret" aria-label="Revenir en arrière">${I.ret}</button><button type="button" data-v="pause"></button><button class="suite" type="button" data-v="suite"></button></div>`;
  m.addEventListener("click",e=>{const b=e.target.closest("[data-v]");if(!b)return;const v=b.dataset.v;
    if(v==="fin")fermer();else if(v==="suite")aller(i+1);else if(v==="ret")aller(i-1);else{m.classList.toggle("pause");bouton()}});
  // la barre du haut arrive au bout : scène suivante (la dernière attend « Commencer »)
  m.addEventListener("animationend",e=>{if(e.animationName==="vSeg"&&i<S().length-1)aller(i+1)});
  if(calme.matches)m.querySelector("[data-v=pause]").disabled=true;
  taille();addEventListener("resize",taille);ombre.append(m);document.body.appendChild(hote);dessine();
},aller};
})();
