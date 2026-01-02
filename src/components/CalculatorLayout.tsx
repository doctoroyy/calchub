import { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import AdUnit from './ui/AdUnit'

interface Breadcrumb {
  label: string
  href: string
}

interface CalculatorLayoutProps {
  title: string
  description: string
  canonical: string
  breadcrumbs?: Breadcrumb[]
  children: ReactNode
  structuredData?: object
}

const relatedCalculators = [
  { href: '/financial/mortgage-calculator', label: 'Mortgage Calculator' },
  { href: '/financial/compound-interest-calculator', label: 'Compound Interest Calculator' },
  { href: '/financial/loan-calculator', label: 'Loan Calculator' },
]

export default function CalculatorLayout({
  title,
  description,
  canonical,
  breadcrumbs = [],
  children,
  structuredData,
}: CalculatorLayoutProps) {
  const siteUrl = 'https://calchub.io'
  const fullCanonical = `${siteUrl}${canonical}`

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={fullCanonical} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={fullCanonical} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        {structuredData && (
          <script type="application/ld+json">
            {JSON.stringify(structuredData)}
          </script>
        )}
      </Helmet>

      {/* Breadcrumbs */}
      {breadcrumbs.length > 0 && (
        <nav className="bg-white border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <ol className="flex items-center gap-2 text-sm">
              <li>
                <Link to="/" className="text-gray-500 hover:text-primary-600">Home</Link>
              </li>
              {breadcrumbs.map((crumb, index) => (
                <li key={crumb.href} className="flex items-center gap-2">
                  <span className="text-gray-400">/</span>
                  {index === breadcrumbs.length - 1 ? (
                    <span className="text-gray-900 font-medium">{crumb.label}</span>
                  ) : (
                    <Link to={crumb.href} className="text-gray-500 hover:text-primary-600">
                      {crumb.label}
                    </Link>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </nav>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-8">
          {/* Main Content */}
          <div className="space-y-8">
            {children}
          </div>

          {/* Sidebar */}
          <aside className="hidden lg:block space-y-6">
            <AdUnit slot="sidebar" />
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Related Calculators</h3>
              <ul className="space-y-3">
                {relatedCalculators.map((calc) => (
                  <li key={calc.href}>
                    <Link to={calc.href} className="text-primary-600 hover:underline text-sm">
                      {calc.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <AdUnit slot="sidebar" />
          </aside>
        </div>
      </div>
    </>
  )
}
