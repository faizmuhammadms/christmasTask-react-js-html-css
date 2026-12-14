import { useState, useEffect, useRef } from 'react'

import SantaSleigh from '../assets/SantaSleigh.png'
import BackgroundNight from '../assets/background-night.png'
import BackgroundForest from '../assets/background-forest.png'
import SnowyGround from '../assets/snowy-ground.png'
import Log from '../assets/obstacle-log.png'
import Rock from '../assets/obstacle-rock.png'
import Tree from '../assets/obstacle-tree.png'
import Snowman from '../assets/snowman.png'
import Gift from '../assets/gift.png'

// Available obstacles
// Instead of writing separate code for logs, rocks, trees and we store them in one array.
// Later, JavaScript randomly selects one.
const obstacleImages = [
  { image: Log, name: 'log' },
  { image: Rock, name: 'rock' },
  { image: Tree, name: 'tree' },
  { image: Snowman, name: 'snowman' }
]

const GameScreen = ({ onGameOver }) => {

  // STATE
  const [santaY, setSantaY] = useState(0)
  const [obstacles, setObstacles] = useState([])
  const [gifts, setGifts] = useState([])
  const [score, setScore] = useState(0)
  const [giftCount, setGiftCount] = useState(0)

  // REFS
  const gameAreaRef = useRef(null)
  const santaYRef = useRef(0)
  const velocityRef = useRef(0)
  const gameOverRef = useRef(false)
  const scoreRef = useRef(0)
  const obstaclesRef = useRef([])
  const giftsRef = useRef([])
  const speedRef = useRef(6)

  const nextSpawn = useRef(Date.now() + 2000)
  const nextGift = useRef(Date.now() + 3500)

  // GAME DIMENSIONS
  const SANTA_LEFT = 40
  const SANTA_WIDTH = 180
  const SANTA_HEIGHT = 100
  const GROUND_LEVEL = 65
  const OBSTACLE_WIDTH = 75
  const OBSTACLE_HEIGHT = 75

  // SANTA MOVEMENT

  // This function controls Santa's upward movement.
  const jump = () => {
    if (gameOverRef.current) return

    velocityRef.current = 9
  }

  // KEYBOARD CONTROLS
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.code === 'Space' || event.code === 'ArrowUp') {
        event.preventDefault()
        jump()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  // MAIN GAME LOOP
  useEffect(() => {
    // setInterval() is a JavaScript function that repeatedly executes another function after a specified time interval.
    const gameInterval = setInterval(() => {

      if (gameOverRef.current) return

      const now = Date.now()
      const gameWidth = gameAreaRef.current?.clientWidth || 800

      // 1. Santa MOVEMENT
      velocityRef.current -= 0.35

      let newY = santaYRef.current + velocityRef.current

      if (newY < 0) {
        newY = 0
        velocityRef.current = 0
      }

      if (newY > 280) {
        newY = 280
        velocityRef.current = 0
      }

      santaYRef.current = newY
      setSantaY(newY)

      // 2. SCORE
      scoreRef.current += 1

      const currentScore = Math.floor(scoreRef.current / 3)

      setScore(currentScore)

      // 3. INCREASE GAME SPEED
      if (scoreRef.current % 300 === 0) {
        speedRef.current = Math.min(speedRef.current + 1, 13)
      }

      // 4. SPAWN OBSTACLES
      if (now > nextSpawn.current) {
        const randomObstacle =
          obstacleImages[
            Math.floor(Math.random() * obstacleImages.length)
          ]

        const newObstacle = {
          id: now,
          image: randomObstacle.image,
          name: randomObstacle.name,
          x: gameWidth
        }

        obstaclesRef.current = [
          ...obstaclesRef.current,
          newObstacle
        ]

        nextSpawn.current = now + 2200 + Math.random() * 1000
      }

      // 5. MOVE OBSTACLES
      obstaclesRef.current = obstaclesRef.current
        .map(obstacle => ({
          ...obstacle,
          x: obstacle.x - speedRef.current
        }))
        .filter(obstacle => obstacle.x > -150)

      setObstacles([...obstaclesRef.current])

      // 6. SPAWN GIFTS
      if (now > nextGift.current) {
        const newGift = {
          id: now,
          x: gameWidth,
          y: 130 + Math.random() * 120
        }

        giftsRef.current = [
          ...giftsRef.current,
          newGift
        ]

        nextGift.current = now + 4000 + Math.random() * 2000
      }

      // 7. MOVE GIFTS
      giftsRef.current = giftsRef.current
        .map(gift => ({
          ...gift,
          x: gift.x - speedRef.current
        }))
        .filter(gift => gift.x > -80)

      // 8. COLLISION DETECTION
      const santaLeft = SANTA_LEFT + 35
      const santaRight = SANTA_LEFT + SANTA_WIDTH - 35
      const santaBottom = GROUND_LEVEL + newY + 15
      const santaTop = GROUND_LEVEL + newY + SANTA_HEIGHT - 15

      obstaclesRef.current.forEach(obstacle => {
        const obstacleLeft = obstacle.x + 15
        const obstacleRight = obstacle.x + OBSTACLE_WIDTH - 15
        const obstacleBottom = GROUND_LEVEL
        const obstacleTop = GROUND_LEVEL + OBSTACLE_HEIGHT

        const horizontalCollision =
          santaRight > obstacleLeft &&
          santaLeft < obstacleRight

        const verticalCollision =
          santaTop > obstacleBottom &&
          santaBottom < obstacleTop

        if (
          horizontalCollision &&
          verticalCollision &&
          !gameOverRef.current
        ) {
          gameOverRef.current = true
          onGameOver(currentScore)
        }
      })

      // 9. COLLECT GIFTS
      const collectedGifts = []

      giftsRef.current = giftsRef.current.filter(gift => {
        const giftLeft = gift.x
        const giftRight = gift.x + 45
        const giftBottom = gift.y
        const giftTop = gift.y + 45

        const horizontalCollision =
          santaRight > giftLeft &&
          santaLeft < giftRight

        const verticalCollision =
          santaTop > giftBottom &&
          santaBottom < giftTop

        if (horizontalCollision && verticalCollision) {
          collectedGifts.push(gift.id)
          return false
        }

        return true
      })

      if (collectedGifts.length > 0) {
        setGiftCount(previous => previous + collectedGifts.length)

        scoreRef.current += collectedGifts.length * 150

        setScore(Math.floor(scoreRef.current / 3))
      }

      setGifts([...giftsRef.current])

    }, 30)

    return () => clearInterval(gameInterval)

  }, [onGameOver])

  // GAME SCREEN
  return (
    <div className="game-screen">

      {/* HEADER */}
      <div className="game-header">
        <h1>SANTA'S OBSTACLE RUN</h1>

        <div className="score-board">
          <span>SCORE: {score}</span>
          <span>🎁 GIFTS: {giftCount}</span>
        </div>
      </div>

      {/* GAME AREA */}
      <div
        className="game-area"
        ref={gameAreaRef}
        onPointerDown={jump}
      >

        {/* BACKGROUND */}
        <img
          src={BackgroundNight}
          className="background-night"
          alt=""
        />

        {/* FOREST */}
        <div className="forest-container">
          <img
            src={BackgroundForest}
            className="forest"
            alt=""
          />

          <img
            src={BackgroundForest}
            className="forest"
            alt=""
          />
        </div>

        {/* OBSTACLES */}
        {obstacles.map(obstacle => (
          <img
            key={obstacle.id}
            src={obstacle.image}
            className={`obstacle ${obstacle.name}`}
            style={{
              left: `${obstacle.x}px`,
              bottom: `${GROUND_LEVEL}px`
            }}
            alt={obstacle.name}
          />
        ))}

        {/* GIFTS */}
        {gifts.map(gift => (
          <img
            key={gift.id}
            src={Gift}
            className="gift"
            style={{
              left: `${gift.x}px`,
              bottom: `${gift.y}px`
            }}
            alt="Christmas gift"
          />
        ))}

        {/* SANTA */}
        <img
          src={SantaSleigh}
          className="santa"
          style={{
            bottom: `${GROUND_LEVEL + santaY}px`
          }}
          alt="Santa riding a reindeer sleigh"
        />

        {/* GROUND */}
        <div className="ground-container">
          <img
            src={SnowyGround}
            className="ground"
            alt=""
          />

          <img
            src={SnowyGround}
            className="ground"
            alt=""
          />
        </div>

      </div>

      {/* CONTROLS */}
      <p className="game-instruction">
        CLICK / SPACE / UP ARROW TO FLY UP
      </p>

    </div>
  )
}

export default GameScreen