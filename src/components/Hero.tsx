import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowRight, MessageCircle, Star } from 'lucide-react';

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const visualY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      ref={ref}
      id="inicio"
      className="relative flex min-h-[calc(100svh-4.5rem)] items-start overflow-hidden bg-[#F4F2EC] px-5 pb-6 pt-14 sm:px-8 sm:pb-10 sm:pt-16 lg:items-center lg:px-12"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'radial-gradient(circle at 12% 20%, rgba(46,78,74,0.06) 0%, transparent 35%), radial-gradient(circle at 92% 70%, rgba(168,106,75,0.09) 0%, transparent 40%)',
        }}
      />

      <motion.div
        style={reduced ? undefined : { y: textY, opacity }}
        className="relative z-30 mx-auto w-full max-w-7xl"
      >
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <motion.div
            variants={reduced ? undefined : containerVariants}
            initial={reduced ? false : 'hidden'}
            animate="visible"
            className="flex flex-col items-start"
          >
            <motion.p
              variants={reduced ? undefined : itemVariants}
              className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#2E4E4A]/20 bg-[#2E4E4A]/5 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-[#2E4E4A]"
            >
              Psiquiatra em São José dos Campos
            </motion.p>

            <motion.h1
              variants={reduced ? undefined : itemVariants}
              className="font-display text-[1.625rem] leading-[1.12] tracking-tight text-[#1E2624] sm:text-[2.25rem] md:text-[2.75rem] lg:text-[3.25rem]"
            >
              Escutar antes de prescrever.
            </motion.h1>

            <motion.p
              variants={reduced ? undefined : itemVariants}
              className="mt-5 max-w-lg text-base leading-relaxed text-[#6F6660] sm:text-lg"
            >
              Atendimento psiquiátrico que trata a pessoa por inteiro. Aqui, a conversa vem antes de qualquer decisão — e o cuidado é construído com tempo, ética e atenção.
            </motion.p>

            <motion.div
              variants={reduced ? undefined : itemVariants}
              className="relative z-20 mt-6 flex flex-row flex-wrap items-center gap-2 sm:mt-8 sm:gap-3"
            >
              <a
                href="https://wa.me/5511915998610"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Conversar no WhatsApp"
                className="group inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#2E4E4A] px-3.5 py-2.5 text-sm font-medium text-white shadow-md shadow-[#2E4E4A]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#243E3B] hover:shadow-lg sm:px-7 sm:py-3.5 sm:text-base"
                data-cursor="pointer"
              >
                <MessageCircle size={18} />
                <span className="sm:hidden">WhatsApp</span>
                <span className="hidden sm:inline">Conversar no WhatsApp</span>
                <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a
                href="#abordagem"
                aria-label="Conhecer a abordagem"
                className="group inline-flex items-center gap-2 whitespace-nowrap rounded-full border-2 border-[#1E2624]/60 bg-white/60 px-3.5 py-2.5 text-sm font-medium text-[#1E2624] backdrop-blur-sm transition-all duration-300 hover:border-[#2E4E4A] hover:bg-white hover:text-[#2E4E4A] sm:px-7 sm:py-3.5 sm:text-base"
                data-cursor="pointer"
              >
                <span className="sm:hidden">Abordagem</span>
                <span className="hidden sm:inline">Conhecer a abordagem</span>
                <ArrowRight size={16} className="hidden transition-transform duration-300 group-hover:translate-x-1 sm:inline" />
              </a>
            </motion.div>

            <motion.div
              variants={reduced ? undefined : itemVariants}
              className="mt-6 hidden items-center gap-2 text-xs text-[#6F6660] sm:mt-8 sm:flex"
            >
              <span className="flex items-center gap-0.5 text-[#A86A4B]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={12} fill="currentColor" />
                ))}
              </span>
              <span>Atendimento avaliado com excelência por pacientes</span>
            </motion.div>
          </motion.div>

          <motion.div
            style={reduced ? undefined : { y: visualY }}
            className="relative hidden h-[min(48vw,420px)] items-center justify-center md:flex"
            aria-hidden="true"
          >
            <div className="relative h-full w-full">
              <svg viewBox="0 0 400 400" className="h-full w-full" fill="none">
                <circle cx="200" cy="200" r="160" stroke="#DCD5CA" strokeWidth="1" />
                <circle cx="200" cy="200" r="120" stroke="#C6A87C" strokeWidth="1" strokeDasharray="4 8" />
                <circle cx="200" cy="200" r="80" fill="#2E4E4A" fillOpacity="0.08" />
                <circle cx="200" cy="200" r="40" fill="#2E4E4A" fillOpacity="0.12" />
                <circle cx="260" cy="140" r="12" fill="#A86A4B" fillOpacity="0.8" />
                <circle cx="150" cy="260" r="8" fill="#8DA399" fillOpacity="0.8" />
              </svg>

              <div className="absolute right-8 top-12 max-w-[180px] rounded-2xl border border-[#DCD5CA] bg-white/80 p-5 shadow-xl backdrop-blur-sm">
                <p className="font-display text-4xl font-semibold text-[#2E4E4A]">15+</p>
                <p className="mt-1 text-sm text-[#6F6660]">anos dedicados à saúde mental</p>
              </div>

              <div className="absolute bottom-16 left-6 max-w-[200px] rounded-2xl border border-[#DCD5CA] bg-white/80 p-5 shadow-xl backdrop-blur-sm">
                <p className="text-sm leading-snug text-[#1E2624]">
                  "A clareza não vem de pressa. Ela vem do encontro."
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
