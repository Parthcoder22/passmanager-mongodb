import { useState } from 'react'
import Navbar from './components/Navbar'
import Manager from './components/Manager'
import Footer from './components/Footer'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="flex flex-col min-h-screen bg-pink-50 text-slate-800 font-sans">
      <Navbar />
      <Manager />
      <Footer /> 
    </div>
    </>
  )
}

export default App
