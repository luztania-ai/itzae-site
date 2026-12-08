// Configuración del sitio. Edita aquí precios, textos y WhatsApp.
// type: "pp" = precio por persona (niños <8 años 50%) | "opt" = opciones por duración (per:"persona" o "unidad") | "group" = precio de grupo hasta N personas + extra por persona
window.CFG = {
  brand: "Itzae Beach Club Bacalar",
  whatsapp: "529831262702",
  currency: "MXN",
  address: "Av. Costera No. 423, Col. Magisterial, C.P. 77939, Bacalar, Q. Roo",
  hours: "Todos los días de 9:00 a 19:00 · Salidas de tours de 9:00 a 17:00",
  depositPct: 20,
  services: [
    {id:"acceso", name:"Day Pass", type:"pp", price:50, img:"img/n_swings.jpg",
     desc:"Acceso a la laguna, muelle, hamacas y columpios en el agua, mesas, sillas, baños, vestidores y regaderas."},
    {id:"daypass-plus", name:"Day Pass Plus", type:"pp", price:100, img:"img/n_ham1.jpg",
     desc:"Todo lo del Day Pass con la experiencia ampliada. Pregúntanos qué incluye al reservar."},
    {id:"kayak", name:"Kayak sencillo y paddle board", type:"opt", per:"persona", img:"img/n_kayak.jpg",
     desc:"Renta individual para recorrer la laguna a tu ritmo.",
     options:[{label:"1 hora",price:150},{label:"2 horas",price:250},{label:"3 horas o más",price:300}]},
    {id:"kayak-doble", name:"Kayak doble", type:"opt", per:"unidad", img:"img/p128.jpg",
     desc:"Para remar en pareja o en familia.",
     options:[{label:"1 hora",price:250},{label:"2 horas",price:400},{label:"3 horas o más",price:500}]},
    {id:"jetski", name:"Moto acuática (jet ski)", type:"opt", per:"unidad", img:"img/p143.jpg",
     desc:"Renta de jet ski, capacidad hasta 2 personas.",
     options:[{label:"1 persona · 30 min",price:1000},{label:"1 persona · 1 hora",price:1700},{label:"2 personas · 30 min",price:1200},{label:"2 personas · 1 hora",price:2000}]},
    {id:"tour-compartido", name:"Tour compartido", type:"pp", price:400, img:"img/n_aerial2.jpg",
     desc:"Recorrido en grupo por la laguna con salida cada hora."},
    {id:"tour-privado", name:"Tour privado sencillo", type:"group", price:3000, upTo:6, extra:500, duration:"3 horas", img:"img/n_aerial1.jpg",
     desc:"Pontón privado por 3 horas. Incluye aguas, refrescos, cervezas y ceviche."},
    {id:"tour-especial", name:"Tour especial compartido", type:"pp", price:900, img:"img/n_ham3.jpg",
     desc:"Experiencia especial en grupo por la laguna."},
    {id:"tour-especial-privado", name:"Tour especial privado", type:"group", price:6000, upTo:6, extra:1000, duration:"5 horas", img:"img/n_pareja.jpg",
     desc:"Tour privado de 5 horas para tu grupo."}
  ],
  extras: ["Transporte","Hospedaje"],
  horarios: ["Mañana (9–12)","Mediodía (12–15)","Tarde (15–17)","Me da igual"],
  apiBase: ""
};
