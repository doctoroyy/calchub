import { useState, useMemo } from 'react'

interface PaymentRow {
  month: number
  payment: number
  principal: number
  interest: number
  balance: number
}

export default function LoanCalculatorWidget() {
  const [loanAmount, setLoanAmount] = useState(25000)
  const [annualRate, setAnnualRate] = useState(8.5)
  const [loanTermMonths, setLoanTermMonths] = useState(60)
  const [showSchedule, setShowSchedule] = useState(false)

  const results = useMemo(() => {
    const principal = loanAmount
    const monthlyRate = annualRate / 100 / 12
    const n = loanTermMonths

    if (principal <= 0 || n <= 0) return null

    let monthlyPayment: number
    if (monthlyRate === 0) {
      monthlyPayment = principal / n
    } else {
      monthlyPayment =
        (principal * (monthlyRate * Math.pow(1 + monthlyRate, n))) /
        (Math.pow(1 + monthlyRate, n) - 1)
    }

    const totalPayment = monthlyPayment * n
    const totalInterest = totalPayment - principal

    // Generate payment schedule
    const schedule: PaymentRow[] = []
    let balance = principal

    for (let month = 1; month <= n; month++) {
      const interestPayment = balance * monthlyRate
      const principalPayment = monthlyPayment - interestPayment
      balance -= principalPayment

      schedule.push({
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
      schedule,
    }
  }, [loanAmount, annualRate, loanTermMonths])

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

  const loanTermOptions = [
    { value: 12, label: '1 year (12 months)' },
    { value: 24, label: '2 years (24 months)' },
    { value: 36, label: '3 years (36 months)' },
    { value: 48, label: '4 years (48 months)' },
    { value: 60, label: '5 years (60 months)' },
    { value: 72, label: '6 years (72 months)' },
    { value: 84, label: '7 years (84 months)' },
  ]

  return (
    <div className="space-y-8">
      {/* Calculator Form */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Loan Amount */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Loan Amount
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">$</span>
              <input
                type="number"
                value={loanAmount}
                onChange={(e) => setLoanAmount(Number(e.target.value))}
                className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                min="0"
                step="1000"
              />
            </div>
          </div>

          {/* Interest Rate */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Annual Interest Rate
            </label>
            <div className="relative">
              <input
                type="number"
                value={annualRate}
                onChange={(e) => setAnnualRate(Number(e.target.value))}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                min="0"
                max="50"
                step="0.1"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">%</span>
            </div>
          </div>

          {/* Loan Term */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Loan Term
            </label>
            <select
              value={loanTermMonths}
              onChange={(e) => setLoanTermMonths(Number(e.target.value))}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            >
              {loanTermOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Results */}
      {results && (
        <div className="bg-gradient-to-br from-indigo-600 to-indigo-700 rounded-xl p-6 text-white shadow-lg">
          <div className="text-center mb-6">
            <p className="text-indigo-100 text-sm uppercase tracking-wide mb-1">
              Monthly Payment
            </p>
            <p className="text-4xl md:text-5xl font-bold">
              {formatCurrencyPrecise(results.monthlyPayment)}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="bg-white/10 rounded-lg p-4">
              <p className="text-indigo-100 text-xs uppercase mb-1">Loan Amount</p>
              <p className="text-lg font-semibold">{formatCurrency(results.principal)}</p>
            </div>
            <div className="bg-white/10 rounded-lg p-4">
              <p className="text-indigo-100 text-xs uppercase mb-1">Total Interest</p>
              <p className="text-lg font-semibold">{formatCurrency(results.totalInterest)}</p>
            </div>
            <div className="bg-white/10 rounded-lg p-4">
              <p className="text-indigo-100 text-xs uppercase mb-1">Total Cost</p>
              <p className="text-lg font-semibold">{formatCurrency(results.totalPayment)}</p>
            </div>
          </div>
        </div>
      )}

      {/* Payment Breakdown */}
      {results && (
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Cost Breakdown</h3>
          <div className="flex items-center gap-4 mb-4">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-indigo-500 rounded"></div>
              <span className="text-sm text-gray-600">Principal ({formatCurrency(results.principal)})</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-rose-500 rounded"></div>
              <span className="text-sm text-gray-600">Interest ({formatCurrency(results.totalInterest)})</span>
            </div>
          </div>
          <div className="h-8 rounded-full overflow-hidden bg-gray-200 flex">
            <div
              className="bg-indigo-500 h-full"
              style={{
                width: `${(results.principal / results.totalPayment) * 100}%`,
              }}
            ></div>
            <div
              className="bg-rose-500 h-full"
              style={{
                width: `${(results.totalInterest / results.totalPayment) * 100}%`,
              }}
            ></div>
          </div>
          <p className="text-sm text-gray-500 mt-3">
            Interest is {((results.totalInterest / results.principal) * 100).toFixed(1)}% of the loan amount
          </p>
        </div>
      )}

      {/* Payment Schedule */}
      {results && (
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Payment Schedule</h3>
            <button
              onClick={() => setShowSchedule(!showSchedule)}
              className="text-primary-600 hover:text-primary-700 text-sm font-medium"
            >
              {showSchedule ? 'Hide' : 'Show'} Schedule
            </button>
          </div>

          {showSchedule && (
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
                  {results.schedule.slice(0, 24).map((row) => (
                    <tr key={row.month} className="border-b border-gray-100">
                      <td className="py-2 px-2 text-gray-900">{row.month}</td>
                      <td className="py-2 px-2 text-right text-gray-900">
                        {formatCurrencyPrecise(row.payment)}
                      </td>
                      <td className="py-2 px-2 text-right text-indigo-600">
                        {formatCurrencyPrecise(row.principal)}
                      </td>
                      <td className="py-2 px-2 text-right text-rose-600">
                        {formatCurrencyPrecise(row.interest)}
                      </td>
                      <td className="py-2 px-2 text-right text-gray-900">
                        {formatCurrency(row.balance)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {results.schedule.length > 24 && (
                <p className="text-center text-gray-500 text-sm mt-4">
                  Showing first 24 months of {results.schedule.length} total payments
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
