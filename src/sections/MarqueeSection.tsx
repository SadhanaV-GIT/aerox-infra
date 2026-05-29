const BRANDS = ['L&T Construction','Adani Group','NHAI','ONGC','Tata Projects','Shapoorji Pallonji','GMR Group','Reliance Industries','BHEL','NTPC','Power Grid','IRCON'];

export default function MarqueeSection() {
  const items = [...BRANDS, ...BRANDS];
  return (
    <section className="py-10 relative overflow-hidden border-y border-gray-100" style={{ background: '#ffffff' }}>
      <div className="marquee-track gap-10 items-center">
        {items.map((brand, i) => (
          <div key={i} className="flex items-center gap-10 flex-shrink-0">
            <span className="font-display font-semibold text-sm tracking-widest whitespace-nowrap text-gray-300 hover:text-gray-600 transition-colors cursor-default">{brand}</span>
            <span className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: 'rgba(232,25,44,0.3)' }} />
          </div>
        ))}
      </div>
      <div className="font-mono-tech text-[10px] text-gray-300 text-center tracking-widest mt-3">TRUSTED BY INDIA'S LEADING COMPANIES</div>
    </section>
  );
}
