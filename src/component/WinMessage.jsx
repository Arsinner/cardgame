export const WinMessage = ({moves}) => {
    return <div className="win-message">
        <h2>HELL YEAH!!!</h2>
        <p>you completed the game in {moves} moves!</p>
    </div>
}