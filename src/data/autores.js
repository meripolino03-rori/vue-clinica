// Autores del blog: los dos cirujanos dentistas de la clínica (mismos datos que en Nosotros)
import doctora from '@/assets/images/doctora.webp'
import doctor from '@/assets/images/doctor.webp'

export const autores = {
  deysi: {
    nombre: 'Dra. Deysi Solorzano',
    nombreCompleto: 'Dra. Deysi Guissela Solorzano Vigilio',
    especialidad: 'Cirujana Dentista',
    cop: 'COP 27287',
    foto: doctora,
    iniciales: 'DS',
  },
  lincol: {
    nombre: 'Dr. Lincol Poma',
    nombreCompleto: 'Dr. Lincol Daniel Poma Merino',
    especialidad: 'Cirujano Dentista',
    cop: 'COP 28361',
    foto: doctor,
    iniciales: 'LP',
  },
}

export const autorDe = articulo => autores[articulo?.autorId] ?? autores.deysi
