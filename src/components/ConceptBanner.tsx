import { useEffect, useState } from 'react';
import { X, Info } from "lucide-react";

export function ConceptBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const closed = sessionStorage.getItem('conceptBannerClosed');
      if (closed !== 'true') {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  const handleClose = () => {
    setVisible(false);
    try {
      sessionStorage.setItem('conceptBannerClosed', 'true');
    } catch {
      // ignore
    }
  };

  if (!visible) return null;

  return (
    <div
      role="note"
      className="relative z-[60] mx-auto mt-8 mb-8 flex max-w-[320px] items-start gap-3 rounded-lg bg-[#1E2624] px-4 py-3 text-[#F4F2EC] shadow-lg"
    >
      <Info size={18} className="mt-0.5 flex-shrink-0 text-[#E8D4B8]" />
      <p className="text-sm leading-snug">
        Proposta conceitual não oficial. Conteúdo e dados podem ser fictícios e devem ser confirmados antes da publicação.
      </p>
      <button
        onClick={handleClose}
        aria-label="Fechar aviso"
        className="flex-shrink-0 rounded p-1 text-[#F4F2EC]/70 hover:bg-white/10 hover:text-white"
        data-cursor="pointer"
      >
        <X size={18} />
      </button>
    </div>
  );
}
