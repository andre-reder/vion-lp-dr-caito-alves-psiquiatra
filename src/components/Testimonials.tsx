import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Moon, Heart, Smile, Users, Brain, Sparkles } from 'lucide-react';

const outcomes = [
  {
    icon: Moon,
    title: 'Sono restaurado',
    description:
      'Dormir bem é a base da saúde mental. O tratamento ajuda a reorganizar o ciclo de sono, reduzir insônias e acordar com mais disposição para o dia.',
  },
  {
    icon: Heart,
    title: 'Ansiedade amparada',
    description:
      'A ansiedade não precisa ser eliminada, mas compreendida e regulada. Com orientação, ela deixa de ser um grito silencioso e vira um sinal que você sabe ler.',
  },
  {
    icon: Smile,
    title: 'Humor mais estável',
    description:
      'Altos e baixos fazem parte da vida, mas quando o humor atrapalha rotina, relacionamentos e trabalho, um acompanhamento pode devolver o equilíbrio.',
  },
  {
    icon: Users,
    title: 'Relacionamentos mais leves',
    description:
      'Quando a mente está mais organizada, a comunicação melhora, a paciência volta e os laços com as pessoas importantes ficam menos desgastados.',
  },
  {
    icon: Brain,
    title: 'Clareza e autonomia',
    description:
      'O objetivo final é que você compreenda seu próprio funcionamento e participe ativamente das decisões sobre sua saúde mental.',
  },
  {
    icon: Sparkles,
    title: 'Prazer de viver',
    description:
      'Cuidar da mente não é apenas reduzir sofrimento. É também reconquistar o interesse, a criatividade, o prazer e a vontade de estar presente na própria vida.',
  },
];

export function Testimonials() {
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
          transition: { duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
        }),
      };

  return (
    <section
      ref={ref}
      id="resultados"
      className="relative overflow-hidden bg-[#F4F2EC] px-5 py-24 sm:px-8 sm:py-32 lg:px-12"
    >
      <div className="pointer-events-none absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-[#DCD5CA] to-transparent" />

      <div className="mx-auto w-full max-w-7xl">
        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={header}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="mb-4 text-xs font-medium uppercase tracking-widest text-[#A86A4B]">
            Resultados do cuidado
          </p>
          <h2 className="font-display text-[1.875rem] leading-[1.18] tracking-tight text-[#1E2624] sm:text-[2.25rem] md:text-[2.75rem] lg:text-[3rem]">
            O que o acompanhamento psiquiátrico pode devolver
          </h2>
          <p className="mx-auto mt-6 w-full max-w-2xl text-base leading-relaxed text-[#6F6660]">
            Cada pessoa responde de um jeito ao tratamento, mas algumas melhorias aparecem com frequência quando o cuidado é feito com tempo, escuta e ajustes bem conduzidos.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {outcomes.map((o, i) => (
            <motion.div
              key={o.title}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              custom={i}
              variants={item}
              whileHover={reduced ? undefined : { y: -6 }}
              className="group flex flex-col h-full rounded-2xl border border-[#DCD5CA] bg-[#FCFAF6] p-7 shadow-sm transition-all duration-300 hover:border-[#2E4E4A]/30 hover:shadow-lg"
            >
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#2E4E4A]/10 text-[#2E4E4A] transition-colors duration-300 group-hover:bg-[#2E4E4A] group-hover:text-white">
                <o.icon size={24} />
              </div>
              <h3 className="font-display text-xl text-[#1E2624]">{o.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-[#6F6660] sm:text-base">
                {o.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
