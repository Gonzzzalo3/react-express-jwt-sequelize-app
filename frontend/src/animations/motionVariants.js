/**
 * Variantes para animación de contenedores con efecto de aparición escalonada.
 * Se utiliza para aplicar `staggerChildren` a elementos hijos.
 */
export const containerVariants = {
  hidden: {}, // Estado inicial sin animación específica
  visible: {
    transition: {
      staggerChildren: 0.2, // Intervalo entre animaciones de hijos
    },
  },
};

/**
 * Variantes para tarjetas individuales.
 * Aparecen con opacidad y desplazamiento vertical.
 */
export const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.95 }, // Estado inicial: fuera de vista y ligeramente reducido
  visible: { opacity: 1, y: 0, scale: 1 },    // Estado final: completamente visible y en posición
};

/**
 * Variantes para tarjetas de historial.
 * Incluyen animación de entrada, salida y transición personalizada.
 */
export const historyCardVariants = {
  hidden: {
    opacity: 0,
    y: 30,
    scale: 0.96,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.4,
      ease: [0.25, 0.8, 0.25, 1], // Curva de animación personalizada (easeOutBack)
    },
  },
  exit: {
    opacity: 0,
    y: -10,
    scale: 0.95,
    transition: {
      duration: 0.2,
      ease: "easeIn", // Animación rápida al salir
    },
  },
};

/**
 * Variante simple para animaciones de aparición vertical con fade.
 */
export const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4 },
  },
};

/**
 * Variante para contenedores con animación escalonada más rápida.
 * Útil para listas o grupos de elementos.
 */
export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};