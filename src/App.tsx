import { useState } from 'react'
import './App.css'
import SumComponent from './components/SumComponent';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent mb-4">
        Vite + React
      </h1>
      
      <p className="text-xl text-red-500 font-semibold mb-8"> 
        This is a paragraph
      </p>
      
      <SumComponent />
    </>
  )
}

export default App