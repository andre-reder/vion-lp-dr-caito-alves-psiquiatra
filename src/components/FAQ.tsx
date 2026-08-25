import { useRef, useState } from 'react';
import { motion, useInView, useReducedMotion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: 'Como agendar uma consulta?',
    answer:
      'O agendamento pode ser feito pelo WhatsApp ou telefone. Você receberá orientações sobre disponibilidade, endereço e o que esperar na primeira consulta.',
  },
  {
    question: 'A primeira consulta dura quanto tempo?',
    answer:
      'A avaliação inicial costuma durar cerca de 50 minutos. É nesse momento que ouvimos sua história com calma e começamos a construir um plano de cuidado.',
  },
  {
    question: 'Qual a forma de pagamento aceita?',
    answer:
      'O atendimento é particular. Aceitamos pagamento nas modalidades mais comuns. Orientações sobre valores e formas de pagamento são fornecidas no momento do agendamento.',
  },
  {
    question: 'Atende com hora marcada?',
    answer:
      'Sim, o atendimento é exclusivamente por hora marcada. Isso garante que cada pessoa receba o tempo e a atenção necessários.',
  },
  {
    question: 'Você atende a domicílio ou online?',
    answer:
      'O atendimento principal é presencial, em consultório. Em casos específicos e previamente combinados, podem ser avaliadas outras modalidades, respeitando a ética médica.',
  },
  {
    question: 'A medicação é sempre indicada?',
    answer:
      'Não. A decisão por medicamentos é individual e tomada de forma criteriosa, considerando seus sintomas, histórico e preferências. Muitas vezes, orientações e acompanhamento já trazem melhora significativa.',
  },
  {
    question: 'O atendimento é sigiloso?',
    answer:
      'Sim. Todo o conteúdo da consulta é protegido pelo sigilo médico, conforme determinação legal e ética.',
  },
];

export function FAQ() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: '-10% 0px' });
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const header = reduced
    ? {}
    : {
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
      };

  const item = reduced
    ? {}
    : {
        hidden: { opacity: 0, y: 24 },
        visible: (i: number) => ({
          opacity: 1,
          y: 0,
          transition: { duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] },
        }),
      };

  return (
    <section
      ref={ref}
      id="faq"
      className="relative overflow-hidden bg-[#FCFAF6] px-5 py-24 sm:px-8 sm:py-32 lg:px-12"
    >
      <div className="pointer-events-none absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-[#DCD5CA] to-transparent" />

      <div className="mx-auto w-full max-w-4xl">
        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={header}
          className="mb-16 text-center"
        >
          <p className="mb-4 text-xs font-medium uppercase tracking-widest text-[#A86A4B]">
            Perguntas frequentes
          </p>
          <h2 className="font-display text-[1.875rem] leading-[1.18] tracking-tight text-[#1E2624] sm:text-[2.25rem] md:text-[2.75rem]">
            Dúvidas comuns
          </h2>
          <p className="mx-auto mt-4 w-full max-w-2xl text-base leading-relaxed text-[#6F6660]">
            Entender como funciona o atendimento é o primeiro passo para buscar ajuda com mais tranquilidade.
          </p>
        </motion.div>

        <div className="flex flex-col gap-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              custom={i}
              variants={item}
              whileHover={reduced ? undefined : { scale: 1.005 }}
              className="overflow-hidden rounded-2xl border border-[#DCD5CA] bg-[#F4F2EC] transition-colors duration-300 hover:border-[#2E4E4A]/20"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="group flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors duration-300 hover:bg-[#2E4E4A]/[0.03]"
                aria-expanded={openIndex === i}
                data-cursor="pointer"
              >
                <span className="font-display text-lg text-[#1E2624]">{faq.question}</span>
                <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-[#DCD5CA] bg-white text-[#2E4E4A]">
                  {openIndex === i ? <Minus size={16} /> : <Plus size={16} />}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {openIndex === i && (
                  <motion.div
                    initial={reduced ? undefined : { height: 0, opacity: 0 }}
                    animate={reduced ? undefined : { height: 'auto', opacity: 1 }}
                    exit={reduced ? undefined : { height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-6 text-sm leading-relaxed text-[#6F6660] sm:text-base">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
