import { X } from 'lucide-react';

export type LegalModalType = 'termos' | 'privacidade' | null;

interface FooterProps {
  activeModal: LegalModalType;
  onOpenModal: (modal: LegalModalType) => void;
}

export function Footer({ activeModal, onOpenModal }: FooterProps) {
  return (
    <>
      <footer className="bg-[#3B2314] py-10 text-center text-[#FFF6E5] text-sm">
        <div className="max-w-5xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© 2026 Cheirinho de Comida. Todos os direitos reservados.</p>
          <div className="flex justify-center gap-6">
            <button
              type="button"
              onClick={() => onOpenModal('termos')}
              className="hover:text-[#FFB020] transition-colors cursor-pointer whitespace-nowrap"
            >
              Termos de Uso
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('privacidade')}
              className="hover:text-[#FFB020] transition-colors cursor-pointer whitespace-nowrap"
            >
              Política de Privacidade
            </button>
          </div>
        </div>
      </footer>

      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-[#3B2314]/60 backdrop-blur-sm"
            onClick={() => onOpenModal(null)}
          />
          <div className="bg-[#FFFFFF] border border-[#EBD9BC] rounded-3xl p-6 md:p-8 max-w-lg w-full relative z-10 shadow-2xl">
            <button
              type="button"
              aria-label="Fechar"
              onClick={() => onOpenModal(null)}
              className="absolute top-5 right-5 text-[#6B4F3A] hover:text-[#3B2314] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="font-display text-2xl font-bold text-[#3B2314] mb-4">
              {activeModal === 'termos' ? 'Termos de Uso' : 'Política de Privacidade'}
            </h3>
            <p className="text-[#6B4F3A] text-sm leading-relaxed mb-6">
              {activeModal === 'termos'
                ? 'Todo o conteúdo digital disponibilizado nesta página (Café da Manhã em 10 Minutos: e-book, receitas e bônus) é de uso pessoal e intransferível do comprador, contando com garantia incondicional de 7 dias conforme o Código de Defesa do Consumidor.'
                : 'Seus dados cadastrais e de pagamento são processados em ambiente criptografado de alta segurança e utilizados exclusivamente para a entrega imediata do acesso ao material Café da Manhã em 10 Minutos e suporte ao aluno.'}
            </p>
            <button
              type="button"
              onClick={() => onOpenModal(null)}
              className="w-full bg-[#F1E3CC] hover:bg-[#E7D4B4] text-[#3B2314] font-semibold py-3 rounded-xl transition-colors cursor-pointer"
            >
              Fechar
            </button>
          </div>
        </div>
      )}
    </>
  );
}
