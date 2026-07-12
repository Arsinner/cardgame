export const GameHeader = ({ score, move, onReset}) => {
    return <div className="game-header">
        <h1>Memmory Card Game</h1>
        <div className="stats">
            <div className="stat-item">
                <spans className="stat-label">Your Score</spans>{" "}<span className="stat-value">{score}</span>
            </div>
            <div className="stat-item">
                <spans className="stat-label">Move Amount</spans>{" "}<span className="stat-value">{move}</span>
            </div>
            </div>
            <button className="reset-btn" onClick={onReset}>I Wanna Do This Again!</button>
        </div>
}