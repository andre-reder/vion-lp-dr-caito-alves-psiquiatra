import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { ClipboardList, CalendarHeart, Baby, Wind, CloudSun, Pill } from 'lucide-react';

const services = [
  {
    icon: ClipboardList,
    title: 'Avaliação psiquiátrica inicial',
    description:
      'A primeira consulta é destinada a entender sua história, sintomas e contexto de vida. O objetivo é construir um panorama claro e seguro, sem decisões precipitadas.',
    tag: '1ª consulta',
  },
  {
    icon: CalendarHeart,
    title: 'Acompanhamento psiquiátrico',
    description:
      'Consultas regulares para ajustar o tratamento, acompanhar a resposta e manter a estabilidade. O ritmo é definido junto com você.',
    tag: 'Contínuo',
  },
  {
    icon: Baby,
    title: 'Saúde mental na gravidez e puerpério',
    description:
      'Cuidado especializado para gestantes e puérperas, com atenção às mudanças emocionais, ansiedade e humor nesse período de grandes transformações.',
    tag: 'Especializado',
  },
  {
    icon: Wind,
    title: 'Transtornos de ansiedade',
    description:
      'Avaliação e tratamento de ansiedade generalizada, pânico, fobias e TOC, com abordagem que combina medicamento, quando indicado, e orientação prática.',
    tag: 'Ansiedade',
  },
  {
    icon: CloudSun,
    title: 'Transtornos do humor',
    description:
      'Atendimento para depressão, distimia, bipolaridade e outras alterações do humor, buscando equilíbrio sem perder a individualidade do paciente.',
    tag: 'Humor',
  },
  {
    icon: Pill,
    title: 'Revisão e simplificação de medicações',
    description:
      'Análise crítica de medicações em uso, com foco em reduzir o excesso, evitar interações e encontrar a dose mínima eficaz para cada pessoa.',
    tag: 'Revisão',
  },
];

export function Services() {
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
      id="servicos"
      className="relative bg-[#F4F2EC] px-5 py-24 sm:px-8 sm:py-32 lg:px-12"
    >
      <div className="mx-auto w-full max-w-7xl">
        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={header}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="mb-4 text-xs font-medium uppercase tracking-widest text-[#A86A4B]">
            Atendimento
          </p>
          <h2 className="font-display text-[1.875rem] leading-[1.18] tracking-tight text-[#1E2624] sm:text-[2.25rem] md:text-[2.75rem] lg:text-[3rem]">
            Serviços pensados para cada momento da vida
          </h2>
          <p className="mx-auto mt-6 w-full max-w-2xl text-base leading-relaxed text-[#6F6660]">
            A psiquiatria atua em diferentes fases e demandas. Ofereço atendimento especializado para adultos, com foco em escuta, diagnóstico preciso e plano de tratamento alinhado às suas necessidades.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              custom={i}
              variants={item}
              whileHover={reduced ? undefined : { y: -6 }}
              className="group flex flex-col h-full rounded-2xl border border-[#DCD5CA] bg-[#FCFAF6] p-7 shadow-sm transition-all duration-300 hover:border-[#2E4E4A]/30 hover:shadow-lg"
            >
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#2E4E4A]/10 text-[#2E4E4A] transition-colors duration-300 group-hover:bg-[#2E4E4A] group-hover:text-white">
                <s.icon size={24} />
              </div>
              <h3 className="font-display text-xl text-[#1E2624]">{s.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-[#6F6660] sm:text-base">
                {s.description}
              </p>
              <span className="mt-6 self-start rounded-full bg-[#2E4E4A]/8 px-3 py-1 text-xs font-medium text-[#2E4E4A]">
                {s.tag}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
