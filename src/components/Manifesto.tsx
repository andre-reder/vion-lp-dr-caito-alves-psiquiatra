import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Leaf, Heart, Eye } from 'lucide-react';

const principles = [
  {
    icon: Eye,
    title: 'Escuta atenta',
    text: 'Cada história é ouvida com atenção genuína, sem julgamentos nem pressa. O diagnóstico só se constrói a partir do encontro.',
  },
  {
    icon: Heart,
    title: 'Cuidado integral',
    text: 'Mente e corpo não se separam. O tratamento respeita seu ritmo, suas circunstâncias e seus objetivos de vida.',
  },
  {
    icon: Leaf,
    title: 'Equilíbrio sólido',
    text: 'Busca-se a melhora com o mínimo de intervenções necessárias, valorizando a autonomia e a qualidade do dia a dia.',
  },
];

export function Manifesto() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: '-10% 0px' });

  const base = reduced
    ? {}
    : {
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
      };

  const item = reduced
    ? {}
    : {
        hidden: { opacity: 0, y: 28 },
        visible: (i: number) => ({
          opacity: 1,
          y: 0,
          transition: { duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] },
        }),
      };

  return (
    <section
      ref={ref}
      id="abordagem"
      className="relative overflow-hidden bg-[#2E4E4A] px-5 py-24 sm:px-8 sm:py-32 lg:px-12"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(circle at 85% 10%, rgba(198,168,124,0.14) 0%, transparent 35%), radial-gradient(circle at 10% 85%, rgba(141,163,153,0.12) 0%, transparent 40%)',
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={base}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="mb-4 text-xs font-medium uppercase tracking-widest text-[#E8D4B8]">
            Filosofia de atendimento
          </p>
          <h2 className="font-display text-[1.875rem] leading-[1.18] tracking-tight text-[#F4F2EC] sm:text-[2.25rem] md:text-[2.75rem] lg:text-[3rem]">
            A saúde mental não se apressa. Ela se encontra.
          </h2>
          <p className="mx-auto mt-6 w-full max-w-2xl text-base leading-relaxed text-[#F4F2EC]/75 sm:text-lg">
            Trabalho com uma psiquiatria que coloca a pessoa no centro. Não acredito em atendimentos mecanizados: cada consulta é um espaço de escuta, análise e construção conjunta do melhor caminho. O tratamento é pensado para devolver clareza, estabilidade e liberdade — no seu tempo.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {principles.map((p, i) => (
            <motion.div
              key={p.title}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              custom={i}
              variants={item}
              whileHover={reduced ? undefined : { y: -4 }}
              className="group rounded-2xl border border-[#F4F2EC]/10 bg-[#F4F2EC]/5 p-7 backdrop-blur-sm transition-all duration-300 hover:border-[#F4F2EC]/20 hover:bg-[#F4F2EC]/10"
            >
              <p.icon className="mb-5 h-7 w-7 text-[#E8D4B8] transition-transform duration-300 group-hover:scale-110" />
              <h3 className="font-display text-xl text-[#F4F2EC]">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#F4F2EC]/80 sm:text-base">{p.text}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={item}
          custom={3}
          className="mt-16 flex flex-col items-center justify-center gap-4 text-center sm:flex-row"
        >
          <div className="h-px w-16 bg-[#C6A87C]/40" />
          <p className="max-w-lg text-sm italic text-[#F4F2EC]/60">
            "O bom médico trata a doença; o grande médico trata o paciente que tem a doença."
          </p>
          <div className="h-px w-16 bg-[#C6A87C]/40" />
        </motion.div>
      </div>
    </section>
  );
}
