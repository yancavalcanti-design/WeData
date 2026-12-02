import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import { PageTransitionProvider } from './components/PageTransitionProvider.jsx'
import Header from './components/Header.jsx'
import Cursor from './components/Cursor.jsx'
import About from './Pages/About.jsx'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <PageTransitionProvider>
        <Header />
        <Cursor />
        <Routes>
          <Route path="/" element={<About />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </PageTransitionProvider>
    </>
  )
}

export default App
