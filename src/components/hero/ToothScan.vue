<template>
  <!-- Diente animado (SVG propio): malla, escaneo de luz y puntos que brillan -->
  <svg class="tooth" viewBox="0 0 120 140" role="img" aria-label="Ilustración de un diente en escaneo digital">
    <defs>
      <linearGradient id="ts-fill" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#ffffff" />
        <stop offset="0.55" stop-color="#e3f1ff" />
        <stop offset="1" stop-color="#b9dcff" />
      </linearGradient>
      <linearGradient id="ts-scan" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#80e89b" stop-opacity="0" />
        <stop offset="0.5" stop-color="#80e89b" stop-opacity="0.95" />
        <stop offset="1" stop-color="#80e89b" stop-opacity="0" />
      </linearGradient>
      <pattern id="ts-grid" width="8" height="8" patternUnits="userSpaceOnUse">
        <path d="M8 0H0V8" fill="none" stroke="#5aa3e6" stroke-width="0.45" stroke-opacity="0.55" />
      </pattern>
      <clipPath id="ts-clip">
        <path :d="DIENTE" />
      </clipPath>
      <filter id="ts-glow" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="2.2" result="b" />
        <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
    </defs>

    <!-- Marco de escaneo -->
    <g class="tooth__frame" stroke="#8ec5ff" stroke-width="1.4" fill="none" stroke-linecap="round">
      <path d="M8 18V8H18" /><path d="M102 8H112V18" />
      <path d="M8 122V132H18" /><path d="M102 132H112V122" />
    </g>

    <!-- Diente -->
    <path :d="DIENTE" fill="url(#ts-fill)" stroke="#8ec5ff" stroke-width="1.2" filter="url(#ts-glow)" />

    <!-- Malla + escaneo, recortados a la forma del diente -->
    <g clip-path="url(#ts-clip)">
      <rect width="120" height="140" fill="url(#ts-grid)" />
      <g class="tooth__scan">
        <rect x="0" y="-10" width="120" height="20" fill="url(#ts-scan)" />
        <rect x="0" y="-0.6" width="120" height="1.2" fill="#80e89b" />
      </g>
    </g>

    <!-- Brillo -->
    <path d="M38 26C40 18 48 16 54 20" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity="0.9" />

    <!-- Puntos de medición -->
    <g fill="#80e89b">
      <circle class="tooth__dot" cx="31" cy="22" r="2.2" />
      <circle class="tooth__dot tooth__dot--2" cx="89" cy="22" r="2.2" />
      <circle class="tooth__dot tooth__dot--3" cx="60" cy="96" r="2.2" />
    </g>
  </svg>
</template>

<script setup>
// Silueta de un molar (corona con dos cúspides y dos raíces)
const DIENTE =
  'M30 20C30 8 48 4 60 12C72 4 90 8 90 20C96 40 94 62 86 80C82 100 80 128 72 132C66 134 64 110 60 96C56 110 54 134 48 132C40 128 38 100 34 80C26 62 24 40 30 20Z'
</script>

<style scoped>
.tooth { width: 100%; height: 100%; display: block; overflow: visible; }

.tooth__scan {
  animation: scan 3.2s cubic-bezier(0.45, 0, 0.55, 1) infinite;
}

@keyframes scan {
  0%   { transform: translateY(8px); }
  50%  { transform: translateY(132px); }
  100% { transform: translateY(8px); }
}

.tooth__frame { animation: frame 3.2s ease-in-out infinite; }
@keyframes frame { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }

.tooth__dot { transform-box: fill-box; transform-origin: center; animation: dot 2.4s ease-in-out infinite; }
.tooth__dot--2 { animation-delay: 0.8s; }
.tooth__dot--3 { animation-delay: 1.6s; }
@keyframes dot { 0%, 100% { transform: scale(0.7); opacity: 0.5; } 50% { transform: scale(1.35); opacity: 1; } }

@media (prefers-reduced-motion: reduce) {
  .tooth__scan, .tooth__frame, .tooth__dot { animation: none; }
  .tooth__scan { transform: translateY(70px); }
}
</style>
