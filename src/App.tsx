import { Route, Routes } from 'react-router'
import Layout from './components/Layout'
import BookingPage from './pages/booking/BookingPage'
import ConfirmedPage from './pages/confirmed/ConfirmedPage'
import HomePage from './pages/home/HomePage'
import Placeholder from './pages/Placeholder'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="booking" element={<BookingPage />} />
        <Route path="confirmed" element={<ConfirmedPage />} />
        <Route
          path="order"
          element={<Placeholder eyebrow="Order online" title="Coming soon" body="Online ordering is out of scope for now." />}
        />
        <Route
          path="login"
          element={<Placeholder eyebrow="Account" title="Coming soon" body="Sign-in is out of scope for now." />}
        />
        <Route
          path="*"
          element={<Placeholder eyebrow="404" title="Page not found" body="We couldn't find that page." />}
        />
      </Route>
    </Routes>
  )
}

export default App
