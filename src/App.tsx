import './App.css'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import { Dashboard, Navbar, Sidebar, CardsPage, CardDetails } from './components'
import useTheme from './hooks/useTheme'

import "@fontsource/quicksand"
import "@fontsource/quicksand/400.css"
import "@fontsource/quicksand/500.css"
import "@fontsource/quicksand/600.css"
import "@fontsource/quicksand/700.css"
import Transfer from './components/Transfer'
import TransferAmount from './components/TransferAmount'
import Transactions from './components/Transactions'
import Reports from './components/Reports'
import SettingsPage from './components/SettingsPage'
import LogoutPage from './components/LogoutPage'
import ErrorPage from './components/ErrorPage'
import SignInPage from './components/SigninPage'
import SignInQRPage from './components/SignInQRPage'
import SignUpPage from './components/SignUpPage'
import ExchangeTracker from './components/ExchangeTracker'

function App() {
  useTheme()
  return (
    <div className='h-[100vh] isolate' style={{ fontFamily: "quicksand" }}>
      <Router>
        <Routes>
          <Route path='/' element={<Dashboard />} />
          <Route path='/cards' element={<CardsPage />} />
          <Route path='/cards/:cardId' element={<CardDetails />} />
          <Route path="/transfer" element={<Transfer />} />
          <Route path="/TransferAmount" element={<TransferAmount />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/exchange-tracker" element={<ExchangeTracker />} />
          <Route path="/settings" element={<SettingsPage />} />

          <Route path='/navbar' element={<Navbar />} />
          <Route path='/sidebar' element={<Sidebar isOpen={true} isCollapsed={false} />} />

          <Route path="/SignUpPage" element={<SignUpPage />} />
          <Route path="/SignInPage" element={<SignInPage />} />
          <Route path="/SignInQRPage" element={<SignInQRPage />} />
          <Route path="/ErrorPage" element={<ErrorPage />} />
          <Route path="/LogoutPage" element={<LogoutPage />} />

        </Routes>
      </Router>
    </div>
  )
}

export default App
