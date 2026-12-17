<template>
    <main class="infantil">

        <!-- HERO -->
        <section class="hero-inf">
            <!-- Decoración infantil -->
            <svg v-for="n in 5" :key="'st' + n" class="kid-star" :class="'kid-star--' + n" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2.5l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 16.5l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
            </svg>
            <span v-for="n in 6" :key="'dot' + n" class="kid-dot" :class="'kid-dot--' + n" aria-hidden="true"></span>

            <div class="hero-inf__inner">
                <div class="hero-inf__content">
                    <span class="hero-ns__badge">
                        <i class="bi bi-balloon-heart-fill" aria-hidden="true"></i> Atención Infantil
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

            <!-- Ola hacia la siguiente sección -->
            <svg class="kid-wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0 50 C 160 10 320 10 480 45 S 800 90 960 50 S 1280 0 1440 40 V90 H0 Z" />
            </svg>
        </section>

        <!-- 1. ENFERMEDADES -->
        <section class="enfermedades">
            <div class="container">
                <div class="enf__head">
                    <span class="quienes__tag">
                        <img loading="lazy" decoding="async" src="@/assets/images/diente-icono.webp" alt="" aria-hidden="true" class="custom-icon" />
                        Prevención para Niños
                    </span>
                    <h2>Enfermedades y problemas <span class="kid-squiggle">comunes</span></h2>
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
            variante="ninos"
            titulo="Tratamientos para niños"
            subtitulo="Cómo solucionamos cada problema de forma segura y sin dolor."
            :items="tratamientos"
        />

        <!-- 3. JUEGOS -->
        <section class="juegos" aria-labelledby="juegos-titulo">
            <svg class="juegos__ola" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0 0 H1440 V30 C 1280 70 1120 70 960 40 S 640 0 480 35 S 160 80 0 40 Z" />
            </svg>
            <div class="container">
                <div class="enf__head">
                    <span class="quienes__tag"><i class="bi bi-controller" aria-hidden="true"></i> Zona de juegos</span>
                    <h2 id="juegos-titulo">¡Juega y <span class="kid-squiggle">aprende</span>!</h2>
                    <p>Mientras esperan su cita o en casa: dos juegos cortitos para aprender a cuidar los dientes.</p>
                </div>
                <div class="juegos__grid">
                    <article class="juego juego--verde">
                        <h3><span aria-hidden="true">🪥</span> ¡Cepilla al diente!</h3>
                        <p>Pasa el cepillo hasta dejarlo brillante.</p>
                        <CepillaDiente />
                    </article>
                    <article class="juego juego--amarillo">
                        <h3><span aria-hidden="true">🍎</span> ¿Sano o no sano?</h3>
                        <p>Adivina qué alimentos cuidan tus dientes.</p>
                        <SanoNoSano />
                    </article>
                </div>
            </div>
        </section>

    </main>
</template>

<script setup>
import { SITE, waLink, CTA_TEXTO } from '@/config/site.js'
import { ref } from 'vue'
import TratamientosCarrusel from '@/components/servicios/TratamientosCarrusel.vue'
import CepillaDiente from '@/components/ninos/CepillaDiente.vue'
import SanoNoSano from '@/components/ninos/SanoNoSano.vue'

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
   HERO (estilo infantil)
============================================================ */
.hero-inf {
    background:
        radial-gradient(circle at 85% 20%, rgba(255, 230, 138, 0.35), transparent 35%),
        linear-gradient(160deg, #8ec5ff 0%, #6db8e8 50%, #4fa3d1 100%);
    min-height: 65vh;
    display: flex;
    align-items: center;
    margin-top: calc(-1 * var(--navbar-height));
    padding-top: var(--navbar-height);
    padding-bottom: 60px;
    overflow: hidden;
    position: relative;
}

.hero-inf__inner {
    position: relative;
    z-index: 2;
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
    gap: 8px;
    width: fit-content;
    background: #fff;
    color: #134e86;
    font-weight: 800;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    font-size: var(--text-badge);
    padding: 0.4rem 1rem;
    border-radius: 999px;
    box-shadow: 0 4px 0 rgba(19, 78, 134, 0.18);
}

.hero-ns__badge i { color: #f2b705; font-size: 1.1em; }

.hero-inf__content h1 {
    font-weight: 900;
    color: #fff;
    line-height: 1.15;
    letter-spacing: -0.5px;
    font-size: var(--text-hero-title);
    text-shadow: 0 3px 0 rgba(19, 78, 134, 0.25);
}

.hero-inf__content h1 em {
    display: inline-block;
    font-style: normal;
    color: #134e86;
    background: #FFE68A;
    padding: 0 0.35em 0.05em;
    border-radius: 0.4em;
    transform: rotate(-3deg);
    text-shadow: none;
    box-shadow: 0 5px 0 #FFD95A;
    animation: kid-wiggle 3.5s ease-in-out infinite;
}

@keyframes kid-wiggle {
    0%, 100% { transform: rotate(-3deg); }
    50%      { transform: rotate(2deg) scale(1.04); }
}

.hero-inf__content p {
    color: #fff;
    line-height: 1.8;
    font-size: var(--text-body-lg);
    text-shadow: 0 1px 2px rgba(19, 78, 134, 0.25);
}

.hero__btn--primary {
    padding: 0.85rem 2.1rem;
    border-radius: 999px;
    font-weight: 800;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.25s;
    width: fit-content;
    font-size: var(--text-body);
    background: #80e89b;
    color: #134e86;
    border: 2px solid #fff;
    box-shadow: 0 6px 0 #4cc274, 0 12px 24px rgba(19, 78, 134, 0.2);
}

.hero__btn--primary:hover {
    transform: translateY(-3px) scale(1.03);
    box-shadow: 0 9px 0 #4cc274, 0 16px 28px rgba(19, 78, 134, 0.25);
}

.hero__btn--primary:active {
    transform: translateY(3px);
    box-shadow: 0 3px 0 #4cc274, 0 8px 16px rgba(19, 78, 134, 0.2);
}

.hero-icon {
    width: 100%;
    max-width: 480px;
    height: auto;
    object-fit: contain;
    flex-shrink: 1;
    filter: drop-shadow(0 18px 24px rgba(19, 78, 134, 0.25));
    animation: kid-float 5s ease-in-out infinite;
}

@keyframes kid-float {
    0%, 100% { transform: translateY(0) rotate(0deg); }
    50%      { transform: translateY(-14px) rotate(1.5deg); }
}

/* Decoración: estrellas y puntitos */
.kid-star {
    position: absolute;
    z-index: 1;
    fill: #FFE68A;
    stroke: #FFD95A;
    stroke-width: 1;
    stroke-linejoin: round;
    filter: drop-shadow(0 3px 0 rgba(19, 78, 134, 0.15));
    animation: kid-twinkle 3s ease-in-out infinite;
}

.kid-star--1 { width: 34px; top: 18%; left: 48%; }
.kid-star--2 { width: 22px; top: 70%; left: 44%; animation-delay: -1s; }
.kid-star--3 { width: 28px; top: 14%; right: 6%; animation-delay: -2s; }
.kid-star--4 { width: 18px; top: 78%; right: 10%; animation-delay: -0.5s; fill: #fff; stroke: #fff; }
.kid-star--5 { width: 20px; top: 40%; left: 3%; animation-delay: -1.5s; fill: #80e89b; stroke: #4cc274; }

@keyframes kid-twinkle {
    0%, 100% { transform: scale(1) rotate(0deg); }
    50%      { transform: scale(1.25) rotate(18deg); }
}

.kid-dot {
    position: absolute;
    z-index: 1;
    border-radius: 50%;
    animation: kid-bob 4s ease-in-out infinite;
}

.kid-dot--1 { width: 14px; height: 14px; background: #80e89b; top: 30%; left: 40%; }
.kid-dot--2 { width: 10px; height: 10px; background: #fff;    top: 58%; left: 52%; animation-delay: -1s; }
.kid-dot--3 { width: 18px; height: 18px; background: #FFE68A; top: 84%; left: 30%; animation-delay: -2s; }
.kid-dot--4 { width: 12px; height: 12px; background: #134e86; top: 26%; right: 18%; animation-delay: -3s; opacity: 0.5; }
.kid-dot--5 { width: 16px; height: 16px; background: #80e89b; top: 66%; right: 4%; animation-delay: -1.5s; }
.kid-dot--6 { width: 8px;  height: 8px;  background: #FFE68A; top: 12%; left: 22%; animation-delay: -2.5s; }

@keyframes kid-bob {
    0%, 100% { transform: translateY(0); }
    50%      { transform: translateY(-10px); }
}

.kid-wave {
    position: absolute;
    left: 0;
    bottom: -1px;
    width: 100%;
    height: 70px;
    z-index: 2;
    fill: #f0f9ff;
}

/* ============================================================
   SHARED
============================================================ */
.quienes__tag {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: #FFE68A;
    color: #134e86;
    font-weight: 800;
    box-shadow: 0 3px 0 #FFD95A;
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
    background-color: #f0f9ff;
    background-image: radial-gradient(rgba(142, 197, 255, 0.45) 1.5px, transparent 1.5px);
    background-size: 26px 26px;
    padding: 4rem 0 5rem;
}

.kid-squiggle {
    position: relative;
    white-space: nowrap;
}

.kid-squiggle::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: -0.28em;
    height: 0.35em;
    background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 12' preserveAspectRatio='none'%3E%3Cpath d='M2 8 Q 12 1 22 7 T 42 7 T 62 7 T 82 7 T 102 7 T 118 6' fill='none' stroke='%2380e89b' stroke-width='4' stroke-linecap='round'/%3E%3C/svg%3E") no-repeat center / 100% 100%;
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
    --kid: #8ec5ff;
    --kid-dark: #5aa8f5;
    border-radius: 28px;
    overflow: hidden;
    border: 5px solid var(--kid);
    box-shadow: 0 7px 0 var(--kid-dark), 0 14px 28px rgba(19, 78, 134, 0.12);
    transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s;
    cursor: pointer;
}

.enf__item:nth-child(3n + 2) { --kid: #80e89b; --kid-dark: #4cc274; }
.enf__item:nth-child(3n + 3) { --kid: #FFE68A; --kid-dark: #FFD95A; }

.enf__item:nth-child(odd):hover  { transform: translateY(-8px) rotate(-1.5deg); }
.enf__item:nth-child(even):hover { transform: translateY(-8px) rotate(1.5deg); }

.enf__item:hover {
    box-shadow: 0 10px 0 var(--kid-dark), 0 22px 36px rgba(19, 78, 134, 0.18);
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
    background: var(--kid);
    color: #134e86;
    border: 2px solid #fff;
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
    background: var(--kid);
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
   3. JUEGOS
============================================================ */
.juegos {
    position: relative;
    background-color: #f0f9ff;
    background-image: radial-gradient(rgba(142, 197, 255, 0.45) 1.5px, transparent 1.5px);
    background-size: 26px 26px;
    padding: 6.5rem 0 5rem;
}

.juegos__ola {
    position: absolute;
    top: -1px;
    left: 0;
    width: 100%;
    height: 60px;
    fill: #134e86;
}

.juegos__grid {
    max-width: 900px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1.75rem;
}

.juego {
    --kid: #80e89b;
    --kid-dark: #4cc274;
    background: #fff;
    border: 5px solid var(--kid);
    border-radius: 28px;
    box-shadow: 0 7px 0 var(--kid-dark), 0 14px 28px rgba(19, 78, 134, 0.1);
    padding: 1.5rem 1.25rem 1.75rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
}

.juego--amarillo { --kid: #FFE68A; --kid-dark: #FFD95A; }

.juego h3 {
    margin: 0 0 0.25rem;
    font-weight: 900;
    color: #134e86;
    font-size: var(--text-card-title);
}

.juego > p {
    margin: 0 0 1.1rem;
    color: #6B7280;
    font-size: var(--text-small);
}

@media (prefers-reduced-motion: reduce) {
    .hero-inf__content h1 em, .hero-icon, .kid-star, .kid-dot { animation: none; }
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
        white-space: nowrap;
        padding: 0.8rem 1.5rem;
        font-size: var(--text-small);
    }

    .hero-icon {
        max-width: 320px;
    }

    .kid-star--1, .kid-star--2, .kid-dot--2, .kid-dot--3 { display: none; }
    .kid-wave { height: 40px; }
}

@media (max-width: 640px) {
    .juegos__grid { grid-template-columns: 1fr; }
    .juegos { padding-top: 5rem; }
    .juegos__ola { height: 36px; }

    .enf__accordion {
        grid-template-columns: 1fr;
    }

    .enf__item-media {
        aspect-ratio: 16/10;
    }

}
</style>