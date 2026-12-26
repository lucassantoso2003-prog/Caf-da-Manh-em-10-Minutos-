export function TopBar() {
  return (
    <div
      data-top-countdown="true"
      className="sticky top-0 z-40 w-full bg-gradient-to-r from-[#556757] via-[#4A5B4C] to-[#415143] border-b border-[#1B241E]/15 shadow-md shadow-black/10"
    >
      <div className="max-w-6xl mx-auto px-3 py-1.5 sm:py-2.5 flex items-center justify-center text-center">
        <p className="text-[13px] sm:text-base md:text-[17px] font-semibold text-[#F6F4EF] leading-snug tracking-[0.01em]">
          <span className="block sm:inline">Preço especial de lançamento</span>
          <span className="hidden sm:inline"> · </span>
          <span className="block sm:inline">Acesso vitalício e garantia de 7 dias</span>
        </p>
      </div>
    </div>
  );
}
