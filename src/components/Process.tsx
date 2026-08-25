import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { MessageCircle, Calendar, Map, RefreshCcw } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: MessageCircle,
    title: 'Contato',
    description:
      'Envie uma mensagem pelo WhatsApp ou ligue para conhecer a disponibilidade. Você receberá orientações sobre como agendar e o que levar na primeira consulta.',
  },
  {
    number: '02',
    icon: Calendar,
    title: 'Primeira consulta',
    description:
      'A avaliação inicial dura cerca de 50 minutos. É o momento de contar sua história, descrever sintomas e esclarecer dúvidas em um ambiente reservado.',
  },
  {
    number: '03',
    icon: Map,
    title: 'Plano de cuidado',
    description:
      'Juntos, definimos um plano de tratamento realista, com objetivos claros, medicações quando necessárias e acompanhamento da evolução.',
  },
  {
    number: '04',
    icon: RefreshCcw,
    title: 'Acompanhamento',
    description:
      'Consultas periódicas para ajustar o tratamento, revisar medicações e manter o cuidado ativo. A frequência é adaptada às suas necessidades.',
  },
];

export function Process() {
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
      id="processo"
      className="relative overflow-hidden bg-[#FCFAF6] px-5 py-24 sm:px-8 sm:py-32 lg:px-12"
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
            Como funciona
          </p>
          <h2 className="font-display text-[1.875rem] leading-[1.18] tracking-tight text-[#1E2624] sm:text-[2.25rem] md:text-[2.75rem] lg:text-[3rem]">
            Um caminho claro, do primeiro contato ao acompanhamento
          </h2>
          <p className="mx-auto mt-6 w-full max-w-2xl text-base leading-relaxed text-[#6F6660]">
            O tratamento psiquiátrico funciona melhor quando é organizado e transparente. Cada etapa é pensada para reduzir a ansiedade do início e manter a continuidade do cuidado.
          </p>
        </motion.div>

        <div className="relative mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <motion.div
              key={s.number}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              custom={i}
              variants={item}
              className="relative"
            >
              <motion.div
                whileHover={reduced ? undefined : { y: -4 }}
                className="group relative z-10 rounded-2xl border border-[#DCD5CA] bg-white p-7 shadow-sm transition-all duration-300 hover:border-[#2E4E4A]/30 hover:shadow-md"
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#2E4E4A]/10 text-[#2E4E4A]">
                    <s.icon size={22} />
                  </div>
                  <span
                    className="text-sm font-medium text-[#A86A4B]"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {s.number}
                  </span>
                </div>
                <h3 className="font-display text-xl text-[#1E2624]">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#6F6660] sm:text-base">
                  {s.description}
                </p>
              </motion.div>

              {i < steps.length - 1 && (
                <div className="pointer-events-none absolute -right-4 top-1/2 hidden h-px w-8 -translate-y-1/2 bg-[#DCD5CA] lg:block" />
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={item}
          custom={4}
          className="mx-auto mt-16 max-w-2xl rounded-2xl border border-[#DCD5CA] bg-[#F4F2EC] p-6 text-center sm:p-8"
        >
          <p className="text-sm leading-relaxed text-[#6F6660] sm:text-base">
            Caso precise de encaminhamento para psicoterapia, grupos de apoio ou exames complementares, o processo é articulado de forma ética e segura.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
