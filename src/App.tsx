import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import MortgageCalculator from './pages/financial/MortgageCalculator'
import CompoundInterestCalculator from './pages/financial/CompoundInterestCalculator'
import LoanCalculator from './pages/financial/LoanCalculator'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="financial">
          <Route path="mortgage-calculator" element={<MortgageCalculator />} />
          <Route path="compound-interest-calculator" element={<CompoundInterestCalculator />} />
          <Route path="loan-calculator" element={<LoanCalculator />} />
        </Route>
      </Route>
    </Routes>
  )
}

export default App
