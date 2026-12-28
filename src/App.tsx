import { Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import Articles from './pages/Articles'
import BestFriend from './pages/BestFriend'
import Stories from './pages/Stories'
import Home from './pages/Home'
import Products from './pages/Products'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="products" element={<Products />} />
        <Route path="be-your-best-friend" element={<BestFriend />} />
        <Route path="articles" element={<Articles />} />
        <Route path="stories" element={<Stories />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
