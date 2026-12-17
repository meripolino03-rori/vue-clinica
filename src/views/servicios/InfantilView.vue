<template>
    <main class="infantil">

        <!-- HERO -->
        <section class="hero-inf">
            <div class="hero-inf__inner">
                <div class="hero-inf__content">
                    <span class="hero-ns__badge">
                        <i class="bi bi-balloon-heart-fill"></i> Atención Infantil
                    </span>
                    <h1>Cuidamos la sonrisa de tus <em>pequeños</em></h1>
                    <p>Hacemos que cada visita sea una experiencia divertida y sin miedo. Especialistas en
                        odontopediatría con amor y paciencia.</p>
                    <a :href="whatsappUrl" target="_blank" rel="noopener" class="hero__btn--primary">
                        <i class="bi bi-whatsapp" aria-hidden="true"></i> {{ CTA_TEXTO }}
                    </a>
                </div>
                <img src="@/assets/images/portada-nino.webp" alt="Niño feliz en su visita al dentista" fetchpriority="high" class="hero-icon" />
            </div>
        </section>

        <!-- 1. ENFERMEDADES -->
        <section class="enfermedades">
            <div class="container">
                <div class="enf__head">
                    <span class="quienes__tag">
                        <img loading="lazy" decoding="async" src="@/assets/images/diente-icono.webp" alt="" aria-hidden="true" class="custom-icon" />
                        Prevención para Niños
                    </span>
                    <h2>Enfermedades y problemas comunes</h2>
                    <p>Conoce los problemas bucales más frecuentes en los niños y descubre cómo podemos detectarlos y
                        tratarlos a tiempo. Haz clic en cada uno para obtener más información.</p>
                </div>

                <div class="enf__accordion">
                    <div class="enf__item" v-for="(e, i) in enfermedades" :key="e.titulo"
                        :class="{ 'enf__item--open': enfActivo === i, 'enf__item--visto': vistos.has(i) }"
                        role="button" tabindex="0"
                        :aria-expanded="enfActivo === i"
                        :aria-label="`${e.titulo}: ${enfActivo === i ? 'ocultar' : 'ver'} descripción`"
                        @click="toggleEnf(i)"
                        @keydown.enter.prevent="toggleEnf(i)"
                        @keydown.space.prevent="toggleEnf(i)">
                        <div class="enf__item-media" :style="{ backgroundImage: `url(${e.imagen})` }">
                            <span class="enf__item-plus" aria-hidden="true"><i class="bi bi-plus-lg"></i></span>
                            <div class="enf__item-overlay">
                                <p class="enf__item-desc">{{ e.desc }}</p>
                                <h4>{{ e.titulo }}</h4>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- 2. TRATAMIENTOS -->
        <TratamientosCarrusel
            titulo="Tratamientos para niños"
            subtitulo="Cómo solucionamos cada problema de forma segura y sin dolor."
            :items="tratamientos"
        />

        <!-- CTA -->
        <section class="cta-inf">
            <div class="container cta-inf__inner">
                <div class="cta-inf__emoji">🦷</div>
                <h2>¿Tu hijo necesita atención dental?</h2>
                <p>Agenda su primera cita hoy y recibe una evaluación completamente gratuita.</p>
                <a :href="whatsappUrl" target="_blank" rel="noopener" class="cta-inf__btn">
                    <i class="bi bi-whatsapp" aria-hidden="true"></i> {{ CTA_TEXTO }}
                </a>
            </div>
        </section>

    </main>
</template>

<script setup>
import { SITE, waLink, CTA_TEXTO } from '@/config/site.js'
import { ref } from 'vue'
import TratamientosCarrusel from '@/components/servicios/TratamientosCarrusel.vue'

const whatsappUrl = waLink('Hola, quisiera agendar una cita para mi hijo/a.')
const enfActivo = ref(null)


// Tarjetas ya abiertas: su "+" pasa de verde a blanco
const vistos = ref(new Set())

function toggleEnf(i) {
    if (enfActivo.value !== null) vistos.value = new Set(vistos.value).add(enfActivo.value)
    enfActivo.value = enfActivo.value === i ? null : i
}



const enfermedades = [
    {
        titulo: 'Caries Dental',
        desc: 'La enfermedad más común en niños. Bacterias que producen ácidos que dañan el esmalte dental.',
        imagen: new URL('@/assets/images/caries-infantil.webp', import.meta.url).href,
    },
    {
        titulo: 'Gingivitis',
        desc: 'Inflamación de las encías por acumulación de placa bacteriana. Frecuente en niños con higiene irregular.',
        imagen: new URL('@/assets/images/gingivitis.webp', import.meta.url).href,
    },
    {
        titulo: 'Maloclusión',
        desc: 'Desalineación de dientes o mordida incorrecta. Puede ser causada por hábitos como chuparse el dedo.',
        imagen: new URL('@/assets/images/maloclusion.webp', import.meta.url).href,
    },
    {
        titulo: 'Bruxismo',
        desc: 'Hábito de rechinar o apretar los dientes durante el sueño. Afecta hasta el 30% de los niños.',
        imagen: new URL('@/assets/images/bruxismo.webp', import.meta.url).href,
    },
    {
        titulo: 'Hipoplasia del Esmalte',
        desc: 'Desarrollo incompleto del esmalte que deja los dientes más vulnerables a caries y sensibilidad.',
        imagen: new URL('@/assets/images/hipoplasia.webp', import.meta.url).href,
    },
    {
        titulo: 'Absceso Dental',
        desc: 'Infección bacteriana que forma pus. Generalmente consecuencia de una caries no tratada a tiempo.',
        imagen: new URL('@/assets/images/abceso.webp', import.meta.url).href,
    },
    {
        titulo: 'Pérdida Dental Temprana',
        desc: 'Pérdida prematura de dientes de leche que puede afectar el desarrollo de los dientes permanentes.',
        imagen: new URL('@/assets/images/perdida.webp', import.meta.url).href,
    },
]

const tratamientos = [
    {
        titulo: 'Limpieza Dental',
        categoria: 'Preventivo',
        desc: 'Eliminación profesional de placa bacteriana y sarro acumulado con instrumentos suaves especialmente seleccionados para la boca de los más pequeños, dejando sus dientes limpios y saludables.',
        detalles: ['Duración: 30 minutos aprox.', 'Sin dolor, totalmente seguro', 'Recomendado cada 6 meses', 'Incluye pulido dental infantil'],
        imagen: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=600&q=80',
    },
    {
        titulo: 'Fluorización',
        categoria: 'Preventivo',
        desc: 'Aplicación tópica de flúor en alta concentración para fortalecer el esmalte dental y crear una barrera protectora natural contra la caries, ideal para niños en plena etapa de crecimiento.',
        detalles: ['Solo 10–15 minutos', 'Sin dolor ni incomodidad', 'Ideal desde los 3 años', 'Reduce el riesgo de caries hasta 40%'],
        imagen: 'https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=600&q=80',
    },
    {
        titulo: 'Sellantes Dentales',
        categoria: 'Preventivo',
        desc: 'Finas capas de resina aplicadas en las fosas y fisuras de los molares infantiles para evitar la acumulación de bacterias en zonas de difícil acceso con el cepillo dental.',
        detalles: ['Sin anestesia ni taladro', 'Duración: 5 a 10 años', 'Ideal al brotar molares a los 6 y 12 años', 'Protección del 80% contra caries molar'],
        imagen: 'https://images.unsplash.com/photo-1588776814546-1ffbb5e2294d?w=600&q=80',
    },
    {
        titulo: 'Obturaciones (Resinas)',
        categoria: 'Restaurador',
        desc: 'Tratamiento de caries con resinas compuestas del mismo color del diente, diseñadas para restaurar función y estética de forma segura, sin mercurio y con resultado inmediato.',
        detalles: ['Material 100% seguro, sin mercurio', 'Del color exacto del diente', 'Anestesia tópica suave si es necesario', 'Resultado en una sola sesión'],
        imagen: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600&q=80',
    },
    {
        titulo: 'Pulpotomía',
        categoria: 'Endodoncia',
        desc: 'Tratamiento del nervio en dientes de leche para eliminar la infección y preservar el diente hasta su caída natural, sin afectar el diente permanente que está formándose debajo.',
        detalles: ['Alternativa al nervio en leche', 'Evita la pérdida dental prematura', 'Con anestesia local para mayor comodidad', 'Protege el diente permanente en formación'],
        imagen: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80',
    },
    {
        titulo: 'Ortopedia Maxilar',
        categoria: 'Correctivo',
        desc: 'Corrección temprana de alteraciones en el desarrollo de los maxilares mediante aparatos removibles o fijos, previniendo tratamientos mucho más complejos y costosos en el futuro.',
        detalles: ['Diagnóstico digital con radiografías', 'Aparatos cómodos y fáciles de usar', 'Ideal entre los 5 y 10 años', 'Reduce la necesidad de ortodoncia futura'],
        imagen: 'https://images.unsplash.com/photo-1598256989361-02f1e2e11a29?w=600&q=80',
    },
    {
        titulo: 'Extracciones Infantiles',
        categoria: 'Cirugía Menor',
        desc: 'Extracción segura y sin dolor de dientes de leche que no caen naturalmente, que generan molestia o que interfieren con la correcta erupción de los dientes permanentes.',
        detalles: ['Anestesia local adaptada a niños', 'Procedimiento rápido y controlado', 'Post-operatorio sencillo', 'Indicaciones claras para los padres'],
        imagen: 'https://images.unsplash.com/photo-1629909615957-be38d48fbbe4?w=600&q=80',
    },
    {
        titulo: 'Mantenedores de Espacio',
        categoria: 'Preventivo',
        desc: 'Dispositivos fijos o removibles que preservan el espacio dejado por un diente de leche perdido prematuramente, guiando la correcta erupción y posición del diente permanente.',
        detalles: ['Evitan apiñamiento dental futuro', 'Materiales hipoalergénicos y seguros', 'Fácil adaptación para el niño', 'Control periódico cada 3 a 6 meses'],
        imagen: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&q=80',
    },
]
</script>

<style scoped>
/* ============================================================
   HERO
============================================================ */
.hero-inf {
    background: linear-gradient(135deg, #4fa3d1 0%, #6db8e8 50%, #a8d8f0 100%);
    min-height: 65vh;
    display: flex;
    align-items: center;
    margin-top: calc(-1 * var(--navbar-height));
    padding-top: var(--navbar-height);
    overflow: hidden;
    position: relative;
}

.hero-inf::before {
    content: '';
    position: absolute;
    width: 400px;
    height: 400px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.07);
    top: -100px;
    right: 10%;
    pointer-events: none;
}

.hero-inf::after {
    content: '';
    position: absolute;
    width: 200px;
    height: 200px;
    border-radius: 50%;
    background: rgba(128, 232, 155, 0.1);
    bottom: -60px;
    right: 25%;
    pointer-events: none;
}

.hero-inf__inner {
    width: 100%;
    max-width: 1400px;
    margin: 0 auto;
    padding: 0 4rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 3rem;
}

.hero-inf__content {
    max-width: 610px;
    display: flex;
    flex-direction: column;
    gap: 1.1rem;
    padding: 3rem 0;
    flex-shrink: 0;
}

.hero-ns__badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    color: #134e86;
    font-weight: 800;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    font-size: var(--text-badge);
}

.hero-inf__content h1 {
    font-weight: 900;
    color: #fff;
    line-height: 1.1;
    letter-spacing: -0.5px;
    font-size: var(--text-hero-title);
}

.hero-inf__content h1 em {
    color: #134e86;
    font-style: italic;
}

.hero-inf__content p {
    color: rgba(255, 255, 255, 0.85);
    line-height: 1.8;
    font-size: var(--text-body-lg);
}

.hero__btn--primary {
    padding: 0.7rem 2rem;
    border-radius: 999px;
    font-weight: 700;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    transition: all 0.2s;
    width: fit-content;
    font-size: var(--text-small);
    background: #80e89b;
    color: #134e86;
    border: 1px solid rgba(255, 255, 255, 0.45);
    box-shadow:
        inset 0 2px 4px rgba(255, 255, 255, 0.45),
        inset 0 -2px 4px rgba(0, 0, 0, 0.05),
        0 6px 20px rgba(0, 0, 0, 0.10);
}

.hero__btn--primary:hover {
    background: #6add89;
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(128, 232, 155, 0.4);
}

.hero-icon {
    width: 100%;
    max-width: 480px;
    height: auto;
    object-fit: contain;
    flex-shrink: 1;
}

/* ============================================================
   SHARED
============================================================ */
.quienes__tag {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: #eae6e3;
    color: #134e86;
    font-weight: 700;
    padding: 0.3rem 0.9rem;
    border-radius: 999px;
    margin-bottom: 1rem;
    font-size: var(--text-badge);
}

.quienes__tag--light {
    background: rgba(255, 255, 255, 0.15);
    color: #fff;
}

.custom-icon {
    width: 18px;
    height: 18px;
    object-fit: contain;
}

/* ============================================================
   1. ENFERMEDADES
============================================================ */
.enfermedades {
    background: #f0f9ff;
    padding: 5rem 0;
}

.enf__head {
    text-align: center;
    max-width: 740px;
    margin: 0 auto 3rem;
}

.enf__head h2 {
    font-weight: 900;
    color: #134e86;
    letter-spacing: -0.5px;
    font-size: var(--text-section-title);
    margin-bottom: 0.75rem;
}

.enf__head p {
    color: #6B7280;
    font-size: var(--text-body);
    line-height: 1.75;
}

.enf__accordion {
    max-width: 1100px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 1.25rem;
}

.enf__item {
    border-radius: 22px;
    overflow: hidden;
    box-shadow: 0 8px 24px rgba(19, 78, 134, 0.1);
    transition: transform 0.2s, box-shadow 0.2s;
    cursor: pointer;
}

.enf__item:hover {
    transform: translateY(-4px);
    box-shadow: 0 16px 36px rgba(19, 78, 134, 0.16);
}

.enf__item-media {
    position: relative;
    aspect-ratio: 3/3.6;
    background-size: cover;
    background-position: center;
    background-color: #4fa3d1;
    display: flex;
    align-items: flex-end;
}

.enf__item-overlay {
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

.enf__item--open .enf__item-overlay {
    height: 100%;
    background: linear-gradient(180deg,
            rgba(19, 78, 134, 0.55) 0%,
            rgba(19, 78, 134, 0.94) 35%,
            rgba(19, 78, 134, 0.97) 100%);
    justify-content: flex-end;
}

.enf__item-overlay h4 {
    color: #fff;
    font-weight: 800;
    font-size: var(--text-card-title);
    line-height: 1.2;
}

.enf__item-desc {
    color: rgba(255, 255, 255, 0.9);
    font-size: var(--text-body);
    line-height: 1.55;
    max-height: 0;
    overflow: hidden;
    opacity: 0;
    transition: max-height 0.35s ease, opacity 0.3s ease;
}

.enf__item--open .enf__item-desc {
    max-height: 320px;
    opacity: 1;
}

/* Indicador: la tarjeta completa abre/cierra la descripción */
.enf__item-plus {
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
.enf__item--visto .enf__item-plus {
    background: rgba(255, 255, 255, 0.92);
}

.enf__item--open .enf__item-plus {
    transform: rotate(45deg);
    background: #80e89b;
}

.enf__item:focus-visible {
    outline: 3px solid #f59e0b;
    outline-offset: 3px;
}

@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(8px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

/* ============================================================
   CTA FINAL
============================================================ */
.cta-inf {
    background: linear-gradient(135deg, #4fa3d1 0%, #6db8e8 100%);
    padding: 5rem 0;
}

.cta-inf__inner {
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
    max-width: 540px;
    margin: 0 auto;
}

.cta-inf__emoji {
    font-size: 3rem;
}

.cta-inf__inner h2 {
    font-weight: 900;
    color: #fff;
    font-size: var(--text-section-title);
    letter-spacing: -0.5px;
}

.cta-inf__inner p {
    color: rgba(255, 255, 255, 0.85);
    font-size: var(--text-body-lg);
    line-height: 1.7;
}

.cta-inf__btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: #80e89b;
    color: #134e86;
    font-weight: 800;
    padding: 0.9rem 2rem;
    border-radius: 999px;
    text-decoration: none;
    transition: all 0.2s;
    font-size: var(--text-body);
    margin-top: 0.5rem;
}

.cta-inf__btn:hover {
    background: #6add89;
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(128, 232, 155, 0.4);
}

/* ============================================================
   RESPONSIVE
============================================================ */
@media (max-width: 1024px) {
    .enf__accordion {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (max-width: 900px) {
    .hero-inf__inner {
        flex-direction: column;
        text-align: center;
        padding: 0 2rem;
        gap: 2rem;
    }

    .hero-inf__content {
        max-width: 100%;
        align-items: center;
        padding: 3rem 0 1rem;
    }

    .hero__btn--primary {
        margin: 0 auto;
    }

    .hero-icon {
        max-width: 320px;
    }
}

@media (max-width: 640px) {
    .enf__accordion {
        grid-template-columns: 1fr;
    }

    .enf__item-media {
        aspect-ratio: 16/10;
    }

}
</style>