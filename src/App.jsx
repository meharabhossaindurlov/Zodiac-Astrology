import { BrowserRouter, Routes, Route } from "react-router-dom"
import "./App.css"
import Home from "./Home"
import Guide from "./Guide"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/guide" element={<Guide />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
