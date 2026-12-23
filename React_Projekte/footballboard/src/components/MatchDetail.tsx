import type {Match} from '../types/match.ts'
import './MatchDetail.css'

interface MatchDetailProps{
    match: Match;
    closeKlick: () => void;
}

function MatchDetail({match, closeKlick}: MatchDetailProps){
    
    return(
        <div className = 'match-overlay' onClick = {(closeKlick)}>
            <div className='match-detail' onClick={(e) => e.stopPropagation()}>
                <h2>Match Details</h2>
                <h3>{match.homeTeam} vs {match.awayTeam}</h3>
                <p>League: {match.league}</p>
                <p>Stadium: {match.stadium ?? "Not announced"}</p>
                <p>Referee: {match.referee ?? "Not announced"}</p>
                <p>Match Time: {match.time ?? "TBD"}</p>
                <button onClick={closeKlick}>Close</button>
            </div>
        </div>

    )
}

export default MatchDetail;



