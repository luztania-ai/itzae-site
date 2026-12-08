(function(){
var C=window.CFG,EN=document.documentElement.lang==='en',L=EN?1:0,$=function(s){return document.querySelector(s)};
var D=C.discountPct,DEP=C.depositPct;
var T=function(es,en){return EN?en:es};
var money=function(n){return '$'+Math.round(n).toLocaleString(EN?'en-US':'es-MX')+' '+C.currency};
var tomorrow=function(){var d=new Date();d.setDate(d.getDate()+1);return d.toISOString().slice(0,10)};
var svc=function(id){return C.services.filter(function(s){return s.id===id})[0]};
var nm=function(s){return EN?s.nameEn:s.name};
var lbl=function(o){return EN?o.labelEn:o.label};
var wa=function(t){return 'https://wa.me/'+C.whatsapp+(t?'?text='+encodeURIComponent(t):'')};
var BX=$('#bx');

/* ---------- filtros de tarjetas ---------- */
document.querySelectorAll('.chips button').forEach(function(b){b.onclick=function(){
 document.querySelectorAll('.chips button').forEach(function(x){x.classList.toggle('on',x===b)});
 document.querySelectorAll('#cards .cd').forEach(function(c){c.classList.toggle('hide',b.dataset.f!=='all'&&c.dataset.cat!==b.dataset.f)})}});

/* ---------- vídeos: pausa los que no se ven ---------- */
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;if(e.isIntersecting){v.play&&v.play().catch(function(){})}else{v.pause&&v.pause()}})},{threshold:.15});document.querySelectorAll('video').forEach(function(v){io.observe(v)})}

/* ---------- video del hero: elige calidad según pantalla/conexión ---------- */
var hv=document.getElementById('hv');if(hv){var sd=window.innerWidth<700||(navigator.connection&&(navigator.connection.saveData||/2g/.test(navigator.connection.effectiveType||'')));hv.src=sd?hv.dataset.sd:hv.dataset.hd;hv.load();var pl=hv.play();pl&&pl.catch&&pl.catch(function(){})}

if(!BX)return;
var S={step:1,servicio:BX.dataset.sv||'',fecha:'',opt:'',horario:C.horarios[0][L],adultos:2,ninos:0,nombre:'',telefono:'',email:'',extras:[],notas:'',err:'',folio:'',hp:''};
if(S.servicio){S.step=2}
var optOf=function(s){return s&&s.options?s.options.filter(function(o){return o.label===S.opt})[0]:null};
var gross=function(){var s=svc(S.servicio);if(!s)return null;var n=S.adultos+S.ninos;
 if(s.type==='pp')return s.price*(S.adultos+S.ninos*0.5);
 if(s.type==='group')return s.price+Math.max(0,n-s.upTo)*s.extra;
 var o=optOf(s);return o?o.price*(s.per==='persona'?n:1):null};
var calc=function(){var g=gross();if(g==null)return null;var d=Math.round(g*D/100),t=g-d;return{g:g,d:d,t:t,dep:Math.round(t*DEP/100)}};
var svNameEs=function(){var s=svc(S.servicio),o=optOf(s);return s.name+(o?' · '+o.label:'')};
var svNameL=function(){var s=svc(S.servicio),o=optOf(s);return nm(s)+(o?' · '+lbl(o):'')};
var fmt=function(d){return d?new Date(d+'T12:00').toLocaleDateString(EN?'en-US':'es-MX',{weekday:'long',day:'numeric',month:'long',year:'numeric'}):''};
var hrOf=function(){return S.horario};
var msg=function(){var c=calc();return T('Hola, soy ','Hi, I am ')+S.nombre+T('. Hice una pre-reserva',', I made a pre-booking')+(S.folio?' ('+T('folio ','no. ')+S.folio+')':'')+' '+T('en ','at ')+C.brand+':\n• '+T('Servicio: ','Experience: ')+svNameL()+'\n• '+T('Fecha: ','Date: ')+fmt(S.fecha)+' ('+hrOf()+')\n• '+T('Personas: ','Guests: ')+S.adultos+T(' adulto(s)',' adult(s)')+(S.ninos?', '+S.ninos+T(' niño(s)',' child(ren)'):'')+'\n'+(S.extras.length?'• '+T('Extras: ','Extras: ')+S.extras.join(', ')+'\n':'')+(c?'• '+T('Total con '+D+'% web: ','Total with '+D+'% web discount: ')+money(c.t)+' · '+T('anticipo ','deposit ')+money(c.dep)+'\n':'')+(S.notas?'• '+T('Notas: ','Notes: ')+S.notas+'\n':'')+T('Quedo atento(a) para terminar el proceso.','Looking forward to completing the process.')};
var stepper=function(n){return '<div class="stp" aria-label="'+T('Paso ','Step ')+n+T(' de 4',' of 4')+'">'+[1,2,3,4].map(function(i){return '<i class="'+(i<=n?'on':'')+'"></i>'}).join('')+'</div>'};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};

function draw(){var e=S.err?'<div class="err" role="alert">'+S.err+'</div>':'<div class="err"></div>',h='',s=svc(S.servicio);
 if(S.step===1){h=stepper(1)+'<h3 class="s">'+T('1. Elige tu experiencia','1. Choose your experience')+'</h3><p class="hint">'+T('Puedes cambiarla después.','You can change it later.')+'</p><div class="opt">'+C.services.map(function(x){return '<button type="button" data-sv="'+x.id+'" class="'+(S.servicio===x.id?'on':'')+'"><img src="/img/'+x.img+'-640.webp" alt="" width="52" height="52"><span>'+esc(nm(x))+'<b>-'+D+'% web</b></span></button>'}).join('')+'</div>'+e+'<div class="nav"><span></span><button type="button" class="btn dk" data-go="2">'+T('Continuar','Continue')+'</button></div>'}
 if(S.step===2){if(s&&s.options&&!S.opt)S.opt=s.options[0].label;
  h=stepper(2)+'<h3 class="s">'+T('2. Fecha y personas','2. Date and guests')+'</h3><p class="hint">'+esc(s?nm(s):'')+'</p><div class="f">'+(s&&s.options?'<div><label for="fo">'+T('Duración / opción','Duration / option')+'</label><select id="fo">'+s.options.map(function(o){return '<option value="'+esc(o.label)+'" '+(o.label===S.opt?'selected':'')+'>'+esc(lbl(o))+' — '+money(o.price*(100-D)/100)+'</option>'}).join('')+'</select></div>':'')+
  '<div class="f2"><div><label for="f1">'+T('Fecha','Date')+'</label><input id="f1" type="date" min="'+tomorrow()+'" value="'+S.fecha+'"></div><div><label for="f2">'+T('Horario preferido','Preferred time')+'</label><select id="f2">'+C.horarios.map(function(x){return '<option '+(x[L]===S.horario?'selected':'')+'>'+x[L]+'</option>'}).join('')+'</select></div></div>'+
  '<div class="f2"><div><label>'+T('Adultos','Adults')+'</label><div class="cnt"><button type="button" data-c="adultos" data-d="-1" aria-label="'+T('Menos adultos','Fewer adults')+'">−</button><b>'+S.adultos+'</b><button type="button" data-c="adultos" data-d="1" aria-label="'+T('Más adultos','More adults')+'">+</button></div></div><div><label>'+T('Niños (menores de 8)','Children (under 8)')+'</label><div class="cnt"><button type="button" data-c="ninos" data-d="-1" aria-label="'+T('Menos niños','Fewer children')+'">−</button><b>'+S.ninos+'</b><button type="button" data-c="ninos" data-d="1" aria-label="'+T('Más niños','More children')+'">+</button></div></div></div>'+
  '<div><label>'+T('¿Necesitas algo más?','Need anything else?')+'</label><div class="chk">'+C.extras.map(function(x){return '<label><input type="checkbox" data-x="'+x[0]+'" '+(S.extras.indexOf(x[0])>-1?'checked':'')+'>'+x[L]+'</label>'}).join('')+'</div></div></div>'+e+'<div class="nav"><button type="button" class="btn gh" data-go="1">'+T('Atrás','Back')+'</button><button type="button" class="btn dk" data-go="3">'+T('Continuar','Continue')+'</button></div>'}
 if(S.step===3){h=stepper(3)+'<h3 class="s">'+T('3. Tus datos','3. Your details')+'</h3><p class="hint">'+T('Para contactarte y confirmar.','So we can contact you and confirm.')+'</p><div class="f"><div><label for="n1">'+T('Nombre completo','Full name')+'</label><input id="n1" autocomplete="name" value="'+esc(S.nombre)+'"></div><div class="f2"><div><label for="n2">WhatsApp / '+T('teléfono','phone')+'</label><input id="n2" type="tel" autocomplete="tel" value="'+esc(S.telefono)+'"></div><div><label for="n3">'+T('Correo (opcional)','Email (optional)')+'</label><input id="n3" type="email" autocomplete="email" value="'+esc(S.email)+'"></div></div><div><label for="n4">'+T('Comentarios (opcional)','Comments (optional)')+'</label><textarea id="n4" rows="3" maxlength="400">'+esc(S.notas)+'</textarea></div><input class="hp" id="n5" tabindex="-1" autocomplete="off" aria-hidden="true"></div>'+e+'<div class="nav"><button type="button" class="btn gh" data-go="2">'+T('Atrás','Back')+'</button><button type="button" class="btn dk" data-go="4">'+T('Revisar','Review')+'</button></div>'}
 if(S.step===4){var c=calc();h=stepper(4)+'<h3 class="s">'+T('4. Revisa tu pre-reserva','4. Review your pre-booking')+'</h3><p class="hint">'+T('Aún no está confirmada: te contactamos en menos de 24 horas. Se confirma con un anticipo del '+DEP+'%.','It is not confirmed yet: we contact you within 24 hours. It is confirmed with a '+DEP+'% deposit.')+'</p><div class="sm"><div><span>'+T('Experiencia','Experience')+'</span><b>'+esc(svNameL())+'</b></div><div><span>'+T('Fecha','Date')+'</span><b>'+fmt(S.fecha)+'</b></div><div><span>'+T('Horario','Time')+'</span><b>'+esc(S.horario)+'</b></div><div><span>'+T('Personas','Guests')+'</span><b>'+S.adultos+T(' adultos',' adults')+(S.ninos?' · '+S.ninos+T(' niños',' children'):'')+'</b></div>'+(S.extras.length?'<div><span>Extras</span><b>'+esc(S.extras.join(', '))+'</b></div>':'')+'<div><span>'+T('Nombre','Name')+'</span><b>'+esc(S.nombre)+'</b></div><div><span>'+T('Teléfono','Phone')+'</span><b>'+esc(S.telefono)+'</b></div>'+
  (c?'<div><span>'+T('Precio de lista','List price')+'</span><b>'+money(c.g)+'</b></div><div class="dc"><span>'+T('Descuento web ','Web discount ')+D+'%</span><b>−'+money(c.d)+'</b></div><div class="tt"><span>'+T('Total con descuento','Total after discount')+'</span><b>'+money(c.t)+'</b></div><div><span>'+T('Anticipo ','Deposit ')+DEP+'%</span><b>'+money(c.dep)+'</b></div>':'<div><span>'+T('Precio','Price')+'</span><b>'+T('Te cotizamos al contactarte','We quote you when we contact you')+'</b></div>')+'</div>'+e+'<div class="nav"><button type="button" class="btn gh" data-go="3">'+T('Atrás','Back')+'</button><button type="button" class="btn dk" id="send">'+T('Generar pre-reserva','Create pre-booking')+'</button></div>'}
 if(S.step===5){h='<div class="ok"><h3 class="s">'+T('¡Pre-reserva generada!','Pre-booking created!')+'</h3>'+(S.folio?'<div class="fo">'+esc(S.folio)+'</div>':'')+'<p class="hint">'+T('En menos de 24 horas te contactaremos para terminar tu proceso. Para ir más rápido, envíanos tu reserva por WhatsApp.','We will contact you within 24 hours to finish the process. To speed things up, send us your booking on WhatsApp.')+'</p><a class="btn wa" href="'+wa(msg())+'" target="_blank" rel="noopener">'+T('Enviar por WhatsApp','Send on WhatsApp')+'</a>'+(S.noSave?'<p class="err">'+T('No pudimos guardar tu reserva en línea; envíala por WhatsApp para que la recibamos.','We could not save your booking online; please send it on WhatsApp so we receive it.')+'</p>':'')+'<p style="margin-top:14px"><button type="button" class="btn gh" id="again">'+T('Hacer otra reserva','Make another booking')+'</button></p></div>'}
 BX.innerHTML=h}
function read(){var g=function(i){return document.getElementById(i)};
 if(S.step===2){if(g('fo'))S.opt=g('fo').value;S.fecha=g('f1').value;S.horario=g('f2').value}
 if(S.step===3){S.nombre=g('n1').value.trim();S.telefono=g('n2').value.trim();S.email=g('n3').value.trim();S.notas=g('n4').value.trim();S.hp=g('n5').value}}
function valid(to){if(to>1&&!S.servicio)return T('Elige una experiencia.','Choose an experience.');if(to>2&&!S.fecha)return T('Elige una fecha.','Choose a date.');if(to>2&&S.fecha<tomorrow())return T('Elige una fecha a partir de mañana.','Choose a date from tomorrow on.');if(to>3&&(!S.nombre||S.telefono.replace(/\D/g,'').length<8))return T('Escribe tu nombre y un teléfono válido.','Enter your name and a valid phone number.');return ''}
BX.addEventListener('click',function(ev){var t=ev.target.closest('button');if(!t)return;
 if(t.dataset.sv){S.servicio=t.dataset.sv;S.opt='';S.err='';draw();return}
 if(t.dataset.c){read();var k=t.dataset.c;S[k]=Math.max(k==='adultos'?1:0,S[k]+ +t.dataset.d);draw();return}
 if(t.dataset.go){var to=+t.dataset.go;read();S.err=to>S.step?valid(to):'';if(!S.err)S.step=to;draw();return}
 if(t.id==='again'){S.step=1;S.servicio=BX.dataset.sv||'';if(S.servicio)S.step=2;S.opt='';S.fecha='';S.nombre='';S.telefono='';S.email='';S.extras=[];S.notas='';S.folio='';S.err='';S.noSave=false;draw();return}
 if(t.id==='send'){t.disabled=true;t.textContent=T('Enviando…','Sending…');var c=calc();
  var pre=c?'[TOTAL '+Math.round(c.t)+'|ANT '+c.dep+'|DESC '+D+'%] ':'';
  var body={servicio:svNameEs(),fecha:S.fecha,horario:S.horario,adultos:S.adultos,ninos:S.ninos,nombre:S.nombre,telefono:S.telefono,email:S.email,extras:S.extras.join(', '),notas:(pre+S.notas).slice(0,600),website:S.hp||''};
  fetch((C.apiBase||'')+'/api/reservas',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)}).then(function(r){return r.json().then(function(d){if(!r.ok)throw new Error(d.error);S.folio=d.folio})}).catch(function(){S.noSave=true;S.folio=''}).then(function(){S.step=5;draw()})}});
BX.addEventListener('change',function(ev){if(ev.target.dataset.x){var x=ev.target.dataset.x;S.extras=ev.target.checked?S.extras.concat([x]):S.extras.filter(function(v){return v!==x})}});
function goBook(){var r=document.getElementById('reservar');r&&r.scrollIntoView({behavior:'smooth'})}

/* tarjetas y buscador hero */
var cards=$('#cards');if(cards)cards.addEventListener('click',function(ev){var b=ev.target.closest('button[data-id]');if(b){S.servicio=b.dataset.id;S.opt='';S.err='';S.step=2;draw();goBook()}});
var bar=$('#bar');if(bar){$('#hf').min=tomorrow();bar.addEventListener('submit',function(ev){ev.preventDefault();S.servicio=$('#hs').value;S.opt='';S.fecha=$('#hf').value;S.adultos=Math.max(1,+$('#hp').value||1);S.err='';S.step=S.fecha?3:2;draw();goBook()})}
var pick=$('[data-pick]');if(pick)pick.addEventListener('click',function(){S.servicio=pick.dataset.pick;if(S.step<2)S.step=2});
draw();
})();
