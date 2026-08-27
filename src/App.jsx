import { useState } from 'react'

import './App.css'
import ThemeToggle from './Components/Youtube/ThemeToggle'


function App() {
  const [count, setCount] = useState(0)

  return (
   <>
   <ThemeToggle/>
   </>
  )
}

export default App
