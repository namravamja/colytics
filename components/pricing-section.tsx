"use client"

import { useState } from "react"

export default function PricingSection() {
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "annually">("annually")

  const pricing = {
    starter: { monthly: 0, annually: 0 },
    pro: { monthly: 49, annually: 39 },
    agency: { monthly: 149, annually: 119 },
    enterprise: { monthly: 499, annually: 399 },
  }

  const plans = [
    {
      key: "starter" as const,
      name: "Starter",
      description: "For individual exploration and getting started with AI citation monitoring.",
      cta: "Start for free",
      features: [
        "1 project (website)",
        "Basic website auditing",
        "Limited crawl capacity",
        "Citation monitoring (1 AI model)",
        "Community support",
      ],
      dark: false,
      featured: false,
    },
    {
      key: "pro" as const,
      name: "Pro",
      description: "For solopreneurs and small teams competing in AI search.",
      cta: "Claim Early Access",
      features: [
        "Up to 5 projects",
        "Full citation gap analysis",
        "All 4 AI models tracked",
        "AEO Readiness Score",
        "Schema & structured data audit",
        "Weekly citation reports",
        "Priority support",
      ],
      dark: true,
      featured: true,
    },
    {
      key: "agency" as const,
      name: "Agency",
      description: "For SEO agencies managing multiple client websites.",
      cta: "Claim Early Access",
      features: [
        "Unlimited client projects",
        "White-label reporting",
        "Multi-client dashboard",
        "Dev-ready fix exports",
        "Citation drift alerts",
        "Dedicated onboarding",
        "API access",
      ],
      dark: false,
      featured: false,
    },
    {
      key: "enterprise" as const,
      name: "Enterprise",
      description: "For large-scale operations with 10,000+ page websites.",
      cta: "Contact sales",
      features: [
        "Everything in Agency",
        "Enterprise-scale crawling",
        "Custom AI model tracking",
        "SOC 2 compliant",
        "SSO integration",
        "Dedicated account manager",
        "Custom contracts",
      ],
      dark: false,
      featured: false,
    },
  ]

  return (
    <div className="w-full flex flex-col justify-center items-center gap-2">
      {/* Header */}
      <div className="self-stretch px-6 md:px-24 py-12 md:py-16 border-b border-[rgba(55,50,47,0.12)] flex justify-center items-center gap-6">
        <div className="w-full max-w-[586px] px-6 py-5 overflow-hidden rounded-lg flex flex-col justify-start items-center gap-4">
          <div className="px-[14px] py-[6px] bg-white shadow-[0px_0px_0px_4px_rgba(55,50,47,0.05)] overflow-hidden rounded-[90px] flex justify-start items-center gap-[8px] border border-[rgba(2,6,23,0.08)]">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M6 1V11M8.5 3H4.75C4.28 3 3.84 3.18 3.51 3.51C3.18 3.84 3 4.29 3 4.75C3 5.21 3.18 5.66 3.51 5.99C3.84 6.32 4.29 6.5 4.75 6.5H7.25C7.71 6.5 8.16 6.68 8.49 7.01C8.82 7.34 9 7.79 9 8.25C9 8.71 8.82 9.16 8.49 9.49C8.16 9.82 7.71 10 7.25 10H3.5" stroke="#37322F" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/></svg>
            <div className="text-[#37322F] text-xs font-medium leading-3 font-sans">Plans & Pricing</div>
          </div>
          <div className="self-stretch text-center text-[#49423D] text-3xl md:text-5xl font-semibold leading-tight md:leading-[60px] font-sans tracking-tight">
            Simple pricing for every team
          </div>
          <div className="self-stretch text-center text-[#605A57] text-base font-normal leading-7 font-sans">
            Founding member pricing locked for life.
            <br />
            Start free, upgrade when you're ready.
          </div>
        </div>
      </div>

      {/* Toggle */}
      <div className="self-stretch px-6 md:px-16 py-9 relative flex justify-center items-center gap-4">
        <div className="w-full max-w-[1060px] h-0 absolute left-1/2 transform -translate-x-1/2 top-[63px] border-t border-[rgba(55,50,47,0.12)] z-0"></div>
        <div className="p-3 relative bg-[rgba(55,50,47,0.03)] border border-[rgba(55,50,47,0.02)] flex justify-center items-center rounded-lg z-20 before:absolute before:inset-0 before:bg-white before:opacity-60 before:rounded-lg before:-z-10">
          <div className="p-[2px] bg-[rgba(55,50,47,0.10)] shadow-[0px_1px_0px_white] rounded-[99px] border-[0.5px] border-[rgba(55,50,47,0.08)] flex justify-center items-center gap-[2px] relative">
            <div className={`absolute top-[2px] w-[calc(50%-1px)] h-[calc(100%-4px)] bg-white shadow-[0px_2px_4px_rgba(0,0,0,0.08)] rounded-[99px] transition-all duration-300 ease-in-out ${billingPeriod === "annually" ? "left-[2px]" : "right-[2px]"}`} />
            <button onClick={() => setBillingPeriod("annually")} className="px-4 py-1 rounded-[99px] flex justify-center items-center gap-2 relative z-10 flex-1">
              <div className={`text-[13px] font-medium leading-5 font-sans transition-colors duration-300 ${billingPeriod === "annually" ? "text-[#37322F]" : "text-[#6B7280]"}`}>Annually</div>
            </button>
            <button onClick={() => setBillingPeriod("monthly")} className="px-4 py-1 rounded-[99px] flex justify-center items-center gap-2 relative z-10 flex-1">
              <div className={`text-[13px] font-medium leading-5 font-sans transition-colors duration-300 ${billingPeriod === "monthly" ? "text-[#37322F]" : "text-[#6B7280]"}`}>Monthly</div>
            </button>
          </div>
          {[["left","top"],["right","top"],["left","bottom"],["right","bottom"]].map(([h,v], i) => (
            <div key={i} className={`w-[3px] h-[3px] absolute ${h}-[5px] ${v}-[5.25px] bg-[rgba(55,50,47,0.10)] rounded-[99px]`}></div>
          ))}
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="self-stretch border-b border-t border-[rgba(55,50,47,0.12)] flex justify-center items-center">
        <div className="flex justify-center items-start w-full">
          <div className="w-12 self-stretch relative overflow-hidden hidden md:block">
            <div className="w-[162px] left-[-58px] top-[-120px] absolute flex flex-col">
              {Array.from({ length: 200 }).map((_, i) => <div key={i} className="self-stretch h-4 rotate-[-45deg] origin-top-left outline outline-[0.5px] outline-[rgba(3,7,18,0.08)] outline-offset-[-0.25px]"></div>)}
            </div>
          </div>

          <div className="flex-1 flex flex-col md:flex-row justify-center items-center gap-6 py-12 md:py-0">
            {plans.map((plan) => (
              <div key={plan.key} className={`flex-1 max-w-full md:max-w-none self-stretch px-6 py-5 border overflow-hidden flex flex-col justify-start items-start gap-12 ${plan.dark ? "bg-[#37322F] border-[rgba(55,50,47,0.12)]" : "border-[#E0DEDB] bg-transparent"}`}>
                <div className="self-stretch flex flex-col justify-start items-center gap-9">
                  <div className="self-stretch flex flex-col justify-start items-start gap-2">
                    <div className={`text-lg font-medium leading-7 font-sans ${plan.dark ? "text-[#FBFAF9]" : "text-[rgba(55,50,47,0.90)]"}`}>{plan.name}</div>
                    <div className={`w-full max-w-[242px] text-sm font-normal leading-5 font-sans ${plan.dark ? "text-[#B2AEA9]" : "text-[rgba(41,37,35,0.70)]"}`}>{plan.description}</div>
                  </div>
                  <div className="self-stretch flex flex-col justify-start items-start gap-2">
                    <div className="flex flex-col justify-start items-start gap-1">
                      <div className={`relative h-[60px] flex items-center text-5xl font-medium leading-[60px] font-serif ${plan.dark ? "text-[#F0EFEE]" : "text-[#37322F]"}`}>
                        <span className="invisible">${pricing[plan.key][billingPeriod]}</span>
                        {(["annually","monthly"] as const).map((period) => (
                          <span key={period} className="absolute inset-0 flex items-center transition-all duration-500" style={{ opacity: billingPeriod === period ? 1 : 0, transform: `scale(${billingPeriod === period ? 1 : 0.8})`, filter: `blur(${billingPeriod === period ? 0 : 4}px)` }} aria-hidden={billingPeriod !== period}>
                            {pricing[plan.key][period] === 0 ? "Free" : `$${pricing[plan.key][period]}`}
                          </span>
                        ))}
                      </div>
                      {pricing[plan.key].monthly > 0 && (
                        <div className={`text-sm font-medium font-sans ${plan.dark ? "text-[#D2C6BF]" : "text-[#847971]"}`}>
                          per {billingPeriod === "monthly" ? "month" : "year"}, per user.
                        </div>
                      )}
                    </div>
                  </div>
                  <div className={`self-stretch px-4 py-[10px] relative overflow-hidden rounded-[99px] flex justify-center items-center cursor-pointer ${plan.dark ? "bg-[#FBFAF9]" : "bg-[#37322F] shadow-[0px_2px_4px_rgba(55,50,47,0.12)]"}`}>
                    <div className="w-full h-[41px] absolute left-0 top-[-0.5px] bg-gradient-to-b from-[rgba(255,255,255,0.20)] to-[rgba(0,0,0,0.10)] mix-blend-multiply"></div>
                    <div className={`text-[13px] font-medium leading-5 font-sans ${plan.dark ? "text-[#37322F]" : "text-[#FBFAF9]"}`}>{plan.cta}</div>
                  </div>
                </div>
                <div className="self-stretch flex flex-col justify-start items-start gap-2">
                  {plan.features.map((feature, index) => (
                    <div key={index} className="self-stretch flex justify-start items-center gap-[13px]">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M10 3L4.5 8.5L2 6" stroke={plan.dark ? "#FF8000" : "#9CA3AF"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                      <div className={`flex-1 text-[12.5px] font-normal leading-5 font-sans ${plan.dark ? "text-[#F0EFEE]" : "text-[rgba(55,50,47,0.80)]"}`}>{feature}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="w-12 self-stretch relative overflow-hidden hidden md:block">
            <div className="w-[162px] left-[-58px] top-[-120px] absolute flex flex-col">
              {Array.from({ length: 200 }).map((_, i) => <div key={i} className="self-stretch h-4 rotate-[-45deg] origin-top-left outline outline-[0.5px] outline-[rgba(3,7,18,0.08)] outline-offset-[-0.25px]"></div>)}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
