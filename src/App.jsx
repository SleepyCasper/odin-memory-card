import { useEffect, useState, useRef} from 'react'
import { Footer } from './Footer'
import './App.css'

// ? add win window

function App() {
    const [cards, setCards] = useState(null)

    const [picked, setPicked] = useState([])
    const [maxScore, setMaxScore] = useState(localStorage.getItem("maxScore") || 0)

    const [hasStartedFlip, setHasStartedFlip] = useState(false)
    const [isFinishingFlip, setIsFinishingFlip] = useState(false)
    const [isInfoOpen, setIsInfoOpen] = useState(false)

    function openInfo() {
        setIsInfoOpen(true)
    }

    function closeInfo() {
        setIsInfoOpen(false)
    }

    let currentScore = picked.length

    function shuffleCards() {
        let shuffled = [...cards]

        for (let i = shuffled.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }

        setCards(shuffled)
    }

    function handlePick(id) {
        let pickedCard = cards.find(card => card.id === id)

        if (picked.length < 1) {
            setPicked(prevPicked => [...prevPicked, pickedCard])
        } else if (picked.length >= 1) {
            if (picked.some(card => card.id === id)) {
                setPicked([])
                
            } else {
                setPicked(prevPicked => [...prevPicked, pickedCard])
            }
        }
    }

    function formatCardsData(data) {
        let cardsData = []
        data.forEach(item => {
            cardsData.push({
                version: item.version,
                id: item.public_id,
                name: item.public_id.replace('_', ' ').split(" ").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" "),
            })
        })

        return cardsData
    }

    async function fetchCard() {
        const response = await fetch("https://res.cloudinary.com/dffzehrx/image/list/card.json");
        const data = await response.json()
        setCards(formatCardsData(data.resources))
    }

    // Card animation and click events
    const isBusy = useRef(false)
    const CLICK_MS = 400

    function handleCardClick(event, id) {
        if (isBusy.current) return 
        isBusy.current = true

        event.currentTarget.animate(
            [{ scale: 1 }, { scale: 0.92 }, { scale: 0.96 }],
            { duration: CLICK_MS, easing: 'ease-in' }
        )

        setTimeout(() => {
            setHasStartedFlip(true)

            setTimeout(() => {
                handlePick(id)
                shuffleCards()
                setHasStartedFlip(false)
                setIsFinishingFlip(true)
            }, 1000)

            setTimeout(() => {
                setIsFinishingFlip(false)
                isBusy.current = false
            }, 2000)
        }, CLICK_MS)
    }

    useEffect(() => {
        fetchCard()
        
    }, [])

    useEffect(() => {
        if (maxScore < currentScore) {
            setMaxScore(currentScore)
        }
    }, [maxScore,currentScore])

    localStorage.setItem("maxScore", maxScore)

    return (
        <div className='main-container' onClick={closeInfo}>
            <div className="header">
                <h1>Mo Dao Zu Shi</h1>
                <div className="wrapper" onClick={(e) => e.stopPropagation()}>
                    <div className='info' onClick={(e) => {
                        isInfoOpen ? closeInfo() : openInfo()
                    }}></div>
                    <div className={`info-dialog ${isInfoOpen ? '' : 'hidden'}`}>Get points by clicking on an image but don't click on any more than once!</div>
                </div>
                
                <div className="score">
                    <div className="score-current">Current score: {currentScore}</div>
                    <div className="score-highest">Best score: {maxScore}</div>
                </div>
            </div>
            
            <div className="cards-container">
                {cards !== null && cards.map(card => (

                        <Card 
                            url={`https://res.cloudinary.com/dffzehrx/image/upload/v${card.version}/${card.id}.png`}
                            name={card.name}
                            key={card.id}
                            onClick={(event) => handleCardClick(event, card.id)}
                            flipStart={hasStartedFlip}
                            flipEnd={isFinishingFlip}
                        ></Card>
                ))}
            </div>
            <Footer></Footer>
        </div>
    )
}

function Card({url, name, onClick, flipStart, flipEnd}) {
    return (
        <div className={`card ${flipStart ? 'flip-start' : ''} ${flipEnd ? 'flip-end' : ''}`} onClick={onClick}>
            <div className="img">
                <img src={url} alt={name}></img>
            </div>
            <h2 className="title">{name}</h2>
        </div>
    )
}

export default App
