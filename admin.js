(function () {
  "use strict";
  const DEMO_PASSWORD = "AppleDemo@2026";
  const sections = {
    Operations: [["","Home","⌂"],["orders","Orders","▤"],["draft-orders","Draft orders","✎"],["abandoned-checkouts","Abandoned checkouts","◴"],["failed-checkouts","Failed checkouts","!"],["inventory","Products","◇"],["customers","Customers","♟"],["discounts","Discounts","%"],["returns","Returns","↶"],["disputes","Disputes","△"],["support","Support inbox","▱"],["analytics","Analytics","▥"],["live","Live View","◎"],["reports","Reports","▧"],["blogs","Blogs","▣"]],
    "Email marketing":[["email","Inbox","✉"],["email/campaigns","Campaigns","➤"],["email/contacts","Contacts","♙"],["email/segments","Segments","≡"],["email/reports","Email reports","▥"],["email/settings","Email settings","⚙"]],
    "Shop setup":[["stock-sync","Stock sync","↻"],["shopify-import","Shopify import","⇣"],["catalogue-import","Catalogue import","⇥"],["image-library","Image library","▧"],["banners","Banners","⚑"],["home","Home layout","⊞"],["series","Series","▦"],["menus","Menus","☰"],["staff","Staff","♟"],["settings","Settings","⚙"]]
  };
  const all=Object.values(sections).flat();
  const activeStates=["New","Preparing","Ready to dispatch","Shipped","Complete","Cancelled","Refunded"];
  let ctx=null,current="",query="",filter="",feedback="",preview="",mobileMenu=false,model=null,openOrder="";
  const escape=x=>String(x??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const now=()=>new Date().toISOString();
  const id=prefix=>prefix+"-"+Math.random().toString(36).slice(2,8).toUpperCase();
  const price=n=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(Number(n)||0);
  const time=x=>x?new Intl.DateTimeFormat("en-IN",{dateStyle:"medium",timeStyle:"short",timeZone:"Asia/Kolkata"}).format(new Date(x))+" IST":"—";
  const href=s=>"#admin"+(s?"/"+s:"");
  const button=(label,action,key="",css="")=>'<button type="button" class="ad-btn '+css+'" data-ad-action="'+escape(action)+'" data-ad-key="'+escape(key)+'">'+escape(label)+'</button>';
  const link=(label,s)=>'<a class="ad-btn" href="'+href(s)+'">'+escape(label)+'</a>';
  const card=(s)=>'<section class="ad-card">'+s+'</section>';
  const empty=s=>'<p class="ad-empty">'+escape(s)+'</p>';
  const badge=s=>'<span class="ad-tag '+(/approved|complete|listed|active|received|resolved|published|enabled|subscribed/i.test(s)?"green":/fail|cancel|out of stock|closed|refund|disabled/i.test(s)?"red":"orange")+'">'+escape(s)+'</span>';
  const help=s=>'<p class="ad-sub">'+escape(s)+'</p>';
  const input=(label,name,v="",type="text",attrs="")=>'<label>'+escape(label)+'<input class="ad-field" name="'+escape(name)+'" type="'+type+'" value="'+escape(v)+'" '+attrs+'></label>';
  const choice=(label,name,options,value)=>'<label>'+escape(label)+'<select class="ad-field" aria-label="'+escape(label)+'" name="'+escape(name)+'">'+options.map(x=>'<option'+(x===value?" selected":"")+'>'+escape(x)+'</option>').join("")+'</select></label>';
  const form=(name,body,key="",label="Save changes")=>'<form class="ad-form" data-ad-form="'+escape(name)+'" data-ad-key="'+escape(key)+'">'+body+'<div><button class="ad-btn primary" type="submit">'+escape(label)+'</button></div></form>';
  const table=(heads,rows)=>rows.length?'<div class="ad-table-wrap"><table class="ad-table"><thead><tr>'+heads.map(x=>'<th scope="col">'+escape(x)+'</th>').join("")+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(x=>'<td>'+x+'</td>').join("")+'</tr>').join("")+'</tbody></table></div>':empty("No records match this view.");
  const kpi=(label,v)=>'<div class="ad-card ad-kpi"><strong>'+escape(v)+'</strong><span>'+escape(label)+'</span></div>';
  const defaultProduct=(m,i)=>({id:m.id,name:m.name,series:m.series,storage:m.storage,colours:m.colours,price:m.base,stock:[4,2,7,0,3,1,9,5][i%8],status:i===20?"Draft":"Listed",sku:"AFY-"+m.id.toUpperCase(),note:m.description});
  const dateShift=days=>new Date(Date.now()-86400000*days).toISOString();
  function seed(c){
    const products=c.stock.map(defaultProduct), line=(i,q=1)=>({id:products[i].id,size:products[i].storage[0],colour:products[i].colours[0],grade:"Excellent",qty:q});
    const seedOrder=(suffix,i,status,at,customer)=>({id:"DEMO-"+suffix,lines:[line(i)],total:products[i].price,status,at:dateShift(at),customer,synthetic:true});
    return {
      products,
      orders:[seedOrder("HYD1001",9,"Complete",1,"Kavya Demo"),seedOrder("HYD1002",13,"Ready to dispatch",0,"Rohan Demo"),seedOrder("HYD1003",2,"Preparing",2,"Meera Demo")],
      "draft-orders":[{id:"DRAFT-102",title:"Walk-in phone enquiry",detail:"iPhone 15 · KPHB counter",status:"Draft"}],
      "abandoned-checkouts":[{id:"CART-015",title:"Sample guest basket",detail:"iPhone 14 · Hyderabad",status:"Awaiting follow-up"}],
      "failed-checkouts":[{id:"SIM-FAIL-02",title:"Simulated checkout interruption",detail:"iPhone 13 · demo only",status:"Open"}],
      customers:[{id:"C-100",title:"Kavya Demo",detail:"KPHB, Hyderabad",status:"Active"},{id:"C-101",title:"Rohan Demo",detail:"Kukatpally, Hyderabad",status:"Active"},{id:"C-102",title:"Meera Demo",detail:"Miyapur, Hyderabad",status:"Active"}],
      discounts:[{id:"SAVE500",title:"KPHB500",detail:"₹500 sample offer",status:"Active"}],
      returns:[{id:"RET-100",title:"DEMO-HYD1001",detail:"Sample battery inspection",status:"Requested",productId:products[9].id,qty:1}],
      disputes:[{id:"DSP-100",title:"DEMO-HYD1003",detail:"Fictional delivery evidence request",status:"Open"}],
      support:[{id:"TICKET-102",title:"Warranty enquiry",detail:"Rohan Demo · iPhone 14",status:"Open"}],
      blogs:[{id:"BLOG-11",title:"How we grade pre-owned iPhones",detail:"Buyer guide for the KPHB demo",status:"Published"}],
      email:[{id:"MSG-01",title:"Sample warranty enquiry",detail:"Fictional contact · no message sent",status:"Unread"}],
      "email/campaigns":[{id:"CAM-01",title:"KPHB demo opening",detail:"Preview announcement for sample contacts",status:"Draft"}],
      "email/contacts":[{id:"CONTACT-01",title:"Fictional Contact",detail:"demo-contact@example.invalid",status:"Subscribed"}],
      "email/segments":[{id:"SEG-01",title:"KPHB customers",detail:"All fictional contacts",status:"Active"}],
      banners:[{id:"BN-01",title:"New and pre-owned iPhones",detail:"KPHB shop hero",status:"Active"}],
      home:[{id:"HOME-01",title:"Hero banner",detail:"Section 1",status:"Active"},{id:"HOME-02",title:"Featured iPhones",detail:"Section 2",status:"Active"},{id:"HOME-03",title:"Condition guide",detail:"Section 3",status:"Active"}],
      series:[...new Set(products.map(x=>x.series))].map((x,i)=>({id:"SER-"+(i+1),title:"iPhone "+x+" series",detail:products.filter(p=>p.series===x).length+" sample models",status:"Active"})),
      menus:[{id:"NAV-01",title:"iPhone catalogue",detail:"Storefront link",status:"Active"},{id:"NAV-02",title:"Service and repairs",detail:"Storefront link",status:"Active"}],
      staff:[{id:"STAFF-01",title:"Demo owner",detail:"Owner role · no login account created",status:"Active"}],
      settings:{store:c.brand.name,city:"KPHB, Hyderabad",currency:"INR",timezone:"Asia/Kolkata",sender:"Apple for You Demo"},
      history:[], imports:[]
    };
  }
  const namespace=()=>ctx.prefix+"admin.";
  function getData(){try{const v=JSON.parse(localStorage.getItem(namespace()+"state"));return v&&Array.isArray(v.products)?v:seed(ctx);}catch{return seed(ctx);}}
  function setData(){try{localStorage.setItem(namespace()+"state",JSON.stringify(model));return true;}catch{feedback="Browser storage is blocked. Read-only preview only.";return false;}}
  function unlocked(){try{return sessionStorage.getItem(namespace()+"unlocked")==="yes";}catch{return false;}}
  function lock(as){try{if(as)sessionStorage.setItem(namespace()+"unlocked","yes");else sessionStorage.removeItem(namespace()+"unlocked");return true;}catch{return false;}}
  const allOrders=()=>[...ctx.getOrders(),...model.orders];
  const match=(rows,fn)=>query?rows.filter(x=>fn(x).toLowerCase().includes(query.toLowerCase())):rows;
  const titleFor=(p)=>model.products.find(m=>m.id===p)?.name||ctx.stock.find(m=>m.id===p)?.name||p;
  const isCheckout=o=>!o.synthetic;
  function persistEvent(text){model.history.unshift({text,at:now()});if(model.history.length>30)model.history.length=30;setData();}
  function summaryRows(rows){return rows.map(o=>[escape(o.id),escape(o.customer||"Demo checkout customer"),badge(o.status),price(o.total),escape(time(o.at))]);}
  function counts(){return {orders:allOrders().filter(o=>["New","Preparing","Ready to dispatch"].includes(o.status)).length,
    "draft-orders":model["draft-orders"].filter(x=>x.status==="Draft").length,
    "abandoned-checkouts":model["abandoned-checkouts"].filter(x=>x.status==="Awaiting follow-up").length,
    returns:model.returns.filter(x=>["Requested","Approved"].includes(x.status)).length,
    disputes:model.disputes.filter(x=>x.status==="Open").length,support:model.support.filter(x=>x.status==="Open").length};}
  function queue(label,keys){const c=counts();return card("<h2>"+label+'</h2><div class="ad-metric-list">'+keys.map(k=>'<div class="ad-row"><a href="'+href(k)+'">'+escape(all.find(a=>a[0]===k)[1])+'</a><strong>'+c[k]+'</strong></div>').join("")+'</div>');}
  function todayOrders(){const day=x=>new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Kolkata",dateStyle:"short"}).format(new Date(x));return allOrders().filter(o=>day(o.at)===day(Date.now()));}
  const eligible=o=>!["Cancelled","Refunded"].includes(o.status);
  function dashboard(){
    const orders=allOrders(),active=orders.filter(eligible),tod=todayOrders().filter(eligible), activeStock=model.products.filter(p=>p.status==="Listed"&&p.stock>0);
    return '<div class="ad-kpis">'+kpi("Orders today",tod.length)+kpi("Sample sales today",price(tod.reduce((sum,o)=>sum+o.total,0)))+kpi("Sample order value",price(active.reduce((sum,o)=>sum+o.total,0)))+kpi("Listed models in stock",activeStock.length)+'</div><div class="ad-grid">'+queue("Orders and checkout queues",["orders","draft-orders","abandoned-checkouts"])+queue("After-sales queues",["returns","disputes","support"])+'</div>'+card('<div class="ad-row"><h2>Recent orders</h2>'+link("View all orders","orders")+'</div>'+table(["Order","Customer","Status","Total","Time"],summaryRows(orders.slice(0,6))))+card('<h2>Recent demo activity</h2>'+activity());
  }
  function activity(){return model.history.length?'<ul class="ad-checklist">'+model.history.slice(0,7).map(v=>'<li>'+escape(v.text)+' <span class="ad-note">'+escape(time(v.at))+'</span></li>').join("")+'</ul>':help("No changes in this browser yet. Try updating a demo order or product.");}
  function filterRow(label,options){return '<div class="ad-filter"><label>Search this section<input class="ad-field" type="search" data-ad-query value="'+escape(query)+'" placeholder="Search"></label>'+(options?'<label>'+escape(label)+'<select class="ad-field" data-ad-filter>'+["All",...options].map(x=>'<option'+(filter===x?" selected":"")+'>'+escape(x)+'</option>').join("")+'</select></label>':'')+'</div>';}
  function orderRows(){
    const list=match(allOrders(),o=>[o.id,o.customer||"Demo checkout customer",o.tracking??"",o.lines.map(x=>titleFor(x.id)).join(" ")].join(" ")).filter(o=>!filter||filter==="All"||o.status===filter);
    return list.length?list.map(o=>'<details'+(openOrder===o.id?" open":"")+'><summary>'+escape(o.id)+' · '+price(o.total)+' &nbsp;'+badge(o.status)+(isCheckout(o)?' <span class="ad-note">Storefront demo order</span>':'')+'</summary><div class="ad-card"><div class="ad-row"><div><h3>'+escape(o.customer||"Demo checkout customer")+'</h3><p class="ad-note">KPHB, Hyderabad · '+escape(time(o.at))+'</p></div>'+badge(o.synthetic?"Seeded sample":"Browser checkout")+'</div>'+table(["Product","Variant","Qty"],o.lines.map(x=>[escape(titleFor(x.id)),escape(ctx.variant(x.size)+" · "+x.colour+" · "+x.grade),x.qty]))+form("update-order",'<div class="ad-form-grid">'+choice("Order status","status",activeStates,o.status)+input("Demo courier","courier",o.courier||"","text",'maxlength="50" placeholder="India Post (example)"')+input("Demo tracking reference","tracking",o.tracking||"","text",'maxlength="50" placeholder="DEMO-HYD-TRACK"')+'</div>',o.id)+ '<div class="ad-cluster" style="margin-top:8px">'+button("Create demo return","request-return",o.id)+(isCheckout(o)?'<a class="ad-btn" href="#success/'+encodeURIComponent(o.id)+'">View confirmation</a>':'')+'</div><p class="ad-note">Changing status only updates the demo. It does not dispatch, message, restock or refund.</p></div></details>').join(""):empty("No matching demo orders.");
  }
  function ordersPage(){return card('<div class="ad-row"><h2>All orders</h2>'+button("Export orders CSV","orders-csv")+'</div>'+filterRow("Status",activeStates)+'<div class="ad-order" id="ad-order-list">'+orderRows()+'</div>');}
  function productRows(){
    return match(model.products,p=>p.name+" "+p.sku+" "+p.series).filter(p=>!filter||filter==="All"||filter===p.status||filter==="Low stock"&&(p.stock>0&&p.stock<=2)||filter==="Out of stock"&&p.stock===0).map(p=>[escape(p.name),escape(p.sku),price(p.price),escape(p.stock),badge(p.status),button("Edit","product-edit",p.id)]);
  }
  function inventory(){
    const editing=model.products.find(p=>p.id===preview);
    return card('<div class="ad-row"><h2>Apple catalogue</h2>'+button("Add demo product","product-edit","new","primary")+'</div>'+filterRow("Listing or stock",["Listed","Draft","Low stock","Out of stock"])+'<div id="ad-products-list">'+table(["Product","SKU","Sample price","On hand","Listing",""],productRows())+'</div>')+(preview?card('<h2>'+escape(editing?"Edit "+editing.name:"Add demo product")+'</h2>'+form("save-product",'<div class="ad-form-grid">'+input("Name","name",editing?.name??"","text",'required maxlength="100"')+input("SKU","sku",editing?.sku??"","text",'required maxlength="50"')+input("Sample price ₹","price",editing?.price??0,"number",'required min="0" max="2000000" step="1"')+input("On hand","stock",editing?.stock??0,"number",'required min="0" max="9999" step="1"')+choice("Listing","status",["Listed","Draft"],editing?.status??"Draft")+input("Internal note","note",editing?.note??"","text",'maxlength="220"')+'</div>',editing?.id??"new","Save demo product")+help("Changes are for the admin sandbox only. They don’t change production or this fixed storefront catalogue.")): "");
  }
  function returns(){
    return card('<h2>Returns and service</h2>'+help("Progress a sample case from request to approval, receipt and a local restock decision. This cannot issue a refund.")+table(["Case","Order","Reason","Stage","Available action"],model.returns.map(r=>[escape(r.id),escape(r.title),escape(r.detail),badge(r.status),
      r.status==="Requested"?button("Approve","return-status",r.id+"|Approved")+" "+button("Reject","return-status",r.id+"|Rejected"):
      r.status==="Approved"?button("Mark received","return-status",r.id+"|Received"):
      r.status==="Received"?button("Restock mock unit","return-status",r.id+"|Restocked")+" "+button("Send to service","return-status",r.id+"|Service"):
      r.status==="Service"?button("Mark serviced","return-status",r.id+"|Serviced"):
      r.status==="Serviced"?button("Restock mock unit","return-status",r.id+"|Restocked"):"—"])));
  }
  const pages={
    "draft-orders":{intro:"Build a dry-run order for a walk-in or phone enquiry.",field:"Draft title",states:["Draft","Confirmed"],action:"Confirm mock order",result:"Confirmed"},
    "abandoned-checkouts":{intro:"Review sample baskets that did not complete; no reminders are sent.",field:"Basket label",states:["Awaiting follow-up","Reviewed"],action:"Mark reviewed",result:"Reviewed"},
    "failed-checkouts":{intro:"Inspect staged failed checkouts and flag them for follow-up.",field:"Incident label",states:["Open","Investigated"],action:"Mark investigated",result:"Investigated"},
    customers:{intro:"Fictional customer directory for Hyderabad sample orders; no actual contact data.",field:"Fictional name",states:["Active","Archived"],action:"Archive mock customer",result:"Archived"},
    discounts:{intro:"Manage sample promo codes in admin. These don’t apply payments or checkout discounts.",field:"Demo coupon code",states:["Active","Disabled"],action:"Disable code",result:"Disabled"},
    disputes:{intro:"Track a staged payment or delivery dispute. No evidence is sent to a processor.",field:"Demo case title",states:["Open","Resolved"],action:"Resolve mock dispute",result:"Resolved"},
    support:{intro:"Triage demonstration support tickets. No messages leave this browser.",field:"Ticket subject",states:["Open","Resolved"],action:"Resolve ticket",result:"Resolved"},
    blogs:{intro:"Draft, preview and mark sample editorial entries as published locally.",field:"Article title",states:["Draft","Published"],action:"Publish demo entry",result:"Published"},
    email:{intro:"Review sample inbound messages for this isolated demo.",field:"Message subject",states:["Unread","Read"],action:"Mark read",result:"Read"},
    "email/campaigns":{intro:"Draft and mark test campaigns as simulated. No emails are sent.",field:"Campaign name",states:["Draft","Simulated"],action:"Simulate campaign",result:"Simulated"},
    "email/contacts":{intro:"Use only fictional contacts and placeholder email addresses.",field:"Fictional contact name",states:["Subscribed","Unsubscribed"],action:"Unsubscribe sample contact",result:"Unsubscribed"},
    "email/segments":{intro:"Manage local sample segment definitions.",field:"Segment name",states:["Active","Disabled"],action:"Disable segment",result:"Disabled"},
    banners:{intro:"Stage promotion banners here; the demo storefront remains fixed.",field:"Banner title",states:["Active","Disabled"],action:"Hide banner",result:"Disabled"},
    home:{intro:"Reorder sections in the sample layout. This is an admin preview only.",field:"Section name",states:["Active","Disabled"],action:"Hide section",result:"Disabled"},
    series:{intro:"Review and edit the iPhone series groupings staged for this demo.",field:"Collection name",states:["Active","Disabled"],action:"Hide series",result:"Disabled"},
    menus:{intro:"Stage and reorder links before publishing a real store.",field:"Link name",states:["Active","Disabled"],action:"Hide link",result:"Disabled"},
    staff:{intro:"Review local role assignment examples; this doesn’t create user accounts.",field:"Fictional staff name",states:["Active","Disabled"],action:"Deactivate sample role",result:"Disabled"}
  };
  function generic(k){
    const def=pages[k],items=model[k];
    return card("<h2>"+escape(all.find(a=>a[0]===k)[1])+"</h2>"+help(def.intro)+table(["Reference","Name","Details","Status","Actions"],items.map((r,i)=>[escape(r.id),escape(r.title),escape(r.detail),badge(r.status),'<div class="ad-cluster">'+(r.status!==def.result?button(def.action,"generic-status",r.id):"")+button("Edit","generic-edit",r.id)+((k==="home"||k==="menus")&&i>0?button("Move up","generic-up",r.id):"")+'</div>'])))+card("<h2>"+(preview?"Edit entry":"Add demo entry")+"</h2>"+form("generic-save",'<div class="ad-form-grid">'+input(def.field,"title",items.find(r=>r.id===preview)?.title??"","text",'required maxlength="90"')+input("Details","detail",items.find(r=>r.id===preview)?.detail??"","text",'maxlength="140"')+choice("Status","status",def.states,items.find(r=>r.id===preview)?.status??def.states[0])+'</div>',preview,"Save sample entry"));
  }
  function metrics(k){
    const rows=allOrders(),sales=rows.filter(eligible),gross=sales.reduce((s,o)=>s+o.total,0);
    if(k==="live")return card('<h2>Browser activity</h2>'+help("This is not live traffic. It shows only actions made in this demonstration browser.")+activity());
    if(k==="email/reports")return '<div class="ad-kpis">'+kpi("Drafts",model["email/campaigns"].filter(x=>x.status==="Draft").length)+kpi("Simulations",model["email/campaigns"].filter(x=>x.status==="Simulated").length)+kpi("Actual emails sent",0)+kpi("Sample contacts",model["email/contacts"].length)+'</div>'+card('<h2>Campaign activity</h2>'+help("No delivery, click or open metrics are collected.")+activity());
    return '<div class="ad-kpis">'+kpi("Eligible sale orders",sales.length)+kpi("Sample sales",price(gross))+kpi("Average order",price(sales.length?gross/sales.length:0))+kpi("Orders after checkout",rows.filter(isCheckout).length)+'</div>'+card('<div class="ad-row"><h2>Sample order report</h2>'+button("Export orders CSV","orders-csv")+'</div>'+table(["Order","Customer","Status","Total","Time"],summaryRows(rows)));
  }
  function setup(k){
    if(k==="image-library"){
      const images=["iphone-12","iphone-12-pro","iphone-13","iphone-14-pro","iphone-15-pro-max","iphone-17-pro-max-orange","iphone-17-pro-max-navy"];
      return card('<h2>Local storefront images</h2>'+help("Reusable reference photos; no upload or cloud storage is connected.")+table(["Preview","Filename"],images.map(x=>['<img class="ad-image" src="./assets/'+x+'.webp" alt="'+x+'">',x+".webp"])));
    }
    if(k==="settings"||k==="email/settings"){
      const v=model.settings,mail=k==="email/settings";
      return card("<h2>"+(mail?"Sender preview":"India store preference")+"</h2>"+help(mail?"Demo sender identity only. No mailbox or sending provider.":"Currency INR and time zone Asia/Kolkata are fixed for this demo.")+form("save-settings",mail?input("Sample sender name","sender",v.sender,"text",'required maxlength="80"'):'<div class="ad-form-grid">'+input("Store display name","store",v.store,"text",'required maxlength="70"')+input("Local market","city",v.city,"text",'required maxlength="80"')+input("Currency / time zone","fixed","INR / Asia/Kolkata","text","readonly")+'</div>',"","Save demo settings"))+(mail?"":card('<h2>Reset demo</h2>'+help("Clears simulated checkout orders and admin changes in this browser and restores the seeded dataset. No production data is affected.")+form("reset",input('Type RESET to confirm',"confirm","","text",'required maxlength="5" autocomplete="off"'),"","Reset local demo")));
    }
    const sku=model.products[0];
    return card('<h2>Prepare a sample '+(k==="stock-sync"?"stock adjustment":"product import")+'</h2>'+help(k==="shopify-import"?"Simulates a Shopify import locally. No connection or store token.":k==="stock-sync"?"Preview one local stock change and apply it with explicit confirmation. No cross-store sync.":"Simulate a local catalogue update without contacting an inventory source.")+
      form("stage-import",'<div class="ad-form-grid">'+input("Demo SKU","sku",sku?.sku??"","text",'required maxlength="50"')+input("Sample quantity","stock",sku?.stock??0,"number",'required min="0" max="9999" step="1"')+'</div>',"","Preview sample change"))+
      (preview?card('<h2>Dry-run preview</h2>'+table(["SKU","Before","After"],[[escape(preview.sku),escape(preview.before),escape(preview.after)]])+button("Apply to demo inventory","apply-import","","primary")):"")+
      card('<h2>Previous simulations</h2>'+ (model.imports.length?'<ul class="ad-checklist">'+model.imports.slice(0,5).map(e=>'<li>'+escape(e)+'</li>').join("")+'</ul>':help("No local import has been applied.")));
  }
  function body(){
    if(!current)return dashboard();
    if(current==="orders")return ordersPage();
    if(current==="inventory")return inventory();
    if(current==="returns")return returns();
    if(["analytics","live","reports","email/reports"].includes(current))return metrics(current);
    if(Object.hasOwn(pages,current))return generic(current);
    return setup(current);
  }
  function show(){
    if(!ctx)return;
    const a=ctx.root;
    if(!unlocked()){
      a.innerHTML='<main class="ad-login" id="content" tabindex="-1"><div class="ad-card"><a href="#home">← Back to storefront</a><div class="ad-brow" style="margin-top:13px">India store · shared demo</div><h1>'+escape(ctx.brand.name)+' admin</h1><p class="ad-sub">Enter the demo password to preview the LeHart-style operations console for KPHB, Hyderabad.</p>'+(feedback?'<div class="ad-banner ad-alert" role="alert">'+escape(feedback)+'</div>':'')+form("login",input("Demo password","password","","password",'required autocomplete="off"'),"","Unlock demo admin")+'<p class="ad-note">Sandbox preview only. The password is not production authentication. No private or live information is stored here.</p></div></main>';
      return;
    }
    const c=counts(),t=current?all.find(x=>x[0]===current)[1]:"Operations Hub";
    a.innerHTML='<div class="ad-shell"><header class="ad-top"><button class="ad-btn ad-menu" data-ad-action="toggle-menu" aria-label="Admin menu" aria-expanded="'+mobileMenu+'" aria-controls="ad-nav">☰</button><a class="ad-brand" href="#admin"><span class="ad-logo">'+escape(ctx.brand.monogram)+'</span>'+escape(ctx.brand.name)+' admin</a><form class="ad-search" role="search" data-ad-form="top-search"><input class="ad-field" name="q" type="search" aria-label="Search admin orders" placeholder="Search orders, products or tracking" value="'+escape(current==="orders"?query:"")+'"><button class="ad-btn" type="submit">Search</button></form><div class="ad-top-actions"><a href="#home">View store</a>'+button("Log out","logout")+'</div></header><div class="ad-frame"><nav class="ad-nav '+(mobileMenu?"open":"")+'" id="ad-nav" aria-label="Admin sections">'+Object.entries(sections).map(([group,links])=>'<p>'+group+'</p>'+links.map(([path,label,ico])=>'<a href="'+href(path)+'" '+(path===current?'aria-current="page"':'')+'><span class="ad-nicon" aria-hidden="true">'+ico+'</span><span>'+escape(label)+'</span>'+(c[path]?'<span class="ad-ncount">'+c[path]+'</span>':'')+'</a>').join("")).join("")+'</nav><main class="ad-main" id="content" tabindex="-1"><div class="ad-page-head"><div><div class="ad-brow">India demo · '+escape(model.settings.city)+'</div><h1>'+escape(t)+'</h1><p class="ad-sub">Browser-only sandbox · ₹ INR · Asia/Kolkata</p></div>'+badge("Demo workspace")+'</div>'+(feedback?'<p class="ad-banner" role="status">'+escape(feedback)+'</p>':'')+body()+'</main></div></div>';
  }
  function mount(next,route){
    const suffix=String(route||"").split("?")[0], params=new URLSearchParams(String(route||"").split("?")[1]||"");
    if(ctx?.root!==next.root||current!==suffix){query="";filter="";preview="";feedback="";mobileMenu=false;openOrder="";}
    ctx=next;
    current=all.some(([x])=>x===suffix)?suffix:"";
    if(params.has("q"))query=params.get("q").slice(0,160);
    model=getData();document.title=ctx.brand.name+" · Demo admin";
    show();
  }
  function readForm(f){return Object.fromEntries(Array.from(new FormData(f),([k,v])=>[k,String(v).trim()]));}
  function setOrder(o,next){
    if(!o.synthetic)return ctx.setOrders(ctx.getOrders().map(old=>old.id===o.id?next:old));
    model.orders=model.orders.map(old=>old.id===o.id?next:old);
    return setData();
  }
  function exportCsv(){
    const protect=v=>'"'+String(v??"").replace(/^\s*[=+\-@\t\r]/,m=>"'"+m).replace(/"/g,'""')+'"';
    const rows=[["order","sample_customer","status","total_inr","time_ist"],...allOrders().map(o=>[o.id,o.customer||"Demo checkout customer",o.status,o.total,time(o.at)])];
    const url=URL.createObjectURL(new Blob([rows.map(r=>r.map(protect).join(",")).join("\r\n")],{type:"text/csv;charset=utf-8"}));
    const a=document.createElement("a");a.href=url;a.download="apple-for-you-demo-orders.csv";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),0);
  }
  function rerenderAt(target){show();if(target)document.querySelector(target)?.focus({preventScroll:true});}
  document.addEventListener("submit",e=>{
    const f=e.target,name=f.dataset.adForm;if(!name||!ctx)return;
    e.preventDefault();const values=readForm(f),key=f.dataset.adKey;feedback="";
    if(name==="login"){
      if(values.password!==DEMO_PASSWORD){feedback="Incorrect demo password.";show();document.querySelector('[name="password"]')?.focus();return;}
      if(!lock(true)){feedback="Session storage is unavailable. The demo cannot unlock.";show();return;}
      show();document.querySelector("#content")?.focus({preventScroll:true});return;
    }
    if(!unlocked())return;
    if(name==="top-search"){const hash=href("orders")+(values.q?"?q="+encodeURIComponent(values.q.slice(0,160)):"");if(location.hash===hash){query=values.q.slice(0,160);show();}else location.hash=hash;return;}
    if(name==="update-order"){
      const o=allOrders().find(x=>x.id===key);if(!o||!activeStates.includes(values.status))return;
      if(setOrder(o,{...o,status:values.status,courier:values.courier.slice(0,50),tracking:values.tracking.slice(0,50)})){
        openOrder=o.id;feedback="Demo order saved.";persistEvent(o.id+" updated to "+values.status);
      }else feedback="Could not save demo order in this browser.";
    }else if(name==="save-product"){
      const priceValue=Number(values.price),qty=Number(values.stock),old=model.products.find(p=>p.id===key);
      if(!values.name||!values.sku||!Number.isSafeInteger(priceValue)||priceValue<0||priceValue>2000000||!Number.isSafeInteger(qty)||qty<0||qty>9999||!["Listed","Draft"].includes(values.status))return;
      if(model.products.some(p=>p.sku.toLowerCase()===values.sku.toLowerCase()&&p.id!==key)){feedback="That demo SKU already exists.";show();return;}
      const next={...(old||{id:id("MOCK"),storage:[128],colours:["Black"],series:"Demo"}),name:values.name.slice(0,100),sku:values.sku.slice(0,50),price:priceValue,stock:qty,status:values.status,note:values.note.slice(0,220)};
      model.products=old?model.products.map(p=>p.id===key?next:p):[next,...model.products];preview="";feedback="Demo product saved.";persistEvent(next.name+" updated in products");
    }else if(name==="generic-save"&&Object.hasOwn(pages,current)){
      const def=pages[current],old=model[current].find(r=>r.id===key);if(!values.title||!def.states.includes(values.status))return;
      const next={id:old?.id??id("SIM"),title:values.title.slice(0,90),detail:values.detail.slice(0,140),status:values.status};
      model[current]=old?model[current].map(r=>r.id===key?next:r):[next,...model[current]];preview="";feedback="Sample entry saved.";persistEvent(next.title+" saved in "+current);
    }else if(name==="stage-import"){
      const p=model.products.find(x=>x.sku.toLowerCase()===values.sku.toLowerCase()),after=Number(values.stock);
      if(!p||!Number.isSafeInteger(after)||after<0||after>9999){feedback="Enter an existing demo SKU and a whole stock quantity.";show();return;}
      preview={id:p.id,sku:p.sku,before:p.stock,after};
    }else if(name==="save-settings"){
      if(current==="email/settings"&&values.sender)model.settings.sender=values.sender.slice(0,80);
      if(current==="settings"&&values.store&&values.city)Object.assign(model.settings,{store:values.store.slice(0,70),city:values.city.slice(0,80)});
      feedback="Demo settings saved.";persistEvent("Local demo settings saved");
    }else if(name==="reset"){
      if(values.confirm!=="RESET"){feedback="Type RESET exactly to confirm.";show();return;}
      if(!ctx.setOrders([])){feedback="Demo browser storage is unavailable; reset was not applied.";show();return;}
      model=seed(ctx);if(setData())feedback="Demo reset. Seeded examples restored and browser checkout orders cleared.";
    }
    rerenderAt("#content");
  });
  document.addEventListener("input",e=>{
    if(!ctx||!unlocked()||!e.target.hasAttribute("data-ad-query"))return;
    query=e.target.value.slice(0,160);
    if(current==="orders"){const r=document.querySelector("#ad-order-list");if(r)r.innerHTML=orderRows();}
    if(current==="inventory"){const r=document.querySelector("#ad-products-list");if(r)r.innerHTML=table(["Product","SKU","Sample price","On hand","Listing",""],productRows());}
  });
  document.addEventListener("change",e=>{
    if(!ctx||!unlocked()||!e.target.hasAttribute("data-ad-filter"))return;
    filter=e.target.value;show();document.querySelector("[data-ad-filter]")?.focus();
  });
  document.addEventListener("click",e=>{
    const b=e.target.closest("[data-ad-action]");if(!b||!ctx||!unlocked())return;
    const action=b.dataset.adAction,key=b.dataset.adKey;feedback="";
    if(action==="toggle-menu"){mobileMenu=!mobileMenu;show();document.querySelector(".ad-menu")?.focus();return;}
    if(action==="logout"){lock(false);show();return;}
    if(action==="orders-csv"){exportCsv();return;}
    if(action==="product-edit"||action==="generic-edit"){preview=key;rerenderAt('[data-ad-form="save-product"] input,[data-ad-form="generic-save"] input');return;}
    if((action==="generic-status"||action==="generic-up")&&Object.hasOwn(pages,current)){
      const list=model[current],i=list.findIndex(r=>r.id===key);
      if(i>=0&&action==="generic-up"&&i>0){[list[i-1],list[i]]=[list[i],list[i-1]];feedback="Sample order updated.";persistEvent(current+" arrangement changed.");}
      if(i>=0&&action==="generic-status"){
        const def=pages[current],r=list[i];r.status=def.result;
        if(current==="draft-orders"&&!r.createdOrder){
          const p=model.products.find(p=>p.stock>0)||model.products[0];r.createdOrder=id("DEMO");
          model.orders.unshift({id:r.createdOrder,total:p.price,status:"New",at:now(),synthetic:true,customer:"Fictional walk-in",lines:[{id:p.id,size:p.storage[0],grade:"Good",colour:p.colours[0],qty:1}]});
        }
        feedback="Mock action recorded.";persistEvent(r.title+" → "+r.status);
      }
    }else if(action==="request-return"){
      const o=allOrders().find(x=>x.id===key);
      if(!o||!["Shipped","Complete","Refunded"].includes(o.status)){feedback="Use a shipped or completed demo order to start a return.";show();return;}
      if(model.returns.some(x=>x.title===o.id&&!["Rejected","Restocked"].includes(x.status))){feedback="An open demo return already exists for this order.";show();return;}
      model.returns.unshift({id:id("RET"),title:o.id,detail:"Sample return or service request",status:"Requested",productId:o.lines[0]?.id,qty:1});persistEvent("Sample return opened for "+o.id);location.hash=href("returns");return;
    }else if(action==="return-status"){
      const [rid,status]=key.split("|"),r=model.returns.find(x=>x.id===rid), allowed={Requested:["Approved","Rejected"],Approved:["Received"],Received:["Restocked","Service"],Service:["Serviced"],Serviced:["Restocked"]};
      if(!r||!allowed[r.status]?.includes(status))return;
      if(status==="Restocked"){const p=model.products.find(p=>p.id===r.productId);if(p)p.stock+=r.qty;}
      r.status=status;feedback="Demo return updated. No payment changed.";persistEvent(r.id+" → "+status);
    }else if(action==="apply-import"&&preview&&typeof preview==="object"){
      const p=model.products.find(x=>x.id===preview.id);
      if(!p||p.stock!==preview.before){feedback="Sample stock changed; preview again first.";preview="";show();return;}
      model.imports.unshift(p.sku+": "+p.stock+" → "+preview.after+" at "+time(now()));p.stock=preview.after;preview="";feedback="Applied to sandbox inventory only.";persistEvent("Sample stock adjusted for "+p.sku);
    }
    rerenderAt("#content");
  });
  window.PhoneDemoAdmin={mount};
})();
