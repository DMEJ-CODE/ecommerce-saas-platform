import { useState } from 'react'
import './App.css'
import HomePage from './pages/HomePage'
import { NavBar } from './components/NavBar'





function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div class="body">

       
        <HomePage />
      </div>
    </>
  )
}

export default App
