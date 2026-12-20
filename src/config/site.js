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
    'Clínica odontológica en Huánuco: odontopediatría, ortodoncia, carillas, endodoncia, limpieza y blanqueamiento dental para niños y adultos. Agenda tu cita por WhatsApp.',

  telefono: '+51990980113',
  telefonoVisible: '+51 990 980 113',
  whatsapp: '51990980113', // citas y consultas
  // Sin correo confirmado: déjalo vacío y no se muestra en la web.
  // Cuando la clínica tenga uno real, escríbelo aquí y aparecerá solo.
  email: '',

  direccion: {
    calle: 'Jr. 28 de Julio 844',
    referencia: 'Pje. Perricholi 129, frente a la RENIEC',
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

  // Datos del titular para Aviso legal / Privacidad.
  // El RUC 20601159067 (Centro Odontológico San Martín de Porres E.I.R.L.) figura en SUNAT
  // con BAJA DE OFICIO desde el 31/01/2025, por eso NO se usa. Cuando la clínica dé su
  // razón social y RUC actuales, escríbelos aquí y aparecerán solos.
  titular: {
    razonSocial: '',
    ruc: '',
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
