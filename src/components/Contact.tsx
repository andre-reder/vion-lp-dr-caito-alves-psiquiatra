import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { MessageCircle, Phone, MapPin, Clock, Globe, Mail } from 'lucide-react';

const contacts = [
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: '(11) 91599-8610',
    href: 'https://wa.me/5511915998610',
    external: true,
  },
  {
    icon: Phone,
    label: 'Telefone',
    value: '(11) 91599-8610',
    href: 'tel:+5511915998610',
    external: false,
  },
  {
    icon: MapPin,
    label: 'Cidade',
    value: 'São José dos Campos, SP',
    href: null,
    external: false,
  },
  {
    icon: Mail,
    label: 'E-mail',
    value: 'Contato via WhatsApp',
    href: 'https://wa.me/5511915998610',
    external: true,
  },
  {
    icon: Clock,
    label: 'Atendimento',
    value: 'Segunda a sexta, horário comercial',
    href: null,
    external: false,
  },
  {
    icon: Globe,
    label: 'Site atual',
    value: 'boaconsulta.com',
    href: 'https://www.boaconsulta.com/especialista/caito-de-oliveira-e-alves-6106ce21a2e00a632e001292',
    external: true,
  },
];

export function Contact() {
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
      id="contato"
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
              Contato
            </p>
            <h2 className="font-display text-[1.875rem] leading-[1.18] tracking-tight text-[#1E2624] sm:text-[2.25rem] md:text-[2.75rem] lg:text-[3rem]">
              Vamos conversar
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-[#6F6660]">
              O primeiro passo é simples. Envie uma mensagem pelo WhatsApp ou ligue. Na dúvida, pergunte: esclarecer é parte do cuidado.
            </p>

            <a
              href="https://wa.me/5511915998610"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#2E4E4A] px-7 py-3.5 text-base font-medium text-white shadow-md shadow-[#2E4E4A]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#243E3B] hover:shadow-lg"
              data-cursor="pointer"
            >
              <MessageCircle size={20} />
              Conversar no WhatsApp
            </a>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2">
            {contacts.map((c, i) => {
              const content = (
                <div className="flex items-start gap-4 rounded-2xl border border-[#DCD5CA] bg-[#FCFAF6] p-5 transition-all duration-300 hover:border-[#2E4E4A]/30 hover:shadow-md">
                  <div className="inline-flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-[#2E4E4A]/10 text-[#2E4E4A]">
                    <c.icon size={22} />
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-[#6F6660]">{c.label}</p>
                    <p className="mt-1 font-medium text-[#1E2624]">{c.value}</p>
                  </div>
                </div>
              );

              return (
                <motion.div
                  key={c.label}
                  initial="hidden"
                  animate={inView ? 'visible' : 'hidden'}
                  custom={i}
                  variants={item}
                  whileHover={reduced ? undefined : { y: -4 }}
                >
                  {c.href ? (
                    <a
                      href={c.href}
                      target={c.external ? '_blank' : undefined}
                      rel={c.external ? 'noopener noreferrer' : undefined}
                      data-cursor="pointer"
                    >
                      {content}
                    </a>
                  ) : (
                    content
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={item}
          custom={6}
          className="relative mt-16 overflow-hidden rounded-2xl border border-[#DCD5CA] bg-[#FCFAF6] p-6 sm:p-8"
        >
          <div className="grid items-center gap-6 sm:grid-cols-[1fr_auto]">
            <div>
              <h3 className="font-display text-xl text-[#1E2624]">Agende sua primeira consulta</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#6F6660] sm:text-base">
                A conversa inicial não tem compromisso. É o momento de tirar dúvidas e conhecer a disponibilidade.
              </p>
            </div>
            <a
              href="https://wa.me/5511915998610"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border-2 border-[#2E4E4A] bg-[#2E4E4A]/5 px-6 py-3 text-base font-medium text-[#2E4E4A] transition-all duration-300 hover:bg-[#2E4E4A] hover:text-white"
              data-cursor="pointer"
            >
              <Phone size={18} />
              Ligar agora
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
