import Header from './components/Header'
import './App.css'
import MatchRow from './components/MatchRow.tsx';
import { matches } from './data/matches.ts';
import { useState } from 'react';
import type { Match, MatchStatus } from './types/match.ts';
import MatchDetail from './components/MatchDetail.tsx'
import MatchCard from './components/MatchCard.tsx';

function App() {

  const[favorites, setFavorites] = useState<number[]>([]);
  

  const toggleFavorite = (matchId: number) => {
    setFavorites(prev =>{
      if(prev.includes(matchId)){
        return prev.filter(id => id !== matchId);
      } else {
        return [...prev, matchId];
      }
    })
    
  }

  const[filter, setFilter] = useState<MatchStatus | "all" | "favorites">("all");

  const filteredMatches = filter === "all"? matches : filter === "favorites" ?
                                                     matches.filter(match => favorites.includes(match.id)) : matches.filter(match => match.status === filter);

  const[selectedMatch, setSelectedMatch] = useState<Match | null>(null);

  const [view, setView] = useState<"card" | "row">("row");

  


  return (
    <div className="app-page">
      <Header title='Football Board'>
              All matches. All scores. One place
      </Header>

      <div className='filter-buttons'>
        <button className= {filter === "all"? "active" : ""}
                onClick={()=>setFilter("all")}>All Matches</button>

        <button className= {filter === "upcoming"? "active" : ""}
                onClick={()=>setFilter("upcoming")}>Upcoming</button>

        <button className= {filter === "live"? "active" : ""}
                onClick={()=>setFilter("live")}>Live</button>

        <button className= {filter === "cancelled"? "active" : ""}
                onClick={()=>setFilter("cancelled")}>Cancelled</button>

        <button className= {filter === "finished"? "active" : ""}
                onClick={()=>setFilter("finished")}>Finished</button>
        <button className= {filter === "favorites"? "active" : ""}
                onClick={()=>setFilter("favorites")}>Favorites</button>


      </div>
      <div className="view-buttons">
        <button className={view === "card" ? "active" : ""} onClick={() => setView("card")}>
          Card View
        </button>
        <button className={view === "row" ? "active" : ""} onClick={() => setView("row")}>
          Row View
        </button>
      </div>
      {view === "row" ? (
        <table className="match-table">
          <thead>
            <tr>
              <th>Home Team</th>
              <th>Away Team</th>
              <th>League</th>
              <th>Time</th>
              <th>Status</th>
              <th></th>
            </tr>

          </thead>
          <tbody>
            {filteredMatches.length === 0 ? (
              <tr>
                <td colSpan={6} className='no-matches'>No matches found</td>
              </tr>
            ):(
            filteredMatches.map((match) =>(
              <MatchRow key= {match.id}
                          match = {match}
                          rowKlick={setSelectedMatch}
                          isFavorite={favorites.includes(match.id)}
                          onToggleFavorite={toggleFavorite}
                          />
            ))
            )}

            
          </tbody>
        </table>
        ) : (
          <div className="match-cards">
            {filteredMatches.length === 0 ? (
              <p className='no-matches'>No matches found</p>
            ):(
              filteredMatches.map(match => (
                  <MatchCard
                      key={match.id}
                      match={match}
                      cardKlick={setSelectedMatch}
                      isFavorite={favorites.includes(match.id)}
                      onToggleFavorite={toggleFavorite}
                  />
              ))
            )}
          </div>
        )
      }
      
      {selectedMatch && ( <MatchDetail
                          match = {selectedMatch}
                          closeKlick = {() => setSelectedMatch(null)} 
                        />)}

    </div>
  )
}

export default App
