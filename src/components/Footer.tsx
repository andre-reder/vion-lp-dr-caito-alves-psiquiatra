import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { MessageCircle, Phone, MapPin, Globe } from 'lucide-react';

const links = [
  { href: '#inicio', label: 'Início' },
  { href: '#abordagem', label: 'Abordagem' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#processo', label: 'Processo' },
  { href: '#ambiente', label: 'Ambiente' },
  { href: '#resultados', label: 'Resultados' },
  { href: '#faq', label: 'Dúvidas' },
  { href: '#contato', label: 'Contato' },
];

export function Footer() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: '-10% 0px' });

  const base = reduced
    ? {}
    : {
        hidden: { opacity: 0, y: 24 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
      };

  return (
    <footer
      ref={ref}
      className="bg-[#1E2624] px-5 py-16 text-[#F4F2EC] sm:px-8 sm:py-20 lg:px-12"
    >
      <motion.div
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        variants={base}
        className="mx-auto w-full max-w-7xl"
      >
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <div>
            <p className="font-display text-2xl font-semibold">
              Dr. Caíto Alves
              <span className="ml-2 inline-block h-2 w-2 rounded-full bg-[#A86A4B]" />
            </p>
            <p className="mt-4 max-w-md text-base leading-relaxed text-[#F4F2EC]/60">
              Psiquiatra em São José dos Campos. Atendimento acolhedor, individualizado e baseado em evidências para quem busca cuidado da saúde mental.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="https://wa.me/5511915998610"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#2E4E4A] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#243E3B]"
                data-cursor="pointer"
              >
                <MessageCircle size={16} />
                WhatsApp
              </a>
              <a
                href="tel:+5511915998610"
                className="inline-flex items-center gap-2 rounded-full border border-[#F4F2EC]/20 px-4 py-2 text-sm font-medium text-[#F4F2EC] transition-colors hover:border-[#F4F2EC]/40"
                data-cursor="pointer"
              >
                <Phone size={16} />
                (11) 91599-8610
              </a>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-[#F4F2EC]/50">Navegação</p>
              <ul className="mt-4 flex flex-col gap-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-[#F4F2EC]/70 transition-colors hover:text-[#F4F2EC]"
                      data-cursor="pointer"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-[#F4F2EC]/50">Informações</p>
              <ul className="mt-4 flex flex-col gap-3">
                <li className="flex items-start gap-2 text-sm text-[#F4F2EC]/70">
                  <MapPin size={16} className="mt-0.5 flex-shrink-0 text-[#E8D4B8]" />
                  São José dos Campos, SP
                </li>
                <li>
                  <a
                    href="https://www.boaconsulta.com/especialista/caito-de-oliveira-e-alves-6106ce21a2e00a632e001292"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-[#F4F2EC]/70 transition-colors hover:text-[#F4F2EC]"
                    data-cursor="pointer"
                  >
                    <Globe size={16} className="text-[#E8D4B8]" />
                    Página no BoaConsulta
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-[#F4F2EC]/10 pt-8 sm:flex-row">
          <p className="text-xs text-[#F4F2EC]/40">
            © {new Date().getFullYear()} Dr. Caíto Alves. Todos os direitos reservados.
          </p>
          <p className="text-xs text-[#F4F2EC]/40">
            Médico psiquiatra registrado no CRM-SP. Saúde mental com responsabilidade.
          </p>
        </div>
      </motion.div>
    </footer>
  );
}
