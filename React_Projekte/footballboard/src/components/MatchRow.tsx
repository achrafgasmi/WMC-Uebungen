import './MatchRow.css'
import StatusBadge from './StatusBadge.tsx'
import type { Match } from '../types/match.ts'


interface MatchRowProps{
    match: Match;
    rowKlick: (match: Match) => void;
    isFavorite: boolean;
    onToggleFavorite: (matchId: number) => void;
}

function MatchRow({match, rowKlick, isFavorite, onToggleFavorite}: MatchRowProps){
    const handleFavoriteClick = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation();
        onToggleFavorite(match.id);
    }

    return(
        <tr className="MatchRow" onClick={() => rowKlick(match)}>
            <td>{match.homeTeam}</td>
            <td>{match.awayTeam}</td>
            <td>{match.league}</td>
            <td>{(match.status==="cancelled" || match.status==="finished")?
                         "-" : (match.time ?? "TBD")}</td>
            <td><StatusBadge status={match.status} /></td>
            <td><button className="favorite-button" 
            onClick={handleFavoriteClick}>
                {isFavorite ? "★" : "☆"}
            </button></td>
        </tr>
    );
};

export default MatchRow;

