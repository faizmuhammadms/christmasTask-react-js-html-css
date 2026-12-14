import { useState } from 'react'

const WelcomeScreen = ({ onStart }) => {
  // This means we're receiving a prop called onStart from the parent component, App.jsx.
  const [showInstructions, setShowInstructions] = useState(false)
  // false ,So the instructions are hidden.
  // When the player clicks HOW TO PLAY, we change this value to true

  const toggleInstructions = () => {
    setShowInstructions(prev => !prev)
  }

  return (
    <div className="welcome-screen">
      <div className="welcome-content">
        <h1>SANTA'S OBSTACLE RUN</h1>

        <p className="welcome-subtitle">
          A Christmas Adventure Awaits!
        </p>

        <p className="welcome-description">
          Help Santa travel through the snowy forest,
          avoid obstacles and collect Christmas gifts!
        </p>

        <button className="play-button" onClick={onStart}>
          PLAY GAME
        </button>

        <button
          className="instructions-button"
          onClick={toggleInstructions}
        >
          HOW TO PLAY
        </button>

        {showInstructions && (
          <div className="instructions">
            <h2>How to Play</h2>

            <p>Click / SPACE / UP ARROW – Fly upward</p>
            <p>Avoid rocks, logs and trees.</p>
            <p>Collect gifts to earn bonus points.</p>
            <p>Don't collide with obstacles!</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default WelcomeScreen