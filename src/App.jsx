import { useState } from 'react'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Home from "./pages/home.jsx"
import New from "./pages/red.jsx"
import Login from "./pages/loginpage.jsx"


function App() {
  const [count, setCount] = useState(0)

  return (
   <div>
    <BrowserRouter>
     <Routes>
      <Route path='/' element={<Login/>}/>
      <Route path="/test" element={<New/>}/>
     </Routes>
    </BrowserRouter>
   </div>
  )
}

export default App
