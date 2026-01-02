import CalculatorLayout from '../../components/CalculatorLayout'
import MortgageCalculatorWidget from '../../components/calculators/MortgageCalculatorWidget'
import AdUnit from '../../components/ui/AdUnit'

const faqs = [
  {
    question: 'How is my monthly mortgage payment calculated?',
    answer: 'Your monthly mortgage payment is calculated using the loan amount, interest rate, and loan term. The formula uses amortization to ensure equal monthly payments throughout the loan term, with each payment covering both principal and interest.',
  },
  {
    question: 'What is a good down payment percentage?',
    answer: 'A 20% down payment is traditionally recommended as it helps you avoid Private Mortgage Insurance (PMI) and get better interest rates. However, many loans accept 3-10% down payments, especially for first-time homebuyers.',
  },
  {
    question: 'How does the interest rate affect my mortgage?',
    answer: 'A higher interest rate significantly increases both your monthly payment and total interest paid. For example, on a $300,000 loan, a 1% rate increase could add over $50,000 in total interest over 30 years.',
  },
  {
    question: 'Should I choose a 15-year or 30-year mortgage?',
    answer: 'A 15-year mortgage has higher monthly payments but saves significantly on interest. A 30-year mortgage offers lower monthly payments but costs more in total interest. Choose based on your monthly budget and long-term financial goals.',
  },
  {
    question: 'What is an amortization schedule?',
    answer: 'An amortization schedule shows how each payment is split between principal and interest over the life of the loan. Early payments are mostly interest, while later payments go primarily toward principal.',
  },
  {
    question: 'Are property taxes and insurance included in this calculation?',
    answer: 'This calculator shows principal and interest only. Your actual monthly payment may also include property taxes, homeowners insurance, and PMI (if applicable). These are often collected through an escrow account.',
  },
]

const structuredData = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "Mortgage Calculator",
  "description": "Calculate your monthly mortgage payment, total interest, and view amortization schedule.",
  "url": "https://calchub.io/financial/mortgage-calculator",
  "applicationCategory": "FinanceApplication",
  "operatingSystem": "All",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "USD"
  }
}

export default function MortgageCalculator() {
  const breadcrumbs = [
    { label: 'Financial', href: '/financial' },
    { label: 'Mortgage Calculator', href: '/financial/mortgage-calculator' },
  ]

  return (
    <CalculatorLayout
      title="Free Mortgage Calculator - Calculate Your Monthly Payment | CalcHub"
      description="Use our free mortgage calculator to estimate your monthly mortgage payment, total interest, and amortization schedule. Plan your home purchase with accurate calculations."
      canonical="/financial/mortgage-calculator"
      breadcrumbs={breadcrumbs}
      structuredData={structuredData}
    >
      {/* Hero Section */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Free Mortgage Calculator
        </h1>
        <p className="text-lg text-gray-600">
          Calculate your monthly mortgage payment, see how much interest you'll pay, and view a complete amortization schedule. Make informed decisions about your home purchase.
        </p>
      </div>

      {/* Calculator */}
      <MortgageCalculatorWidget />

      {/* Ad Banner */}
      <AdUnit slot="banner" className="my-8" />

      {/* Content Section */}
      <article className="prose prose-lg max-w-none">
        <h2>How to Use This Mortgage Calculator</h2>
        <p>
          Our mortgage calculator helps you estimate your monthly mortgage payment based on the home price, down payment, loan term, and interest rate. Here's how to use it:
        </p>
        <ol>
          <li><strong>Enter the home price</strong> – The total purchase price of the property you're considering.</li>
          <li><strong>Specify your down payment</strong> – The amount you'll pay upfront. A larger down payment means a smaller loan and lower monthly payments.</li>
          <li><strong>Select your loan term</strong> – Common options are 15-year and 30-year mortgages. Shorter terms have higher payments but less total interest.</li>
          <li><strong>Enter the interest rate</strong> – Your expected annual interest rate. Check current rates with multiple lenders for the best deal.</li>
        </ol>

        <h2>Understanding Your Mortgage Payment</h2>
        <p>
          Your monthly mortgage payment typically consists of four components, often called PITI:
        </p>
        <ul>
          <li><strong>Principal</strong> – The portion that reduces your loan balance</li>
          <li><strong>Interest</strong> – The cost of borrowing money</li>
          <li><strong>Taxes</strong> – Property taxes (not included in this calculator)</li>
          <li><strong>Insurance</strong> – Homeowners insurance (not included in this calculator)</li>
        </ul>

        <h2>The Mortgage Formula</h2>
        <p>The monthly mortgage payment is calculated using the following formula:</p>
        <div className="bg-gray-100 p-4 rounded-lg my-4 font-mono text-center not-prose">
          M = P × [r(1+r)^n] / [(1+r)^n - 1]
        </div>
        <p>Where:</p>
        <ul>
          <li><strong>M</strong> = Monthly payment</li>
          <li><strong>P</strong> = Principal (loan amount)</li>
          <li><strong>r</strong> = Monthly interest rate (annual rate ÷ 12)</li>
          <li><strong>n</strong> = Total number of payments (years × 12)</li>
        </ul>

        <h2>Tips for Getting the Best Mortgage</h2>
        <ol>
          <li><strong>Improve your credit score</strong> – A higher credit score typically means lower interest rates</li>
          <li><strong>Save for a larger down payment</strong> – 20% or more helps you avoid PMI</li>
          <li><strong>Shop around</strong> – Compare offers from multiple lenders</li>
          <li><strong>Consider points</strong> – Paying points upfront can lower your rate</li>
          <li><strong>Get pre-approved</strong> – Know your budget before house hunting</li>
        </ol>

        <h2>30-Year vs 15-Year Mortgage Comparison</h2>
        <p>
          Choosing between a 30-year and 15-year mortgage is one of the most important decisions. Here's a comparison for a $300,000 loan at 6.5% interest:
        </p>
        <div className="overflow-x-auto not-prose">
          <table className="w-full text-sm border-collapse border border-gray-300">
            <thead className="bg-gray-50">
              <tr>
                <th className="border border-gray-300 px-4 py-2 text-left">Factor</th>
                <th className="border border-gray-300 px-4 py-2 text-right">30-Year</th>
                <th className="border border-gray-300 px-4 py-2 text-right">15-Year</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Monthly Payment</td>
                <td className="border border-gray-300 px-4 py-2 text-right">$1,896</td>
                <td className="border border-gray-300 px-4 py-2 text-right">$2,613</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Total Interest</td>
                <td className="border border-gray-300 px-4 py-2 text-right">$382,633</td>
                <td className="border border-gray-300 px-4 py-2 text-right">$170,388</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Total Cost</td>
                <td className="border border-gray-300 px-4 py-2 text-right">$682,633</td>
                <td className="border border-gray-300 px-4 py-2 text-right">$470,388</td>
              </tr>
            </tbody>
          </table>
        </div>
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
