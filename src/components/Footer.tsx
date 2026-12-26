import { X } from 'lucide-react';

export type LegalModalType = 'termos' | 'privacidade' | null;

interface FooterProps {
  activeModal: LegalModalType;
  onOpenModal: (modal: LegalModalType) => void;
}

export function Footer({ activeModal, onOpenModal }: FooterProps) {
  return (
    <>
      <footer className="bg-sage-light py-10 text-center text-[#4A574D] text-sm">
        <div className="max-w-5xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} Cheirinho de Comida. Todos os direitos reservados.</p>
          <div className="flex justify-center gap-6">
            <button
              type="button"
              onClick={() => onOpenModal('termos')}
              className="hover:text-[#1B241E] transition-colors cursor-pointer whitespace-nowrap"
            >
              Termos de Uso
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('privacidade')}
              className="hover:text-[#1B241E] transition-colors cursor-pointer whitespace-nowrap"
            >
              Política de Privacidade
            </button>
          </div>
        </div>
      </footer>

      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => onOpenModal(null)}
          />
          <div className="bg-[#F6F4EF] border border-[#1B241E]/15 rounded-3xl p-6 md:p-8 max-w-lg w-full relative z-10 shadow-2xl">
            <button
              type="button"
              aria-label="Fechar"
              onClick={() => onOpenModal(null)}
              className="absolute top-5 right-5 text-[#5C6860] hover:text-[#1B241E] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="font-display text-2xl font-bold text-[#1B241E] mb-4">
              {activeModal === 'termos' ? 'Termos de Uso' : 'Política de Privacidade'}
            </h3>
            <p className="text-[#424D45] text-sm leading-relaxed mb-6">
              {activeModal === 'termos'
                ? 'Todo o conteúdo digital disponibilizado nesta página (e-book, receitas e bônus) é de uso pessoal e intransferível do comprador, contando com garantia incondicional de 7 dias conforme o Código de Defesa do Consumidor.'
                : 'Seus dados cadastrais e de pagamento são processados em ambiente criptografado de alta segurança e utilizados exclusivamente para a entrega imediata do acesso ao material e suporte ao aluno.'}
            </p>
            <button
              type="button"
              onClick={() => onOpenModal(null)}
              className="w-full bg-[#1B241E]/10 hover:bg-[#1B241E]/15 text-[#1B241E] font-semibold py-3 rounded-xl transition-colors cursor-pointer"
            >
              Fechar
            </button>
          </div>
        </div>
      )}
    </>
  );
}
