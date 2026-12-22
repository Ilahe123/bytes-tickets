"use strict";
// DEMO prototipi: məlumatlar yalnız bu brauzerdə (localStorage) saxlanılır.
const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const norm=s=>String(s).toLocaleLowerCase("az").replace(/ə/g,"e").replace(/ı/g,"i").replace(/ö/g,"o").replace(/ü/g,"u").replace(/ğ/g,"g").replace(/ş/g,"s").replace(/ç/g,"c");
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem("bt_"+k))??d}catch{return d}};
const save=(k,v)=>{try{localStorage.setItem("bt_"+k,JSON.stringify(v))}catch{}};
const MON=["yan","fev","mar","apr","may","iyn","iyl","avq","sen","okt","noy","dek"];
const fmt=d=>{const[y,m,x]=d.split("-");return `${+x} ${MON[m-1]} ${y}`};
const at=c=>new Date(`${c.date}T${c.time}:00+04:00`); // Bakı vaxtı
const past=c=>at(c)<new Date();
const FEE=5;

// [id, ad, janr, şəhərlər, şəkil]
const ARTISTS=[["miri","Miri Yusif","Pop / Hip-hop","Bakı, Şəki, Lənkəran",1],["roya","Röya Ayxan","Pop","Bakı, Gəncə, Sumqayıt",1],["aygun","Aygün Kazımova","Pop","Bakı, Sumqayıt, Gəncə",1],["miro","Miro","Pop / Rep","Bakı, Şəki, Mingəçevir",1],["zamiq","Zamiq Hüseynov","Pop","Bakı"],["alim","Alim Qasımov","Muğam","Bakı"],["hiss","Hiss","Pop","Bakı"],["epi","Epi","Rep","Bakı"],["nigar","Nigar Camal","Pop","Bakı"],["tunzale","Tünzalə Ağayeva","Pop","Bakı"]];
const artist=id=>ARTISTS.find(a=>a[0]===id);

const C=(id,name,a,genre,city,venue,date,time,prices,cls="")=>({id,name,a,genre,city,venue,date,time,prices,cls});
const BK="Bakı Konqres Mərkəzi",HA="Heydər Əliyev Mərkəzi";
const SEED=[
 C("neon","Neon gecə","","Elektron","Bakı",BK,"2027-01-23","20:00",[85,55,35]),
 C("caz","Səhnədə caz","","Caz","Bakı","Bakı Caz Mərkəzi","2027-01-30","19:30",[75,45,30],"caz"),
 C("aku","Akustik axşam","","Akustik","Bakı","Beynəlxalq Muğam Mərkəzi","2027-02-06","19:00",[70,45,25],"aku")];
const hist=(a,rows)=>rows.forEach(([city,venue,date,p],i)=>SEED.push(C(a+i,artist(a)[1]+" konserti",a,artist(a)[2],city,venue,date,"20:00",p)));
const P1=[110,70,45],P2=[35,30,25],P3=[60,40,25];
hist("roya",[["Bakı",BK,"2026-12-12",P1],["Gəncə","Gəncə Filarmoniyası","2026-11-21",P2],["Sumqayıt",HA,"2026-10-24",P3]]);
hist("aygun",[["Bakı",BK,"2026-12-03",P1],["Sumqayıt",HA,"2026-11-10",P2],["Gəncə","Gəncə Mall","2026-09-15",P3]]);
hist("miri",[["Bakı",BK,"2026-12-25",P1],["Şəki",HA,"2026-11-17",P2],["Lənkəran",HA,"2026-10-11",P3]]);
hist("miro",[["Bakı",BK,"2026-12-11",P1],["Şəki",HA,"2026-11-07",P2],["Mingəçevir","Dram Teatr","2026-12-10",P3]]);

const concerts=()=>[...SEED,...load("added",[])].sort((a,b)=>at(a)-at(b));
const upcoming=()=>concerts().filter(c=>!past(c));
const find=id=>concerts().find(c=>c.id===id);
const who=c=>c.a?artist(c.a)[1]:"Müxtəlif ifaçılar";
const range=c=>`${Math.min(...c.prices)}–${Math.max(...c.prices)} AZN`;
const sold=id=>load("tickets",[]).filter(t=>t.cid===id&&t.status!=="Təsdiqləndi").map(t=>t.seat);
const ZONES=["VIP","Parter","Balkon"],ROW={VIP:"A",Parter:"B",Balkon:"C"};

const av=a=>a[4]?`<img class="av" src="img/${a[0]}.jpg" alt="">`:`<span class="av">${a[1][0]}</span>`;
const aCard=a=>`<a class="card artist" href="#/artist/${a[0]}">${av(a)}<span><b>${a[1]}</b><small>${a[2]} · ${a[3]}</small></span><i>›</i></a>`;
const slide=c=>`<a class="slide ${c.cls}" href="#/concert/${c.id}"><span class="tag">${esc(c.genre)}</span><h3>${esc(c.name)}</h3><p><b>${fmt(c.date)}</b> · ${c.time}<br>${esc(c.venue)}</p></a>`;
const cCard=c=>`<article class="card"><div class="row"><h2 style="margin:0">${esc(c.name)}</h2><b>${range(c)}</b></div><p class="m">${who(c)} · ${esc(c.genre)}<br>${esc(c.city)}, ${esc(c.venue)}<br>${fmt(c.date)}, ${c.time}</p><a class="btn buy" href="#/concert/${c.id}">${past(c)?"Ətraflı bax":"Biletlərə bax"}</a></article>`;
const list=(a,msg)=>a.length?`<div class="grid">${a.map(cCard).join("")}</div>`:`<div class="card"><p>🔍 ${msg}</p><a class="btn" href="#/concerts">Bütün konsertlərə bax</a></div>`;
const field=(n,l,t="text",v="",x="")=>`<label>${l}<input name="${n}" type="${t}" value="${esc(v)}" required ${x}></label>`;
const opts=(arr,v,l)=>`<option value="">${l}</option>`+[...new Set(arr)].map(x=>`<option ${x===v?"selected":""}>${esc(x)}</option>`).join("");

let order=load("order",null), otp=null;

const views={
"":()=>`<h2>Yaxın konsertlər</h2><div class="hero">${upcoming().slice(0,5).map(slide).join("")}</div><h2>Populyar müğənnilər</h2><div class="grid">${ARTISTS.map(aCard).join("")}</div>`,
menu:()=>["concerts|Konsertlər","foryou|Sizin üçün","companies|Kompaniyalar","support|Dəstək və qaydalar","admin|İdarəetmə (demo)"].map(x=>{const[h,t]=x.split("|");return`<a class="btn" href="#/${h}">${t}</a>`}).join(""),
foryou:()=>`<h1>Sizin üçün</h1>${list(upcoming().slice(0,3),"Hələ tövsiyə yoxdur.")}`,
companies:()=>`<h1>Kompaniyalar</h1><div class="card">Hazırda aktiv kompaniya yoxdur.</div>`,
concerts:(_,q)=>{const f=k=>q.get(k)||"",all=upcoming();
 const res=all.filter(c=>norm([c.name,who(c),c.city,c.venue,c.genre].join(" ")).includes(norm(f("q").trim()))&&(!f("city")||c.city===f("city"))&&(!f("genre")||c.genre===f("genre"))&&(!f("date")||c.date===f("date"))&&(!f("max")||Math.min(...c.prices)<=+f("max")));
 return `<h1>${f("q")?"Axtarış nəticələri":"Konsertlər"}</h1><form id="filter" class="filters"><input type="hidden" name="q" value="${esc(f("q"))}"><select name="city" aria-label="Şəhər">${opts(all.map(c=>c.city),f("city"),"Bütün şəhərlər")}</select><select name="genre" aria-label="Janr">${opts(all.map(c=>c.genre),f("genre"),"Bütün janrlar")}</select><input type="date" name="date" value="${esc(f("date"))}" aria-label="Tarix"><input type="number" name="max" min="0" value="${esc(f("max"))}" placeholder="Maks. qiymət, AZN" aria-label="Maksimum qiymət"></form>${list(res,"Təəssüf ki, axtarışınıza uyğun konsert tapılmadı. Axtarış sözünü dəyişərək yenidən cəhd edin.")}<h2>Keçmiş konsertlər</h2><div class="grid">${concerts().filter(past).reverse().slice(0,4).map(cCard).join("")}</div>`},
artist:id=>{const a=artist(id);if(!a)return"";const mine=concerts().filter(c=>c.a===id);
 const row=c=>`<div class="card" style="margin-bottom:10px"><div class="row"><b>${esc(c.city)}</b><span class="tag" style="margin:0;background:var(--l)">${range(c)}</span></div><div class="row"><small>${esc(c.venue)}</small><small>${fmt(c.date)}</small></div>${past(c)?'<button class="btn" disabled>Keçib</button>':`<a class="btn buy" href="#/seats/${c.id}">Bileti al</a>`}</div>`;
 const sec=(t,x)=>`<h2>${t}</h2>${x.map(row).join("")||'<p class="m">Hələlik tədbir yoxdur.</p>'}`;
 return (a[4]?`<img class="banner" src="img/${id}.jpg" alt="${a[1]}">`:`<div class="banner text"><small style="color:#fff">${a[2]}</small><h1>${a[1]}</h1></div>`)+`<p class="m">${a[2]} · ${a[3]}</p>`+sec("Yaxınlaşan konsertlər",mine.filter(c=>!past(c)))+sec("Son konsertlər",mine.filter(past).reverse())},
concert:id=>{const c=find(id);if(!c)return"";const full=sold(id).length>=36;
 return `<div class="hero">${slide(c)}</div><h1>${esc(c.name)}</h1><p>${who(c)}<br>${esc(c.city)}, ${esc(c.venue)}<br>${fmt(c.date)}, saat ${c.time}</p><div class="card">${ZONES.map((z,i)=>`<div class="row"><span>${z} <small>(${12-sold(id).filter(s=>s[0]===ROW[z]).length} yer)</small></span><b>${c.prices[i]} AZN</b></div>`).join("")}</div>${past(c)||full?`<button class="btn" disabled>${full?"Biletlər tükənib":"Konsert keçib"}</button>`:`<a class="btn dark" href="#/seats/${id}">Bilet al</a>`}`},
seats:id=>{const c=find(id);if(!c||past(c))return"";const s=sold(id),cur=order?.cid===id&&!s.includes(order.seat)?order:null;
 return `<small>Addım 1 / 2</small><h1>Yer seçimi</h1><div class="card"><div class="stage">SƏHNƏ</div>${ZONES.map((z,i)=>`<div class="zone ${z}"><div class="row"><b>${z}</b><b>${c.prices[i]} AZN</b></div><div class="seats">${Array.from({length:12},(_,n)=>{const k=ROW[z]+"-"+(n+1);return`<button data-seat="${k}" data-zone="${z}" data-price="${c.prices[i]}" aria-pressed="${cur?.seat===k}" ${s.includes(k)?"disabled":""}>${k}</button>`}).join("")}</div></div>`).join("")}</div>${cur?`<div class="card soft"><small>Seçilmiş yer</small><p class="total">${cur.zone} · ${cur.seat} / ${cur.price} AZN</p></div><a class="btn dark" href="#/pay">Ödənişə keç</a>`:'<button class="btn dark" disabled>Yer seçin</button>'}`},
pay:()=>{const c=order&&find(order.cid);if(!c)return"";
 return `<small>Addım 2 / 2</small><h1>Ödəniş</h1><div class="card" style="background:var(--d);color:#fff"><h2 style="margin:0">${esc(c.name)}</h2>${fmt(c.date)} · ${order.zone} · ${order.seat}</div><div class="card">${[["Bilet × 1",order.price],["Xidmət haqqı",4],["Ödənişin emal haqqı",1],["Elektron çatdırılma",0]].map(r=>`<div class="row"><span>${r[0]}</span><b>${r[1]} AZN</b></div>`).join("")}<div class="row total"><span>Yekun</span><span>${order.price+FEE} AZN</span></div></div><form id="payForm">${field("phone","Telefon nömrəsi","tel",load("user",{}).phone,'placeholder="+994 50 123 45 67" pattern="\\+?[0-9 ]{9,17}"')}<p class="m">Demo rejimi: kart məlumatı tələb olunmur, pul çıxılmır.</p><button class="btn yellow">Ödənişi tamamla</button></form>`},
otp:()=>otp?`<h1>Ödənişi təsdiqlə</h1><p class="card ok">Test SMS kodu: <b>${otp.code}</b></p><form id="otpForm">${field("code","6 rəqəmli SMS kodu","text","",'inputmode="numeric" maxlength="6" autocomplete="one-time-code"')}<button class="btn dark">Təsdiqlə</button><button type="button" class="btn" data-resend>Kodu yenidən göndər</button><p id="err" role="alert"></p></form>`:"",
done:id=>{const t=load("tickets",[]).find(t=>t.id===id);return t?`<h1>Sifariş tamamlandı!</h1>${ticket(t)}<a class="btn" href="#/">Əsas səhifəyə qayıt</a>`:""},
tickets:()=>{const t=load("tickets",[]),up=t.filter(x=>!past(x.c)),old=t.filter(x=>past(x.c));
 return `<h1>Biletlərim</h1>${t.length?`<h2>Yaxınlaşan tədbirlər</h2>${up.map(ticket).join("")}<h2>Keçmiş tədbirlər</h2>${old.map(ticket).join("")}`:'<div class="card">Hələ biletiniz yoxdur.<a class="btn" href="#/concerts">Konsert seç</a></div>'}`},
refund:id=>{const t=load("tickets",[]).find(t=>t.id===id);return t?`<h1>Bileti qaytar</h1><div class="card"><b>${esc(t.c.name)}</b><br>${t.id} · ${t.seat} · ${t.price} AZN</div><form id="refundForm" data-id="${id}"><label>Qaytarılma səbəbi<textarea name="why" required></textarea></label><button class="btn dark">Müraciəti göndər</button></form>`:""},
notes:()=>{const soon=load("tickets",[]).filter(t=>t.status==="Aktiv"&&!past(t.c)&&at(t.c)-Date.now()<=1728e5);
 return `<h1>Bildirişlər</h1>${soon.map(t=>`<div class="card soft">Xatırlatma! ${esc(t.c.name)} konsertinə az qalıb: ${fmt(t.c.date)}, ${t.c.time}, ${esc(t.c.venue)}. Biletinizi yoxlayın!</div>`).join("")||'<div class="card">Yeni bildiriş yoxdur. Konsertə 2 gün qalmış xatırlatma burada görünəcək.</div>'}`},
profile:()=>{const u=load("user",{}),cards=load("cards",[]);
 return `<h1>Profil məlumatlarım</h1><form id="profileForm">${field("name","Ad","text",u.name)}${field("surname","Soyad","text",u.surname)}${field("birth","Doğum tarixi","date",u.birth)}${field("email","E-mail","email",u.email)}${field("phone","Telefon nömrəsi","tel",u.phone)}<button class="btn">Yadda saxla</button></form><h2>Kartlarım (test)</h2>${cards.map(c=>`<div class="card">•••• ${c.last} <small>${c.exp}</small></div>`).join("")}<form id="cardForm">${field("last","Kartın yalnız son 4 rəqəmi","text","",'inputmode="numeric" pattern="[0-9]{4}" maxlength="4"')}${field("exp","Son istifadə tarixi","text","",'placeholder="AA/İİ" pattern="(0[1-9]|1[0-2])/[0-9]{2}"')}<button class="btn">Kart əlavə et</button></form><a class="btn" href="#/support">Dəstək və qaydalar</a>`},
support:()=>`<h1>Dəstək və qaydalar</h1>${[["Biletimi haradan əldə edə bilərəm?","“Biletlərim” bölməsindən."],["Biletimi necə yoxlaya bilərəm?","Sifariş nömrəsi və QR kod bilet kartındadır."],["Bileti geri qaytarmaq mümkündürmü?","Bilet kartından müraciət göndərin. Şərtlər tədbirə görə dəyişir."],["Ödənişdə problem olarsa?","Təkrar ödəməzdən əvvəl dəstəyə yazın."],["Konsertin vaxtı dəyişərsə?","Yeni tarix və qaytarma şərtləri barədə təşkilatçı məlumat verməlidir."],["Biletimi başqasına ötürə bilərəmmi?","Demo versiyada ötürmə yoxdur."]].map(q=>`<details class="card"><summary><b>${q[0]}</b></summary><p>${q[1]}</p></details>`).join("")}<h2>Əlaqə</h2><p>destek@bytes.example (nümunə)</p><form id="contactForm">${field("email","E-mail","email")}<label>Mesaj<textarea name="msg" required></textarea></label><button class="btn">Göndər (demo)</button></form><a class="btn" href="#/legal">Qaydalar və məxfilik</a>`,
legal:()=>`<h1>Qaydalar və məxfilik</h1><div class="card">Bu mətn prototip üçün nümunədir və hüquqi sənəd deyil.</div><div class="card">Alışdan əvvəl tarix, məkan və yaş həddini yoxlayın. Demo məlumatları yalnız bu brauzerdə saxlanılır.</div>`,
admin:()=>`<h1>İdarəetmə (demo)</h1><form id="addForm">${field("name","Konsertin adı")}<label>İfaçı<select name="a"><option value="">Müxtəlif ifaçılar</option>${ARTISTS.map(a=>`<option value="${a[0]}">${a[1]}</option>`).join("")}</select></label>${field("genre","Janr")}${field("city","Şəhər")}${field("venue","Məkan")}${field("date","Tarix","date")}${field("time","Saat","time")}${ZONES.map((z,i)=>field("p"+i,z+" qiyməti","number","",'min="1"')).join("")}<button class="btn dark">Əlavə et</button></form>${load("added",[]).map(c=>`<div class="card row">${esc(c.name)}<button class="pill" data-del="${c.id}">Sil</button></div>`).join("")}`
};
const ticket=t=>`<div class="card"><h2 style="margin-top:0">${esc(t.c.name)}</h2><p>${fmt(t.c.date)}, ${t.c.time}<br>${esc(t.c.city)}, ${esc(t.c.venue)}<br>${t.zone} · ${t.seat} · ${t.price+FEE} AZN<br>Sifariş: ${t.id}<br>Status: ${t.status} (demo)</p><div class="qr" data-qr="${t.id}"></div>${t.status==="Aktiv"&&!past(t.c)?`<a class="btn" href="#/refund/${t.id}">Qaytarılma müraciəti</a>`:""}</div>`;

function render(){
 const[path,query]=location.hash.slice(2).split("?"),[page,id]=path.split("/");
 const back='<button class="pill" data-back>← Geri</button>';
 const search=`<form class="search" id="searchForm" role="search"><a href="#/menu" aria-label="Menyu">☰</a><input name="q" placeholder="Konsert axtar" aria-label="Konsert axtar" value="${esc(new URLSearchParams(query).get("q")||"")}"><button aria-label="Axtar">🔍</button></form>`;
 $("#top").innerHTML=!page?`<a class="logo" href="#/">ByTeS</a>${search}<a class="av" style="border-radius:50%;width:38px;height:38px" href="#/profile" aria-label="Profil">👤</a>`:page==="concerts"?search+back:`<a class="logo" href="#/">ByTeS</a>${back}`;
 $("#app").innerHTML=(views[page||""]?.(id,new URLSearchParams(query)))||'<div class="card">Səhifə açıla bilmədi.<a class="btn" href="#/">Ana səhifə</a></div>';
 document.querySelectorAll("#nav a").forEach(a=>a.classList.toggle("on",a.hash===(page?"#/"+page:"#/")));
 document.querySelectorAll("[data-qr]").forEach(e=>window.QRCode?new QRCode(e,{text:"BYTES-DEMO:"+e.dataset.qr,width:128,height:128}):e.textContent=e.dataset.qr);
 scrollTo(0,0);
}
const go=h=>location.hash=h;
const newOtp=()=>otp={code:String(100000+crypto.getRandomValues(new Uint32Array(1))[0]%900000),until:Date.now()+12e4,tries:0,sent:(otp?.sent||0)+1};

document.addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b)return;const d=b.dataset;
 if("back"in d)history.length>1?history.back():go("#/");
 if(d.seat){order={cid:location.hash.split("/")[2],seat:d.seat,zone:d.zone,price:+d.price};save("order",order);const y=scrollY;render();scrollTo(0,y)}
 if("resend"in d){if(otp.sent>=3)$("#err").textContent="Təkrar göndərmə limiti bitdi.";else{newOtp();render()}}
 if(d.del){save("added",load("added",[]).filter(c=>c.id!==d.del));render()}
});
document.addEventListener("change",e=>{const f=e.target.closest("#filter");if(f)go("#/concerts?"+new URLSearchParams(new FormData(f)))});
document.addEventListener("submit",e=>{
 e.preventDefault();const f=e.target,v=Object.fromEntries(new FormData(f));
 if(f.id==="searchForm")go("#/concerts?"+new URLSearchParams(v));
 if(f.id==="payForm"){otp=null;newOtp();go("#/otp")}
 if(f.id==="otpForm"){
  const err=m=>$("#err").textContent=m;
  if(Date.now()>otp.until)return err("Kodun vaxtı bitib. Yeni kod istəyin.");
  if(otp.tries>=5)return err("Cəhd limiti bitdi.");
  if(v.code!==otp.code){otp.tries++;return err("Kod yanlışdır.")}
  if(sold(order.cid).includes(order.seat)){alert("Bu yer artıq satılıb. Başqa yer seçin.");return go("#/seats/"+order.cid)}
  const t={...order,id:"BT-"+Date.now().toString(36).toUpperCase(),c:find(order.cid),status:"Aktiv"};
  save("tickets",[...load("tickets",[]),t]);save("order",order=null);otp=null;location.replace("#/done/"+t.id);
 }
 if(f.id==="refundForm"){save("tickets",load("tickets",[]).map(t=>t.id===f.dataset.id?{...t,status:"Gözləmədə",why:v.why}:t));go("#/tickets")}
 if(f.id==="profileForm"){save("user",v);alert("Məlumatlar yadda saxlanıldı.")}
 if(f.id==="cardForm"){save("cards",[...load("cards",[]),v]);render()}
 if(f.id==="contactForm"){f.reset();alert("Demo: mesaj real olaraq göndərilmir.")}
 if(f.id==="addForm"){save("added",[...load("added",[]),C("x"+Date.now(),v.name,v.a,v.genre,v.city,v.venue,v.date,v.time,[+v.p0,+v.p1,+v.p2])]);alert("Konsert əlavə edildi.");render()}
});
addEventListener("hashchange",render);
render();
