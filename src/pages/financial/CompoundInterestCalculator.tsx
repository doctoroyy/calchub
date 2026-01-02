import CalculatorLayout from '../../components/CalculatorLayout'
import CompoundInterestCalculatorWidget from '../../components/calculators/CompoundInterestCalculatorWidget'
import AdUnit from '../../components/ui/AdUnit'

const faqs = [
  {
    question: 'What is compound interest?',
    answer: 'Compound interest is interest calculated on both the initial principal and the accumulated interest from previous periods. Unlike simple interest, compound interest grows exponentially over time, making it a powerful tool for building wealth.',
  },
  {
    question: 'How often should interest compound?',
    answer: 'More frequent compounding results in higher returns. Daily compounding earns slightly more than monthly, which earns more than annually. However, the difference becomes smaller as compounding frequency increases.',
  },
  {
    question: 'What is the Rule of 72?',
    answer: 'The Rule of 72 is a quick way to estimate how long it takes to double your money. Divide 72 by your interest rate to get the approximate years. For example, at 8% interest, your money doubles in about 9 years (72 ÷ 8 = 9).',
  },
  {
    question: 'How do monthly contributions affect compound interest?',
    answer: 'Regular monthly contributions significantly boost your final balance through dollar-cost averaging and additional compounding. Even small monthly additions can result in substantial wealth over long periods.',
  },
  {
    question: 'What is a realistic rate of return?',
    answer: 'Historically, the S&P 500 has averaged about 10% annually before inflation (7% after inflation). High-yield savings accounts offer 4-5%, while bonds typically yield 3-6%. Your actual return depends on your investment choices and risk tolerance.',
  },
  {
    question: 'How does inflation affect compound interest calculations?',
    answer: 'Inflation reduces the purchasing power of your future money. To account for this, use a "real" interest rate (nominal rate minus inflation rate) in your calculations, or adjust your final value for expected inflation.',
  },
]

const structuredData = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "Compound Interest Calculator",
  "description": "Calculate compound interest with regular contributions and see your investment grow over time.",
  "url": "https://calchub.io/financial/compound-interest-calculator",
  "applicationCategory": "FinanceApplication",
  "operatingSystem": "All",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "USD"
  }
}

export default function CompoundInterestCalculator() {
  const breadcrumbs = [
    { label: 'Financial', href: '/financial' },
    { label: 'Compound Interest Calculator', href: '/financial/compound-interest-calculator' },
  ]

  return (
    <CalculatorLayout
      title="Free Compound Interest Calculator - Calculate Investment Growth | CalcHub"
      description="Calculate compound interest with our free calculator. See how your investments grow over time with regular contributions and different compounding frequencies."
      canonical="/financial/compound-interest-calculator"
      breadcrumbs={breadcrumbs}
      structuredData={structuredData}
    >
      {/* Hero Section */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Free Compound Interest Calculator
        </h1>
        <p className="text-lg text-gray-600">
          Discover the power of compound interest. Calculate how your investments can grow over time with regular contributions and see the magic of compounding in action.
        </p>
      </div>

      {/* Calculator */}
      <CompoundInterestCalculatorWidget />

      {/* Ad Banner */}
      <AdUnit slot="banner" className="my-8" />

      {/* Content Section */}
      <article className="prose prose-lg max-w-none">
        <h2>Understanding Compound Interest</h2>
        <p>
          Compound interest is often called the "eighth wonder of the world" because of its remarkable ability to grow wealth over time. Unlike simple interest, which is calculated only on the principal, compound interest is calculated on both the principal and the accumulated interest.
        </p>

        <h2>The Compound Interest Formula</h2>
        <p>The formula for compound interest is:</p>
        <div className="bg-gray-100 p-4 rounded-lg my-4 font-mono text-center not-prose">
          A = P(1 + r/n)^(nt)
        </div>
        <p>Where:</p>
        <ul>
          <li><strong>A</strong> = Final amount</li>
          <li><strong>P</strong> = Principal (initial investment)</li>
          <li><strong>r</strong> = Annual interest rate (as a decimal)</li>
          <li><strong>n</strong> = Number of times interest compounds per year</li>
          <li><strong>t</strong> = Time in years</li>
        </ul>

        <h2>The Power of Starting Early</h2>
        <p>
          Time is the most important factor in compound interest. Consider two investors:
        </p>
        <ul>
          <li><strong>Investor A</strong> starts at age 25, invests $200/month for 10 years, then stops.</li>
          <li><strong>Investor B</strong> starts at age 35, invests $200/month for 30 years until retirement.</li>
        </ul>
        <p>
          At 7% annual return, Investor A (who invested for only 10 years) ends up with MORE money at age 65 than Investor B (who invested for 30 years). This demonstrates the incredible power of starting early.
        </p>

        <h2>Compound Interest Examples</h2>
        <div className="overflow-x-auto not-prose">
          <table className="w-full text-sm border-collapse border border-gray-300">
            <thead className="bg-gray-50">
              <tr>
                <th className="border border-gray-300 px-4 py-2 text-left">Initial</th>
                <th className="border border-gray-300 px-4 py-2 text-right">Monthly</th>
                <th className="border border-gray-300 px-4 py-2 text-right">Rate</th>
                <th className="border border-gray-300 px-4 py-2 text-right">Years</th>
                <th className="border border-gray-300 px-4 py-2 text-right">Final Value</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-300 px-4 py-2">$10,000</td>
                <td className="border border-gray-300 px-4 py-2 text-right">$500</td>
                <td className="border border-gray-300 px-4 py-2 text-right">7%</td>
                <td className="border border-gray-300 px-4 py-2 text-right">20</td>
                <td className="border border-gray-300 px-4 py-2 text-right font-semibold">$299,145</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">$5,000</td>
                <td className="border border-gray-300 px-4 py-2 text-right">$300</td>
                <td className="border border-gray-300 px-4 py-2 text-right">8%</td>
                <td className="border border-gray-300 px-4 py-2 text-right">30</td>
                <td className="border border-gray-300 px-4 py-2 text-right font-semibold">$497,542</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">$1,000</td>
                <td className="border border-gray-300 px-4 py-2 text-right">$100</td>
                <td className="border border-gray-300 px-4 py-2 text-right">6%</td>
                <td className="border border-gray-300 px-4 py-2 text-right">40</td>
                <td className="border border-gray-300 px-4 py-2 text-right font-semibold">$199,149</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>Tips to Maximize Compound Interest</h2>
        <ol>
          <li><strong>Start as early as possible</strong> – Time is your greatest asset</li>
          <li><strong>Contribute consistently</strong> – Regular contributions add up significantly</li>
          <li><strong>Reinvest dividends</strong> – Let your earnings compound</li>
          <li><strong>Choose higher-frequency compounding</strong> – Daily beats monthly beats annually</li>
          <li><strong>Increase contributions over time</strong> – As your income grows, invest more</li>
        </ol>
      </article>

      {/* FAQ Section */}
      <section className="mt-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <details key={index} className="bg-white rounded-lg border border-gray-200 p-4 group">
              <summary className="font-medium text-gray-900 cursor-pointer list-none flex items-center justify-between">
                {faq.question}
                <svg className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <p className="mt-3 text-gray-600">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </CalculatorLayout>
  )
}
