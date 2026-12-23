import './MatchCard.css'
import StatusBadge from './StatusBadge.tsx'
import type { Match } from '../types/match.ts'


interface MatchCardProps{
    match: Match;
    cardKlick: (match: Match) => void;
    isFavorite: boolean;
    onToggleFavorite: (matchId: number) => void;
}

function MatchCard({match, cardKlick, isFavorite, onToggleFavorite}: MatchCardProps){
    const handleFavoriteClick = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation();
        onToggleFavorite(match.id);
    }
    return(
        <div className="match-card" onClick={() => cardKlick(match)}>

            <div className="card-header">
                <span>{match.league}</span>
                <button className="favorite-button" 
                    onClick={handleFavoriteClick}>
                    {isFavorite ? "★" : "☆"}
                </button>
            </div>

            <div className="card-teams">
                <h3>{match.homeTeam}</h3>
                <span>VS</span>
                <h3>{match.awayTeam}</h3>
            </div>

            <div className="card-footer">
                <p>{(match.status==="cancelled" || match.status==="finished")?
                         "-" : (match.time ?? "TBD")}</p>
                <StatusBadge status={match.status} />
            </div>

        </div>
    );
};

export default MatchCard;

