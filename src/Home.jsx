import { useState } from "react"
import { useNavigate } from "react-router-dom"
import "./App.css"

function Home() {
  const [name, setName] = useState("")
  const [birthDate, setBirthDate] = useState("")
  const navigate = useNavigate()

  function handleSubmit(e) {
    e.preventDefault()
    if (!name || !birthDate) {
      alert("Please fill in all fields")
      return
    }
    navigate(`/guide?name=${encodeURIComponent(name)}&date=${birthDate}`)
  }

  return (
    <div className="inputbox">
      <h1>Astrology & Life Guide App</h1>

      <form onSubmit={handleSubmit}>
        <input 
          type="text" 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
          placeholder="Enter your name"
        />

        <br />

        <input 
          type="date" 
          value={birthDate} 
          onChange={(e) => setBirthDate(e.target.value)} 
        />

        <br /><br />

        <button>Get My Astrology Guide</button>
      </form>
    </div>
  )
}

export default Home
