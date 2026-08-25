import { useRef } from 'react';
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Armchair, Clock, Shield, Coffee } from 'lucide-react';

const features = [
  {
    icon: Armchair,
    title: 'Ambiente reservado',
    text: 'Atendimento em consultório particular, com privacidade e conforto para que você se sinta à vontade para falar.',
  },
  {
    icon: Clock,
    title: 'Tempo sem pressa',
    text: 'Consultas com tempo adequado para ouvir e esclarecer. Não há atendimentos corridos nem decisões apressadas.',
  },
  {
    icon: Shield,
    title: 'Sigilo absoluto',
    text: 'Tudo o que é dito no consultório é protegido pelo sigilo médico. Sua história não será compartilhada.',
  },
  {
    icon: Coffee,
    title: 'Recepção acolhedora',
    text: 'Um espaço tranquilo, com iluminação suave e atenção aos detalhes, para que o início do atendimento seja leve.',
  },
];

export function Ambience() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: '-10% 0px' });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const decorY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);

  const header = reduced
    ? {}
    : {
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
      };

  const item = reduced
    ? {}
    : {
        hidden: { opacity: 0, y: 32 },
        visible: (i: number) => ({
          opacity: 1,
          y: 0,
          transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
        }),
      };

  return (
    <section
      ref={ref}
      id="ambiente"
      className="relative overflow-hidden bg-[#2E4E4A] px-5 py-24 sm:px-8 sm:py-32 lg:px-12"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(circle at 30% 50%, rgba(244,242,236,0.05) 0%, transparent 35%), radial-gradient(circle at 80% 20%, rgba(198,168,124,0.10) 0%, transparent 30%)',
        }}
      />

      <motion.div
        style={reduced ? undefined : { y: decorY }}
        className="pointer-events-none absolute -right-20 top-1/4 hidden h-[500px] w-[500px] rounded-full border border-[#F4F2EC]/10 lg:block"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
          <motion.div
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            variants={header}
          >
            <p className="mb-4 text-xs font-medium uppercase tracking-widest text-[#E8D4B8]">
              O espaço
            </p>
            <h2 className="font-display text-[1.875rem] leading-[1.18] tracking-tight text-[#F4F2EC] sm:text-[2.25rem] md:text-[2.75rem] lg:text-[3rem]">
              Um consultório pensado para acalmar a mente
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-[#F4F2EC]/85">
              O ambiente é parte do tratamento. Cores neutras, materiais naturais, iluminação controlada e uma atmosfera silenciosa ajudam a reduzir a tensão antes mesmo da conversa começar.
            </p>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-[#F4F2EC]/85">
              Cada detalhe foi pensado para que você se sinta seguro: desde a recepção até o momento da consulta. O objetivo é transformar a ida ao psiquiatra em uma experiência sem barreiras, preconceitos nem apressamentos.
            </p>
          </motion.div>

          <div className="grid gap-5 sm:grid-cols-2">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial="hidden"
                animate={inView ? 'visible' : 'hidden'}
                custom={i}
                variants={item}
                whileHover={reduced ? undefined : { y: -4 }}
                className="group rounded-2xl border border-[#F4F2EC]/10 bg-[#F4F2EC]/5 p-6 backdrop-blur-sm transition-all duration-300 hover:border-[#F4F2EC]/20 hover:bg-[#F4F2EC]/10"
              >
                <f.icon className="mb-4 h-7 w-7 text-[#E8D4B8] transition-transform duration-300 group-hover:scale-110" />
                <h3 className="font-display text-lg text-[#F4F2EC]">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#F4F2EC]/80 sm:text-base">{f.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
