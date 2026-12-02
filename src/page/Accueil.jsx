import { useState } from 'react'
import Navbare from '../component/Navbare/Navbare'
import Hero from '../component/Hero/Hero'
// import Lekan from '../component/Lekan/Lekan'
function App() {
  const [count, setCount] = useState(0)

  return (
  
    <div>
        <Navbare/>
        {/* <Lekan/> */}
        <Hero/>
    </div>


  )
}

export default App
