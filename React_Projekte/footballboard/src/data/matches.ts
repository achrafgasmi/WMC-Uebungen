import type {Match} from '../types/match.ts'

export const matches: Match[] = [
    {id: 1,
    homeTeam:"FC Barcelona",
    awayTeam:"Real Madrid",
    league:"La Liga",
    status:"upcoming",
    stadium: "Camp Nou",
    referee: "Gerard Pique"},

    {id: 2,
    homeTeam:"Paris Saint-Germain",
     awayTeam: "AC Monaco",
     league: "Ligue 1",
     time: "21:00",
     status:"live",
     stadium: "Parc des princes",
     referee: "Zlatan Ibrahimovic"},

     {id: 3,
    homeTeam:"FC Bayern",
     awayTeam: "BVB",
     league: "Bundesliga",
     time: "21:00",
     status:"cancelled",
     stadium: "Allianz Arena",
     referee: "Robert Lewandowski"},

     {id: 4,
    homeTeam:"Arsenal",
     awayTeam: "Man City",
     league: "Premier League",
     time: "12:00",
     status:"finished",
     stadium: "Etihad",
     referee: "Sergio Aguero"}
]

