import { useState } from 'react'
import './App.css'

function App() {
    return (
        <div className='main-container'>
            <div className="header">
                <h1>Mo Dao Zu Shi</h1>
                <div className="score">
                    <div className="score-current">Current score: 0</div>
                    <div className="score-highest">Highest score: 12</div>
                </div>
            </div>
            
            <div className="cards-container">
                <Card/>
                <Card/>
                <Card/>
                <Card/>
                <Card/>
                <Card/>
                <Card/>
                <Card/>
                <Card/>
                <Card/>
                <Card/>
                <Card/>
            </div>
            
        </div>
    )
}

function Card() {
    return (
        <div className="card">
            <div className="img"></div>
            <h2 className="title">Character</h2>
        </div>
    )
}

export default App
