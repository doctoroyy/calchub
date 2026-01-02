import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'

const calculators = [
  {
    category: 'Financial Calculators',
    description: 'Plan your finances with accurate calculations',
    items: [
      {
        href: '/financial/mortgage-calculator',
        title: 'Mortgage Calculator',
        description: 'Calculate monthly mortgage payments, total interest, and view amortization schedule.',
        icon: '🏠',
        color: 'bg-blue-500',
      },
      {
        href: '/financial/compound-interest-calculator',
        title: 'Compound Interest Calculator',
        description: 'See how your investments grow over time with the power of compound interest.',
        icon: '📈',
        color: 'bg-green-500',
      },
      {
        href: '/financial/loan-calculator',
        title: 'Loan Calculator',
        description: 'Calculate loan payments for personal loans, auto loans, and more.',
        icon: '💰',
        color: 'bg-indigo-500',
      },
    ],
  },
]

const features = [
  {
    title: '100% Free',
    description: 'All calculators are completely free to use, no registration required.',
    icon: '✓',
  },
  {
    title: 'Accurate Results',
    description: 'Professional-grade formulas ensure precise calculations every time.',
    icon: '🎯',
  },
  {
    title: 'Easy to Use',
    description: 'Clean, intuitive interface designed for everyone.',
    icon: '⚡',
  },
  {
    title: 'Mobile Friendly',
    description: 'Works perfectly on all devices - desktop, tablet, and phone.',
    icon: '📱',
  },
]

export default function Home() {
  return (
    <>
      <Helmet>
        <title>CalcHub - Free Online Calculators for Finance, Health & More</title>
        <meta
          name="description"
          content="Free online calculators for mortgage, loans, compound interest, and more. Accurate, fast, and easy to use financial calculators."
        />
        <link rel="canonical" href="https://calchub.io" />
      </Helmet>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Free Online Calculators
          </h1>
          <p className="text-xl md:text-2xl text-primary-100 max-w-3xl mx-auto mb-8">
            Powerful, accurate calculators for finance, health, math, and everyday life.
            No signup required.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/financial/mortgage-calculator"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-primary-700 font-semibold rounded-lg hover:bg-primary-50 transition-colors"
            >
              Try Mortgage Calculator
            </Link>
            <Link
              to="/financial/compound-interest-calculator"
              className="inline-flex items-center justify-center px-8 py-4 bg-primary-500 text-white font-semibold rounded-lg hover:bg-primary-400 transition-colors"
            >
              Investment Calculator
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {features.map((feature) => (
              <div key={feature.title} className="text-center">
                <div className="text-3xl mb-2">{feature.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-1">{feature.title}</h3>
                <p className="text-sm text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Calculator Categories */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {calculators.map((category) => (
            <div key={category.category} className="mb-12">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-2">
                  {category.category}
                </h2>
                <p className="text-lg text-gray-600">{category.description}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.items.map((calc) => (
                  <Link
                    key={calc.href}
                    to={calc.href}
                    className="group bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg hover:border-primary-300 transition-all"
                  >
                    <div className={`w-12 h-12 ${calc.color} rounded-lg flex items-center justify-center text-2xl mb-4`}>
                      {calc.icon}
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 group-hover:text-primary-600 mb-2">
                      {calc.title}
                    </h3>
                    <p className="text-gray-600">{calc.description}</p>
                    <div className="mt-4 text-primary-600 font-medium flex items-center gap-1">
                      Use Calculator
                      <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Start Calculating Today
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Make smarter financial decisions with our free, easy-to-use calculators.
            No signup, no downloads, just accurate results.
          </p>
          <Link
            to="/financial/mortgage-calculator"
            className="inline-flex items-center justify-center px-8 py-4 bg-primary-500 text-white font-semibold rounded-lg hover:bg-primary-400 transition-colors"
          >
            Get Started Free
          </Link>
        </div>
      </section>

      {/* SEO Content */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            About CalcHub
          </h2>
          <div className="prose prose-lg max-w-none text-gray-600">
            <p>
              CalcHub provides free, professional-grade online calculators for finance, health,
              math, and everyday calculations. Our tools are designed to help you make better
              decisions with accurate, instant results.
            </p>
            <p>
              Whether you're planning to buy a home with our mortgage calculator, growing your
              wealth with compound interest calculations, or comparing loan options, CalcHub
              has the tools you need.
            </p>
            <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
              Why Choose CalcHub?
            </h3>
            <ul>
              <li><strong>Accuracy:</strong> We use industry-standard formulas for precise results</li>
              <li><strong>Privacy:</strong> Your data never leaves your browser</li>
              <li><strong>Speed:</strong> Instant calculations with no page reloads</li>
              <li><strong>Free:</strong> All tools are 100% free, no hidden fees</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}
