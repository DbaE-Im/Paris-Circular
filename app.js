const LOGO="assets/logo.png";
const P={check:'<path d="M20 6L9 17l-5-5"/>',box:'<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="M3.27 6.96L12 12.01l8.73-5.05M12 22.08V12"/>',tag:'<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><circle cx="7" cy="7" r="1.5"/>',pin:'<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',heart:'<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>',recycle:'<path d="M17 1l4 4-4 4M3 11V9a4 4 0 0 1 4-4h14M7 23l-4-4 4-4M21 13v2a4 4 0 0 1-4 4H3"/>',camera:'<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',chart:'<path d="M12 20V10M18 20V4M6 20v-4"/>',shirt:'<path d="M8 3L3 6l2 4 3-1v12h8V9l3 1 2-4-5-3a4 4 0 0 1-8 0z"/>',home:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/>',list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',next:'<path d="M5 12h14M12 5l7 7-7 7"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',truck:'<path d="M1 3h15v13H1zM16 8h4l3 3v5h-7z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>'};
const ic=(n,s=20,c='currentColor')=>`<span class="ico"><svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg></span>`;
const circ=(n,d,bg,fg)=>`<span class="circ" style="width:${d}px;height:${d}px;background:${bg}">${ic(n,Math.round(d*.5),fg)}</span>`;
const logo=(w)=>`<a class="logo${w?' w':''}" href="#inicio"><img src="${LOGO}" alt="Paris"><span>Circular</span></a>`;

/* ---------- datos demo ---------- */
const STEPS=['Registrada','Entregada en tienda','En validación','Aprobada','Cupón liberado'];
const DEST={Nuevo:'Reventa',Bueno:'Reventa',Usado:'Reciclaje'};
const S={n:6,cur:'W-0001',val:null,estado:'Bueno',talla:'M',foto:null,checks:[1,1,1,1,1],
 items:[
  {code:'W-0001',prenda:'Polo algodón',talla:'M',estado:'Bueno',cliente:'Daniela T.',destino:'Reventa',p:2,mine:1,accion:'Reventa'},
  {code:'W-0002',prenda:'Casaca jean',talla:'L',estado:'Usado',cliente:'A. Salazar',destino:'Reciclaje',p:5,accion:'Reparar'},
  {code:'W-0003',prenda:'Vestido',talla:'S',estado:'Nuevo',cliente:'L. Pérez',destino:'Reventa',p:5,accion:'Reventa'},
  {code:'W-0004',prenda:'Pantalón',talla:'M',estado:'Usado',cliente:'M. Rojas',destino:'Donación',p:5,accion:'Donar'},
  {code:'W-0005',prenda:'Camisa',talla:'L',estado:'Bueno',cliente:'C. Vega',destino:'Reventa',p:5,accion:'Reventa'}]};
const item=c=>S.items.find(i=>i.code===c);
const tagE=e=>`<span class="tag ${e==='Bueno'?'t-g':e==='Usado'?'t-o':'t-c'}">${e}</span>`;
const tagD=d=>`<span class="tag ${d==='Reventa'?'t-g':d==='Donación'?'t-o':'t-c'}">${d}</span>`;
function toast(m){const t=document.getElementById('toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),2600);}
const go=h=>{location.hash=h;};

/* ---------- QR decorativo ---------- */
function qr(code,size=160){const N=21;let h=0;for(const ch of code)h=(h*31+ch.charCodeAt(0))>>>0;const rnd=()=>{h=(h*1664525+1013904223)>>>0;return h/4294967296};
 let r='';const fin=(x,y)=>`<rect x="${x}" y="${y}" width="7" height="7" fill="#0A3D62"/><rect x="${x+1}" y="${y+1}" width="5" height="5" fill="#E8F6FB"/><rect x="${x+2}" y="${y+2}" width="3" height="3" fill="#0A3D62"/>`;
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const inF=(x<8&&y<8)||(x>N-9&&y<8)||(x<8&&y>N-9);if(!inF&&rnd()>.52)r+=`<rect x="${x}" y="${y}" width="1" height="1" fill="#0A3D62"/>`;}
 return `<svg width="${size}" height="${size}" viewBox="0 0 ${N} ${N}" role="img" aria-label="Código QR de ejemplo ${code}">${r}${fin(0,0)}${fin(N-7,0)}${fin(0,N-7)}</svg>`;}

/* ---------- vistas: login ---------- */
function vLogin(){return `<div class="login"><section class="l">
 <div style="position:absolute;top:32px;left:40px">${logo(1)}</div>
 <h2>Moda con<br>segunda vida</h2><p>Entrega tu ropa usada y dale una nueva oportunidad.</p>
 <ul>${['Entrega tu ropa en tiendas Paris','Recibe cupones de descuento','Reduce tu impacto ambiental'].map(t=>`<li>${circ('check',32,'#fff','#3BB273')}${t}</li>`).join('')}</ul></section>
 <section class="r">${logo(0)}<h1>Iniciar sesión</h1><p class="sub">Ingresa con tu cuenta Paris</p>
 <form data-form="login"><div class="field"><label for="em">Correo electrónico</label><input id="em" type="email" placeholder="nombre@correo.com" autocomplete="email"></div>
 <div class="field"><label for="pw">Contraseña</label><input id="pw" type="password" placeholder="••••••••" autocomplete="current-password"></div>
 <button class="btn p" type="submit">Ingresar ${ic('next',16)}</button></form>
 <p class="alt">¿No tienes cuenta? <a data-act="toast:Registro de cuentas no disponible en la demo">Crear cuenta</a></p>
 <p class="alt">¿Eres personal de tienda? <a data-act="go:panel">Ingresar al panel de tienda</a></p></section></div>`;}

/* ---------- vistas: cliente ---------- */
const NAVC=[['inicio','Inicio'],['estado','Mis entregas'],['mi-impacto','Impacto']];
function cShell(act,body){const on=h=>(h===act||(act==='registrar'&&h==='estado')||(act==='resumen'&&h==='estado'))?' on':'';
 return `<header class="hdr">${logo(0)}<label class="search">${ic('search',20,'#6B7280')}<input placeholder="Buscar prendas, entregas..." aria-label="Buscar"></label>
 <nav class="nav" aria-label="Principal">${NAVC.map(([h,t])=>`<a href="#${h}" class="${on(h).trim()}">${t}</a>`).join('')}</nav><span class="circ av" title="Daniela T.">DT</span></header>
 <main class="wrap">${body}</main>
 <nav class="bnav" aria-label="Móvil"><a href="#inicio" class="${act==='inicio'?'on':''}">${ic('home',24)}Inicio</a><a href="#registrar" class="${act==='registrar'?'on':''}">${ic('camera',24)}Registrar</a><a href="#mi-impacto" class="${act==='mi-impacto'?'on':''}">${ic('chart',24)}Impacto</a></nav>`;}
function vInicio(){const mine=S.items.filter(i=>i.mine);const cup=mine.filter(i=>i.p>=5).length*15;
 return cShell('inicio',`<section class="hero"><div class="ph"></div><div class="ov"></div><div class="tx"><h1>Dale una segunda vida<br>a tu ropa</h1><p>Entrega tu ropa usada en tiendas Paris y recibe un cupón de descuento.</p><a class="btn w" href="#registrar">Registrar prenda ${ic('next',16)}</a></div>
 <div class="chipcard"><b>Entrega y gana</b><span>Recibe cupones por tu ropa</span></div></section>
 <div class="kpis">${[[mine.length+2,'prendas entregadas','shirt','#E8F6FB','#00A9E0'],['S/ '+(45+cup),'en cupones','tag','#E6F6EE','#3BB273'],['12 kg','ropa desviada','recycle','#FEF1E3','#F2994A']].map(k=>`<div class="card kpi">${circ(k[2],48,k[3],k[4])}<div><b>${k[0]}</b><span>${k[1]}</span></div></div>`).join('')}</div>
 <h2 class="sec-h">¿Cómo funciona?</h2><div class="steps">${[['camera','Registra tu prenda','Con foto, talla y estado','#00A9E0'],['pin','Elige tu tienda','Paris más cercana','#3BB273'],['tag','Entrega y recibe tu cupón','Al validar tu prenda','#F2994A']].map((s,i)=>`<div class="card step">${circ(s[0],52,'#E8F6FB',s[3])}<span class="n">${i+1}</span><h3>${s[1]}</h3><p>${s[2]}</p></div>`).join('')}</div>`);}
function vRegistrar(){const cc=(arr,key,cls)=>`<div class="chips" role="group">${arr.map(v=>`<button type="button" class="chip ${cls||''} ${S[key]===v?'on':''}" data-act="set:${key}:${v}">${v}</button>`).join('')}</div>`;
 return cShell('registrar',`<h1 class="h1">Registrar prenda</h1><p class="sub">Cuéntanos sobre la prenda que quieres entregar</p>
 <div class="two reg"><label class="drop" style="cursor:pointer">${S.foto?`<img src="${S.foto}" alt="Foto de la prenda">`:`<div>${circ('camera',80,'#E8F6FB','#00A9E0').replace('class="circ"','class="circ" style="margin:auto;')}<h3>Subir foto de la prenda</h3><p>Arrastra una imagen o haz clic aquí</p><span class="btn s sm" style="height:44px;padding:0 24px;font-size:14px">Seleccionar archivo</span></div>`}<input type="file" id="foto" accept="image/*" hidden></label>
 <form class="card form" data-form="registrar"><div class="field"><label for="tp">Tipo de prenda</label><input id="tp" placeholder="Polo, casaca, jean..." required></div>
 <div class="field"><label>Talla</label>${cc(['XS','S','M','L','XL'],'talla')}</div>
 <div class="field"><label>Estado de la prenda</label>${cc(['Nuevo','Bueno','Usado'],'estado','gr')}</div>
 <div class="note">${ic('shield',24,'#00A9E0')}<span>La tienda validará el estado de tu prenda antes de liberar el cupón.</span></div>
 <div><button class="btn p" type="submit">Ver destino sugerido ${ic('next',16)}</button></div></form></div>`);}
function vResumen(){const it=item(S.cur)||S.items[0];
 return cShell('resumen',`<div style="display:flex;gap:16px;align-items:center">${circ('check',56,'#3BB273','#fff')}<div><h1 class="h1">¡Prenda registrada!</h1><p class="sub" style="margin-top:2px">Código ${it.code}</p></div></div>
 <div class="res"><div><div class="card">${[['recycle','Destino sugerido','Según el estado de la prenda',tagD(it.destino),'#E6F6EE','#3BB273'],['pin','Punto de entrega','Tienda Paris más cercana','<span class="tag t-c">Jockey Plaza</span>','#E8F6FB','#00A9E0'],['tag','Cupón estimado','Se libera al validar la prenda','<span class="tag t-o">Pendiente</span>','#FEF1E3','#F2994A']].map(r=>`<div class="row">${circ(r[0],52,r[4],r[5])}<div><h4>${r[1]}</h4><p>${r[2]}</p></div>${r[3]}</div>`).join('')}</div>
 <div style="display:flex;gap:20px;margin-top:30px;flex-wrap:wrap"><a class="btn p" href="#estado">Generar código QR ${ic('next',16)}</a><a class="btn s" href="#inicio">Volver al inicio</a></div></div>
 <div class="card qrbox"><div class="q">${qr(it.code,170)}</div><b>Código QR de entrega</b><p class="sub" style="font-size:12px">Preséntalo en la tienda Paris · demo</p></div></div>`);}
function vEstado(){const it=item(S.cur)||S.items[0];const p=it.p;const lib=p>=5;
 const st=STEPS.map((t,i)=>{const done=i<p,cur=i===p;return `<div class="st ${done?'done':cur?'cur':''}"><span class="circ">${done?ic('check',24,'#fff'):i+1}</span>${t}</div>`}).join('');
 const lis=['Sin manchas ni roturas','Cierres y botones completos','Limpia y sin olor','Coincide con el estado declarado'];
 return cShell('estado',`<h1 class="h1">Estado de tu prenda</h1><p class="sub">Código ${it.code} · ${it.prenda} · Talla ${it.talla}</p>
 <div class="card stepper">${st}</div>
 <div class="est"><div class="card" style="padding:24px"><div style="display:flex;justify-content:space-between;align-items:center"><h3 class="h3" style="color:var(--navy)">Validación ${lib?'completada':'en curso'}</h3><span class="tag ${lib?'t-g':it.rej?'t-o':'t-o'}">${lib?'Aprobada':it.rej?'Rechazada':'En revisión'}</span></div>
 <p class="sub" style="margin:10px 0 22px;font-size:13px">${it.rej?'La prenda no cumple los criterios. Puedes recogerla o donarla en tienda.':lib?'La tienda aprobó tu prenda y liberó tu cupón.':'La tienda revisará que tu prenda esté en buen estado antes de liberar tu cupón.'}</p>
 <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px 24px">${lis.map(t=>`<div class="chk"><span class="box ${lib?'on':''}">${lib?ic('check',16,'#fff'):''}</span>${t}</div>`).join('')}</div>
 <p style="font-size:13px;color:var(--mu);margin-top:26px">${lib?'Listo para usar en tu próxima compra.':'Tiempo estimado: hasta 24 horas'}</p></div>
 <div class="card" style="padding:24px"><div style="display:flex;gap:16px;align-items:center">${circ('tag',48,lib?'#E6F6EE':'#FEF1E3',lib?'#3BB273':'#F2994A')}<b style="color:var(--navy)">Tu cupón</b></div>
 <div style="font-size:52px;font-weight:700;margin:22px 0 14px;color:${lib?'#3BB273':'#C9CED6'}">S/ 15</div><span class="tag ${lib?'t-g':'t-o'}">${lib?'Liberado':'Pendiente'}</span>
 <p style="font-size:13px;color:var(--mu);margin-top:16px">${lib?'Código: PARIS-'+it.code.slice(2):'Se libera solo si la prenda es aprobada.'}</p></div></div>
 <div style="display:flex;gap:20px;margin-top:30px;flex-wrap:wrap"><a class="btn p" href="#inicio">Volver al inicio</a><a class="btn s" href="#estado">Ver mis entregas</a></div>
 <p style="font-size:13px;color:var(--mu);margin-top:20px">Si la prenda no cumple, te avisaremos el motivo y podrás recogerla o donarla.</p>
 <p style="font-size:12px;color:var(--mu);margin-top:24px">Tip de la demo: abre el <a data-act="go:recepcion" style="color:var(--cy);cursor:pointer;font-weight:600">panel de tienda</a>, recibe y aprueba esta prenda, y vuelve aquí para ver el cupón liberado.</p>`);}
function vMiImpacto(){const mine=S.items.filter(i=>i.mine);return cShell('mi-impacto',`<h1 class="h1">Tu impacto</h1><p class="sub">Lo que lograste al darle una segunda vida a tu ropa</p>
 <div class="kpis">${[[mine.length+2,'prendas entregadas','shirt','#E8F6FB','#00A9E0'],['12 kg','ropa desviada','recycle','#FEF1E3','#F2994A'],['S/ '+(45+mine.filter(i=>i.p>=5).length*15),'en cupones','tag','#E6F6EE','#3BB273']].map(k=>`<div class="card kpi">${circ(k[2],48,k[3],k[4])}<div><b>${k[0]}</b><span>${k[1]}</span></div></div>`).join('')}</div>
 <p class="sub" style="margin-top:22px;font-size:12px">Datos de demostración.</p>`);}

/* ---------- vistas: tienda ---------- */
const NAVT=[['panel','Panel','home'],['recepcion','Recepción','box'],['validacion','Validación','shield'],['clasificacion','Clasificación','list'],['impacto','Impacto','chart']];
const TIT={panel:'Panel',recepcion:'Recepción de prendas',validacion:'Validación de prenda',clasificacion:'Clasificación',impacto:'Impacto y trazabilidad'};
function tShell(act,body){return `<div class="shop"><aside class="side">${logo(1)}${NAVT.map(([h,t,i])=>`<a href="#${h}" class="${h===act?'on':''}">${ic(i,22)}${t}</a>`).join('')}
 <div class="me"><span class="circ">ST</span><div><b>Admin tienda</b>Paris Jockey Plaza</div></div></aside>
 <div class="main"><div class="top"><h1>${TIT[act]}</h1><label class="search">${ic('search',20,'#6B7280')}<input placeholder="Buscar prenda o código" aria-label="Buscar"></label><a class="btn o sm" href="#inicio" title="Ir al sitio del cliente">Vista cliente</a></div><div class="pg">${body}</div></div></div>`;}
const kp=(v,l,i,bg,fg)=>`<div class="card kpi">${circ(i,48,bg,fg)}<div><b>${v}</b><span>${l}</span></div></div>`;
function vPanel(){const rows=S.items.slice(-4).reverse();return tShell('panel',`<div class="k4">${kp('128','prendas recibidas','box','#E8F6FB','#00A9E0')}${kp('62%','a reventa','tag','#E6F6EE','#3BB273')}${kp('34 kg','a reciclaje','recycle','#FEF1E3','#F2994A')}${kp('41','donadas','heart','#E8F6FB','#0A3D62')}</div>
 <h2 class="h3">Últimas recepciones</h2><div class="tbl"><table><thead><tr><th>Código</th><th>Prenda</th><th>Estado</th><th>Destino</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${r.code}</td><td>${r.prenda}</td><td>${tagE(r.estado)}</td><td>${tagD(r.destino)}</td></tr>`).join('')}</tbody></table></div><p class="sub" style="font-size:12px">Datos de demostración.</p>`);}
function vRecepcion(){const it=item(S.rc||S.cur)||S.items[0];
 return tShell('recepcion',`<div class="recep"><div class="scan"><div>${circ('box',80,'#E8F6FB','#00A9E0').replace('class="circ"','class="circ" style="margin:auto;')}<h3 style="margin-top:16px;color:var(--navy)">Escanear código QR</h3><p class="sub" style="font-size:13px">Apunta la cámara al QR del cliente</p></div></div>
 <div><form class="find" data-form="buscar"><div class="field"><label for="cd">Código de prenda</label><input id="cd" value="${it.code}" placeholder="W-0001"></div><button class="btn p" style="height:44px" type="submit">Buscar ${ic('search',16)}</button></form>
 <div class="card detail"><div class="im">${ic('shirt',80,'#00A9E0')}</div><div class="kv"><span>Prenda</span><b>${it.prenda}</b><span>Talla</span><b>${it.talla}</b><span>Estado declarado</span><b>${it.estado}</b><span>Cliente</span><b>${it.cliente}</b><span></span><span><span class="tag ${it.p>=5?'t-g':'t-o'}">${it.p>=5?'Ya validada':'Pendiente de validación'}</span></span></div>
 <div style="grid-column:1/-1;display:flex;gap:20px;flex-wrap:wrap"><button class="btn p" data-act="recibir:${it.code}">Confirmar recepción ${ic('next',16)}</button><button class="btn o" data-act="rechazar:${it.code}">Rechazar</button></div></div></div></div>`);}
function vValidacion(){const it=item(S.val)||S.items.find(i=>i.p>=1&&i.p<5)||S.items[0];S.val=it.code;const LI=['Sin manchas','Sin roturas ni descosidos','Cierres y botones completos','Limpia y sin olor','Talla y etiqueta legibles'];const ok=S.checks.every(Boolean);
 return tShell('validacion',`<div class="val"><div class="card vpad"><div style="background:var(--lt);border-radius:14px;height:180px;display:grid;place-items:center">${ic('shirt',100,'#00A9E0')}</div><div class="kv" style="margin-top:20px;grid-template-columns:130px 1fr"><span>Código</span><b>${it.code}</b><span>Prenda</span><b>${it.prenda}</b><span>Talla</span><b>${it.talla}</b><span>Estado declarado</span><b>${it.estado}</b><span>Cliente</span><b>${it.cliente}</b></div></div>
 <div><div class="card" style="padding:24px"><h2 class="h3">Lista de inspección</h2><div style="display:grid;gap:16px;margin:22px 0">${LI.map((t,i)=>`<button class="chk" data-act="chk:${i}" aria-pressed="${!!S.checks[i]}"><span class="box ${S.checks[i]?'on':''}">${S.checks[i]?ic('check',16,'#fff'):''}</span>${t}</button>`).join('')}</div>
 <div style="display:grid;grid-template-columns:auto 1fr;gap:24px;align-items:start"><div class="field"><label>Estado verificado</label><div class="chips">${['Nuevo','Bueno','Usado'].map(v=>`<button class="chip gr ${S.estado===v?'on':''}" data-act="set:estado:${v}">${v}</button>`).join('')}</div></div><div class="field"><label for="ob">Observaciones</label><textarea id="ob" placeholder="Opcional"></textarea></div></div>
 ${S.estado===it.estado?'<span class="tag t-g" style="margin-top:6px">Coincide con lo declarado</span>':'<span class="tag t-o" style="margin-top:6px">Difiere de lo declarado</span>'}</div>
 <div style="display:flex;gap:20px;margin-top:24px;flex-wrap:wrap"><button class="btn g" ${ok?'':'disabled'} data-act="aprobar:${it.code}">Aprobar y liberar cupón ${ic('check',16)}</button><button class="btn o" data-act="rechazar:${it.code}">Rechazar</button></div>
 <p class="sub" style="font-size:13px;margin-top:14px">${ok?'':'Marca todos los puntos de la lista para aprobar. '}El cupón de S/ 15 se libera solo con la aprobación. Si se rechaza, se notifica el motivo al cliente.</p></div></div>`);}
function vClasif(){const A=['Reventa','Reparar','Donar'];const cl=['g','p','or'];
 return tShell('clasificacion',`<div class="chips">${['Todas','Pendientes','Clasificadas'].map((t,i)=>`<button class="chip ${S.fil===t||(!S.fil&&i===1)?'on':''}" style="min-width:120px" data-act="fil:${t}">${t}</button>`).join('')}</div>
 <div class="tbl"><table><thead><tr><th>Código</th><th>Prenda</th><th>Estado</th><th>Acción</th></tr></thead><tbody>${S.items.filter(i=>i.p>=5||S.fil==='Todas').map(r=>`<tr><td>${r.code}</td><td>${r.prenda}</td><td>${tagE(r.estado)}</td><td><div class="acts">${A.map((a,k)=>`<button class="btn sm ${r.accion===a?cl[k]:'o'}" data-act="acc:${r.code}:${a}">${a}</button>`).join('')}</div></td></tr>`).join('')}</tbody></table></div>
 <div style="text-align:right"><button class="btn p" data-act="guardar">Guardar clasificación ${ic('check',16)}</button></div>`);}
function vImpacto(){const m=[['Jul',90],['Ago',140],['Sep',110],['Oct',190],['Nov',160],['Dic',230]];
 return tShell('impacto',`<div class="k3">${kp('320 kg','ropa desviada','recycle','#E8F6FB','#00A9E0')}${kp('5','org. aliadas','heart','#E6F6EE','#3BB273')}${kp('41','prendas donadas','box','#FEF1E3','#F2994A')}</div>
 <div class="imp"><div class="card" style="padding:24px"><h2 class="h3" style="font-size:16px">kg desviados por mes</h2><div class="bars">${m.map(([l,h])=>`<div><i style="height:${h}px" title="${h} kg"></i>${l}</div>`).join('')}</div></div>
 <div class="tbl" style="align-self:start"><table><thead><tr><th>Destino</th><th>kg</th><th>Estado</th></tr></thead><tbody><tr><td>Cáritas</td><td>41</td><td><span class="tag t-o">En ruta</span></td></tr><tr><td>Reciclador</td><td>34</td><td><span class="tag t-g">Entregado</span></td></tr><tr><td>Reventa</td><td>245</td><td><span class="tag t-c">En tienda</span></td></tr></tbody></table></div></div><p class="sub" style="font-size:12px">Datos de demostración.</p>`);}

/* ---------- router y eventos ---------- */
const V={login:vLogin,inicio:vInicio,registrar:vRegistrar,resumen:vResumen,estado:vEstado,'mi-impacto':vMiImpacto,panel:vPanel,recepcion:vRecepcion,validacion:vValidacion,clasificacion:vClasif,impacto:vImpacto};
function render(){const h=(location.hash||'#login').slice(1);const f=V[h]||vLogin;document.getElementById('app').innerHTML=f();window.scrollTo(0,0);document.title='Paris Circular · '+(TIT[h]||h.charAt(0).toUpperCase()+h.slice(1));}
addEventListener('hashchange',render);
function keep(){const y=scrollY;render();scrollTo(0,y);}
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;const [a,x,y]=b.dataset.act.split(':');
 if(a==='go')go(x);else if(a==='toast')toast(b.dataset.act.slice(6));
 else if(a==='set'){S[x]=y;keep();}
 else if(a==='chk'){S.checks[+x]=S.checks[+x]?0:1;keep();}
 else if(a==='fil'){S.fil=x;keep();}
 else if(a==='acc'){item(x).accion=y;keep();}
 else if(a==='guardar'){toast('Clasificación guardada');go('impacto');}
 else if(a==='recibir'){const it=item(x);if(it.p<2)it.p=2;S.val=x;S.checks=[1,1,1,1,1];toast('Recepción confirmada: '+x);go('validacion');}
 else if(a==='rechazar'){const it=item(x);it.rej=1;toast('Prenda '+x+' rechazada. Se notificó al cliente.');go('panel');}
 else if(a==='aprobar'){const it=item(x);it.p=5;it.rej=0;toast('Prenda aprobada. Cupón de S/ 15 liberado.');go('clasificacion');}});
document.addEventListener('change',e=>{if(e.target.id==='foto'&&e.target.files[0]){const r=new FileReader();r.onload=()=>{S.foto=r.result;const t=document.getElementById('tp')?.value;keep();if(t)document.getElementById('tp').value=t;};r.readAsDataURL(e.target.files[0]);}});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target.dataset.form;
 if(f==='login')go('inicio');
 else if(f==='registrar'){const code='W-'+String(S.n++).padStart(4,'0');const tp=document.getElementById('tp').value.trim()||'Prenda';S.items.push({code,prenda:tp.charAt(0).toUpperCase()+tp.slice(1),talla:S.talla,estado:S.estado,cliente:'Daniela T.',destino:DEST[S.estado],p:1,mine:1,accion:DEST[S.estado]==='Reventa'?'Reventa':'Reparar'});S.cur=code;S.foto=null;go('resumen');}
 else if(f==='buscar'){const c=document.getElementById('cd').value.trim().toUpperCase();const it=item(c);if(it){S.rc=c;keep();}else toast('No se encontró la prenda '+c);}});
render();