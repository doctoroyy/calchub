import { useState, useMemo } from 'react'

interface YearlyData {
  year: number
  balance: number
  totalDeposits: number
  totalInterest: number
}

export default function CompoundInterestCalculatorWidget() {
  const [principal, setPrincipal] = useState(10000)
  const [monthlyContribution, setMonthlyContribution] = useState(500)
  const [annualRate, setAnnualRate] = useState(7)
  const [years, setYears] = useState(20)
  const [compoundFrequency, setCompoundFrequency] = useState(12)

  const results = useMemo(() => {
    const rate = annualRate / 100
    const n = compoundFrequency
    const t = years
    const pmt = monthlyContribution

    // Future value with regular contributions
    // FV = P(1 + r/n)^(nt) + PMT × [((1 + r/n)^(nt) - 1) / (r/n)]
    const compoundFactor = Math.pow(1 + rate / n, n * t)
    const futureValuePrincipal = principal * compoundFactor

    let futureValueContributions = 0
    if (rate > 0) {
      futureValueContributions = pmt * ((compoundFactor - 1) / (rate / n))
    } else {
      futureValueContributions = pmt * n * t
    }

    const totalValue = futureValuePrincipal + futureValueContributions
    const totalDeposits = principal + (pmt * 12 * t)
    const totalInterest = totalValue - totalDeposits

    // Generate yearly breakdown
    const yearlyData: YearlyData[] = []
    let currentBalance = principal
    let accumulatedDeposits = principal
    let accumulatedInterest = 0

    for (let year = 1; year <= t; year++) {
      // Calculate compound growth for this year
      for (let month = 1; month <= 12; month++) {
        currentBalance += pmt
        accumulatedDeposits += pmt

        if (month % (12 / n) === 0 || n >= 12) {
          const interestThisPeriod = currentBalance * (rate / n)
          currentBalance += interestThisPeriod
          accumulatedInterest += interestThisPeriod
        }
      }

      yearlyData.push({
        year,
        balance: currentBalance,
        totalDeposits: accumulatedDeposits,
        totalInterest: accumulatedInterest,
      })
    }

    return {
      totalValue,
      totalDeposits,
      totalInterest,
      yearlyData,
    }
  }, [principal, monthlyContribution, annualRate, years, compoundFrequency])

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(value)
  }

  return (
    <div className="space-y-8">
      {/* Calculator Form */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Initial Investment */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Initial Investment
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">$</span>
              <input
                type="number"
                value={principal}
                onChange={(e) => setPrincipal(Number(e.target.value))}
                className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                min="0"
                step="1000"
              />
            </div>
          </div>

          {/* Monthly Contribution */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Monthly Contribution
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">$</span>
              <input
                type="number"
                value={monthlyContribution}
                onChange={(e) => setMonthlyContribution(Number(e.target.value))}
                className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                min="0"
                step="100"
              />
            </div>
          </div>

          {/* Annual Interest Rate */}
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

          {/* Years */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Time Period (Years)
            </label>
            <input
              type="number"
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              min="1"
              max="50"
            />
          </div>

          {/* Compound Frequency */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Compound Frequency
            </label>
            <select
              value={compoundFrequency}
              onChange={(e) => setCompoundFrequency(Number(e.target.value))}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            >
              <option value={1}>Annually</option>
              <option value={2}>Semi-annually</option>
              <option value={4}>Quarterly</option>
              <option value={12}>Monthly</option>
              <option value={365}>Daily</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-xl p-6 text-white shadow-lg">
        <div className="text-center mb-6">
          <p className="text-green-100 text-sm uppercase tracking-wide mb-1">
            Future Value
          </p>
          <p className="text-4xl md:text-5xl font-bold">
            {formatCurrency(results.totalValue)}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 text-center">
          <div className="bg-white/10 rounded-lg p-4">
            <p className="text-green-100 text-xs uppercase mb-1">Total Deposits</p>
            <p className="text-lg font-semibold">{formatCurrency(results.totalDeposits)}</p>
          </div>
          <div className="bg-white/10 rounded-lg p-4">
            <p className="text-green-100 text-xs uppercase mb-1">Total Interest</p>
            <p className="text-lg font-semibold">{formatCurrency(results.totalInterest)}</p>
          </div>
        </div>
      </div>

      {/* Growth Chart */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Investment Growth</h3>
        <div className="flex items-center gap-4 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-primary-500 rounded"></div>
            <span className="text-sm text-gray-600">Total Deposits</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-500 rounded"></div>
            <span className="text-sm text-gray-600">Interest Earned</span>
          </div>
        </div>

        {/* Simple bar chart */}
        <div className="space-y-2">
          {results.yearlyData.filter((_, i) => i % Math.ceil(years / 10) === 0 || i === years - 1).map((data) => (
            <div key={data.year} className="flex items-center gap-2">
              <span className="text-sm text-gray-500 w-16">Year {data.year}</span>
              <div className="flex-1 h-6 bg-gray-100 rounded-full overflow-hidden flex">
                <div
                  className="bg-primary-500 h-full"
                  style={{
                    width: `${(data.totalDeposits / results.totalValue) * 100}%`,
                  }}
                ></div>
                <div
                  className="bg-green-500 h-full"
                  style={{
                    width: `${(data.totalInterest / results.totalValue) * 100}%`,
                  }}
                ></div>
              </div>
              <span className="text-sm font-medium text-gray-900 w-24 text-right">
                {formatCurrency(data.balance)}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Yearly Breakdown Table */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Year-by-Year Breakdown</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-2 font-medium text-gray-600">Year</th>
                <th className="text-right py-3 px-2 font-medium text-gray-600">Total Deposits</th>
                <th className="text-right py-3 px-2 font-medium text-gray-600">Interest Earned</th>
                <th className="text-right py-3 px-2 font-medium text-gray-600">Balance</th>
              </tr>
            </thead>
            <tbody>
              {results.yearlyData.slice(0, 10).map((data) => (
                <tr key={data.year} className="border-b border-gray-100">
                  <td className="py-2 px-2 text-gray-900">{data.year}</td>
                  <td className="py-2 px-2 text-right text-primary-600">
                    {formatCurrency(data.totalDeposits)}
                  </td>
                  <td className="py-2 px-2 text-right text-green-600">
                    {formatCurrency(data.totalInterest)}
                  </td>
                  <td className="py-2 px-2 text-right font-medium text-gray-900">
                    {formatCurrency(data.balance)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {results.yearlyData.length > 10 && (
            <p className="text-center text-gray-500 text-sm mt-4">
              Showing first 10 years of {results.yearlyData.length} total years
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
