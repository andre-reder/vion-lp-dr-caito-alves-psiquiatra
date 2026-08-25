import { useState, useLayoutEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Menu, X, MessageCircle } from "lucide-react";

const links = [
  { href: '#abordagem', label: 'Abordagem' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#processo', label: 'Processo' },
  { href: '#ambiente', label: 'Ambiente' },
  { href: '#resultados', label: 'Resultados' },
  { href: '#contato', label: 'Contato' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [width, setWidth] = useState(1024);
  useLayoutEffect(() => {
    const update = () => setWidth(window.innerWidth);
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);
  const isDesktop = width >= 1024;
  const { scrollY } = useScroll();
  const background = useTransform(
    scrollY,
    [0, 80],
    ['rgba(244, 242, 236, 0.95)', 'rgba(244, 242, 236, 0.98)']
  );
  const shadow = useTransform(scrollY, [0, 80], ['0 0 0 rgba(0,0,0,0)', '0 8px 32px rgba(30,38,36,0.06)']);

  return (
    <>
      <motion.nav
        style={{ backgroundColor: background, boxShadow: shadow }}
        className="sticky top-0 z-50 backdrop-blur-md"
      >
        <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          <a
            href="#inicio"
            className="group font-display text-lg font-semibold tracking-tight text-[#1E2624] sm:text-xl"
            data-cursor="pointer"
          >
            Dr. Caíto Alves
            <span className="ml-2 inline-block h-1.5 w-1.5 rounded-full bg-[#A86A4B]" />
          </a>

          {isDesktop && (
            <div className="flex items-center gap-8">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="group relative text-sm font-medium text-[#1E2624]/80 hover:text-[#1E2624]"
                  data-cursor="pointer"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-[#A86A4B] transition-transform duration-300 group-hover:scale-x-100" />
                </a>
              ))}
            </div>
          )}

          <div className="flex items-center gap-3">
            <a
              href="https://wa.me/5511915998610"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#2E4E4A] px-3 py-2 text-sm font-medium text-white shadow-sm hover:bg-[#243E3B]"
              data-cursor="pointer"
            >
              <MessageCircle size={16} />
              <span>WhatsApp</span>
            </a>

            {!isDesktop && (
              <button
                onClick={() => setMobileOpen(true)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#1E2624] bg-white/50 text-[#1E2624]"
                aria-label="Abrir menu"
                data-cursor="pointer"
              >
                <Menu size={20} />
              </button>
            )}
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-[#1E2624]/20 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="fixed right-0 top-0 z-50 flex h-full w-[min(85vw,360px)] flex-col bg-[#F4F2EC] p-6 shadow-2xl lg:hidden"
            >
              <div className="mb-10 flex items-center justify-between">
                <span className="font-display text-lg font-semibold text-[#1E2624]">Menu</span>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DCD5CA] text-[#1E2624]"
                  aria-label="Fechar menu"
                  data-cursor="pointer"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex flex-col gap-2">
                {links.map((link, i) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg px-4 py-3 text-lg font-medium text-[#1E2624] hover:bg-[#2E4E4A]/5"
                    data-cursor="pointer"
                  >
                    <span className="text-[#A86A4B]" style={{ fontFamily: 'var(--font-mono)' }}>0{i + 1}</span>
                    <span className="ml-4">{link.label}</span>
                  </a>
                ))}
              </div>

              <div className="mt-auto">
                <a
                  href="https://wa.me/5511915998610"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#2E4E4A] px-5 py-3.5 text-base font-medium text-white"
                  data-cursor="pointer"
                >
                  <MessageCircle size={18} />
                  Conversar no WhatsApp
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
