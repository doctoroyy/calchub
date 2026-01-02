import CalculatorLayout from '../../components/CalculatorLayout'
import LoanCalculatorWidget from '../../components/calculators/LoanCalculatorWidget'
import AdUnit from '../../components/ui/AdUnit'

const faqs = [
  {
    question: 'How is my monthly loan payment calculated?',
    answer: 'Your monthly payment is calculated using an amortization formula that considers the loan amount, interest rate, and loan term. Each payment includes both principal (reducing your debt) and interest (the cost of borrowing).',
  },
  {
    question: 'What factors affect my interest rate?',
    answer: 'Interest rates depend on your credit score, loan type, loan term, lender, and current market conditions. A higher credit score typically qualifies you for lower rates. Secured loans (like auto loans) often have lower rates than unsecured personal loans.',
  },
  {
    question: 'Should I choose a shorter or longer loan term?',
    answer: 'Shorter terms mean higher monthly payments but less total interest paid. Longer terms offer lower monthly payments but cost more over time. Choose based on your monthly budget and how quickly you want to be debt-free.',
  },
  {
    question: 'What is APR vs interest rate?',
    answer: 'The interest rate is the cost of borrowing the principal. APR (Annual Percentage Rate) includes the interest rate plus any fees or additional costs, giving you the true total cost of the loan. Always compare APRs when shopping for loans.',
  },
  {
    question: 'Can I pay off my loan early?',
    answer: 'Most loans allow early payoff, but some charge prepayment penalties. Check your loan agreement. Paying extra toward principal each month can significantly reduce total interest and shorten your loan term.',
  },
  {
    question: 'What is the difference between secured and unsecured loans?',
    answer: 'Secured loans are backed by collateral (like a car or house), offering lower interest rates but risking the asset if you default. Unsecured loans have no collateral, resulting in higher rates but no asset at risk.',
  },
]

const structuredData = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "Loan Calculator",
  "description": "Calculate loan payments, total interest, and view complete payment schedule for any loan.",
  "url": "https://calchub.io/financial/loan-calculator",
  "applicationCategory": "FinanceApplication",
  "operatingSystem": "All",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "USD"
  }
}

export default function LoanCalculator() {
  const breadcrumbs = [
    { label: 'Financial', href: '/financial' },
    { label: 'Loan Calculator', href: '/financial/loan-calculator' },
  ]

  return (
    <CalculatorLayout
      title="Free Loan Calculator - Calculate Monthly Payments & Interest | CalcHub"
      description="Use our free loan calculator to estimate monthly payments, total interest, and view a complete payment schedule. Works for personal loans, auto loans, and more."
      canonical="/financial/loan-calculator"
      breadcrumbs={breadcrumbs}
      structuredData={structuredData}
    >
      {/* Hero Section */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Free Loan Calculator
        </h1>
        <p className="text-lg text-gray-600">
          Calculate your monthly loan payment and see how much you'll pay in interest. Perfect for personal loans, auto loans, student loans, and any fixed-rate installment loan.
        </p>
      </div>

      {/* Calculator */}
      <LoanCalculatorWidget />

      {/* Ad Banner */}
      <AdUnit slot="banner" className="my-8" />

      {/* Content Section */}
      <article className="prose prose-lg max-w-none">
        <h2>How to Use This Loan Calculator</h2>
        <p>
          Our loan calculator helps you understand the true cost of borrowing. Simply enter:
        </p>
        <ol>
          <li><strong>Loan Amount</strong> – The total amount you want to borrow</li>
          <li><strong>Interest Rate</strong> – The annual interest rate (APR)</li>
          <li><strong>Loan Term</strong> – How long you have to repay the loan</li>
        </ol>
        <p>
          The calculator instantly shows your monthly payment, total interest, and a detailed payment schedule.
        </p>

        <h2>The Loan Payment Formula</h2>
        <p>Monthly loan payments are calculated using the amortization formula:</p>
        <div className="bg-gray-100 p-4 rounded-lg my-4 font-mono text-center not-prose">
          PMT = P × [r(1+r)^n] / [(1+r)^n - 1]
        </div>
        <p>Where:</p>
        <ul>
          <li><strong>PMT</strong> = Monthly payment</li>
          <li><strong>P</strong> = Principal (loan amount)</li>
          <li><strong>r</strong> = Monthly interest rate (annual rate ÷ 12)</li>
          <li><strong>n</strong> = Total number of payments</li>
        </ul>

        <h2>Types of Loans This Calculator Works For</h2>
        <ul>
          <li><strong>Personal Loans</strong> – Unsecured loans for any purpose</li>
          <li><strong>Auto Loans</strong> – Financing for vehicles</li>
          <li><strong>Student Loans</strong> – Education financing (fixed-rate)</li>
          <li><strong>Debt Consolidation Loans</strong> – Combining multiple debts</li>
          <li><strong>Home Improvement Loans</strong> – Financing renovations</li>
        </ul>

        <h2>Loan Comparison Example</h2>
        <p>
          See how loan term affects your payments for a $25,000 loan at 8.5% APR:
        </p>
        <div className="overflow-x-auto not-prose">
          <table className="w-full text-sm border-collapse border border-gray-300">
            <thead className="bg-gray-50">
              <tr>
                <th className="border border-gray-300 px-4 py-2 text-left">Loan Term</th>
                <th className="border border-gray-300 px-4 py-2 text-right">Monthly Payment</th>
                <th className="border border-gray-300 px-4 py-2 text-right">Total Interest</th>
                <th className="border border-gray-300 px-4 py-2 text-right">Total Cost</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-300 px-4 py-2">3 years (36 mo)</td>
                <td className="border border-gray-300 px-4 py-2 text-right">$789</td>
                <td className="border border-gray-300 px-4 py-2 text-right">$3,413</td>
                <td className="border border-gray-300 px-4 py-2 text-right">$28,413</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">5 years (60 mo)</td>
                <td className="border border-gray-300 px-4 py-2 text-right">$512</td>
                <td className="border border-gray-300 px-4 py-2 text-right">$5,703</td>
                <td className="border border-gray-300 px-4 py-2 text-right">$30,703</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">7 years (84 mo)</td>
                <td className="border border-gray-300 px-4 py-2 text-right">$397</td>
                <td className="border border-gray-300 px-4 py-2 text-right">$8,148</td>
                <td className="border border-gray-300 px-4 py-2 text-right">$33,148</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>Tips for Getting the Best Loan</h2>
        <ol>
          <li><strong>Check your credit score</strong> – Know where you stand before applying</li>
          <li><strong>Compare multiple lenders</strong> – Banks, credit unions, and online lenders</li>
          <li><strong>Look at the APR, not just interest rate</strong> – APR includes all fees</li>
          <li><strong>Consider shorter terms</strong> – Pay less interest overall</li>
          <li><strong>Watch for prepayment penalties</strong> – Avoid if you might pay early</li>
          <li><strong>Don't borrow more than you need</strong> – Smaller loans = less interest</li>
        </ol>

        <h2>Understanding Amortization</h2>
        <p>
          Loan amortization means your payment is split between principal and interest. Early in the loan, most of your payment goes to interest. Over time, more goes toward principal.
        </p>
        <p>
          This is why making extra payments early in the loan has the biggest impact on reducing total interest.
        </p>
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
