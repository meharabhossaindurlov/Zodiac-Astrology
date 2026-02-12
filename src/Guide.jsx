import { useSearchParams, useNavigate } from "react-router-dom"
import { getZodiacSign } from "./getZodiacSign"
import "./App.css"

function Guide() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()

  const name = searchParams.get("name")
  const date = searchParams.get("date")
  const zodiacSign = getZodiacSign(date)

  return (
    <div className="inputbox">
      <h1>Your Astrology Guide✨</h1>

      <div className="guide-container">
        <h2>{name}'s Zodiac Sign</h2>

        <h2 className="zodiac-sign-title" >
          {zodiacSign.name}
        </h2>

        <p className="date-range">
          {zodiacSign.dateRange}
        </p>

        <div className="traits-box"> 
          <div className="headingstyle"><p><strong>Element:</strong> {zodiacSign.element}</p>
          <p><strong>Traits:</strong></p>
          </div>
          <ul className="uili">
            {zodiacSign.traits.map((trait, index) => (
              <li key={index}> {trait}✨</li>
              
            ))}
          </ul>
        
       {zodiacSign.lifeAdvice && zodiacSign.lifeAdvice.length > 0 && (
          <div className="advice-box">
            <p><strong>Life Advice:</strong></p>
            <ul className="uili">
              {zodiacSign.lifeAdvice.map((lifeAdvice, index) => (
                <li key={index}>{lifeAdvice} 🌟</li>
              ))}
            </ul>
          </div>
        )}
        </div>
        <button
          onClick={() => navigate("/")}
          className="get-another-guide-btn"
        >
          Get Another Guide
        </button>
      </div>
    </div>
  )
}

export default Guide