/* ---------- La carte de la borne (Double B) ----------
   Partagée par la borne (borne/index.html) et le hub de la cuisine (hub/index.html) : un seul endroit pour les plats et les prix.
   Les textes du moment (burger du mois, salade, focaccia, dessert du jour), leurs allergènes et les ruptures viennent du hub. */
const bas=s=>s.charAt(0).toLowerCase()+s.slice(1);
const ALLERG=["Gluten","Crustacés","Œufs","Poissons","Arachides","Soja","Lait","Fruits à coque","Céleri","Moutarde","Sésame","Sulfites","Lupin","Mollusques"];
const ALG={boeuf:["Gluten","Œufs","Lait","Moutarde","Sulfites"],poulet:["Gluten","Œufs","Lait","Sulfites"],pulled:["Gluten","Œufs","Lait","Soja","Moutarde"],
  vege:["Gluten","Œufs","Lait","Sulfites"],smash:["Gluten","Œufs","Lait","Moutarde","Sulfites"],saucisses:["Lait","Moutarde"],escalope:["Gluten","Œufs"],
  poutine:["Gluten","Lait"],vosgiennes:["Lait"],enfant:["Gluten","Œufs","Lait"],popcorn:["Gluten","Œufs","Soja","Sésame"],frites:[],cheddar:["Gluten","Lait"],croquante:[],
  coca:[],zero:[],cherry:[],orangina:[],icetea:[],jomo:[],eau:[],gaz:[],jus:[]};
Object.keys(ALG).forEach(k=>ALG[k]=ALLERG.filter(x=>ALG[k].includes(x))); /* toujours dans l'ordre officiel */
const AL_NOTE={enfant:"Le dessert change : demandez-nous."};

/* ---------- La carte (d'après la carte imprimée du Double B) ----------
   Un plat : id, cat, n (nom), d (description), px (prix de base), une (à la une), hub (texte et allergènes réglés depuis le hub),
   g (choix : req = à choisir, tot = afficher le prix total, si = seulement si un autre choix est fait, d = supplément, c = texte du bon, al = allergènes en plus),
   r (ingrédients qu'on peut retirer). */
/* Sauces avec des frites : une sauce classique offerte, chaque classique en plus 0,15 €, chaque sauce maison 0,90 €. [nom, maison, allergènes] */
const SAUCES=[["Ketchup",0,[]],["Mayonnaise",0,["Œufs","Moutarde"]],["Barbecue",0,["Moutarde"]],["Andalouse",0,["Œufs","Moutarde"]],["Truffe",1,["Œufs","Moutarde"]],["Curry",1,["Œufs","Moutarde"]],["Spicy",1,["Œufs","Moutarde"]]];
const SAUCE={id:"sauces",type:"sauces",t:"Vos sauces"};
const nbSauces=o=>{let c=0,m=0;SAUCES.forEach(([n,ma])=>{const q=(o||{})[n]||0;ma?m+=q:c+=q});return{c,m}};
const prixSauces=o=>{const{c,m}=nbSauces(o);return Math.max(0,c-1)*.15+m*.9};
const texteSauces=o=>{const l=SAUCES.filter(([n])=>(o||{})[n]).map(([n])=>(o[n]>1?o[n]+" × ":"")+bas(n));const t=nbSauces(o);return!l.length?"":(t.c+t.m===1?"Sauce ":"Sauces : ")+l.join(", ")};
const MENU={id:"formule",t:"Seul ou en menu ?",req:1,tot:1,m:"Choisissez : seul ou en menu",ch:[{l:"Le burger seul",c:"Seul"},{l:"En menu, avec frites maison",c:"En menu (frites maison)",d:2.7,k:"menu"}]};
const PAIN={id:"pain",t:"Le pain",def:0,ch:[{l:"Bun brioché",c:"Bun brioché"},{l:"Demi-baguette"}]};
const SAUCE_MENU={...SAUCE,si:["formule","menu"]};
/* Thé glacé JOMO : les parfums changent selon les arrivages, réglés dans le hub (REG.jomo) */
const JOMO0=["Pêche hibiscus","Mangue passion","Grenade litchi","Fruits rouges"];
const PARFUM_JOMO={id:"parfum",t:"Quel parfum ?",req:1,m:"Choisissez un parfum",ch:[]};
const majJomo=l=>{PARFUM_JOMO.ch=(Array.isArray(l)?l:JOMO0).filter(Boolean).map(x=>({l:x,c:x}))};majJomo(JOMO0);
const B=(id,n,d,px,r,x)=>({id,cat:"burgers",n,d,px,g:[MENU,PAIN,SAUCE_MENU],r,...x});
const S=(id,n,d,px,x)=>({id,cat:"boissons",n,d,px,...x});
const ITEMS=[
  B("mois","Burger du mois","La recette du mois est écrite sur le tableau du restaurant.",19.9,[],{une:1,hub:1,g:[MENU,SAUCE_MENU]}),
  B("boeuf","Le Bœuf","Steak de bœuf façon bouchère 180 g, crème de cheddar, salade iceberg, tomates, sauce maison burger aux cornichons.",14.5,["Crème de cheddar","Salade iceberg","Tomates","Sauce burger aux cornichons"]),
  B("poulet","Le Poulet","Poulet crispy pané au panko, cheddar, pickles d'oignons rouges, tomates, salade iceberg, sauce maison yaourt aux herbes.",13.2,["Cheddar","Pickles d'oignons rouges","Tomates","Salade iceberg","Sauce yaourt aux herbes"],{tags:["Halal"]}),
  B("pulled","Le Pulled Pork","Effiloché de porc cuit à basse température, salade coleslaw, sauce maison thaï.",13.2,["Salade coleslaw","Sauce thaï"]),
  B("vege","Le Végétarien","Chèvre pané au panko, carottes râpées, salade iceberg, tomates, pickles de légumes de saison, sauce maison crème et miel.",12,["Carottes râpées","Salade iceberg","Tomates","Pickles de légumes","Sauce crème et miel"]),
  {id:"smash",cat:"burgers",n:"Le Smash",d:"Steak smashé 100 g, oignons rouges caramélisés, cornichons, sauce maison paprika fumé. Servi dans un potato bun.",px:8.5,
    g:[{id:"taille",t:"Simple ou double ?",def:0,ch:[{l:"Simple",c:"Simple"},{l:"Double steak",c:"Double steak",d:2}]},MENU,SAUCE_MENU],r:["Oignons caramélisés","Cornichons","Sauce paprika fumé"]},
  {id:"saucisses",cat:"plats",n:"Saucisses blanches curry",d:"Saucisses blanches poêlées, sauce curry tomatée et douce, frites maison.",px:12,g:[SAUCE]},
  {id:"escalope",cat:"plats",n:"Escalope de porc panée façon viennoise",d:"Une escalope croustillante et dorée, frites maison et salade verte.",px:12.7,
    g:[{id:"champi",t:"Avec la sauce crème champignon ?",def:0,ch:[{l:"Sans",c:""},{l:"Avec la sauce",c:"Sauce crème champignon",d:1.9,al:["Lait"]}]},SAUCE],r:["Salade verte"]},
  {id:"salade",cat:"plats",n:"Salade du moment",d:"La recette du moment change souvent : demandez-nous.",px:13,hub:1},
  {id:"focaccia",cat:"plats",n:"Notre focaccia",d:"Pâte à focaccia maison, garnie selon nos inspirations.",px:13.5,hub:1},
  {id:"poutine",cat:"plats",n:"Notre poutine",d:"Frites maison nappées d'une sauce gravy maison, fromage fondant, effiloché de bœuf.",px:13,r:["Fromage fondant","Effiloché de bœuf"]},
  {id:"vosgiennes",cat:"plats",n:"Frites vosgiennes",d:"Frites maison nappées d'une sauce crème onctueuse, petits lardons et champignons de Paris poêlés.",px:9.7,r:["Lardons","Champignons"]},
  {id:"enfant",cat:"plats",n:"Menu enfant",d:"Burger steak smashé, sauce au choix, petite frite maison et dessert.",px:7.5,g:[SAUCE]},
  {id:"popcorn",cat:"cote",n:"Pop-corn de poulet coréen",d:"Bouchées de poulet marinées aux saveurs coréennes, panées et enrobées d'une sauce épicée. Parfait pour partager à deux.",px:4.5,tags:["Épicé"],
    g:[{id:"poids",t:"Quelle quantité ?",req:1,tot:1,m:"Choisissez la quantité",ch:[{l:"100 g"},{l:"200 g",d:3}]}]},
  {id:"frites",cat:"cote",n:"Portion de frites maison",d:"Pommes de terre fraîches, coupées et cuites sur place, épices douces.",px:3.5,g:[SAUCE],r:["Sel","Épices"]},
  {id:"cheddar",cat:"cote",n:"Frites cheddar",d:"Frites maison nappées d'une crème de cheddar et d'oignons frits croustillants.",px:4.5,r:["Oignons frits","Sel","Épices"]},
  {id:"croquante",cat:"cote",n:"Salade croquante",d:"Salade verte, carottes râpées et tomates, pour une touche croquante.",px:2,r:["Carottes râpées","Tomates"]},
  {id:"dessert",cat:"desserts",n:"Dessert du jour",d:"Préparé sur place ou choisi avec soin.",px:5.5,jour:1,hub:1,tags:["Du jour"]},
  S("coca","Coca-Cola","33 cl",3),S("zero","Coca-Cola zéro","33 cl",3),S("cherry","Coca-Cola cherry","33 cl",3),S("orangina","Orangina","33 cl",3),
  S("icetea","Lipton Ice Tea pêche","33 cl",3),S("jomo","Thé glacé bio JOMO","35 cl, parfum au choix",4.2,{g:[PARFUM_JOMO]}),
  S("eau","Cristaline plate","50 cl",2.8),
  S("gaz","Cristaline gazeuse","50 cl",3.1),
  S("jus","Jus de fruits","25 cl",3.9,{g:[{id:"parfum",t:"Quel jus ?",req:1,m:"Choisissez un jus",ch:["Tomate","Abricot","Ananas"].map(l=>({l,c:"Jus "+bas(l)}))}]})
];
const CATS=[["burgers","Burgers","Nos burgers","Le pain au choix : bun brioché ou demi-baguette. Le smash est servi dans un potato bun, le burger du mois dans sa brioche."],
  ["plats","Plats","Nos plats",""],
  ["cote","À côté","À côté","Avec les frites, une sauce classique est offerte : ketchup, mayonnaise, barbecue ou andalouse."],
  ["desserts","Desserts","Le dessert",""],["boissons","Boissons","Nos boissons",""]];
const PAR=Object.fromEntries(ITEMS.map(i=>[i.id,i]));
/* Temps d'attente annoncé : « auto » = selon les commandes à préparer (celle du client comprise) */
const attenteAuto=n=>n<=1?"environ 10 à 15 min":n===2?"environ 15 à 20 min":"environ 25 min";
const attenteTexte=(a,n)=>!a?"":a==="auto"?attenteAuto(n):a+" environ";
