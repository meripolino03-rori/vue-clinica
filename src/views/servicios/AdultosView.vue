<template>
    <main class="adults-page">

        <!-- HERO -->
        <section class="adults-hero">
            <div class="adults-hero__inner">
                <div class="adults-hero__content">
                    <span class="adults-hero__badge">
                        <i class="bi bi-award-fill" aria-hidden="true"></i> Atención Adultos
                    </span>
                    <h1>Recupera tu sonrisa con <em>confianza</em></h1>
                    <p>Evaluamos tu caso con calma y te explicamos cada opción antes de empezar: limpieza,
                        curaciones, endodoncia, carillas, ortodoncia y prótesis, en un solo lugar.</p>

                    <ul class="adults-hero__puntos">
                        <li><i class="bi bi-search-heart" aria-hidden="true"></i> Diagnóstico claro</li>
                        <li><i class="bi bi-clipboard2-check" aria-hidden="true"></i> Plan a tu medida</li>
                        <li><i class="bi bi-chat-heart" aria-hidden="true"></i> Te explicamos todo</li>
                    </ul>

                    <div class="adults-hero__acciones">
                        <a :href="whatsappUrl" target="_blank" rel="noopener" class="adults-hero__btn-primary">
                            <i class="bi bi-whatsapp" aria-hidden="true"></i> {{ CTA_TEXTO }}
                        </a>
                        <a href="#tratamientos" class="adults-hero__btn-link">
                            Ver tratamientos <i class="bi bi-arrow-down" aria-hidden="true"></i>
                        </a>
                    </div>
                </div>
                <img src="@/assets/images/portada-adulto.webp" alt="Dos pacientes adultas sonriendo y abrazadas" width="920" height="533" fetchpriority="high" class="adults-hero__image" />
            </div>
        </section>

        <!-- 1. ENFERMEDADES -->
        <section class="adults-diseases">
            <div class="adults-container">
                <div class="adults-diseases__head">
                    <span class="adults-tag">
                        <img loading="lazy" decoding="async" src="@/assets/images/diente-icono.webp" alt="" aria-hidden="true" class="adults-tag__icon" />
                        Salud Bucal Adulta
                    </span>
                    <h2>Enfermedades y problemas comunes</h2>
                    <p>Conoce los problemas bucales más frecuentes en adultos y cómo prevenirlos o tratarlos a
                        tiempo. Haz clic en cada uno para obtener más información.</p>
                </div>

                <div class="adults-diseases__accordion">
                    <div class="adults-diseases__item" v-for="(e, i) in enfermedades" :key="e.titulo"
                        :class="{ 'adults-diseases__item--open': enfActivo === i, 'adults-diseases__item--visto': vistos.has(i) }"
                        role="button" tabindex="0"
                        :aria-expanded="enfActivo === i"
                        :aria-label="`${e.titulo}: ${enfActivo === i ? 'ocultar' : 'ver'} descripción`"
                        @click="toggleEnf(i)"
                        @keydown.enter.prevent="toggleEnf(i)"
                        @keydown.space.prevent="toggleEnf(i)">
                        <div class="adults-diseases__item-media" :style="{ backgroundImage: `url(${e.imagen})` }">
                            <span class="adults-diseases__item-plus" aria-hidden="true"><i class="bi bi-plus-lg"></i></span>
                            <div class="adults-diseases__item-overlay">
                                <p class="adults-diseases__item-desc">{{ e.desc }}</p>
                                <h4>{{ e.titulo }}</h4>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- 2. TRATAMIENTOS -->
        <TratamientosCarrusel
            seccion-id="tratamientos"
            titulo="Tratamientos para adultos"
            subtitulo="Procedimientos modernos, seguros y con resultados duraderos."
            :items="tratamientos"
        />

    </main>
</template>

<script setup>
import { SITE, waLink, CTA_TEXTO } from '@/config/site.js'
import { ref } from 'vue'
import TratamientosCarrusel from '@/components/servicios/TratamientosCarrusel.vue'
// Foto real de un caso de la clínica (brackets)
import fotoBrackets from '@/assets/images/ortodoncia-brackets.webp' // foto propia, recortada sin el texto

const whatsappUrl = waLink('Hola, quisiera agendar una cita para adultos.')
const enfActivo = ref(null)

// Fotos de Pexels (licencia libre, uso comercial permitido, sin atribución obligatoria).
// Todas muestran pacientes adultos o modelos dentales de adultos.
// Si la clínica tiene fotos propias, reemplázalas aquí.
const pexels = (id, w = 700) =>
    `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`



// Tarjetas ya abiertas: su "+" pasa de verde a blanco
const vistos = ref(new Set())

function toggleEnf(i) {
    if (enfActivo.value !== null) vistos.value = new Set(vistos.value).add(enfActivo.value)
    enfActivo.value = enfActivo.value === i ? null : i
}


const enfermedades = [
    {
        titulo: 'Caries Dental',
        desc: 'Destrucción progresiva del esmalte por ácidos bacterianos. Si no se trata a tiempo, puede afectar la pulpa dental y causar dolor intenso.',
        imagen: pexels(6809670),
    },
    {
        titulo: 'Enfermedad Periodontal',
        desc: 'Inflamación e infección de las encías y el hueso que sostiene los dientes. Es la principal causa de pérdida dental en adultos.',
        imagen: pexels(3845856),
    },
    {
        titulo: 'Sensibilidad Dental',
        desc: 'Dolor agudo ante estímulos fríos, calientes o dulces, causado por desgaste del esmalte o retracción de encías.',
        imagen: pexels(6193198),
    },
    {
        titulo: 'Bruxismo',
        desc: 'Hábito de apretar o rechinar los dientes, frecuentemente relacionado al estrés, que desgasta el esmalte y afecta la mandíbula.',
        imagen: pexels(14624608),
    },
    {
        titulo: 'Manchas y Decoloración',
        desc: 'Cambios en el color natural del diente por café, tabaco, vino o el paso del tiempo, afectando la estética de la sonrisa.',
        imagen: pexels(6627575),
    },
    {
        titulo: 'Pérdida Dental',
        desc: 'Ausencia de una o más piezas dentales por caries avanzada, trauma o enfermedad periodontal, que afecta masticación y estética.',
        imagen: pexels(6812500),
    },
    {
        titulo: 'Mal Aliento (Halitosis)',
        desc: 'Olor bucal persistente causado por bacterias, mala higiene, enfermedad de encías o problemas digestivos.',
        imagen: pexels(7699479),
    },
]

const tratamientos = [
    {
        titulo: 'Limpieza Dental Profesional',
        categoria: 'Preventivo',
        desc: 'Eliminación de placa bacteriana y sarro mediante ultrasonido, dejando tus dientes limpios y previniendo enfermedades futuras.',
        detalles: ['Duración: 30 a 45 minutos aprox.', 'Con ultrasonido y pulido final', 'Recomendada cada 6 meses', 'Previene caries y problemas de encías'],
        imagen: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=600&q=80',
    },
    {
        titulo: 'Blanqueamiento Dental',
        categoria: 'Estético',
        desc: 'Tratamiento profesional que aclara varios tonos el color de tus dientes de forma segura, con resultados visibles desde la primera sesión.',
        detalles: ['Evaluación previa del esmalte', 'Protección de encías durante el proceso', 'Resultados visibles desde la primera sesión', 'Indicaciones para mantener el color'],
        imagen: pexels(5622271),
    },
    {
        titulo: 'Ortodoncia y Ortopedia Funcional',
        categoria: 'Ortodoncia',
        desc: 'Corregimos la posición de los dientes y la mordida con brackets y aparatos funcionales, adaptados a cada etapa y a cada caso.',
        detalles: ['Evaluación y plan de tratamiento', 'Brackets y aparatos funcionales', 'Controles periódicos de avance', 'Para adolescentes y adultos'],
        imagen: fotoBrackets,
    },
    {
        titulo: 'Cirugía Oral',
        categoria: 'Cirugía',
        desc: 'Extracciones simples y complejas, incluidas las muelas del juicio, con anestesia local y cuidados claros para una buena recuperación.',
        detalles: ['Evaluación previa con radiografía', 'Con anestesia local', 'Muelas del juicio y extracciones complejas', 'Indicaciones para tu recuperación'],
        imagen: pexels(6627569),
    },
    {
        titulo: 'Carillas Dentales',
        categoria: 'Estético',
        desc: 'Láminas ultrafinas de porcelana o resina que cubren la cara visible del diente, corrigiendo forma, color y alineación.',
        detalles: ['Diseño de tu sonrisa antes de empezar', 'Porcelana o resina según tu caso', 'Corrigen color, forma y pequeñas separaciones', 'Mínimo desgaste del diente'],
        imagen: pexels(6627571),
    },
    {
        titulo: 'Endodoncia',
        categoria: 'Tratamiento de Conducto',
        desc: 'Eliminación de tejido infectado dentro del diente para salvarlo de una extracción, deteniendo el dolor y la infección.',
        detalles: ['Con anestesia local', 'Elimina el dolor y la infección', 'Conserva tu diente natural', 'Suele completarse en 1 o 2 sesiones'],
        imagen: pexels(4687410),
    },
    {
        titulo: 'Prótesis Dentales',
        categoria: 'Rehabilitación',
        desc: 'Reposición de una o varias piezas dentales con prótesis fijas o removibles, adaptadas a tu anatomía y necesidades.',
        detalles: ['Opciones fijas o removibles', 'Hechas a la medida de tu boca', 'Recuperas la masticación', 'Controles para un ajuste cómodo'],
        imagen: pexels(11768114),
    },
    {
        titulo: 'Tratamiento Periodontal',
        categoria: 'Terapéutico',
        desc: 'Control y tratamiento de enfermedades de encías mediante limpieza profunda, evitando la pérdida dental a futuro.',
        detalles: ['Diagnóstico del estado de tus encías', 'Limpieza profunda bajo la encía', 'Reduce el sangrado y la inflamación', 'Plan de mantenimiento personalizado'],
        imagen: pexels(6627532),
    },
]
</script>

<style scoped>
/* ============================================================
   LAYOUT GENERAL DE ADULTOS
============================================================ */
.adults-page {
    width: 100%;
}

.adults-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 1.5rem;
}

/* ============================================================
   HERO
============================================================ */
.adults-hero {
    display: flex;
    align-items: stretch;
    min-height: 65vh;
    margin-top: calc(-1 * var(--navbar-height));
    padding-top: var(--navbar-height);
    background: #134e86;
    overflow: hidden;
    position: relative;
    box-sizing: border-box;
}

.adults-hero__inner {
    width: 100%;
    max-width: 1400px;
    margin: 0 auto;
    padding: 2rem 4rem 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 3rem;
    position: relative;
    z-index: 1;
    align-self: stretch;
}

.adults-hero__content {
    max-width: 610px;
    display: flex;
    flex-direction: column;
    gap: 1.1rem;
    padding: 2.5rem 0;
    flex-shrink: 0;
}

.adults-hero__badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    color: #80e89b;
    font-weight: 800;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    font-size: var(--text-badge, 0.85rem);
}

.adults-hero__content h1 {
    font-weight: 900;
    color: #fff;
    line-height: 1.1;
    letter-spacing: -0.5px;
    font-size: var(--text-hero-title, 2.5rem);
}

.adults-hero__content h1 em {
    color: #80e89b;
    font-style: italic;
}

.adults-hero__content p {
    color: rgba(255, 255, 255, 0.85);
    line-height: 1.8;
    font-size: var(--text-body-lg, 1.1rem);
}

.adults-hero__btn-primary {
    padding: 0.7rem 2rem;
    border-radius: 999px;
    font-weight: 700;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    transition: all 0.2s;
    width: fit-content;
    font-size: var(--text-small, 0.9rem);
    background: #80e89b;
    color: #134e86;
    border: 1px solid rgba(255, 255, 255, 0.45);
    box-shadow:
        inset 0 2px 4px rgba(255, 255, 255, 0.45),
        inset 0 -2px 4px rgba(0, 0, 0, 0.05),
        0 6px 20px rgba(0, 0, 0, 0.10);
}

.adults-hero__btn-primary:hover {
    background: #6add89;
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(128, 232, 155, 0.4);
}

.adults-hero__puntos {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem 1.4rem;
}

.adults-hero__puntos li {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    color: #fff;
    font-weight: 700;
    font-size: var(--text-small, 0.95rem);
}

.adults-hero__puntos i {
    width: 30px;
    height: 30px;
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: rgba(128, 232, 155, 0.16);
    color: #80e89b;
    font-size: 0.95rem;
}

.adults-hero__acciones {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.75rem 1.5rem;
    margin-top: 0.4rem;
}

.adults-hero__btn-link {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    color: #fff;
    font-weight: 700;
    text-decoration: none;
    font-size: var(--text-small, 0.95rem);
    border-bottom: 2px solid rgba(255, 255, 255, 0.4);
    padding-bottom: 2px;
    transition: border-color 0.2s, color 0.2s;
}

.adults-hero__btn-link:hover { color: #80e89b; border-color: #80e89b; }
.adults-hero__btn-link i { transition: transform 0.2s; }
.adults-hero__btn-link:hover i { transform: translateY(3px); }

/* Imagen recortada apoyada en el borde inferior de la portada */
.adults-hero__image {
    width: 100%;
    max-width: 580px;
    height: auto;
    flex-shrink: 1;
    align-self: flex-end;
    display: block;
    filter: drop-shadow(0 -6px 24px rgba(0, 0, 0, 0.18));
}

/* ============================================================
   SHARED TAGS
============================================================ */
.adults-tag {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: #eae6e3;
    color: #134e86;
    font-weight: 700;
    padding: 0.3rem 0.9rem;
    border-radius: 999px;
    margin-bottom: 1rem;
    font-size: var(--text-badge, 0.85rem);
}

.adults-tag--light {
    background: rgba(255, 255, 255, 0.15);
    color: #fff;
}

.adults-tag__icon {
    width: 18px;
    height: 18px;
    object-fit: contain;
}

/* ============================================================
   1. ENFERMEDADES
============================================================ */
.adults-diseases {
    background: #f0f9ff;
    padding: 5rem 0;
}

.adults-diseases__head {
    text-align: center;
    max-width: 740px;
    margin: 0 auto 3rem;
}

.adults-diseases__head h2 {
    font-weight: 900;
    color: #134e86;
    letter-spacing: -0.5px;
    font-size: var(--text-section-title, 2rem);
    margin-bottom: 0.75rem;
}

.adults-diseases__head p {
    color: #6B7280;
    font-size: var(--text-body, 1rem);
    line-height: 1.75;
}

.adults-diseases__accordion {
    max-width: 1100px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 1.25rem;
}

.adults-diseases__item {
    border-radius: 22px;
    overflow: hidden;
    box-shadow: 0 8px 24px rgba(19, 78, 134, 0.1);
    transition: transform 0.2s, box-shadow 0.2s;
    cursor: pointer;
}

.adults-diseases__item:hover {
    transform: translateY(-4px);
    box-shadow: 0 16px 36px rgba(19, 78, 134, 0.16);
}

.adults-diseases__item-media {
    position: relative;
    aspect-ratio: 3/3.6;
    background-size: cover;
    background-position: center;
    background-color: #4fa3d1;
    display: flex;
    align-items: flex-end;
}

.adults-diseases__item-overlay {
    width: 100%;
    padding: 1.1rem;
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
    background: linear-gradient(180deg,
            rgba(19, 78, 134, 0) 0%,
            rgba(19, 78, 134, 0.6) 40%,
            rgba(19, 78, 134, 0.94) 100%);
    transition: background 0.3s ease;
}

.adults-diseases__item--open .adults-diseases__item-overlay {
    height: 100%;
    background: linear-gradient(180deg,
            rgba(19, 78, 134, 0.55) 0%,
            rgba(19, 78, 134, 0.94) 35%,
            rgba(19, 78, 134, 0.97) 100%);
    justify-content: flex-end;
}

.adults-diseases__item-overlay h4 {
    color: #fff;
    font-weight: 800;
    font-size: var(--text-card-title, 1.2rem);
    line-height: 1.2;
}

.adults-diseases__item-desc {
    color: rgba(255, 255, 255, 0.9);
    font-size: var(--text-body, 1rem);
    line-height: 1.55;
    max-height: 0;
    overflow: hidden;
    opacity: 0;
    transition: max-height 0.35s ease, opacity 0.3s ease;
}

.adults-diseases__item--open .adults-diseases__item-desc {
    max-height: 220px;
    opacity: 1;
}

/* Indicador: la tarjeta completa abre/cierra la descripción */
.adults-diseases__item-plus {
    position: absolute;
    top: 0.85rem;
    right: 0.85rem;
    z-index: 2;
    width: 34px;
    height: 34px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #80e89b;
    color: #134e86;
    font-size: 1rem;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), background 0.2s ease;
}

/* después de abrirla y cerrarla, el "+" queda blanco */
.adults-diseases__item--visto .adults-diseases__item-plus {
    background: rgba(255, 255, 255, 0.92);
}

.adults-diseases__item--open .adults-diseases__item-plus {
    transform: rotate(45deg);
    background: #80e89b;
}

.adults-diseases__item:focus-visible {
    outline: 3px solid #f59e0b;
    outline-offset: 3px;
}

/* ============================================================
   RESPONSIVE
============================================================ */
@media (max-width: 1024px) {
    .adults-diseases__accordion {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (max-width: 900px) {
    .adults-hero__inner {
        flex-direction: column;
        text-align: center;
        padding: 0 2rem;
        gap: 2rem;
    }

    .adults-hero__content {
        max-width: 100%;
        align-items: center;
        padding: 3rem 0 1rem;
    }

    .adults-hero__btn-primary {
        margin: 0 auto;
    }

    .adults-hero__puntos,
    .adults-hero__acciones { justify-content: center; }

    .adults-hero__image {
        max-width: 360px;
        align-self: center;
    }
}

@media (max-width: 640px) {
    .adults-diseases__accordion {
        grid-template-columns: 1fr;
    }

    .adults-diseases__item-media {
        aspect-ratio: 16/10;
    }

}
</style>