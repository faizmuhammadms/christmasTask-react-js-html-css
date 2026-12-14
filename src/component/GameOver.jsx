const GameOver = ({ score, onRestart, onHome }) => {
  return (
    <div className="gameover-overlay">
      <div className="gameover-card">
        <h1>GAME OVER!</h1>

        <p className="gameover-message">
          Santa's adventure has ended!
        </p>

        <div className="final-score">
          <h2>YOUR SCORE</h2>
          <p>{score}</p>
        </div>

        <button className="restart-button" onClick={onRestart}>
          PLAY AGAIN
        </button>

        <button className="home-button" onClick={onHome}>
          HOME
        </button>
      </div>
    </div>
  )
}

export default GameOver