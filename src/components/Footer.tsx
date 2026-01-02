import { Link } from 'react-router-dom'

const calculatorLinks = [
  { href: '/financial/mortgage-calculator', label: 'Mortgage Calculator' },
  { href: '/financial/compound-interest-calculator', label: 'Compound Interest Calculator' },
  { href: '/financial/loan-calculator', label: 'Loan Calculator' },
]

const legalLinks = [
  { href: '/privacy', label: 'Privacy Policy' },
  { href: '/terms', label: 'Terms of Service' },
  { href: '/about', label: 'About Us' },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">=</span>
              </div>
              <span className="font-bold text-xl text-white">CalcHub</span>
            </Link>
            <p className="text-sm text-gray-400">
              Free online calculators for finance, health, math, and everyday life.
              Accurate, fast, and easy to use.
            </p>
          </div>

          {/* Calculators */}
          <div>
            <h3 className="font-semibold text-white mb-4">Calculators</h3>
            <ul className="space-y-2">
              {calculatorLinks.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold text-white mb-4">Legal</h3>
            <ul className="space-y-2">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-500">
          <p>&copy; {currentYear} CalcHub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
