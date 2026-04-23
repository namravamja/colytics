"use client"

import type React from "react"
import { useState, useEffect, useRef } from "react"
import SmartSimpleBrilliant from "../components/smart-simple-brilliant"
import YourWorkInSync from "../components/your-work-in-sync"
import EffortlessIntegration from "../components/effortless-integration-updated"
import NumbersThatSpeak from "../components/numbers-that-speak"
import DocumentationSection from "../components/documentation-section"
import TestimonialsSection from "../components/testimonials-section"
import FAQSection from "../components/faq-section"
import PricingSection from "../components/pricing-section"
import CTASection from "../components/cta-section"
import FooterSection from "../components/footer-section"

function Badge({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <div className="px-[14px] py-[6px] bg-white shadow-[0px_0px_0px_4px_rgba(55,50,47,0.05)] overflow-hidden rounded-[90px] flex justify-start items-center gap-[8px] border border-[rgba(2,6,23,0.08)]">
      <div className="w-[14px] h-[14px] relative overflow-hidden flex items-center justify-center">{icon}</div>
      <div className="text-center flex justify-center flex-col text-[#37322F] text-xs font-medium leading-3 font-sans">{text}</div>
    </div>
  )
}

export default function LandingPage() {
  const [activeCard, setActiveCard] = useState(0)
  const [progress, setProgress] = useState(0)
  const mountedRef = useRef(true)

  useEffect(() => {
    const progressInterval = setInterval(() => {
      if (!mountedRef.current) return
      setProgress((prev) => {
        if (prev >= 100) {
          if (mountedRef.current) setActiveCard((current) => (current + 1) % 3)
          return 0
        }
        return prev + 2
      })
    }, 100)
    return () => { clearInterval(progressInterval); mountedRef.current = false }
  }, [])

  useEffect(() => { return () => { mountedRef.current = false } }, [])

  const handleCardClick = (index: number) => {
    if (!mountedRef.current) return
    setActiveCard(index)
    setProgress(0)
  }

  return (
    <div className="w-full min-h-screen relative bg-[#F7F5F3] overflow-x-hidden flex flex-col justify-start items-center">
      <div className="relative flex flex-col justify-start items-center w-full">
        <div className="w-full max-w-none px-4 sm:px-6 md:px-8 lg:px-0 lg:max-w-[1060px] lg:w-[1060px] relative flex flex-col justify-start items-start min-h-screen">
          <div className="w-[1px] h-full absolute left-4 sm:left-6 md:left-8 lg:left-0 top-0 bg-[rgba(55,50,47,0.12)] shadow-[1px_0px_0px_white] z-0"></div>
          <div className="w-[1px] h-full absolute right-4 sm:right-6 md:right-8 lg:right-0 top-0 bg-[rgba(55,50,47,0.12)] shadow-[1px_0px_0px_white] z-0"></div>

          <div className="self-stretch pt-[9px] overflow-hidden border-b border-[rgba(55,50,47,0.06)] flex flex-col justify-center items-center gap-4 sm:gap-6 md:gap-8 lg:gap-[66px] relative z-10">
            {/* Navigation */}
            <div className="w-full h-12 sm:h-14 md:h-16 lg:h-[84px] absolute left-0 top-0 flex justify-center items-center z-20 px-6 sm:px-8 md:px-12 lg:px-0">
              <div className="w-full h-0 absolute left-0 top-6 sm:top-7 md:top-8 lg:top-[42px] border-t border-[rgba(55,50,47,0.12)] shadow-[0px_1px_0px_white]"></div>
              <div className="w-full max-w-[calc(100%-32px)] sm:max-w-[calc(100%-48px)] md:max-w-[calc(100%-64px)] lg:max-w-[700px] lg:w-[700px] h-10 sm:h-11 md:h-12 py-1.5 sm:py-2 px-3 sm:px-4 pr-2 sm:pr-3 bg-[#F7F5F3] backdrop-blur-sm shadow-[0px_0px_0px_2px_white] overflow-hidden rounded-[50px] flex justify-between items-center relative z-30">
                <div className="flex justify-center items-center">
                  <div className="flex flex-col justify-center text-[#2F3037] text-sm sm:text-base md:text-lg lg:text-xl font-medium leading-5 font-sans">Colytics AI</div>
                  <div className="pl-3 sm:pl-4 md:pl-5 hidden sm:flex flex-row gap-2 sm:gap-3 md:gap-4">
                    {["Product","Solutions","Pricing","Resources"].map((item) => (
                      <div key={item} className="flex flex-col justify-center text-[rgba(49,45,43,0.80)] text-xs md:text-[13px] font-medium leading-[14px] font-sans">{item}</div>
                    ))}
                  </div>
                </div>
                <div className="h-6 sm:h-7 md:h-8 flex items-center gap-2">
                  <div className="px-2 sm:px-3 md:px-[14px] py-1 sm:py-[6px] bg-white shadow-[0px_1px_2px_rgba(55,50,47,0.12)] overflow-hidden rounded-full flex justify-center items-center">
                    <div className="text-[#37322F] text-xs md:text-[13px] font-medium leading-5 font-sans">Get Early Access</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Hero */}
            <div className="pt-16 sm:pt-20 md:pt-24 lg:pt-[216px] pb-8 sm:pb-12 md:pb-16 flex flex-col justify-start items-center px-2 sm:px-4 md:px-8 lg:px-0 w-full">
              <div className="w-full max-w-[937px] lg:w-[937px] flex flex-col justify-center items-center gap-3 sm:gap-4 md:gap-5 lg:gap-6">
                <div className="self-stretch rounded-[3px] flex flex-col justify-center items-center gap-4 sm:gap-5 md:gap-6 lg:gap-7">
                  <div className="px-[14px] py-[6px] bg-white shadow-[0px_0px_0px_4px_rgba(55,50,47,0.05)] overflow-hidden rounded-[90px] flex justify-start items-center gap-[8px] border border-[rgba(2,6,23,0.08)]">
                    <div className="w-[6px] h-[6px] bg-[#37322F] rounded-full"></div>
                    <div className="text-[#37322F] text-xs font-medium leading-3 font-sans">AI Citation Intelligence Platform</div>
                  </div>
                  <div className="w-full max-w-[748.71px] text-center text-[#37322F] text-[24px] xs:text-[28px] sm:text-[36px] md:text-[52px] lg:text-[72px] font-normal leading-[1.1] sm:leading-[1.15] lg:leading-[82px] font-serif px-2 sm:px-4 md:px-0">
                    Your Competitors Are Getting Cited in AI Answers.{" "}
                    <span className="text-[rgba(55,50,47,0.40)]">You Are Not.</span>
                  </div>
                  <div className="w-full max-w-[560px] text-center text-[rgba(55,50,47,0.80)] text-sm sm:text-base lg:text-base leading-[1.5] font-sans font-medium px-2 sm:px-4 md:px-0">
                    Colytics AI shows SEO teams exactly why their brand is invisible in ChatGPT, Gemini, and Perplexity — and gives a prioritized fix list to change that.
                  </div>
                  <div className="flex flex-col items-start gap-[10px] w-full max-w-[500px]">
                    {[
                      "See which prompts trigger competitor citations — not yours",
                      "Diagnose the content, schema, and structural gaps causing invisibility",
                      "Get a prioritized execution roadmap, not just a dashboard",
                      "Track citation gains across AI models over time",
                    ].map((point, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <div className="w-[5px] h-[5px] mt-[7px] bg-[rgba(55,50,47,0.50)] rounded-full flex-shrink-0"></div>
                        <div className="text-[rgba(55,50,47,0.70)] text-[13px] font-normal leading-[20px] font-sans">{point}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="w-full max-w-[497px] flex flex-col justify-center items-center gap-3 relative z-10 mt-8 sm:mt-10">
                <div className="flex justify-center items-center gap-4">
                  <div className="h-10 sm:h-11 px-10 py-[6px] relative bg-[#37322F] shadow-[0px_0px_0px_2.5px_rgba(255,255,255,0.08)_inset] overflow-hidden rounded-full flex justify-center items-center cursor-pointer hover:bg-[#2A2520] transition-colors">
                    <div className="w-44 h-[41px] absolute left-0 top-[-0.5px] bg-gradient-to-b from-[rgba(255,255,255,0)] to-[rgba(0,0,0,0.10)] mix-blend-multiply"></div>
                    <div className="text-white text-[15px] font-medium leading-5 font-sans">Claim Early Access</div>
                  </div>
                </div>
                <div className="text-[rgba(55,50,47,0.45)] text-xs font-normal font-sans text-center">
                  Built for SEO teams managing 100–5,000 pages · No credit card required
                </div>
              </div>

              <div className="absolute top-[232px] sm:top-[248px] md:top-[264px] lg:top-[320px] left-1/2 transform -translate-x-1/2 z-0 pointer-events-none">
                <img src="/mask-group-pattern.svg" alt="" className="w-[936px] sm:w-[1404px] md:w-[2106px] lg:w-[2808px] h-auto opacity-30 sm:opacity-40 md:opacity-50 mix-blend-multiply" style={{ filter: "hue-rotate(15deg) saturate(0.7) brightness(1.2)" }} />
              </div>

              {/* Dashboard preview */}
              <div className="w-full max-w-[960px] lg:w-[960px] pt-2 sm:pt-4 pb-6 sm:pb-8 md:pb-10 px-2 sm:px-4 md:px-6 lg:px-11 flex flex-col justify-center items-center gap-2 relative z-5 my-8 sm:my-12 md:my-16 mb-0 lg:pb-0">
                <div className="w-full max-w-[960px] lg:w-[960px] h-[200px] sm:h-[280px] md:h-[450px] lg:h-[695.55px] bg-white shadow-[0px_0px_0px_0.9056603908538818px_rgba(0,0,0,0.08)] overflow-hidden rounded-[6px] sm:rounded-[8px] lg:rounded-[9.06px] flex flex-col justify-start items-start">
                  <div className="self-stretch flex-1 flex justify-start items-start">
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="relative w-full h-full overflow-hidden">
                        {[
                          { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/dsadsadsa.jpg-xTHS4hGwCWp2H5bTj8np6DXZUyrxX7.jpeg", alt: "Citation Gap Analysis", cover: true },
                          { src: "/analytics-dashboard-with-charts-graphs-and-data-vi.jpg", alt: "Share of Voice Tracking", cover: true },
                          { src: "/data-visualization-dashboard-with-interactive-char.jpg", alt: "Execution Roadmap", cover: false },
                        ].map((img, idx) => (
                          <div key={idx} className={`absolute inset-0 transition-all duration-500 ease-in-out ${activeCard === idx ? "opacity-100 scale-100 blur-0" : "opacity-0 scale-95 blur-sm"}`}>
                            <img src={img.src} alt={img.alt} className={`w-full h-full ${img.cover ? "object-cover" : "object-contain"}`} />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Feature Cards */}
              <div className="self-stretch border-t border-[#E0DEDB] border-b border-[#E0DEDB] flex justify-center items-start">
                <div className="w-4 sm:w-6 md:w-8 lg:w-12 self-stretch relative overflow-hidden">
                  <div className="w-[120px] sm:w-[140px] md:w-[162px] left-[-40px] sm:left-[-50px] md:left-[-58px] top-[-120px] absolute flex flex-col justify-start items-start">
                    {Array.from({ length: 50 }).map((_, i) => <div key={i} className="self-stretch h-3 sm:h-4 rotate-[-45deg] origin-top-left outline outline-[0.5px] outline-[rgba(3,7,18,0.08)] outline-offset-[-0.25px]"></div>)}
                  </div>
                </div>
                <div className="flex-1 flex flex-col md:flex-row justify-center items-stretch gap-0">
                  <FeatureCard title="AI Citation Intelligence" description="See which prompts cite competitors but not you, and understand the structural reasons behind every gap across ChatGPT, Gemini, Claude, and Perplexity." isActive={activeCard === 0} progress={activeCard === 0 ? progress : 0} onClick={() => handleCardClick(0)} />
                  <FeatureCard title="Share of Voice Tracking" description="Measure your citation presence vs competitors across all major AI models. Get alerted when citations drop or a competitor gains ground." isActive={activeCard === 1} progress={activeCard === 1 ? progress : 0} onClick={() => handleCardClick(1)} />
                  <FeatureCard title="Execution Roadmap" description="Not another dashboard. A prioritized action list ranked by expected citation lift vs implementation cost. Ship fixes and track gains." isActive={activeCard === 2} progress={activeCard === 2 ? progress : 0} onClick={() => handleCardClick(2)} />
                </div>
                <div className="w-4 sm:w-6 md:w-8 lg:w-12 self-stretch relative overflow-hidden">
                  <div className="w-[120px] sm:w-[140px] md:w-[162px] left-[-40px] sm:left-[-50px] md:left-[-58px] top-[-120px] absolute flex flex-col justify-start items-start">
                    {Array.from({ length: 50 }).map((_, i) => <div key={i} className="self-stretch h-3 sm:h-4 rotate-[-45deg] origin-top-left outline outline-[0.5px] outline-[rgba(3,7,18,0.08)] outline-offset-[-0.25px]"></div>)}
                  </div>
                </div>
              </div>

              {/* Stats Section */}
              <div className="w-full border-b border-[rgba(55,50,47,0.12)] flex flex-col justify-center items-center">
                <div className="self-stretch px-4 sm:px-6 md:px-24 py-8 sm:py-12 md:py-16 border-b border-[rgba(55,50,47,0.12)] flex justify-center items-center gap-6">
                  <div className="w-full max-w-[586px] px-4 sm:px-6 py-4 sm:py-5 overflow-hidden rounded-lg flex flex-col justify-start items-center gap-3 sm:gap-4">
                    <Badge icon={<svg width="12" height="10" viewBox="0 0 12 10" fill="none"><path d="M1 7L4 4L6 6L9 2L11 4" stroke="#37322F" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>} text="The Shift" />
                    <div className="w-full text-center text-[#49423D] text-[64px] sm:text-[80px] font-semibold leading-none font-serif tracking-tight">58%</div>
                    <div className="w-full max-w-[472px] text-center text-[#49423D] text-xl sm:text-2xl md:text-3xl font-semibold leading-tight font-sans tracking-tight">
                      of Informational Queries Now Get Answered by AI — Without a Click.
                    </div>
                    <div className="self-stretch text-center text-[#605A57] text-sm sm:text-base font-normal leading-6 sm:leading-7 font-sans">
                      Search is no longer about rankings. AI assistants synthesize answers from sources they trust. If your content is not structured and citation-ready, your brand disappears from the answers your customers are reading — even when you rank on page one of Google.
                    </div>
                  </div>
                </div>

                {/* AI Models grid */}
                <div className="self-stretch border-t flex justify-center items-start border-[rgba(55,50,47,0.12)]">
                  <div className="w-4 sm:w-6 md:w-8 lg:w-12 self-stretch relative overflow-hidden">
                    <div className="w-[120px] sm:w-[140px] md:w-[162px] left-[-40px] sm:left-[-50px] md:left-[-58px] top-[-120px] absolute flex flex-col">
                      {Array.from({ length: 50 }).map((_, i) => <div key={i} className="self-stretch h-3 sm:h-4 rotate-[-45deg] origin-top-left outline outline-[0.5px] outline-[rgba(3,7,18,0.08)] outline-offset-[-0.25px]" />)}
                    </div>
                  </div>
                  <div className="flex-1 grid grid-cols-2 sm:grid-cols-4 gap-0 border-l border-r border-[rgba(55,50,47,0.12)]">
                    {[
                      { name: "ChatGPT", sub: "OpenAI" }, { name: "Gemini", sub: "Google" },
                      { name: "Perplexity", sub: "AI Search" }, { name: "Claude", sub: "Anthropic" },
                      { name: "SEMrush", sub: "SEO Tool" }, { name: "Ahrefs", sub: "SEO Tool" },
                      { name: "LLMRefs", sub: "AI Monitor" }, { name: "Screaming Frog", sub: "Crawler" },
                    ].map((tool, index) => (
                      <div key={index} className={`h-24 sm:h-32 flex flex-col justify-center items-center gap-1 border-b border-[rgba(227,226,225,0.5)] ${index % 2 === 0 ? "border-r-[0.5px]" : ""} sm:border-r-[0.5px] border-[#E3E2E1]`}>
                        <div className="text-[#37322F] text-sm sm:text-base font-medium leading-tight font-sans">{tool.name}</div>
                        <div className="text-[rgba(55,50,47,0.45)] text-[11px] font-normal font-sans">{tool.sub}</div>
                      </div>
                    ))}
                  </div>
                  <div className="w-4 sm:w-6 md:w-8 lg:w-12 self-stretch relative overflow-hidden">
                    <div className="w-[120px] sm:w-[140px] md:w-[162px] left-[-40px] sm:left-[-50px] md:left-[-58px] top-[-120px] absolute flex flex-col">
                      {Array.from({ length: 50 }).map((_, i) => <div key={i} className="self-stretch h-3 sm:h-4 rotate-[-45deg] origin-top-left outline outline-[0.5px] outline-[rgba(3,7,18,0.08)] outline-offset-[-0.25px]" />)}
                    </div>
                  </div>
                </div>
              </div>

              {/* Bento Grid — Three Pillars */}
              <div className="w-full border-b border-[rgba(55,50,47,0.12)] flex flex-col justify-center items-center">
                <div className="self-stretch px-4 sm:px-6 md:px-8 lg:px-0 py-8 sm:py-12 md:py-16 border-b border-[rgba(55,50,47,0.12)] flex justify-center items-center gap-6">
                  <div className="w-full max-w-[616px] px-4 sm:px-6 py-4 sm:py-5 overflow-hidden rounded-lg flex flex-col justify-start items-center gap-3 sm:gap-4">
                    <Badge icon={<svg width="12" height="12" viewBox="0 0 12 12" fill="none"><rect x="1" y="1" width="4" height="4" stroke="#37322F" strokeWidth="1" fill="none"/><rect x="7" y="1" width="4" height="4" stroke="#37322F" strokeWidth="1" fill="none"/><rect x="1" y="7" width="4" height="4" stroke="#37322F" strokeWidth="1" fill="none"/><rect x="7" y="7" width="4" height="4" stroke="#37322F" strokeWidth="1" fill="none"/></svg>} text="The Solution" />
                    <div className="w-full max-w-[598px] text-center text-[#49423D] text-xl sm:text-2xl md:text-3xl lg:text-5xl font-semibold leading-tight md:leading-[60px] font-sans tracking-tight">
                      Monitoring Tells You IF. Colytics Tells You WHY.
                    </div>
                    <div className="self-stretch text-center text-[#605A57] text-sm sm:text-base font-normal leading-6 sm:leading-7 font-sans">
                      The first platform that combines AI citation intelligence with deep website diagnostics.
                    </div>
                  </div>
                </div>
                <div className="self-stretch flex justify-center items-start">
                  <div className="w-4 sm:w-6 md:w-8 lg:w-12 self-stretch relative overflow-hidden">
                    <div className="w-[120px] sm:w-[140px] md:w-[162px] left-[-40px] sm:left-[-50px] md:left-[-58px] top-[-120px] absolute flex flex-col">
                      {Array.from({ length: 200 }).map((_, i) => <div key={i} className="self-stretch h-3 sm:h-4 rotate-[-45deg] origin-top-left outline outline-[0.5px] outline-[rgba(3,7,18,0.08)] outline-offset-[-0.25px]" />)}
                    </div>
                  </div>
                  <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-0 border-l border-r border-[rgba(55,50,47,0.12)]">
                    <div className="border-b border-r-0 md:border-r border-[rgba(55,50,47,0.12)] p-4 sm:p-6 md:p-8 lg:p-12 flex flex-col gap-4 sm:gap-6">
                      <div className="flex flex-col gap-2">
                        <div className="text-[#37322F] text-[10px] font-semibold uppercase tracking-[0.15em] font-sans opacity-40">Pillar A</div>
                        <h3 className="text-[#37322F] text-lg sm:text-xl font-semibold leading-tight font-sans">AI Citation Intelligence</h3>
                        <p className="text-[#605A57] text-sm md:text-base font-normal leading-relaxed font-sans">Citation Gap Analysis, Prompt Coverage Map, Share of Voice Tracking, and Citation Drift Alerts — across ChatGPT, Gemini, Claude, and Perplexity.</p>
                      </div>
                      <div className="w-full h-[200px] sm:h-[250px] md:h-[300px] rounded-lg flex items-center justify-center overflow-hidden">
                        <SmartSimpleBrilliant width="100%" height="100%" theme="light" className="scale-50 sm:scale-65 md:scale-75 lg:scale-90" />
                      </div>
                    </div>
                    <div className="border-b border-[rgba(55,50,47,0.12)] p-4 sm:p-6 md:p-8 lg:p-12 flex flex-col gap-4 sm:gap-6">
                      <div className="flex flex-col gap-2">
                        <div className="text-[#37322F] text-[10px] font-semibold uppercase tracking-[0.15em] font-sans opacity-40">Pillar B</div>
                        <h3 className="text-[#37322F] font-semibold leading-tight font-sans text-lg sm:text-xl">Website Intelligence Engine</h3>
                        <p className="text-[#605A57] text-sm md:text-base font-normal leading-relaxed font-sans">AEO Readiness Score, Content Structure Audit, Schema & Structured Data Analysis, and Technical Foundation Check. The diagnostic layer that makes citation intelligence actionable.</p>
                      </div>
                      <div className="w-full h-[200px] sm:h-[250px] md:h-[300px] rounded-lg flex overflow-hidden items-center justify-center">
                        <YourWorkInSync width="400" height="250" theme="light" className="scale-60 sm:scale-75 md:scale-90" />
                      </div>
                    </div>
                    <div className="border-r-0 md:border-r border-[rgba(55,50,47,0.12)] p-4 sm:p-6 md:p-8 lg:p-12 flex flex-col gap-4 sm:gap-6">
                      <div className="flex flex-col gap-2">
                        <div className="text-[#37322F] text-[10px] font-semibold uppercase tracking-[0.15em] font-sans opacity-40">Pillar C</div>
                        <h3 className="text-[#37322F] text-lg sm:text-xl font-semibold leading-tight font-sans">Execution Roadmap</h3>
                        <p className="text-[#605A57] text-sm md:text-base font-normal leading-relaxed font-sans">Every recommendation ranked by expected citation lift vs implementation cost. Export dev-ready fix tickets and track weekly progress tied directly to fixes shipped.</p>
                      </div>
                      <div className="w-full h-[200px] sm:h-[250px] md:h-[300px] rounded-lg flex overflow-hidden justify-center items-center relative">
                        <div className="w-full h-full flex items-center justify-center">
                          <EffortlessIntegration width={400} height={250} className="max-w-full max-h-full" />
                        </div>
                        <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-[#F7F5F3] to-transparent pointer-events-none"></div>
                      </div>
                    </div>
                    <div className="p-4 sm:p-6 md:p-8 lg:p-12 flex flex-col gap-4 sm:gap-6">
                      <div className="flex flex-col gap-2">
                        <div className="text-[#37322F] text-[10px] font-semibold uppercase tracking-[0.15em] font-sans opacity-40">The Difference</div>
                        <h3 className="text-[#37322F] text-lg sm:text-xl font-semibold leading-tight font-sans">The Gap No Other Tool Closes</h3>
                        <p className="text-[#605A57] text-sm md:text-base font-normal leading-relaxed font-sans">Traditional SEO tools track rankings. AI monitors track citations. Neither diagnoses why you are not cited. Colytics connects citation monitoring with website intelligence to give you the playbook — not just the scoreboard.</p>
                      </div>
                      <div className="w-full h-[200px] sm:h-[250px] md:h-[300px] rounded-lg flex overflow-hidden items-center justify-center relative">
                        <div className="absolute inset-0 flex items-center justify-center">
                          <NumbersThatSpeak width="100%" height="100%" theme="light" className="w-full h-full object-contain" />
                        </div>
                        <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-[#F7F5F3] to-transparent pointer-events-none"></div>
                      </div>
                    </div>
                  </div>
                  <div className="w-4 sm:w-6 md:w-8 lg:w-12 self-stretch relative overflow-hidden">
                    <div className="w-[120px] sm:w-[140px] md:w-[162px] left-[-40px] sm:left-[-50px] md:left-[-58px] top-[-120px] absolute flex flex-col">
                      {Array.from({ length: 200 }).map((_, i) => <div key={i} className="self-stretch h-3 sm:h-4 rotate-[-45deg] origin-top-left outline outline-[0.5px] outline-[rgba(3,7,18,0.08)] outline-offset-[-0.25px]" />)}
                    </div>
                  </div>
                </div>
              </div>

              <DocumentationSection />
              <TestimonialsSection />
              <PricingSection />
              <FAQSection />
              <CTASection />
              <FooterSection />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function FeatureCard({ title, description, isActive, progress, onClick }: { title: string; description: string; isActive: boolean; progress: number; onClick: () => void }) {
  return (
    <div className={`w-full md:flex-1 self-stretch px-6 py-5 overflow-hidden flex flex-col justify-start items-start gap-2 cursor-pointer relative border-b md:border-b-0 last:border-b-0 ${isActive ? "bg-white shadow-[0px_0px_0px_0.75px_#E0DEDB_inset]" : "border-l-0 border-r-0 md:border border-[#E0DEDB]/80"}`} onClick={onClick}>
      {isActive && (
        <div className="absolute top-0 left-0 w-full h-0.5 bg-[rgba(50,45,43,0.08)]">
          <div className="h-full bg-[#322D2B] transition-all duration-100 ease-linear" style={{ width: `${progress}%` }} />
        </div>
      )}
      <div className="self-stretch text-[#49423D] text-sm font-semibold leading-6 font-sans">{title}</div>
      <div className="self-stretch text-[#605A57] text-[13px] font-normal leading-[22px] font-sans">{description}</div>
    </div>
  )
}
