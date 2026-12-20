(() => {
  "use strict";
  const BRAND = { name: "Apple for You", monogram: "AY", logo: "", locale: "en-IN", currency: "INR" };
  const STORE = "apple-for-you-demo-v1.";
  const icon = (key, size=19) => {
    const paths={bag:'<path d="M5 8h14l1.3 13H3.7L5 8Z"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/>',search:'<circle cx="10.5" cy="10.5" r="6.3"/><path d="m16 16 4.5 4.5"/>',arrow:'<path d="M3 12h17m-6-6 6 6-6 6"/>',check:'<path d="m5 12 4 4 10-10"/>',shield:'<path d="M12 2 4 6v5c0 5.4 4 9.2 8 11 4-1.8 8-5.6 8-11V6l-8-4Z"/><path d="m8.5 12 2.5 2.5 4.5-4.5"/>',leaf:'<path d="M20 4c-4 0-8 0-11 3-3 3-4 6-2 9 3 2 7 1 10-2 2-2 3-6 3-10ZM4 21l10-10"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',admin:'<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18m-12 0v11"/>'};
    return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+paths[key]+'</svg>';
  };
  const palette={ "Black":"#444b46","Silver":"#c3c7c5","White":"#e8e7e0","Pink":"#e5b9c2","Blue":"#8cb6c5","Green":"#a1b89f","Natural Titanium":"#aaa397","Desert Titanium":"#c4a389","Blue Titanium":"#738795","Graphite":"#63625f","Midnight":"#3a4d55","Starlight":"#dcd2bd","Purple":"#aaa1c2","Gold":"#cbbb97","Red":"#9d4845","Teal":"#6eaba2","Ultramarine":"#6767ac","Sierra Blue":"#8ea7b5","Pacific Blue":"#567582","Alpine Green":"#71886d","Deep Purple":"#645b78","Yellow":"#ecd338","Coral":"#ec8f78","Black Titanium":"#565a55","Space Grey":"#626764","Sage":"#a5bd9b","Lavender":"#bbaacc","Cosmic Orange":"#d17b50","Deep Blue":"#476278","Mist Blue":"#a0bbca","Sky Blue":"#a9c6d4","Light Gold":"#e6c69b","Cloud White":"#e8e3dd","Space Black":"#484a4a","White Titanium":"#dfdeda" };
  // Curated sample catalogue, not a mirror of LeHart inventory or prices.
  const rows=[
    ["17 Pro Max","17",112900,[256,512,1024,2048],["Silver","Cosmic Orange","Deep Blue"],"flagship","Pro camera system, a large display and extra room for apps and media."],
    ["17 Pro","17",99900,[256,512,1024],["Silver","Cosmic Orange","Deep Blue"],"flagship","A Pro camera system and premium everyday performance in a more compact size."],
    ["17","17",79900,[256,512],["Black","White","Mist Blue","Sage","Lavender"],"standard","A versatile dual-camera iPhone with a bright display and dependable everyday performance."],
    ["Air","17",85900,[256,512,1024],["Space Black","Cloud White","Light Gold","Sky Blue"],"single","A slim, lightweight profile built for easy everyday carrying."],
    ["16 Pro Max","16",83900,[256,512,1024],["Black Titanium","White Titanium","Natural Titanium","Desert Titanium"],"flagship","A spacious screen, a flexible Pro camera system and a titanium finish."],
    ["16 Pro","16",72900,[128,256,512,1024],["Black Titanium","White Titanium","Natural Titanium","Desert Titanium"],"flagship","Pro cameras and a comfortable everyday size in a titanium body."],
    ["16 Plus","16",53900,[128,256,512],["Black","White","Pink","Teal","Ultramarine"],"standard","A larger screen for streaming, photos and everyday apps."],
    ["16","16",49900,[128,256,512],["Black","White","Pink","Teal","Ultramarine"],"standard","A practical, colourful iPhone for quick snapshots and everyday use."],
    ["16e","16",38900,[128,256,512],["Black","White"],"single","A streamlined iPhone with a straightforward design and a single rear camera."],
    ["15 Pro Max","15",57900,[256,512,1024],["Black Titanium","White Titanium","Natural Titanium","Blue Titanium"],"flagship","A large titanium iPhone with a versatile Pro camera system and USB-C."],
    ["15 Pro","15",51900,[128,256,512,1024],["Black Titanium","White Titanium","Natural Titanium","Blue Titanium"],"flagship","Premium titanium styling, a versatile Pro camera system and USB-C."],
    ["15 Plus","15",40900,[128,256,512],["Black","Blue","Pink","Green","Yellow"],"standard","A large screen and a colourful finish, with the convenience of USB-C."],
    ["15","15",37900,[128,256,512],["Black","Blue","Pink","Green","Yellow"],"standard","An everyday iPhone with a dual-camera system and USB-C."],
    ["14 Pro Max","14",45900,[128,256,512,1024],["Deep Purple","Gold","Silver","Space Black"],"flagship","A sizeable Pro display and a flexible camera setup for photos and video."],
    ["14 Pro","14",41900,[128,256,512,1024],["Deep Purple","Gold","Silver","Space Black"],"flagship","A versatile Pro iPhone with a compact feel and Dynamic Island."],
    ["14 Plus","14",33900,[128,256,512],["Midnight","Starlight","Blue","Purple","Yellow"],"standard","A larger screen with a simple, familiar iPhone experience."],
    ["14","14",30900,[128,256,512],["Midnight","Starlight","Blue","Purple","Red"],"standard","A well-rounded choice for messaging, photos and everyday apps."],
    ["13 Pro Max","13",36900,[128,256,512,1024],["Graphite","Gold","Silver","Sierra Blue","Alpine Green"],"classic-pro","A large screen and a flexible Pro camera setup."],
    ["13 Pro","13",32900,[128,256,512,1024],["Graphite","Gold","Silver","Sierra Blue","Alpine Green"],"classic-pro","Pro cameras and a premium finish without the larger Max size."],
    ["13","13",25900,[128,256,512],["Midnight","Starlight","Pink","Blue","Green"],"classic","A familiar all-rounder for calls, photos and social apps."],
    ["13 mini","13",23900,[128,256,512],["Midnight","Starlight","Pink","Blue","Green"],"classic","A compact iPhone for people who prefer a phone that fits comfortably in one hand."],
    ["12 Pro","12 & SE",21900,[128,256,512],["Graphite","Silver","Pacific Blue","Gold"],"classic-pro","A classic flat-sided Pro model with a flexible camera setup."],
    ["12","12 & SE",18900,[64,128,256],["Black","White","Blue","Green","Red","Purple"],"classic","A practical, flat-sided iPhone with a dual-camera system."],
    ["SE (3rd generation)","12 & SE",14900,[64,128,256],["Midnight","Starlight","Red"],"single","A small iPhone with a familiar Home button and Touch ID."]
  ];
  const stock = rows.map(([name,series,base,storage,colours,kind,description])=>({id:name.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/-$/,""),name:"iPhone "+name,series,base,storage,colours,kind,description}));
  const conditions={New:"Sample new-device listing. No real stock or orders.",Good:"Noticeable cosmetic wear. Functional in this sample offer.",Excellent:"Light cosmetic marks. Functional in this sample offer.",Pristine:"Minimal visible wear. Functional in this sample offer."};
  const premium={New:12000,Good:0,Excellent:3000,Pristine:6000};
  const newEligible=m=>["17","16"].includes(m.series);
  const gradesFor=m=>Object.keys(conditions).filter(g=>g!=="New"||newEligible(m));
  const gradeLabel=g=>g==="New"?"New":"Pre-owned";
  const demoBuyer="Demo customer";
  const root=document.querySelector("#app");
  const esc=(x)=>String(x??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const currency=new Intl.NumberFormat(BRAND.locale,{style:"currency",currency:BRAND.currency,maximumFractionDigits:0});
  const money=n=>currency.format(n);
  const variantsSize=(n)=>n>=1024?n/1024+" TB":n+" GB";
  const get=(id)=>stock.find(d=>d.id===id);
  const read=(key,fallback)=>{try {const v=JSON.parse(localStorage.getItem(STORE+key));return Array.isArray(v)?v:fallback;}catch{return fallback;}};
  const save=(key,value)=>{try{localStorage.setItem(STORE+key,JSON.stringify(value));return true;}catch{return false;}};
  const catalog={mode:"",q:"",series:"All",grade:"Any condition",sort:"Featured"};
  const initialGrade=mode=>mode==="new"?"New":mode==="pre-owned"?"Pre-owned":"Any condition";
  const changeMode=mode=>{
    if(catalog.mode!==mode)Object.assign(catalog,{mode,q:"",series:"All",grade:initialGrade(mode),sort:"Featured"});
  };
  const offersFor=(m,mode)=>mode==="new"?["New"]:gradesFor(m).filter(g=>mode!=="pre-owned"||g!=="New");
  let activeOffer="";
  let cart=read("cart",[]),orders=read("orders",[]),selected=null,activeProduct=null,notice="",inCheckout=false;
  const statusOptions=["New","Preparing","Complete"];
  const each=(ci)=>{const m=get(ci.id);return m?Math.round(m.base+3500*m.storage.indexOf(Number(ci.size))+(premium[ci.grade]||0)):0;};
  const total=()=>cart.reduce((sum,v)=>sum+each(v)*v.qty,0);
  const count=()=>cart.reduce((sum,v)=>sum+v.qty,0);
  const idKey=(v)=>[v.id,v.size,v.colour,v.grade].join("|");
  function shell(body){
    document.title=(activeProduct?activeProduct.name+" • ":"")+BRAND.name+" • New & Pre-owned iPhones";
    root.innerHTML='<div class="announce"><b>Client demo</b> &nbsp;·&nbsp; Sample catalogue &nbsp;·&nbsp; No real payments or shipments</div><header class="nav"><div class="wrap nav-row"><a class="brand" href="#home"><span class="logo">'+(BRAND.logo?'<img alt="" src="'+esc(BRAND.logo)+'">':esc(BRAND.monogram))+'</span><span>Apple <em class="brand-for">for</em> You</span></a><nav class="links" aria-label="Store"><a href="#shop/new">New iPhones</a><a href="#shop/pre-owned">Pre-owned</a><a href="#accessories">Accessories</a><a href="#service">Service</a><a href="#visit">Visit KPHB</a></nav><div class="navactions"><a class="chip" href="#admin" aria-label="Demo admin">'+icon("admin")+'<span class="label">Demo admin</span></a><a class="chip" href="#basket" aria-label="Basket, '+count()+' items">'+icon("bag")+'<span class="label">Basket</span><span class="count">'+count()+'</span></a></div></div></header><main id="content" tabindex="-1">'+body+'</main><footer class="foot"><div class="wrap footrow"><strong>'+esc(BRAND.name)+'</strong><small>Sample pricing and stock. New iPhone images are AI-generated illustrations. Pre-owned model photos are representative, not individual handsets. Independent shop demo for Hyderabad. Not affiliated with Apple. No payments or shipments.</small><div class="footlinks"><a href="#accessories">Accessories</a><a href="#service">Service</a><a href="#visit">Visit KPHB</a><a href="#photo-credits">Photo credits</a><a href="#admin">Demo admin '+icon("arrow",15)+'</a></div></div></footer><p class="visually" aria-live="polite" id="notice">'+esc(notice)+'</p>';
  }
  const PHOTO_META = {"12":{"title":"IPhone 12 - 3.jpg","photographer":"KKPCW","license":"CC-BY-SA-4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","source":"https://commons.wikimedia.org/wiki/File:IPhone_12_-_3.jpg","imageSource":"https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/IPhone_12_-_3.jpg/960px-IPhone_12_-_3.jpg","localTarget":"assets/actual/12.webp","usage":"Representative photograph of this iPhone model only; it does not show the selected condition, colour or individual unit."},"13":{"title":"IPhone 13.jpg","photographer":"Kskhh","license":"CC-BY-SA-4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","source":"https://commons.wikimedia.org/wiki/File:IPhone_13.jpg","imageSource":"https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/IPhone_13.jpg/500px-IPhone_13.jpg","localTarget":"assets/actual/13.webp","usage":"Representative photograph of this iPhone model only; it does not show the selected condition, colour or individual unit."},"14":{"title":"Back view of iPhone 14 Blue.jpg","photographer":"メイド理世","license":"CC-BY-SA-4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","source":"https://commons.wikimedia.org/wiki/File:Back_view_of_iPhone_14_Blue.jpg","imageSource":"https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/Back_view_of_iPhone_14_Blue.jpg/500px-Back_view_of_iPhone_14_Blue.jpg","localTarget":"assets/actual/14.webp","usage":"Representative photograph of this iPhone model only; it does not show the selected condition, colour or individual unit."},"15":{"title":"Back of iPhone 15.jpg","photographer":"ThePhotoGraphIc","license":"CC-BY-SA-4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","source":"https://commons.wikimedia.org/wiki/File:Back_of_iPhone_15.jpg","imageSource":"https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Back_of_iPhone_15.jpg/500px-Back_of_iPhone_15.jpg","localTarget":"assets/actual/15.webp","usage":"Representative photograph of this iPhone model only; it does not show the selected condition, colour or individual unit."},"16":{"title":"Back of iPhone 16 Blue model.jpg","photographer":"Kyu3a","license":"CC-BY-SA-4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","source":"https://commons.wikimedia.org/wiki/File:Back_of_iPhone_16_Blue_model.jpg","imageSource":"https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Back_of_iPhone_16_Blue_model.jpg/500px-Back_of_iPhone_16_Blue_model.jpg","localTarget":"assets/actual/16.webp","usage":"Representative photograph of this iPhone model only; it does not show the selected condition, colour or individual unit."},"17":{"title":"IPhone 17 (Lavender) - Backside.jpg","photographer":"AzureSaturn","license":"CC0-1.0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/","source":"https://commons.wikimedia.org/wiki/File:IPhone_17_(Lavender)_-_Backside.jpg","imageSource":"https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/IPhone_17_%28Lavender%29_-_Backside.jpg/500px-IPhone_17_%28Lavender%29_-_Backside.jpg","localTarget":"assets/actual/17.webp","usage":"Representative photograph of this iPhone model only; it does not show the selected condition, colour or individual unit."},"17-pro-max":{"title":"IPhone 17 Pro Max backside (Silver) (Oct 1, 2025).jpg","photographer":"茅野ふたば","license":"CC-BY-SA-4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","source":"https://commons.wikimedia.org/wiki/File:IPhone_17_Pro_Max_backside_(Silver)_(Oct_1%2C_2025).jpg","imageSource":"https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/IPhone_17_Pro_Max_backside_%28Silver%29_%28Oct_1%2C_2025%29.jpg/500px-IPhone_17_Pro_Max_backside_%28Silver%29_%28Oct_1%2C_2025%29.jpg","localTarget":"assets/actual/17-pro-max.webp","usage":"Representative photograph of this iPhone model only; it does not show the selected condition, colour or individual unit."},"17-pro":{"title":"IPhone 17 Pro (Silver) - Backside.jpg","photographer":"AzureSaturn","license":"CC0-1.0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/","source":"https://commons.wikimedia.org/wiki/File:IPhone_17_Pro_(Silver)_-_Backside.jpg","imageSource":"https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/IPhone_17_Pro_%28Silver%29_-_Backside.jpg/500px-IPhone_17_Pro_%28Silver%29_-_Backside.jpg","localTarget":"assets/actual/17-pro.webp","usage":"Representative photograph of this iPhone model only; it does not show the selected condition, colour or individual unit."},"air":{"title":"IPhone Air (Cloud White) - Backside.jpg","photographer":"AzureSaturn","license":"CC0-1.0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/","source":"https://commons.wikimedia.org/wiki/File:IPhone_Air_(Cloud_White)_-_Backside.jpg","imageSource":"https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/IPhone_Air_%28Cloud_White%29_-_Backside.jpg/500px-IPhone_Air_%28Cloud_White%29_-_Backside.jpg","localTarget":"assets/actual/air.webp","usage":"Representative photograph of this iPhone model only; it does not show the selected condition, colour or individual unit."},"16-pro-max":{"title":"Back view of iPhone 16 Pro Max Natural Titanium.jpg","photographer":"メイド理世","license":"CC-BY-SA-4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","source":"https://commons.wikimedia.org/wiki/File:Back_view_of_iPhone_16_Pro_Max_Natural_Titanium.jpg","imageSource":"https://upload.wikimedia.org/wikipedia/commons/thumb/f/fe/Back_view_of_iPhone_16_Pro_Max_Natural_Titanium.jpg/500px-Back_view_of_iPhone_16_Pro_Max_Natural_Titanium.jpg","localTarget":"assets/actual/16-pro-max.webp","usage":"Representative photograph of this iPhone model only; it does not show the selected condition, colour or individual unit."},"16-pro":{"title":"Back view of iPhone 16 Pro White Titanium.jpg","photographer":"メイド理世","license":"CC-BY-SA-4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","source":"https://commons.wikimedia.org/wiki/File:Back_view_of_iPhone_16_Pro_White_Titanium.jpg","imageSource":"https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/Back_view_of_iPhone_16_Pro_White_Titanium.jpg/500px-Back_view_of_iPhone_16_Pro_White_Titanium.jpg","localTarget":"assets/actual/16-pro.webp","usage":"Representative photograph of this iPhone model only; it does not show the selected condition, colour or individual unit."},"16-plus":{"title":"Back view of iPhone 16 Plus Black.jpg","photographer":"メイド理世","license":"CC-BY-SA-4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","source":"https://commons.wikimedia.org/wiki/File:Back_view_of_iPhone_16_Plus_Black.jpg","imageSource":"https://upload.wikimedia.org/wikipedia/commons/thumb/f/fe/Back_view_of_iPhone_16_Plus_Black.jpg/500px-Back_view_of_iPhone_16_Plus_Black.jpg","localTarget":"assets/actual/16-plus.webp","usage":"Representative photograph of this iPhone model only; it does not show the selected condition, colour or individual unit."},"16e":{"title":"IPhone 16e back side.jpg","photographer":"Kyu3a","license":"CC-BY-SA-4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","source":"https://commons.wikimedia.org/wiki/File:IPhone_16e_back_side.jpg","imageSource":"https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/IPhone_16e_back_side.jpg/500px-IPhone_16e_back_side.jpg","localTarget":"assets/actual/16e.webp","usage":"Representative photograph of this iPhone model only; it does not show the selected condition, colour or individual unit."},"15-pro-max":{"title":"Back view of iPhone 15 Pro Max Natural Titanium.jpg","photographer":"メイド理世","license":"CC-BY-SA-4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","source":"https://commons.wikimedia.org/wiki/File:Back_view_of_iPhone_15_Pro_Max_Natural_Titanium.jpg","imageSource":"https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Back_view_of_iPhone_15_Pro_Max_Natural_Titanium.jpg/500px-Back_view_of_iPhone_15_Pro_Max_Natural_Titanium.jpg","localTarget":"assets/actual/15-pro-max.webp","usage":"Representative photograph of this iPhone model only; it does not show the selected condition, colour or individual unit."},"15-pro":{"title":"Back view of iPhone 15 Pro Natural titanium.jpg","photographer":"メイド理世","license":"CC-BY-SA-4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","source":"https://commons.wikimedia.org/wiki/File:Back_view_of_iPhone_15_Pro_Natural_titanium.jpg","imageSource":"https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Back_view_of_iPhone_15_Pro_Natural_titanium.jpg/500px-Back_view_of_iPhone_15_Pro_Natural_titanium.jpg","localTarget":"assets/actual/15-pro.webp","usage":"Representative photograph of this iPhone model only; it does not show the selected condition, colour or individual unit."},"15-plus":{"title":"IPhone 15 Plus.jpeg","photographer":"Ka Kit Pang","license":"CC-BY-SA-4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","source":"https://commons.wikimedia.org/wiki/File:IPhone_15_Plus.jpeg","imageSource":"https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/IPhone_15_Plus.jpeg/500px-IPhone_15_Plus.jpeg","localTarget":"assets/actual/15-plus.webp","usage":"Representative photograph of this iPhone model only; it does not show the selected condition, colour or individual unit."},"14-pro-max":{"title":"Back view of iPhone 14 Pro Max Deep Purple.jpg","photographer":"メイド理世","license":"CC-BY-SA-4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","source":"https://commons.wikimedia.org/wiki/File:Back_view_of_iPhone_14_Pro_Max_Deep_Purple.jpg","imageSource":"https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/Back_view_of_iPhone_14_Pro_Max_Deep_Purple.jpg/500px-Back_view_of_iPhone_14_Pro_Max_Deep_Purple.jpg","localTarget":"assets/actual/14-pro-max.webp","usage":"Representative photograph of this iPhone model only; it does not show the selected condition, colour or individual unit."},"14-pro":{"title":"Back of the iPhone 14 Pro.jpg","photographer":"Hajoon0102","license":"CC-BY-SA-4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","source":"https://commons.wikimedia.org/wiki/File:Back_of_the_iPhone_14_Pro.jpg","imageSource":"https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/Back_of_the_iPhone_14_Pro.jpg/500px-Back_of_the_iPhone_14_Pro.jpg","localTarget":"assets/actual/14-pro.webp","usage":"Representative photograph of this iPhone model only; it does not show the selected condition, colour or individual unit."},"14-plus":{"title":"A blue iPhone 14 Plus.jpg","photographer":"Kskhh","license":"CC-BY-SA-4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","source":"https://commons.wikimedia.org/wiki/File:A_blue_iPhone_14_Plus.jpg","imageSource":"https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/A_blue_iPhone_14_Plus.jpg/500px-A_blue_iPhone_14_Plus.jpg","localTarget":"assets/actual/14-plus.webp","usage":"Representative photograph of this iPhone model only; it does not show the selected condition, colour or individual unit."},"13-pro-max":{"title":"Back view of iPhone 13 Pro Max Gold.jpg","photographer":"メイド理世","license":"CC-BY-SA-4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","source":"https://commons.wikimedia.org/wiki/File:Back_view_of_iPhone_13_Pro_Max_Gold.jpg","imageSource":"https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Back_view_of_iPhone_13_Pro_Max_Gold.jpg/500px-Back_view_of_iPhone_13_Pro_Max_Gold.jpg","localTarget":"assets/actual/13-pro-max.webp","usage":"Representative photograph of this iPhone model only; it does not show the selected condition, colour or individual unit."},"13-pro":{"title":"Back of the iPhone 13 Pro.jpg","photographer":"Hajoon0102","license":"CC-BY-SA-4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","source":"https://commons.wikimedia.org/wiki/File:Back_of_the_iPhone_13_Pro.jpg","imageSource":"https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Back_of_the_iPhone_13_Pro.jpg/500px-Back_of_the_iPhone_13_Pro.jpg","localTarget":"assets/actual/13-pro.webp","usage":"Representative photograph of this iPhone model only; it does not show the selected condition, colour or individual unit."},"13-mini":{"title":"IPhone 13 Mini Grün Freigestellt.png","photographer":"DYVER","license":"CC-BY-SA-4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","source":"https://commons.wikimedia.org/wiki/File:IPhone_13_Mini_Gr%C3%BCn_Freigestellt.png","imageSource":"https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/IPhone_13_Mini_Gr%C3%BCn_Freigestellt.png/330px-IPhone_13_Mini_Gr%C3%BCn_Freigestellt.png","localTarget":"assets/actual/13-mini.webp","usage":"Representative photograph of this iPhone model only; it does not show the selected condition, colour or individual unit."},"12-pro":{"title":"IPhone 12 Pro backside.jpg","photographer":"茅野ふたば","license":"CC-BY-SA-4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","source":"https://commons.wikimedia.org/wiki/File:IPhone_12_Pro_backside.jpg","imageSource":"https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/IPhone_12_Pro_backside.jpg/500px-IPhone_12_Pro_backside.jpg","localTarget":"assets/actual/12-pro.webp","usage":"Representative photograph of this iPhone model only; it does not show the selected condition, colour or individual unit."},"se-3rd-generation":{"title":"Back of the iPhone SE (3rd generation).jpg","photographer":"Hajoon0102","license":"CC-BY-SA-4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","source":"https://commons.wikimedia.org/wiki/File:Back_of_the_iPhone_SE_(3rd_generation).jpg","imageSource":"https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Back_of_the_iPhone_SE_%283rd_generation%29.jpg/500px-Back_of_the_iPhone_SE_%283rd_generation%29.jpg","localTarget":"assets/actual/se-3rd-generation.webp","usage":"Representative photograph of this iPhone model only; it does not show the selected condition, colour or individual unit."}};
  const localAsset = path => "./"+path;
  const NEW_RENDER = {
    "17-pro-max":["pro17",0], "17-pro":["pro17",1], "17":["pro17",2],
    "air":["air16pro",0], "16-pro-max":["air16pro",1], "16-pro":["air16pro",2],
    "16-plus":["standard16",0], "16":["standard16",1], "16e":["standard16",2],
  };
  const RENDER_ASPECT = {"pro17":"1500 / 2250","air16pro":"1500 / 2250","standard16":"1500 / 2250"};
  function productPhoto(device,newOffer=false,showAngles=true){
    const render=newOffer?NEW_RENDER[device.id]:null;
    const angles=Boolean(render&&showAngles);
    const path=render?"assets/new-render/"+render[0]+(angles?"-angles":"")+".webp":PHOTO_META[device.id].localTarget;
    const img='<img src="'+esc(localAsset(path))+'" width="560" height="560" alt="'+esc(device.name+(angles?" AI-generated front and angled rear views":render?" AI-generated studio render":" representative photo"))+'" loading="lazy" decoding="async">';
    return render?'<span class="render-panel'+(angles?' render-angles':'')+'" style="--render-col:'+render[1]+';--render-aspect:'+(angles?'1774 / 2661':RENDER_ASPECT[render[0]])+'">'+img+'</span>':img;
  }
  const artLabel=(render=false)=>render?"AI-generated studio render. Not an official Apple image.":"Representative model photo. Actual colour and condition may differ.";
  function photoCredits(){
    return title("Photo credits",'<section class="learn"><p class="soft">New iPhones use AI-generated studio renders, not Apple artwork or photos of individual handsets. The photo credits below apply to representative model photos used separately for pre-owned listings.</p><ol class="photo-credit-list">'+stock.map(d=>{
      const p=PHOTO_META[d.id];
      return '<li><strong>'+esc(d.name)+'</strong>: <a href="'+esc(p.source)+'">'+esc(p.title)+'</a> by '+esc(p.photographer)+' · <a href="'+esc(p.licenseUrl)+'">'+esc(p.license)+'</a></li>';
    }).join("")+'</ol><p class="soft">The Hyderabad Christmas skyline is an illustrative campaign backdrop, not a product photo.</p></section>');
  }
  const textCard=(m)=>'<a class="card" href="#phone/'+m.id+(catalog.mode?"/"+catalog.mode:"")+'"><div class="tile">'+productPhoto(m,catalog.mode==="new"||catalog.grade==="New")+'<span class="badge">'+(catalog.grade==="New"?"New":catalog.grade==="Any condition"&&newEligible(m)?"New / pre-owned":"Pre-owned")+'</span></div><div class="card-copy"><h3>'+esc(m.name)+'</h3><p>'+m.storage.map(variantsSize).join(" · ")+'</p><div class="price"><span class="from">From </span>'+money(m.base)+'</div><span class="quiet">Choose options '+icon("arrow",15)+'</span></div></a>';
  const filters=()=>'<div class="category" aria-label="iPhone series">'+(catalog.mode==="new"?["All","17","16"]:["All","17","16","15","14","13","12 & SE"]).map(s=>'<button class="chip'+(catalog.series===s?" active":"")+'" type="button" data-series="'+esc(s)+'" aria-pressed="'+(catalog.series===s)+'">'+esc(s==="All"?(catalog.mode==="new"?"All new iPhones":"All iPhones"):s+" series")+'</button>').join("")+'</div><div class="bar"><label class="search"><span class="visually">Search iPhones</span>'+icon("search")+'<input class="field" type="search" id="search" placeholder="Search model, storage or colour" value="'+esc(catalog.q)+'"></label>'+(catalog.mode==="new"?'<span class="shop-condition-lock">Condition: New</span>':'<select class="field filter" id="grade" aria-label="Condition">'+(catalog.mode==="pre-owned"?["Pre-owned","Good","Excellent","Pristine"]:["Any condition","New","Pre-owned","Good","Excellent","Pristine"]).map(x=>'<option'+(catalog.grade===x?" selected":"")+'>'+x+'</option>').join("")+'</select>')+'<select class="field filter" id="sort" aria-label="Sort iPhones">'+["Featured","Price: low to high","Price: high to low","Model: A–Z"].map(x=>'<option'+(catalog.sort===x?" selected":"")+'>'+x+'</option>').join("")+'</select></div>';
  function renderGrid(){
    const search=catalog.q.trim().toLowerCase();
    const grade=catalog.mode==="new"?"New":catalog.grade;
    let list=stock.filter(m=>(grade!=="New"||newEligible(m))&&(catalog.series==="All"||m.series===catalog.series)&&(!search||search.split(/\s+/).every(w=>[m.name,m.storage.map(variantsSize).join(" "),m.colours.join(" "),m.series].join(" ").toLowerCase().includes(w))));
    const offset=premium[grade]||0;
    if(catalog.sort==="Price: low to high")list.sort((a,b)=>a.base-b.base);
    if(catalog.sort==="Price: high to low")list.sort((a,b)=>b.base-a.base);
    if(catalog.sort==="Model: A–Z")list.sort((a,b)=>a.name.localeCompare(b.name,undefined,{numeric:true}));
    const out=document.querySelector("#devices");
    if(!out)return;
    out.innerHTML='<p class="results" role="status">'+list.length+' iPhone model'+(list.length===1?"":"s")+(catalog.grade==="Any condition"?"":" • "+esc(catalog.grade)+" sample pricing")+'</p>'+(list.length?'<div class="grid">'+list.map(m=>textCard({...m,base:m.base+offset})).join("")+'</div>':'<div class="empty"><h2>No iPhones found</h2><p class="soft">Try a different search or clear the filters.</p><button class="cta" data-action="reset-filters">Clear filters</button></div>');
  }
  const reduceMotion=matchMedia("(prefers-reduced-motion: reduce)");
  let heroIndex=0, heroTimer=0, heroPaused=false;
  const slides=[
    {title:"Christmas picks", accent:"in Hyderabad.", tag:"01 / NEW IPHONES", text:"Find a new iPhone for someone special, or treat yourself to an upgrade. Explore the latest models at Apple for You in KPHB.",label:"Browse new iPhones",href:"#shop/new",model:"17-pro-max",colour:"Deep Blue",seasonal:true},
    {title:"iPhone repair.",accent:"In KPHB.",tag:"02 / REPAIR & SERVICE",text:"Screen, battery or charging trouble? Visit the KPHB shop for a check and a quote.",label:"Explore repair services",href:"#service",model:"16",colour:"Ultramarine"},
    {title:"Pre-owned iPhones.",accent:"More choice.",tag:"03 / PRE-OWNED IPHONES",text:"Compare condition, storage and colour to find the iPhone that fits your budget.",label:"Shop pre-owned iPhones",href:"#shop/pre-owned",model:"13",colour:"Blue"}
  ];
  let holidayBackdropReady=false;
  const holidayBackdrop=new Image();
  holidayBackdrop.addEventListener("load",()=>{
    holidayBackdropReady=true;
    document.querySelector(".editorial-art.is-seasonal")?.classList.add("has-holiday-backdrop");
  });
  holidayBackdrop.src=localAsset("assets/hyderabad-christmas.webp");
  function heroSlide(){
    const v=slides[heroIndex],m=get(v.model)||stock[0];
    const visual=productPhoto(m,v.seasonal,false).replace('loading="lazy"','loading="eager" fetchpriority="high"');
    const seasonal=v.seasonal?" is-seasonal"+(holidayBackdropReady?" has-holiday-backdrop":""):"";
    return '<div class="hero-copy editorial-copy"><div class="editorial-caption"><span></span>'+v.tag+'</div><h1>'+v.title+' <em>'+v.accent+'</em></h1><p>'+v.text+'</p><div class="hero-actions"><a class="cta lime" href="'+v.href+'">'+v.label+' '+icon("arrow")+'</a><a class="editorial-secondary" href="#visit">Visit the KPHB shop</a></div></div><div class="hero-media editorial-art'+seasonal+'"><div class="editorial-device">'+visual+'</div><div class="editorial-photo-note"><strong>'+esc(m.name)+'</strong><small>'+(v.seasonal?"AI-generated studio render":"Representative product photo")+'</small></div></div>';
  }
  function scheduleHero(){
    clearTimeout(heroTimer);
    if(document.querySelector(".hero-slides")&&!document.activeElement?.closest(".hero")&&!heroPaused&&!reduceMotion.matches&&!document.hidden)
      heroTimer=setTimeout(()=>showSlide(heroIndex+1,1),6000);
  }
  function showSlide(index,direction){
    const area=document.querySelector(".hero-slides");
    if(!area)return;
    heroIndex=(index+slides.length)%slides.length;
    area.getAnimations().forEach(a=>a.cancel());
    area.innerHTML=heroSlide();
    if(!reduceMotion.matches)area.animate([{opacity:0,transform:"translateX("+32*direction+"px)"},{opacity:1,transform:"translateX(0)"}],{duration:420,easing:"cubic-bezier(.2,0,0,1)"});
    document.querySelectorAll("[data-hero-slide]").forEach((el,i)=>el.setAttribute("aria-pressed",i===heroIndex?"true":"false"));
    scheduleHero();
  }
  function setHeroControl(){
    const b=document.querySelector("[data-hero-command=pause]");
    if(!b)return;
    b.disabled=reduceMotion.matches;
    b.setAttribute("aria-pressed",String(heroPaused||reduceMotion.matches));
    b.setAttribute("aria-label",heroPaused?"Resume slideshow":"Pause slideshow");
    b.textContent=heroPaused?"Play":"Pause";
  }
  document.addEventListener("visibilitychange",scheduleHero);
  reduceMotion.addEventListener("change",()=>{setHeroControl();scheduleHero();});
  const homeLinks=[
    ["01","New iPhones","Browse the latest models.","#shop/new"],
    ["02","iPhone repairs","Screens, batteries and charging.","#service"],
    ["03","Pre-owned iPhones","Compare storage and condition.","#shop/pre-owned"],
    ["04","Accessories","Explore iPhone essentials.","#accessories"]
  ];
  function shop(full){
    const intro=full?'<div class="editorial-local"><span><i></i> Apple for You · KPHB, Hyderabad</span><span>New · Pre-owned · Repairs</span></div><section class="hero editorial-hero" aria-label="Featured at Apple for You"><div class="hero-slides">'+heroSlide()+'</div><div class="hero-controls"><div class="hero-progress">'+slides.map((_,i)=>'<button type="button" data-hero-slide="'+i+'" aria-label="Show slide '+(i+1)+'" aria-pressed="'+(i===heroIndex)+'"><span></span></button>').join("")+'</div><div class="hero-buttons"><button type="button" data-hero-command="pause">Pause</button><button type="button" data-hero-command="prev" aria-label="Previous slide">‹</button><button type="button" data-hero-command="next" aria-label="Next slide">›</button></div></div></section><section class="editorial-quick" aria-label="Shop services">'+homeLinks.map(([n,name,description,href])=>'<a href="'+href+'"><div class="editorial-quicktop"><span>'+n+'</span>'+icon("arrow",16)+'</div><strong>'+name+'</strong><small>'+description+'</small></a>').join("")+'</section>':'';
    const sectionTitle=catalog.mode==="new"?"New iPhones":catalog.mode==="pre-owned"?"Pre-owned iPhones":"New & pre-owned iPhones";
    const sectionText=catalog.mode==="new"?"Browse by model, storage and colour. Images are AI-generated studio renders, not official Apple photos.":catalog.mode==="pre-owned"?"Compare storage, colour and condition on pre-owned iPhones.":"Compare "+stock.length+" Apple models, with storage, colour and condition options.";
    const gradeLink=catalog.mode==="new"?"":'<a class="quiet" href="#grading">What do the grades mean? '+icon("arrow",16)+'</a>';
    shell('<div class="wrap'+(full?' home-editorial':'')+'">'+intro+'<section class="section" aria-labelledby="shop-title"><div class="section-head"><div><div class="eyebrow"><span class="dot"></span> The iPhone catalogue</div><h'+(full?"2":"1")+' id="shop-title">'+esc(sectionTitle)+'</h'+(full?"2":"1")+'><p class="soft">'+esc(sectionText)+'</p></div>'+gradeLink+'</div><nav class="catalog-sections" aria-label="Shop by condition"><a class="chip" href="#shop/new"'+(catalog.mode==="new"?' aria-current="page"':'')+'>New iPhones</a><a class="chip" href="#shop/pre-owned"'+(catalog.mode==="pre-owned"?' aria-current="page"':'')+'>Pre-owned iPhones</a></nav>'+filters()+'<div id="devices"></div></section>'+(catalog.mode==="new"?"":gradeGuide(false))+'</div>');
    renderGrid();setHeroControl();scheduleHero();
  }
  function gradeGuide(page){
    return '<section class="learn"><div class="eyebrow">A quick condition guide</div><h2>Pick a condition that suits you</h2><div class="learn-grid">'+Object.entries(conditions).map(([n,v])=>'<article><h3>'+n+'</h3><p>'+v+'</p></article>').join("")+'</div>'+(page?'<a class="cta" style="margin-top:15px" href="#shop">Back to iPhones '+icon("arrow")+'</a>':'')+'</section>';
  }
  function product(m){
    const offers=offersFor(m,activeOffer);
    if(!selected||selected.id!==m.id||selected.offer!==activeOffer||!offers.includes(selected.grade))
      selected={id:m.id,offer:activeOffer,size:m.storage[0],colour:m.colours[0],grade:activeOffer==="new"?"New":offers.includes(catalog.grade)?catalog.grade:"Good"};
    const group=(label,field,choices,display)=>'<fieldset><legend>'+label+'</legend>'+choices.map(x=>'<button type="button" class="chip variant" data-opt="'+field+'" data-v="'+esc(x)+'" aria-pressed="'+(String(selected[field])===String(x))+'">'+display(x)+'</button>').join("")+'</fieldset>';
    shell('<div class="wrap"><div class="crumb"><a href="#home">Home</a> / <a href="#shop'+(activeOffer?"/"+activeOffer:"")+'">'+(activeOffer==="new"?"New iPhones":activeOffer==="pre-owned"?"Pre-owned iPhones":"iPhones")+'</a> / '+esc(m.name)+'</div><div class="product"><div class="product-img">'+productPhoto(m,selected.grade==="New")+'<small>'+artLabel(selected.grade==="New")+'</small></div><div><div class="eyebrow"><span class="dot"></span> Unlocked · '+gradeLabel(selected.grade)+' demo</div><h1>'+esc(m.name)+'</h1><p class="soft">'+esc(m.description)+'</p><p class="price" id="variant-total">'+money(each(selected))+'</p><p class="note">Sample price. No actual stock or payment.</p><div class="options">'+group("Storage","size",m.storage,variantsSize)+group("Colour","colour",m.colours,x=>'<span class="swatch" style="background:'+palette[x]+'"></span>'+esc(x))+(activeOffer==="new"?'<p class="note"><strong>Condition:</strong> New</p>':group("Condition","grade",offers,esc))+'</div><p class="note">'+conditions[selected.grade]+'</p><button type="button" class="cta wide" data-action="add">Add to basket '+icon("bag")+'</button><p class="note" aria-live="polite">'+esc(notice)+'</p></div></div>'+(activeOffer==='new'?'':gradeGuide(false))+'</div>');
  }
  const cartLines=(xs,edit=false)=>xs.map(v=>{const m=get(v.id);if(!m)return "";const k=esc(idKey(v));return '<div class="row cartline"><div><strong>'+esc(m.name)+'</strong><p class="note">'+variantsSize(v.size)+' · '+esc(v.colour)+' · '+esc(v.grade)+(edit?'':' · Qty '+v.qty)+'</p></div>'+(edit?'<div class="cart-actions"><button data-action="less" data-key="'+k+'" aria-label="Decrease '+esc(m.name)+' quantity">−</button><span class="qty">'+v.qty+'</span><button data-action="more" data-key="'+k+'" aria-label="Increase '+esc(m.name)+' quantity">+</button><button data-action="remove" data-key="'+k+'" aria-label="Remove '+esc(m.name)+'">×</button><strong>'+money(each(v)*v.qty)+'</strong></div>':'<strong>'+money(each(v)*v.qty)+'</strong>')+'</div>';}).join("");
  const summary=(label,url)=>'<aside class="panel"><h2>Order summary</h2><div class="summary"><div class="row"><span>Subtotal</span><strong>'+money(total())+'</strong></div><div class="row"><span>Demo delivery</span><span>Free</span></div><div class="row divider"><strong>Total (demo)</strong><strong>'+money(total())+'</strong></div></div>'+(url?'<a class="cta wide" href="'+url+'">'+label+' '+icon("arrow")+'</a>':'<button class="cta wide" data-action="place">'+label+' '+icon("arrow")+'</button>')+'<p class="note">No card or personal information required.</p></aside>';
  const empty=(h,p)=>'<div class="empty"><h2>'+h+'</h2><p class="soft">'+p+'</p><a class="cta" href="#shop">Shop iPhones '+icon("arrow")+'</a></div>';
  const title=(label,body)=>'<section class="wrap section"><div class="crumb"><a href="#home">Home</a> / '+esc(label)+'</div><h1 class="page-title">'+esc(label)+'</h1>'+body+'</section>';
  function basket(){
    shell(title("Your basket",cart.length?'<div class="flow"><div class="panel">'+cartLines(cart,true)+'<a class="quiet" href="#shop">Continue shopping</a></div>'+summary("Demo checkout","#checkout")+'</div>':empty("Your basket is empty","Choose an iPhone and add a sample variant to get started.")));
  }
  function checkout(){
    shell(title("Demo checkout",cart.length?'<div class="flow"><div class="stack"><div class="banner">'+icon("lock")+' Simulation only. This order stays on this browser. No card details, payment, email or delivery.</div><div class="panel"><h2>Demo delivery details</h2><p class="note">'+demoBuyer+'<br>Sample delivery address (not collected)</p>'+cartLines(cart)+'</div>'+(notice?'<p class="banner" role="alert">'+esc(notice)+'</p>':'')+'<a class="quiet" href="#basket">Back to basket</a></div>'+summary("Place demo order")+'</div>':empty("Nothing to check out","Add a sample iPhone to run through checkout.")));
  }
  function success(id){
    const o=orders.find(o=>o.id===id);
    if(!o){shell(title("Order not found",empty("This demo order isn’t in this browser","Run a new sample checkout to see your local confirmation.")));return;}
    shell('<section class="wrap section"><div class="success panel"><div class="success-icon">'+icon("check",27)+'</div><div class="eyebrow">Demo order received</div><h1 class="page-title">Order successful</h1><p class="soft">Your sample order <strong>'+esc(o.id)+'</strong> is saved in this browser. Nothing was charged or shipped.</p><div class="receipt panel">'+cartLines(o.lines)+'<div class="row divider"><strong>Demo total</strong><strong>'+money(o.total)+'</strong></div></div><div class="hero-actions"><a class="cta" href="#shop">Continue browsing '+icon("arrow")+'</a><a class="chip" href="#admin">View in demo admin</a></div></div></section>');
  }
  function admin(route) {
    if(!window.PhoneDemoAdmin){
      shell(title("Demo admin", '<p class="banner" role="alert">Demo admin could not load. Refresh the page to try again.</p>'));
      return;
    }
    window.PhoneDemoAdmin.mount({root,stock,brand:BRAND,prefix:STORE,variant:variantsSize,
      getOrders:()=>orders,setOrders:(next)=>{if(!save("orders",next))return false;orders=next;return true;}
    },route);
  }
  const shopInfo = {
    accessories: { title:"iPhone accessories", subtitle:"Ask the KPHB team which accessories fit your iPhone.", items:[
      ["Cases and protection","Look for a case or screen protector made for your exact iPhone model."],
      ["Chargers and cables","Check whether your iPhone uses USB-C or Lightning before choosing a cable."],
      ["Charging on the go","Ask the shop which adapters and charging accessories are available."]
    ] },
    service: { title:"iPhone repairs and service in KPHB", subtitle:"Bring your iPhone to the shop and explain what’s wrong.", items:[
      ["Battery and charging","Ask for a check if your iPhone drains quickly or won’t charge reliably."],
      ["Screen and touch","Ask the shop to inspect a cracked display or an unresponsive touchscreen."],
      ["Diagnosis and quote","The shop can confirm the diagnosis, parts availability and price before work starts."]
    ] },
    visit: { title:"Visit Apple for You", subtitle:"Sales, accessories and service in KPHB, Hyderabad.", items:[
      ["Apple for You","Shop No. 7, Ground Floor, Sapthagiri, Bhagyanagar Colony, Opp. KPHB, Hyderabad 500072."]
    ] }
  };
  function shopInfoPage(page){
    const info = shopInfo[page];
    return title(info.title, '<div class="learn"><p class="soft">'+esc(info.subtitle)+'</p><div class="learn-grid">'+info.items.map(([h,p])=>'<article><h3>'+esc(h)+'</h3><p>'+esc(p)+'</p></article>').join("")+'</div><div class="hero-actions"><a class="cta" href="#shop/pre-owned">Shop pre-owned iPhones '+icon("arrow")+'</a>'+(page!=="visit"?'<a class="chip" href="#visit">Visit the KPHB shop</a>':'')+'</div><p class="note">This is a demo. No accessory orders or service bookings are submitted.</p></div>');
  }
  function render(focus=false){
    let route=location.hash.slice(1)||"home", [page,id,offer]=route.split("/");
    activeProduct=null;
    activeOffer="";
    if(page==="home"){changeMode("new");shop(true);}
    else if(page==="shop"){changeMode(id==="pre-owned"?"pre-owned":"new");shop(false);}
    else if(page==="grading")shell(title("Condition guide",gradeGuide(true)));
    else if(page==="photo-credits")shell(photoCredits());
    else if(Object.hasOwn(shopInfo,page))shell(shopInfoPage(page));
    else if(page==="phone"&&(activeProduct=get(id))){
      activeOffer=offer==="new"?"new":"pre-owned";
      if(activeOffer==="new"&&!newEligible(activeProduct))
        shell(title("Not available as new",'<div class="empty"><p>This model isn’t in the new iPhone catalogue.</p><a class="cta" href="#shop/new">Browse new iPhones</a></div>'));
      else product(activeProduct);
    }
    else if(page==="basket")basket();
    else if(page==="checkout")checkout();
    else if(page==="success")success(id);
    else if(page==="admin")admin(route.slice(6));
    else shell(title("Not found",empty("This page isn’t available","Choose a model from the catalogue.")));
    if(page!=="home")clearTimeout(heroTimer);
    if(focus&&!reduceMotion.matches)document.querySelector("#content")?.animate([{opacity:0,transform:"translateY(12px)"},{opacity:1,transform:"translateY(0)"}],{duration:300,easing:"cubic-bezier(.2,0,0,1)"});
    if(focus){window.scrollTo(0,0);document.querySelector("#content")?.focus({preventScroll:true});}
  }
  const persistCart=()=>{if(!save("cart",cart))notice="This browser is blocking saved demo storage.";};
  document.addEventListener("input",e=>{if(e.target.id==="search"){catalog.q=e.target.value;renderGrid();}});
  document.addEventListener("change",e=>{
    if(e.target.id==="grade"&&catalog.mode!=="new"&&(catalog.mode!=="pre-owned"||e.target.value!=="New")){catalog.grade=e.target.value;renderGrid();}
    if(e.target.id==="sort"){catalog.sort=e.target.value;renderGrid();}
    if(e.target.dataset.status&&statusOptions.includes(e.target.value)){
      const status=e.target.value, order=orders.find(o=>o.id===e.target.dataset.status);
      if(order){const next=orders.map(o=>o===order?{...o,status}:o);if(save("orders",next)){orders=next;e.target.closest("details").querySelector(".status").textContent=status;}else{e.target.value=order.status;}}
    }
  });
  document.addEventListener("click",e=>{
    const b=e.target.closest("button");if(!b)return;
    if(b.dataset.heroSlide!==undefined){showSlide(Number(b.dataset.heroSlide),Number(b.dataset.heroSlide)>=heroIndex?1:-1);return;}
    if(b.dataset.heroCommand){
      if(b.dataset.heroCommand==="pause"){heroPaused=!heroPaused;setHeroControl();scheduleHero();}
      else {const direction=b.dataset.heroCommand==="next"?1:-1;showSlide(heroIndex+direction,direction);}
      return;
    }
    if(b.dataset.series){catalog.series=b.dataset.series;shop(location.hash===""||location.hash==="#home");document.querySelector('[data-series="'+CSS.escape(catalog.series)+'"]')?.focus();return;}
    if(b.dataset.opt&&selected&&activeProduct){if(b.dataset.opt==="grade"&&!offersFor(activeProduct,activeOffer).includes(b.dataset.v))return;selected[b.dataset.opt]=b.dataset.opt==="size"?Number(b.dataset.v):b.dataset.v;const focus='[data-opt="'+CSS.escape(b.dataset.opt)+'"][data-v="'+CSS.escape(b.dataset.v)+'"]';product(activeProduct);document.querySelector(focus)?.focus();return;}
    switch(b.dataset.action){
      case "reset-filters":Object.assign(catalog,{q:"",series:"All",grade:initialGrade(catalog.mode),sort:"Featured"});shop(location.hash===""||location.hash==="#home");document.querySelector("#search")?.focus();break;
      case "add":{
        if(!selected||!activeProduct)return;
        const former=cart.find(v=>idKey(v)===idKey(selected));
        if(former)former.qty=Math.min(former.qty+1,9);else cart.push({...selected,qty:1});
        notice=activeProduct.name+" added to your basket.";persistCart();location.hash="basket";break;
      }
      case "less":case "more":case "remove":{
        const v=cart.find(x=>idKey(x)===b.dataset.key);if(!v)return;
        if(b.dataset.action==="remove"||(b.dataset.action==="less"&&v.qty<=1))cart=cart.filter(x=>x!==v);
        else v.qty=Math.max(1,Math.min(9,v.qty+(b.dataset.action==="more"?1:-1)));
        persistCart();basket();break;
      }
      case "place":{
        if(!cart.length||inCheckout)return;
        inCheckout=true;b.disabled=true;
        const suffix=crypto.randomUUID?crypto.randomUUID().slice(0,8):Date.now().toString(36).slice(-8);
        const order={id:"DEMO-"+suffix.toUpperCase(),lines:cart.map(v=>({...v})),status:"New",total:total(),at:new Date().toISOString()};
        const next=[order,...orders];
        if(!save("orders",next)){notice="This browser is blocking saved demo storage. Allow local storage to save a test order.";inCheckout=false;checkout();return;}
        orders=next;cart=[];persistCart();inCheckout=false;location.hash="success/"+order.id;break;
      }
    }
  });
  document.addEventListener("focusin",event=>{if(event.target.closest(".hero"))clearTimeout(heroTimer);});
  document.addEventListener("focusout",event=>{if(event.target.closest(".hero")&&!event.relatedTarget?.closest?.(".hero"))scheduleHero();});
  window.addEventListener("hashchange",()=>render(true));render();
})();
