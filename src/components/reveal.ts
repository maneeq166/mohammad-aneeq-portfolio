export const reveal = (index = 0) => ({
  initial: { opacity: 0.55, y: 10 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.45, delay: index * 0.06, ease: 'easeOut' as const }
});
