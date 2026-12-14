import { useState } from 'react'
import WelcomeScreen from './component/WelcomeScreen'
import GameScreen from './component/GameScreen'
import GameOver from './component/GameOver'
import './App.css'

function App() {
  // This controls which screen the player sees.
  const [screen, setScreen] = useState('welcome')
  // This stores the player's score.
  const [score, setScore] = useState(0)


  
  const startGame = () => {
    // This function starts or restarts the game.
    setScore(0)
    // Resets the score to zero.
    setScreen('game')
    // Changes the screen from Welcome to Game.So the game starts.
    
  }

  // Called when Santa collides with an obstacle
  const endGame = (finalScore) => {
    setScore(finalScore)
    setScreen('gameover')
  }

  // When the player clicks HOME on the Game Over screen, this function executes.
  const goHome = () => {
    setScreen('welcome')
  }

  return (
    <div className="app">

      {screen === 'welcome' && (
        <WelcomeScreen onStart={startGame} />
      )}

      {(screen === 'game' || screen === 'gameover') && (
        <div className="game-wrapper">

          <GameScreen onGameOver={endGame} />

          {screen === 'gameover' && (
            <GameOver
              score={score}
              onRestart={startGame}
              onHome={goHome}
            />
          )}

        </div>
      )}

    </div>
  )
}

export default App