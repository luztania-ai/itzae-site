// Configuración del sitio y del motor de reservas. Los precios son de lista; el descuento web (discountPct) se aplica en el motor.
// Este archivo lo genera el script de construcción: para cambiar precios, avísale a Claude o edita aquí los números.
window.CFG = {
 "brand": "Itzae Beach Club Bacalar",
 "whatsapp": "529831262702",
 "currency": "MXN",
 "address": "Av. Costera No. 423, Col. Magisterial, C.P. 77939, Bacalar, Q. Roo",
 "hoursEs": "Todos los días de 9:00 a 19:00 · Salidas de tours de 9:00 a 17:00",
 "hoursEn": "Every day 9:00 am – 7:00 pm · Tour departures 9:00 am – 5:00 pm",
 "depositPct": 20,
 "discountPct": 10,
 "apiBase": "",
 "extras": [
  [
   "Transporte",
   "Transport"
  ],
  [
   "Hospedaje",
   "Accommodation"
  ]
 ],
 "horarios": [
  [
   "Mañana (9–12)",
   "Morning (9–12)"
  ],
  [
   "Mediodía (12–15)",
   "Midday (12–3)"
  ],
  [
   "Tarde (15–17)",
   "Afternoon (3–5)"
  ],
  [
   "Me da igual",
   "No preference"
  ]
 ],
 "services": [
  {
   "id": "acceso",
   "name": "Day Pass",
   "nameEn": "Day Pass",
   "type": "pp",
   "img": "swings",
   "slug": "day-pass-bacalar",
   "slugEn": "day-pass",
   "price": 50
  },
  {
   "id": "daypass-plus",
   "name": "Day Pass Plus",
   "nameEn": "Day Pass Plus",
   "type": "pp",
   "img": "hamaca2",
   "slug": "day-pass-plus-bacalar",
   "slugEn": "day-pass-plus",
   "price": 100
  },
  {
   "id": "kayak",
   "name": "Kayak sencillo y paddle board",
   "nameEn": "Single kayak & paddle board",
   "type": "opt",
   "img": "kayak",
   "slug": "kayak-paddle-board-bacalar",
   "slugEn": "kayak-paddle-board",
   "per": "persona",
   "options": [
    {
     "label": "1 hora",
     "labelEn": "1 hour",
     "price": 150
    },
    {
     "label": "2 horas",
     "labelEn": "2 hours",
     "price": 250
    },
    {
     "label": "3 horas o más",
     "labelEn": "3 hours or more",
     "price": 300
    }
   ]
  },
  {
   "id": "kayak-doble",
   "name": "Kayak doble",
   "nameEn": "Double kayak",
   "type": "opt",
   "img": "kayakrojo2",
   "slug": "kayak-doble-bacalar",
   "slugEn": "double-kayak",
   "per": "unidad",
   "options": [
    {
     "label": "1 hora",
     "labelEn": "1 hour",
     "price": 250
    },
    {
     "label": "2 horas",
     "labelEn": "2 hours",
     "price": 400
    },
    {
     "label": "3 horas o más",
     "labelEn": "3 hours or more",
     "price": 500
    }
   ]
  },
  {
   "id": "jetski",
   "name": "Moto acuática (jet ski)",
   "nameEn": "Jet ski",
   "type": "opt",
   "img": "jetski",
   "slug": "jet-ski-bacalar",
   "slugEn": "jet-ski",
   "per": "unidad",
   "options": [
    {
     "label": "1 persona · 30 min",
     "labelEn": "1 rider · 30 min",
     "price": 1000
    },
    {
     "label": "1 persona · 1 hora",
     "labelEn": "1 rider · 1 hour",
     "price": 1700
    },
    {
     "label": "2 personas · 30 min",
     "labelEn": "2 riders · 30 min",
     "price": 1200
    },
    {
     "label": "2 personas · 1 hora",
     "labelEn": "2 riders · 1 hour",
     "price": 2000
    }
   ]
  },
  {
   "id": "tour-compartido",
   "name": "Tour compartido",
   "nameEn": "Shared tour",
   "type": "pp",
   "img": "aerial2",
   "slug": "tour-compartido-bacalar",
   "slugEn": "shared-tour",
   "price": 400
  },
  {
   "id": "tour-privado",
   "name": "Tour privado sencillo",
   "nameEn": "Private tour",
   "type": "group",
   "img": "aerial1",
   "slug": "tour-privado-bacalar",
   "slugEn": "private-tour",
   "price": 3000,
   "upTo": 6,
   "extra": 500
  },
  {
   "id": "tour-especial",
   "name": "Tour especial compartido",
   "nameEn": "Special shared tour",
   "type": "pp",
   "img": "amigos",
   "slug": "tour-especial-compartido-bacalar",
   "slugEn": "special-shared-tour",
   "price": 900
  },
  {
   "id": "tour-especial-privado",
   "name": "Tour especial privado",
   "nameEn": "Special private tour",
   "type": "group",
   "img": "pareja",
   "slug": "tour-especial-privado-bacalar",
   "slugEn": "special-private-tour",
   "price": 6000,
   "upTo": 6,
   "extra": 1000
  }
 ]
};
