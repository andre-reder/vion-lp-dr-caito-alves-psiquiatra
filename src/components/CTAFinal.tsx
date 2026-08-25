import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { MessageCircle, ArrowRight, Phone } from 'lucide-react';

export function CTAFinal() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: '-10% 0px' });

  const base = reduced
    ? {}
    : {
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
      };

  return (
    <section
      ref={ref}
      id="agendar"
      className="relative overflow-hidden bg-[#2E4E4A] px-5 py-24 sm:px-8 sm:py-32 lg:px-12"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 80%, rgba(198,168,124,0.14) 0%, transparent 30%), radial-gradient(circle at 70% 10%, rgba(244,242,236,0.06) 0%, transparent 35%)',
        }}
      />

      <motion.div
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        variants={base}
        className="relative z-10 mx-auto w-full max-w-4xl text-center"
      >
        <p className="mb-4 text-xs font-medium uppercase tracking-widest text-[#E8D4B8]">
          Dê o primeiro passo
        </p>
        <h2 className="font-display text-[1.875rem] leading-[1.18] tracking-tight text-[#F4F2EC] sm:text-[2.25rem] md:text-[2.75rem] lg:text-[3.25rem]">
          Cuidar da mente é um ato de coragem. Você não precisa fazer isso sozinho.
        </h2>
        <p className="mx-auto mt-6 w-full max-w-2xl text-base leading-relaxed text-[#F4F2EC]/75 sm:text-lg">
          Envie uma mensagem. Conte um pouco do que você está sentindo. Juntos, encontraremos o melhor caminho para você se sentir melhor.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <a
            href="https://wa.me/5511915998610"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#C6A87C] px-7 py-3.5 text-base font-medium text-[#1E2624] shadow-lg shadow-[#1E2624]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B8976D] hover:shadow-xl sm:px-8 sm:py-4 sm:text-lg"
            data-cursor="pointer"
          >
            <MessageCircle size={20} />
            Conversar no WhatsApp
            <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
          </a>

          <a
            href="tel:+5511915998610"
            className="group inline-flex items-center gap-2 whitespace-nowrap rounded-full border-2 border-[#F4F2EC]/40 bg-[#F4F2EC]/10 px-7 py-3.5 text-base font-medium text-[#F4F2EC] backdrop-blur-sm transition-all duration-300 hover:border-[#F4F2EC]/70 hover:bg-[#F4F2EC]/20 sm:px-8 sm:py-4 sm:text-lg"
            data-cursor="pointer"
          >
            <Phone size={20} />
            Ligar agora
          </a>
        </div>

        <p className="mt-6 text-sm text-[#F4F2EC]/50">
          Resposta em até 24 horas úteis.
        </p>
      </motion.div>
    </section>
  );
}
