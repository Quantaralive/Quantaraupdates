
export type Market = {
  key: string;
  outcomes: { label: string; odds: number }[];
};

export type Match = {
  id: string;
  sport: string;
  league: string;
  startsAt: string;
  home: string;
  away: string;
  markets: Market[];
};

export const demoMatches: Match[] = [
  {
    id: 'm1', sport: 'Football', league: 'Serie A', startsAt: new Date().toISOString(),
    home: 'Juventus', away: 'Milan',
    markets: [
      { key: '1X2', outcomes: [
        { label: 'Juventus', odds: 2.10 },
        { label: 'Draw', odds: 3.30 },
        { label: 'Milan', odds: 3.40 }
      ]},
      { key: 'O/U 2.5', outcomes: [
        { label: 'Over 2.5', odds: 1.95 },
        { label: 'Under 2.5', odds: 1.85 }
      ]}
    ]
  },
  {
    id: 'm2', sport: 'Football', league: 'Premier League', startsAt: new Date(Date.now()+2*60*60*1000).toISOString(),
    home: 'Arsenal', away: 'Chelsea',
    markets: [
      { key: '1X2', outcomes: [
        { label: 'Arsenal', odds: 1.80 },
        { label: 'Draw', odds: 3.60 },
        { label: 'Chelsea', odds: 4.20 }
      ]},
      { key: 'AH -1.0', outcomes: [
        { label: 'Arsenal -1.0', odds: 2.05 },
        { label: 'Chelsea +1.0', odds: 1.80 }
      ]}
    ]
  }
];
