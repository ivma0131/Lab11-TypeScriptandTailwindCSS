import { useState } from 'react'
import './App.css'
import SumComponent from './components/SumComponent'; // Import the SumComponent



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      
      <h1 className="bg-blue-300">Vite + React</h1>
      
        <p className="text-red-500"> 
        This is a paragraph
        </p>
      
      <SumComponent /> {/* Use the SumComponent */}
    </>
  )
}

export default App
