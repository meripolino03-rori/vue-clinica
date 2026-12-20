// ============================================================
//  DATOS CENTRALES DE LA CLÍNICA
//  Cambia aquí y se actualiza en toda la web (navbar, footer,
//  contacto, datos estructurados, páginas legales...).
// ============================================================

export const SITE = {
  nombre: 'Clínica Dental San Martín de Porres',
  nombreCorto: 'San Martín de Porres',
  url: 'https://meripolino03-rori.github.io/vue-clinica',
  descripcion:
    'Clínica odontológica en Huánuco: odontopediatría, ortodoncia, implantes, limpieza y blanqueamiento dental para niños y adultos. Agenda tu cita por WhatsApp.',

  telefono: '+51990980113',
  telefonoVisible: '+51 990 980 113',
  whatsapp: '51990980113', // citas y consultas
  email: 'contacto@clinicasanmartin.pe', // ⚠️ verifica que este correo exista

  direccion: {
    calle: 'Jr. 28 de Julio 844',
    ciudad: 'Huánuco',
    region: 'Huánuco',
    pais: 'PE',
  },
  geo: { lat: -9.9298, lng: -76.2422 },

  horarios: [
    { dias: 'Lunes – Viernes', horas: '8am – 7pm', schema: { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '19:00' } },
    { dias: 'Sábados', horas: '8am – 2pm', schema: { days: ['Saturday'], opens: '08:00', closes: '14:00' } },
  ],

  redes: {
    facebook: 'https://www.facebook.com/joel.ayala.90038882/',
    instagram: 'https://www.instagram.com/dentalsanmartindeporres/',
  },

  // ⚠️ Completa con los datos reales del titular (aparecen en Aviso legal / Privacidad)
  titular: {
    razonSocial: '[RAZÓN SOCIAL DEL TITULAR]',
    ruc: '[RUC]',
  },

  // Google Analytics 4: pega tu ID (ej. 'G-XXXXXXXXXX').
  // Solo se carga si el visitante acepta las cookies de analítica.
  gaId: '',

  ultimaActualizacionLegal: '16 de diciembre de 2026',
}

/** Enlace de WhatsApp con mensaje prellenado */
export function waLink(mensaje = 'Hola, quisiera agendar una cita en la clínica.') {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(mensaje)}`
}

/** Texto único de la llamada a la acción principal */
export const CTA_TEXTO = 'Agendar cita por WhatsApp'
