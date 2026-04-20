import { useState } from 'react'
import Register from './components/Feedback'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Register />
    </>
  )
}

export default App
