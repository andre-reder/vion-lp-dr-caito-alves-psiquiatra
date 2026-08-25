import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { UserCheck, BookOpen, HandHeart, Sparkles } from 'lucide-react';

const differentials = [
  {
    icon: UserCheck,
    title: 'Atendimento individualizado',
    description:
      'Cada pessoa é única. O tratamento é construído a partir da sua história, não de protocolos prontos.',
  },
  {
    icon: BookOpen,
    title: 'Prática baseada em evidências',
    description:
      'As decisões terapêuticas seguem as melhores diretrizes médicas, adaptadas à sua realidade.',
  },
  {
    icon: HandHeart,
    title: 'Relação de confiança',
    description:
      'A comunicação clara e o respeito ao seu ritmo são a base para um tratamento duradouro.',
  },
  {
    icon: Sparkles,
    title: 'Olhar para a qualidade de vida',
    description:
      'O objetivo não é apenas reduzir sintomas, mas devolver disposição, sono, relacionamentos e prazer.',
  },
];

export function Differentials() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: '-10% 0px' });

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
      id="diferenciais"
      className="relative overflow-hidden bg-[#F4F2EC] px-5 py-24 sm:px-8 sm:py-32 lg:px-12"
    >
      <div className="pointer-events-none absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-[#DCD5CA] to-transparent" />

      <div className="mx-auto w-full max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <motion.div
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            variants={header}
          >
            <p className="mb-4 text-xs font-medium uppercase tracking-widest text-[#A86A4B]">
              Por que escolher
            </p>
            <h2 className="font-display text-[1.875rem] leading-[1.18] tracking-tight text-[#1E2624] sm:text-[2.25rem] md:text-[2.75rem] lg:text-[3rem]">
              Um cuidado que respeita quem você é
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-[#6F6660]">
              A escolha de um psiquiatra é uma decisão pessoal. Meu compromisso é oferecer um atendimento seguro, atualizado e humano, onde você se sinta ouvido e acompanhado de verdade.
            </p>

            <div className="mt-8 hidden items-center gap-3 sm:flex">
              <span className="h-1 w-12 rounded-full bg-[#2E4E4A]" />
              <span className="text-sm text-[#6F6660]">Saúde mental com escuta, ética e ciência</span>
            </div>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2">
            {differentials.map((d, i) => (
              <motion.div
                key={d.title}
                initial="hidden"
                animate={inView ? 'visible' : 'hidden'}
                custom={i}
                variants={item}
                whileHover={reduced ? undefined : { y: -6 }}
                className="rounded-2xl border border-[#DCD5CA] bg-[#FCFAF6] p-6 shadow-sm transition-all duration-300 hover:border-[#2E4E4A]/30 hover:shadow-lg"
              >
                <d.icon className="mb-4 h-7 w-7 text-[#2E4E4A]" />
                <h3 className="font-display text-lg text-[#1E2624]">{d.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6F6660] sm:text-base">
                  {d.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
