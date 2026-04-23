"use client"

import { useState } from "react"

const faqData = [
  {
    question: "What happens after I register?",
    answer: "You receive immediate access to the early access dashboard. Add your domain, and your first citation analysis begins within minutes. No setup calls or waiting lists.",
  },
  {
    question: "How do you measure AI citation visibility?",
    answer: "Colytics tracks how AI models (ChatGPT, Gemini, Claude, Perplexity) respond to prompts relevant to your industry. We detect whether your brand, pages, or competitors are cited — then analyze the structural reasons behind each citation or gap, including content structure, schema coverage, entity clarity, and fact density.",
  },
  {
    question: "Is Colytics replacing SEMrush or Ahrefs?",
    answer: "No. Colytics operates in a different layer — AI citation intelligence. You can use Colytics alongside your existing SEO stack. We diagnose why you are or are not being cited in AI answers, which is a question traditional SEO tools were never designed to answer.",
  },
  {
    question: "How large a site can Colytics crawl?",
    answer: "During early access, Colytics is optimized for sites with 100–5,000 pages. This covers the majority of SMB, mid-market, and agency client websites. Enterprise-scale crawling (10,000+ pages) is on the development roadmap.",
  },
  {
    question: "How often are citation checks refreshed?",
    answer: "Weekly for tracked prompts. On-demand audits are available at any time. You can also set up alerts for citation drops, new competitor appearances, or model behavior changes.",
  },
  {
    question: "Is my data secure?",
    answer: "All data is encrypted in transit and at rest. Colytics does not share your data with third parties. Your competitive citation data is visible only to your team. We are working toward SOC 2 compliance as part of our enterprise readiness roadmap.",
  },
  {
    question: "What if I already use an AI visibility tool like LLMRefs or Peec?",
    answer: "Those tools show you whether you were cited. Colytics tells you why you were not — and what to fix. The two can coexist, but most teams find Colytics replaces the need for a separate monitor because it includes citation tracking plus the diagnostic and execution layer.",
  },
  {
    question: "Is there a free plan?",
    answer: "Yes. Our Starter plan is free and includes one project, basic website auditing, and limited crawl capacity. It is designed to let you experience the platform before committing to a paid tier. No credit card is required to start.",
  },
  {
    question: "What are the pricing plans?",
    answer: "During early access, founding members receive locked-in pricing. We offer four tiers: a Free Starter plan for individual exploration, a Pro plan for solopreneurs and small teams, an Agency plan for SEO agencies managing multiple clients, and an Enterprise plan for large-scale operations.",
  },
  {
    question: "Which AI models does Colytics track?",
    answer: "Colytics currently tracks citations across ChatGPT, Google Gemini, Anthropic Claude, and Perplexity. We continuously evaluate new models and will add support for additional AI systems as they become significant sources of answer traffic.",
  },
]

function ChevronDownIcon({ className }: { className?: string }) {
  return (
    <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function FAQSection() {
  const [openItems, setOpenItems] = useState<number[]>([])
  const toggleItem = (index: number) => {
    setOpenItems((prev) => (prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]))
  }

  return (
    <div className="w-full flex justify-center items-start">
      <div className="flex-1 px-4 md:px-12 py-16 md:py-20 flex flex-col lg:flex-row justify-start items-start gap-6 lg:gap-12">
        <div className="w-full lg:flex-1 flex flex-col justify-center items-start gap-4 lg:py-5">
          <div className="w-full text-[#49423D] font-semibold leading-tight md:leading-[44px] font-sans text-4xl tracking-tight">
            Frequently Asked Questions
          </div>
          <div className="w-full text-[#605A57] text-base font-normal leading-7 font-sans">
            Everything you need to know about
            <br className="hidden md:block" />
            Colytics AI citation intelligence.
          </div>
        </div>
        <div className="w-full lg:flex-1 flex flex-col justify-center items-center">
          <div className="w-full flex flex-col">
            {faqData.map((item, index) => {
              const isOpen = openItems.includes(index)
              return (
                <div key={index} className="w-full border-b border-[rgba(73,66,61,0.16)] overflow-hidden">
                  <button
                    onClick={() => toggleItem(index)}
                    className="w-full px-5 py-[18px] flex justify-between items-center gap-5 text-left hover:bg-[rgba(73,66,61,0.02)] transition-colors duration-200"
                    aria-expanded={isOpen}
                  >
                    <div className="flex-1 text-[#49423D] text-base font-medium leading-6 font-sans">{item.question}</div>
                    <ChevronDownIcon className={`w-6 h-6 text-[rgba(73,66,61,0.60)] transition-transform duration-300 ease-in-out ${isOpen ? "rotate-180" : "rotate-0"}`} />
                  </button>
                  <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}>
                    <div className="px-5 pb-[18px] text-[#605A57] text-sm font-normal leading-6 font-sans">{item.answer}</div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
