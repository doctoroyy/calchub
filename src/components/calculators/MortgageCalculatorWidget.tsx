import { useState, useMemo } from 'react'

interface AmortizationRow {
  month: number
  payment: number
  principal: number
  interest: number
  balance: number
}

export default function MortgageCalculatorWidget() {
  const [homePrice, setHomePrice] = useState(350000)
  const [downPayment, setDownPayment] = useState(70000)
  const [loanTerm, setLoanTerm] = useState(30)
  const [interestRate, setInterestRate] = useState(6.5)
  const [showAmortization, setShowAmortization] = useState(false)

  const results = useMemo(() => {
    const principal = homePrice - downPayment
    const monthlyRate = interestRate / 100 / 12
    const numberOfPayments = loanTerm * 12

    if (principal <= 0 || monthlyRate <= 0) {
      return null
    }

    const monthlyPayment =
      (principal * (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments))) /
      (Math.pow(1 + monthlyRate, numberOfPayments) - 1)

    const totalPayment = monthlyPayment * numberOfPayments
    const totalInterest = totalPayment - principal

    const amortization: AmortizationRow[] = []
    let balance = principal

    for (let month = 1; month <= numberOfPayments; month++) {
      const interestPayment = balance * monthlyRate
      const principalPayment = monthlyPayment - interestPayment
      balance -= principalPayment

      amortization.push({
        month,
        payment: monthlyPayment,
        principal: principalPayment,
        interest: interestPayment,
        balance: Math.max(0, balance),
      })
    }

    return {
      monthlyPayment,
      totalPayment,
      totalInterest,
      principal,
      downPaymentPercent: (downPayment / homePrice) * 100,
      amortization,
    }
  }, [homePrice, downPayment, loanTerm, interestRate])

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(value)
  }

  const formatCurrencyPrecise = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value)
  }

  return (
    <div className="space-y-8">
      {/* Calculator Form */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Home Price */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Home Price
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">$</span>
              <input
                type="number"
                value={homePrice}
                onChange={(e) => setHomePrice(Number(e.target.value))}
                className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                min="0"
                step="1000"
              />
            </div>
          </div>

          {/* Down Payment */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Down Payment
              {results && (
                <span className="text-gray-500 font-normal ml-2">
                  ({results.downPaymentPercent.toFixed(1)}%)
                </span>
              )}
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">$</span>
              <input
                type="number"
                value={downPayment}
                onChange={(e) => setDownPayment(Number(e.target.value))}
                className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                min="0"
                step="1000"
              />
            </div>
          </div>

          {/* Loan Term */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Loan Term (Years)
            </label>
            <select
              value={loanTerm}
              onChange={(e) => setLoanTerm(Number(e.target.value))}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            >
              <option value={10}>10 years</option>
              <option value={15}>15 years</option>
              <option value={20}>20 years</option>
              <option value={25}>25 years</option>
              <option value={30}>30 years</option>
            </select>
          </div>

          {/* Interest Rate */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Interest Rate (%)
            </label>
            <div className="relative">
              <input
                type="number"
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                min="0"
                max="20"
                step="0.125"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Results */}
      {results && (
        <div className="bg-gradient-to-br from-primary-600 to-primary-700 rounded-xl p-6 text-white shadow-lg">
          <div className="text-center mb-6">
            <p className="text-primary-100 text-sm uppercase tracking-wide mb-1">
              Monthly Payment
            </p>
            <p className="text-4xl md:text-5xl font-bold">
              {formatCurrencyPrecise(results.monthlyPayment)}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="bg-white/10 rounded-lg p-4">
              <p className="text-primary-100 text-xs uppercase mb-1">Loan Amount</p>
              <p className="text-lg font-semibold">{formatCurrency(results.principal)}</p>
            </div>
            <div className="bg-white/10 rounded-lg p-4">
              <p className="text-primary-100 text-xs uppercase mb-1">Total Interest</p>
              <p className="text-lg font-semibold">{formatCurrency(results.totalInterest)}</p>
            </div>
            <div className="bg-white/10 rounded-lg p-4">
              <p className="text-primary-100 text-xs uppercase mb-1">Total Cost</p>
              <p className="text-lg font-semibold">{formatCurrency(results.totalPayment)}</p>
            </div>
          </div>
        </div>
      )}

      {/* Payment Breakdown Chart */}
      {results && (
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Breakdown</h3>
          <div className="flex items-center gap-4 mb-4">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-primary-500 rounded"></div>
              <span className="text-sm text-gray-600">Principal ({formatCurrency(results.principal)})</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-amber-500 rounded"></div>
              <span className="text-sm text-gray-600">Interest ({formatCurrency(results.totalInterest)})</span>
            </div>
          </div>
          <div className="h-8 rounded-full overflow-hidden bg-gray-200 flex">
            <div
              className="bg-primary-500 h-full"
              style={{
                width: `${(results.principal / results.totalPayment) * 100}%`,
              }}
            ></div>
            <div
              className="bg-amber-500 h-full"
              style={{
                width: `${(results.totalInterest / results.totalPayment) * 100}%`,
              }}
            ></div>
          </div>
        </div>
      )}

      {/* Amortization Schedule */}
      {results && (
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Amortization Schedule</h3>
            <button
              onClick={() => setShowAmortization(!showAmortization)}
              className="text-primary-600 hover:text-primary-700 text-sm font-medium"
            >
              {showAmortization ? 'Hide' : 'Show'} Schedule
            </button>
          </div>

          {showAmortization && (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-2 font-medium text-gray-600">Month</th>
                    <th className="text-right py-3 px-2 font-medium text-gray-600">Payment</th>
                    <th className="text-right py-3 px-2 font-medium text-gray-600">Principal</th>
                    <th className="text-right py-3 px-2 font-medium text-gray-600">Interest</th>
                    <th className="text-right py-3 px-2 font-medium text-gray-600">Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {results.amortization.slice(0, 24).map((row) => (
                    <tr key={row.month} className="border-b border-gray-100">
                      <td className="py-2 px-2 text-gray-900">{row.month}</td>
                      <td className="py-2 px-2 text-right text-gray-900">
                        {formatCurrencyPrecise(row.payment)}
                      </td>
                      <td className="py-2 px-2 text-right text-primary-600">
                        {formatCurrencyPrecise(row.principal)}
                      </td>
                      <td className="py-2 px-2 text-right text-amber-600">
                        {formatCurrencyPrecise(row.interest)}
                      </td>
                      <td className="py-2 px-2 text-right text-gray-900">
                        {formatCurrency(row.balance)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {results.amortization.length > 24 && (
                <p className="text-center text-gray-500 text-sm mt-4">
                  Showing first 24 months of {results.amortization.length} total payments
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
