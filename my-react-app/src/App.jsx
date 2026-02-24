import { useState } from 'react'
import './App.css'
import Exercise1 from './components/exercise1'
import Exercise2 from './components/exercise2'
function App() {
  const [count, setCount] = useState(0)

  return (      
    <>
      <div className="card flex gap-6 space-y-6">
      <Exercise1 />
      <Exercise2 />
    </div>
    </>
  )
}

export default App // does not provide an export named 'default' 
