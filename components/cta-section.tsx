"use client"

export default function CTASection() {
  return (
    <div className="w-full relative overflow-hidden flex flex-col justify-center items-center gap-2">
      <div className="self-stretch px-6 md:px-24 py-12 border-t border-b border-[rgba(55,50,47,0.12)] flex justify-center items-center gap-6 relative z-10">
        <div className="absolute inset-0 w-full h-full overflow-hidden">
          <div className="w-full h-full relative">
            {Array.from({ length: 300 }).map((_, i) => (
              <div key={i} className="absolute h-4 w-full rotate-[-45deg] origin-top-left outline outline-[0.5px] outline-[rgba(3,7,18,0.08)] outline-offset-[-0.25px]" style={{ top: `${i * 16 - 120}px`, left: "-100%", width: "300%" }}></div>
            ))}
          </div>
        </div>
        <div className="w-full max-w-[586px] px-6 py-5 md:py-8 overflow-hidden rounded-lg flex flex-col justify-start items-center gap-6 relative z-20">
          <div className="self-stretch flex flex-col justify-start items-start gap-3">
            <div className="self-stretch text-center text-[#49423D] text-3xl md:text-5xl font-semibold leading-tight md:leading-[56px] font-sans tracking-tight">
              Your Competitors Are Already Being Cited. Are You?
            </div>
            <div className="self-stretch text-center text-[#605A57] text-base leading-7 font-sans font-medium">
              Join 500 founding teams building for the AI search era.
              <br />
              Founding-member pricing locked for life.
            </div>
          </div>
          <div className="w-full max-w-[497px] flex flex-col justify-center items-center gap-4">
            <div className="flex flex-col sm:flex-row justify-center items-center gap-3 w-full">
              <div className="h-10 px-10 py-[6px] relative bg-[#37322F] shadow-[0px_0px_0px_2.5px_rgba(255,255,255,0.08)_inset] overflow-hidden rounded-full flex justify-center items-center cursor-pointer hover:bg-[#2A2520] transition-colors">
                <div className="w-44 h-[41px] absolute left-0 top-0 bg-gradient-to-b from-[rgba(255,255,255,0)] to-[rgba(0,0,0,0.10)] mix-blend-multiply"></div>
                <div className="text-white text-[13px] font-medium leading-5 font-sans">Claim Early Access</div>
              </div>
            </div>
            <div className="flex flex-wrap justify-center items-center gap-4">
              {["No Credit Card Required", "Data Encrypted at Rest and In Transit", "SOC 2 on Roadmap"].map((badge, i) => (
                <div key={i} className="flex items-center gap-1.5">
                  <div className="w-[5px] h-[5px] bg-[rgba(55,50,47,0.35)] rounded-full"></div>
                  <div className="text-[rgba(55,50,47,0.55)] text-xs font-normal font-sans">{badge}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
