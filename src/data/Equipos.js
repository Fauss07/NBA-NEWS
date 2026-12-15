// Los 30 equipos de la NBA. 'color' es el color de acento de cada franquicia.
const equipos = [
  {
    "nombre": "Boston Celtics",
    "sigla": "BOS",
    "ciudad": "Boston",
    "conferencia": "Este",
    "division": "Atlantic",
    "color": "#2FA866",
    "logo": "/icons/celtics.png",
    "descripcion": "Máximo campeón de la NBA junto con los Lakers."
  },
  {
    "nombre": "Brooklyn Nets",
    "sigla": "BKN",
    "ciudad": "Brooklyn",
    "conferencia": "Este",
    "division": "Atlantic",
    "color": "#B8BCC4",
    "logo": "https://a.espncdn.com/i/teamlogos/nba/500/bkn.png",
    "descripcion": ""
  },
  {
    "nombre": "New York Knicks",
    "sigla": "NYK",
    "ciudad": "Nueva York",
    "conferencia": "Este",
    "division": "Atlantic",
    "color": "#F58426",
    "logo": "https://a.espncdn.com/i/teamlogos/nba/500/ny.png",
    "descripcion": ""
  },
  {
    "nombre": "Philadelphia 76ers",
    "sigla": "PHI",
    "ciudad": "Filadelfia",
    "conferencia": "Este",
    "division": "Atlantic",
    "color": "#2D8FE0",
    "logo": "https://a.espncdn.com/i/teamlogos/nba/500/phi.png",
    "descripcion": ""
  },
  {
    "nombre": "Toronto Raptors",
    "sigla": "TOR",
    "ciudad": "Toronto",
    "conferencia": "Este",
    "division": "Atlantic",
    "color": "#E03A5C",
    "logo": "https://a.espncdn.com/i/teamlogos/nba/500/tor.png",
    "descripcion": ""
  },
  {
    "nombre": "Chicago Bulls",
    "sigla": "CHI",
    "ciudad": "Chicago",
    "conferencia": "Este",
    "division": "Central",
    "color": "#E0334F",
    "logo": "/icons/bulls.png",
    "descripcion": "El equipo que dominó los años 90 con Michael Jordan."
  },
  {
    "nombre": "Cleveland Cavaliers",
    "sigla": "CLE",
    "ciudad": "Cleveland",
    "conferencia": "Este",
    "division": "Central",
    "color": "#B5334F",
    "logo": "https://a.espncdn.com/i/teamlogos/nba/500/cle.png",
    "descripcion": ""
  },
  {
    "nombre": "Detroit Pistons",
    "sigla": "DET",
    "ciudad": "Detroit",
    "conferencia": "Este",
    "division": "Central",
    "color": "#E0334F",
    "logo": "https://a.espncdn.com/i/teamlogos/nba/500/det.png",
    "descripcion": ""
  },
  {
    "nombre": "Indiana Pacers",
    "sigla": "IND",
    "ciudad": "Indianápolis",
    "conferencia": "Este",
    "division": "Central",
    "color": "#FDBB30",
    "logo": "https://a.espncdn.com/i/teamlogos/nba/500/ind.png",
    "descripcion": ""
  },
  {
    "nombre": "Milwaukee Bucks",
    "sigla": "MIL",
    "ciudad": "Milwaukee",
    "conferencia": "Este",
    "division": "Central",
    "color": "#2FA866",
    "logo": "https://a.espncdn.com/i/teamlogos/nba/500/mil.png",
    "descripcion": ""
  },
  {
    "nombre": "Atlanta Hawks",
    "sigla": "ATL",
    "ciudad": "Atlanta",
    "conferencia": "Este",
    "division": "Southeast",
    "color": "#E85A5E",
    "logo": "https://a.espncdn.com/i/teamlogos/nba/500/atl.png",
    "descripcion": ""
  },
  {
    "nombre": "Charlotte Hornets",
    "sigla": "CHA",
    "ciudad": "Charlotte",
    "conferencia": "Este",
    "division": "Southeast",
    "color": "#1FA3BF",
    "logo": "https://a.espncdn.com/i/teamlogos/nba/500/cha.png",
    "descripcion": ""
  },
  {
    "nombre": "Miami Heat",
    "sigla": "MIA",
    "ciudad": "Miami",
    "conferencia": "Este",
    "division": "Southeast",
    "color": "#C8304F",
    "logo": "https://a.espncdn.com/i/teamlogos/nba/500/mia.png",
    "descripcion": ""
  },
  {
    "nombre": "Orlando Magic",
    "sigla": "ORL",
    "ciudad": "Orlando",
    "conferencia": "Este",
    "division": "Southeast",
    "color": "#2D8FE0",
    "logo": "https://a.espncdn.com/i/teamlogos/nba/500/orl.png",
    "descripcion": ""
  },
  {
    "nombre": "Washington Wizards",
    "sigla": "WAS",
    "ciudad": "Washington",
    "conferencia": "Este",
    "division": "Southeast",
    "color": "#E5445E",
    "logo": "https://a.espncdn.com/i/teamlogos/nba/500/wsh.png",
    "descripcion": ""
  },
  {
    "nombre": "Denver Nuggets",
    "sigla": "DEN",
    "ciudad": "Denver",
    "conferencia": "Oeste",
    "division": "Northwest",
    "color": "#FEC524",
    "logo": "https://a.espncdn.com/i/teamlogos/nba/500/den.png",
    "descripcion": ""
  },
  {
    "nombre": "Minnesota Timberwolves",
    "sigla": "MIN",
    "ciudad": "Minnesota",
    "conferencia": "Oeste",
    "division": "Northwest",
    "color": "#3C8AC4",
    "logo": "https://a.espncdn.com/i/teamlogos/nba/500/min.png",
    "descripcion": ""
  },
  {
    "nombre": "Oklahoma City Thunder",
    "sigla": "OKC",
    "ciudad": "Oklahoma City",
    "conferencia": "Oeste",
    "division": "Northwest",
    "color": "#2D9BE0",
    "logo": "https://a.espncdn.com/i/teamlogos/nba/500/okc.png",
    "descripcion": ""
  },
  {
    "nombre": "Portland Trail Blazers",
    "sigla": "POR",
    "ciudad": "Portland",
    "conferencia": "Oeste",
    "division": "Northwest",
    "color": "#E85A5E",
    "logo": "https://a.espncdn.com/i/teamlogos/nba/500/por.png",
    "descripcion": ""
  },
  {
    "nombre": "Utah Jazz",
    "sigla": "UTA",
    "ciudad": "Salt Lake City",
    "conferencia": "Oeste",
    "division": "Northwest",
    "color": "#F9A01B",
    "logo": "https://a.espncdn.com/i/teamlogos/nba/500/utah.png",
    "descripcion": ""
  },
  {
    "nombre": "Golden State Warriors",
    "sigla": "GSW",
    "ciudad": "San Francisco",
    "conferencia": "Oeste",
    "division": "Pacific",
    "color": "#FFC72C",
    "logo": "/icons/warroris2-removebg-preview.png",
    "descripcion": "Famosos por su estilo de juego rápido y letal desde el triple."
  },
  {
    "nombre": "LA Clippers",
    "sigla": "LAC",
    "ciudad": "Los Ángeles",
    "conferencia": "Oeste",
    "division": "Pacific",
    "color": "#E0334F",
    "logo": "https://a.espncdn.com/i/teamlogos/nba/500/lac.png",
    "descripcion": ""
  },
  {
    "nombre": "Los Angeles Lakers",
    "sigla": "LAL",
    "ciudad": "Los Ángeles",
    "conferencia": "Oeste",
    "division": "Pacific",
    "color": "#A87BE0",
    "logo": "/icons/lakers2.png",
    "descripcion": "Uno de los equipos más emblemáticos de la NBA."
  },
  {
    "nombre": "Phoenix Suns",
    "sigla": "PHX",
    "ciudad": "Phoenix",
    "conferencia": "Oeste",
    "division": "Pacific",
    "color": "#F57A3A",
    "logo": "https://a.espncdn.com/i/teamlogos/nba/500/phx.png",
    "descripcion": ""
  },
  {
    "nombre": "Sacramento Kings",
    "sigla": "SAC",
    "ciudad": "Sacramento",
    "conferencia": "Oeste",
    "division": "Pacific",
    "color": "#9B6BD6",
    "logo": "https://a.espncdn.com/i/teamlogos/nba/500/sac.png",
    "descripcion": ""
  },
  {
    "nombre": "Dallas Mavericks",
    "sigla": "DAL",
    "ciudad": "Dallas",
    "conferencia": "Oeste",
    "division": "Southwest",
    "color": "#3C8AE0",
    "logo": "https://a.espncdn.com/i/teamlogos/nba/500/dal.png",
    "descripcion": ""
  },
  {
    "nombre": "Houston Rockets",
    "sigla": "HOU",
    "ciudad": "Houston",
    "conferencia": "Oeste",
    "division": "Southwest",
    "color": "#E0334F",
    "logo": "https://a.espncdn.com/i/teamlogos/nba/500/hou.png",
    "descripcion": ""
  },
  {
    "nombre": "Memphis Grizzlies",
    "sigla": "MEM",
    "ciudad": "Memphis",
    "conferencia": "Oeste",
    "division": "Southwest",
    "color": "#7E93C2",
    "logo": "https://a.espncdn.com/i/teamlogos/nba/500/mem.png",
    "descripcion": ""
  },
  {
    "nombre": "New Orleans Pelicans",
    "sigla": "NOP",
    "ciudad": "Nueva Orleans",
    "conferencia": "Oeste",
    "division": "Southwest",
    "color": "#C8A15A",
    "logo": "https://a.espncdn.com/i/teamlogos/nba/500/no.png",
    "descripcion": ""
  },
  {
    "nombre": "San Antonio Spurs",
    "sigla": "SAS",
    "ciudad": "San Antonio",
    "conferencia": "Oeste",
    "division": "Southwest",
    "color": "#C4CED4",
    "logo": "https://a.espncdn.com/i/teamlogos/nba/500/sa.png",
    "descripcion": ""
  }
];

export default equipos;
