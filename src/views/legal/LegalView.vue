<template>
  <main class="legal">
    <div class="container legal__inner">
      <p class="legal__updated">Última actualización: {{ SITE.ultimaActualizacionLegal }}</p>

      <!-- ===================== AVISO LEGAL ===================== -->
      <template v-if="tipo === 'aviso-legal'">
        <h1>Aviso legal</h1>

        <h2>1. Titular de la web</h2>
        <ul>
          <li><strong>Nombre comercial:</strong> {{ SITE.nombre }}</li>
          <li v-if="SITE.titular.razonSocial"><strong>Razón social:</strong> {{ SITE.titular.razonSocial }}</li>
          <li v-if="SITE.titular.ruc"><strong>RUC:</strong> {{ SITE.titular.ruc }}</li>
          <li><strong>Dirección:</strong> {{ SITE.direccion.calle }} ({{ SITE.direccion.referencia }}), {{ SITE.direccion.ciudad }}, Perú</li>
          <li><strong>Teléfono / WhatsApp:</strong> {{ SITE.telefonoVisible }}</li>
          <li v-if="SITE.email"><strong>Correo:</strong> {{ SITE.email }}</li>
        </ul>

        <h2>2. Objeto</h2>
        <p>Esta web informa sobre los servicios odontológicos de la clínica y facilita el contacto para agendar citas. El uso de la web implica la aceptación de este aviso legal.</p>

        <h2>3. Información de salud</h2>
        <p>Los contenidos de la web y del blog son informativos y no sustituyen una consulta, diagnóstico ni tratamiento por parte de un profesional de la salud. Ante cualquier molestia, acude a consulta.</p>

        <h2>4. Propiedad intelectual</h2>
        <p>Los textos, logotipos, imágenes y diseño de esta web pertenecen a su titular o se usan con autorización. No está permitida su reproducción sin permiso previo y por escrito.</p>

        <h2>5. Responsabilidad</h2>
        <p>Procuramos que la información sea correcta y esté actualizada, pero no garantizamos la ausencia de errores. No nos hacemos responsables del contenido de webs de terceros enlazadas desde aquí (por ejemplo, WhatsApp, Facebook, Instagram o mapas).</p>

        <h2>6. Libro de Reclamaciones</h2>
        <p>Conforme al Código de Protección y Defensa del Consumidor, puedes solicitar el Libro de Reclamaciones en nuestro local o escribirnos por WhatsApp al {{ SITE.telefonoVisible }}{{ SITE.email ? ` o a ${SITE.email}` : '' }}.</p>

        <h2>7. Legislación aplicable</h2>
        <p>Este aviso se rige por la legislación peruana.</p>
      </template>

      <!-- ===================== PRIVACIDAD ===================== -->
      <template v-else-if="tipo === 'privacidad'">
        <h1>Política de privacidad</h1>
        <p>En {{ SITE.nombre }} protegemos tus datos personales conforme a la Ley N.º 29733, Ley de Protección de Datos Personales, y su Reglamento (Decreto Supremo N.º 016-2024-JUS).</p>

        <h2>1. Responsable del tratamiento</h2>
        <p>{{ SITE.titular.razonSocial || SITE.nombre }}<template v-if="SITE.titular.ruc"> (RUC {{ SITE.titular.ruc }})</template>, con domicilio en {{ SITE.direccion.calle }}, {{ SITE.direccion.ciudad }}. Contacto: {{ SITE.telefonoVisible }}<template v-if="SITE.email"> · {{ SITE.email }}</template>.</p>

        <h2>2. Qué datos recogemos</h2>
        <ul>
          <li>Los que nos das en los formularios: nombre, teléfono, correo, servicio de interés y tu mensaje.</li>
          <li>Los que compartes al escribirnos por WhatsApp, teléfono o redes sociales.</li>
          <li>Datos de navegación anónimos, solo si aceptas las cookies de analítica (ver <RouterLink to="/politica-de-cookies">Política de cookies</RouterLink>).</li>
        </ul>
        <p>Te pedimos que no envíes por la web información médica detallada; la revisaremos contigo en consulta.</p>

        <h2>3. Para qué los usamos</h2>
        <ul>
          <li>Responder tus consultas y gestionar tu cita.</li>
          <li>Recordarte citas o controles, si nos lo pides.</li>
          <li>Mejorar la web con estadísticas anónimas (solo con tu consentimiento).</li>
        </ul>
        <p>No vendemos ni cedemos tus datos a terceros con fines comerciales.</p>

        <h2>4. Base legal y conservación</h2>
        <p>Tratamos tus datos con tu consentimiento al enviarnos el formulario o escribirnos. Los conservamos el tiempo necesario para atender tu solicitud y cumplir obligaciones legales (por ejemplo, la historia clínica según la normativa sanitaria).</p>

        <h2>5. Con quién se comparten</h2>
        <p>Al usar el formulario, el mensaje se abre en WhatsApp (Meta Platforms), que lo procesa según su propia política. Si aceptas la analítica, Google Analytics recibe datos de navegación. Estos proveedores pueden almacenar información fuera del Perú.</p>

        <h2>6. Tus derechos</h2>
        <p>Puedes ejercer tus derechos de acceso, rectificación, cancelación y oposición (ARCO) escribiéndonos por WhatsApp al {{ SITE.telefonoVisible }}{{ SITE.email ? ` o a ${SITE.email}` : '' }} con tu nombre y una copia de tu documento de identidad, o acudiendo a nuestro local. Si no quedas conforme con la respuesta, puedes acudir a la Autoridad Nacional de Protección de Datos Personales del Ministerio de Justicia y Derechos Humanos.</p>

        <h2>7. Seguridad</h2>
        <p>La web se sirve mediante conexión cifrada (HTTPS) y aplicamos medidas razonables para proteger tu información.</p>

        <h2>8. Menores de edad</h2>
        <p>Los datos de niños y niñas deben ser enviados por su padre, madre o tutor.</p>
      </template>

      <!-- ===================== COOKIES ===================== -->
      <template v-else-if="tipo === 'cookies'">
        <h1>Política de cookies</h1>
        <p>Las cookies son pequeños archivos que la web guarda en tu navegador. Aquí te contamos cuáles usamos.</p>

        <h2>Cookies y almacenamiento que usamos</h2>
        <div class="legal__table-wrap">
          <table>
            <thead>
              <tr><th>Nombre</th><th>Proveedor</th><th>Finalidad</th><th>Tipo</th></tr>
            </thead>
            <tbody>
              <tr><td>cookie-consent</td><td>Esta web</td><td>Recordar tu elección sobre cookies</td><td>Necesaria</td></tr>
              <tr><td>_ga, _ga_*</td><td>Google Analytics</td><td>Estadísticas anónimas de visitas</td><td>Analítica (opcional)</td></tr>
            </tbody>
          </table>
        </div>
        <p>Además, la web carga recursos de terceros (Google Fonts para la tipografía y OpenStreetMap/CARTO para el mapa) que pueden recibir tu dirección IP técnica.</p>

        <h2>Cómo cambiar tu elección</h2>
        <p>Puedes cambiar tu consentimiento cuando quieras:</p>
        <button type="button" class="legal__btn" @click="reabrir">Configurar cookies</button>
        <p>También puedes borrar las cookies desde la configuración de tu navegador.</p>
      </template>

      <p class="legal__back"><RouterLink to="/">← Volver al inicio</RouterLink></p>
    </div>
  </main>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import { SITE } from '@/config/site.js'
import { useConsent } from '@/composables/useConsent.js'

defineProps({ tipo: { type: String, required: true } })

const { reopen } = useConsent()
const reabrir = () => reopen()
</script>

<style scoped>
.legal {
  padding: 3rem 0 5rem;
  background: #fff;
  color: #1f2937;
}
.legal__inner { max-width: 780px; }
.legal h1 { font-size: 2rem; color: #0f3a6a; margin-bottom: 1rem; }
.legal h2 { font-size: 1.15rem; color: #134e86; margin: 2rem 0 0.5rem; }
.legal p, .legal li { line-height: 1.75; font-size: 1rem; }
.legal ul { padding-left: 1.25rem; list-style: disc; margin: 0.5rem 0; }
.legal li { margin-bottom: 0.25rem; }
.legal a { color: #134e86; font-weight: 700; }
.legal__updated { font-size: 0.85rem; color: #4b5563; }
.legal__table-wrap { overflow-x: auto; margin: 1rem 0; }
.legal table { width: 100%; border-collapse: collapse; font-size: 0.9rem; }
.legal th, .legal td { border: 1px solid #d1d5db; padding: 0.6rem; text-align: left; }
.legal th { background: #eef3fa; }
.legal__btn {
  background: #134e86; color: #fff; border: none; border-radius: 999px;
  padding: 0.6rem 1.25rem; font-weight: 700; cursor: pointer; font-family: inherit;
  margin: 0.5rem 0 1rem;
}
.legal__back { margin-top: 3rem; }
</style>
