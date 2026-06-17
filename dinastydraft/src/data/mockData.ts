import { Player, Team } from '../types';

const POSITIONS = [
  { number: 1, label: 'Armador' },
  { number: 2, label: 'Ala-armador' },
  { number: 3, label: 'Ala' },
  { number: 4, label: 'Ala-pivô' },
  { number: 5, label: 'Pivô' },
];

const generateRandomAttribute = (min: number = 40, max: number = 99) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const calculateOverall = (attrs: any): number => {
  return Math.round(
    attrs.scoring * 0.20 +
    attrs.shooting * 0.15 +
    attrs.playmaking * 0.15 +
    attrs.perimeterDefense * 0.075 +
    attrs.interiorDefense * 0.075 +
    attrs.rebounding * 0.10 +
    attrs.athleticism * 0.10 +
    attrs.iq * 0.10 +
    attrs.durability * 0.025 +
    attrs.clutch * 0.025
  );
};

const createPlayer = (
  name: string,
  pos: number,
  teamName: string,
  season: string,
  overrides: Partial<Player['attributes']> = {}
): Player => {
  const attrs: any = {
    scoring: generateRandomAttribute(60, 95),
    shooting: generateRandomAttribute(60, 95),
    playmaking: generateRandomAttribute(60, 95),
    perimeterDefense: generateRandomAttribute(60, 95),
    interiorDefense: generateRandomAttribute(60, 95),
    rebounding: generateRandomAttribute(60, 95),
    athleticism: generateRandomAttribute(60, 95),
    iq: generateRandomAttribute(60, 95),
    durability: generateRandomAttribute(70, 99),
    clutch: generateRandomAttribute(60, 95),
    ...overrides
  };

  attrs.overall = calculateOverall(attrs);

  return {
    id: `${season}_${teamName.replace(/\s+/g, '_')}_${name.replace(/\s+/g, '_')}`,
    playerName: name,
    season,
    teamName,
    teamAbbreviation: teamName.split(' ').map(n => n[0]).join('').toUpperCase(),
    positionNumber: pos as any,
    positionLabel: POSITIONS.find(p => p.number === pos)?.label || '',
    threePointVolume: generateRandomAttribute(40, 99),
    attributes: attrs,
    rawStats: {
      ppg: (attrs.scoring / 3) + 10,
      apg: (attrs.playmaking / 10),
      rpg: (attrs.rebounding / 10),
      threePointPercentage: (attrs.shooting / 2) + 5,
      trueShootingPercentage: (attrs.scoring / 2) + 10,
    }
  };
};

const historicalTeamsData = [
  { name: "Nuggets", year: "2022-23", champion: true, players: ["Jamal Murray", "Kentavious Caldwell-Pope", "Michael Porter Jr.", "Aaron Gordon", "Nikola Jokic"] },
  { name: "Warriors", year: "2021-22", champion: true, players: ["Stephen Curry", "Klay Thompson", "Andrew Wiggins", "Draymond Green", "Kevon Looney"] },
  { name: "Bucks", year: "2020-21", champion: true, players: ["Jrue Holiday", "Donte DiVincenzo", "Khris Middleton", "Giannis Antetokounmpo", "Brook Lopez"] },
  { name: "Lakers", year: "2019-20", champion: true, players: ["Kentavious Caldwell-Pope", "Danny Green", "LeBron James", "Anthony Davis", "JaVale McGee"] },
  { name: "Raptors", year: "2018-19", champion: true, players: ["Kyle Lowry", "Danny Green", "Kawhi Leonard", "Pascal Siakam", "Marc Gasol"] },
  { name: "Warriors", year: "2017-18", champion: true, players: ["Stephen Curry", "Klay Thompson", "Kevin Durant", "Draymond Green", "JaVale McGee"] },
  { name: "Warriors", year: "2016-17", champion: true, players: ["Stephen Curry", "Klay Thompson", "Kevin Durant", "Draymond Green", "Zaza Pachulia"] },
  { name: "Cavaliers", year: "2015-16", champion: true, players: ["Kyrie Irving", "J.R. Smith", "LeBron James", "Kevin Love", "Tristan Thompson"] },
  { name: "Warriors", year: "2014-15", champion: true, players: ["Stephen Curry", "Klay Thompson", "Harrison Barnes", "Draymond Green", "Andrew Bogut"] },
  { name: "Spurs", year: "2013-14", champion: true, players: ["Tony Parker", "Danny Green", "Kawhi Leonard", "Tim Duncan", "Tiago Splitter"] },
  { name: "Heat", year: "2012-13", champion: true, players: ["Mario Chalmers", "Dwyane Wade", "LeBron James", "Chris Bosh", "Udonis Haslem"] },
  { name: "Heat", year: "2011-12", champion: true, players: ["Mario Chalmers", "Dwyane Wade", "LeBron James", "Shane Battier", "Chris Bosh"] },
  { name: "Mavericks", year: "2010-11", champion: true, players: ["Jason Kidd", "DeShawn Stevenson", "Shawn Marion", "Dirk Nowitzki", "Tyson Chandler"] },
  { name: "Lakers", year: "2009-10", champion: true, players: ["Derek Fisher", "Kobe Bryant", "Ron Artest", "Pau Gasol", "Andrew Bynum"] },
  { name: "Lakers", year: "2008-09", champion: true, players: ["Derek Fisher", "Kobe Bryant", "Trevor Ariza", "Pau Gasol", "Andrew Bynum"] },
  { name: "Celtics", year: "2007-08", champion: true, players: ["Rajon Rondo", "Ray Allen", "Paul Pierce", "Kevin Garnett", "Kendrick Perkins"] },
  { name: "Spurs", year: "2006-07", champion: true, players: ["Tony Parker", "Michael Finley", "Bruce Bowen", "Tim Duncan", "Fabricio Oberto"] },
  { name: "Heat", year: "2005-06", champion: true, players: ["Jason Williams", "Dwyane Wade", "Antoine Walker", "Udonis Haslem", "Shaquille O'Neal"] },
  { name: "Spurs", year: "2004-05", champion: true, players: ["Tony Parker", "Manu Ginobili", "Bruce Bowen", "Tim Duncan", "Nazr Mohammed"] },
  { name: "Pistons", year: "2003-04", champion: true, players: ["Chauncey Billups", "Richard Hamilton", "Tayshaun Prince", "Rasheed Wallace", "Ben Wallace"] },
  { name: "Spurs", year: "2002-03", champion: true, players: ["Tony Parker", "Stephen Jackson", "Bruce Bowen", "Tim Duncan", "David Robinson"] },
  { name: "Lakers", year: "2001-02", champion: true, players: ["Derek Fisher", "Kobe Bryant", "Rick Fox", "Robert Horry", "Shaquille O'Neal"] },
  { name: "Lakers", year: "2000-01", champion: true, players: ["Derek Fisher", "Kobe Bryant", "Rick Fox", "Horace Grant", "Shaquille O'Neal"] },
  { name: "Lakers", year: "1999-00", champion: true, players: ["Ron Harper", "Kobe Bryant", "Glen Rice", "A.C. Green", "Shaquille O'Neal"] },
  { name: "Spurs", year: "1998-99", champion: true, players: ["Avery Johnson", "Mario Elie", "Sean Elliott", "Tim Duncan", "David Robinson"] },
  { name: "Bulls", year: "1997-98", champion: true, players: ["Ron Harper", "Michael Jordan", "Scottie Pippen", "Dennis Rodman", "Luc Longley"] },
  { name: "Bulls", year: "1996-97", champion: true, players: ["Ron Harper", "Michael Jordan", "Scottie Pippen", "Dennis Rodman", "Luc Longley"] },
  { name: "Bulls", year: "1995-96", champion: true, players: ["Ron Harper", "Michael Jordan", "Scottie Pippen", "Dennis Rodman", "Luc Longley"] },
  { name: "Rockets", year: "1994-95", champion: true, players: ["Kenny Smith", "Clyde Drexler", "Robert Horry", "Otis Thorpe", "Hakeem Olajuwon"] },

  // Runners up
  { name: "Heat", year: "2022-23", champion: false, players: ["Gabe Vincent", "Max Strus", "Jimmy Butler", "Kevin Love", "Bam Adebayo"] },
  { name: "Celtics", year: "2021-22", champion: false, players: ["Marcus Smart", "Jaylen Brown", "Jayson Tatum", "Al Horford", "Robert Williams III"] },
  { name: "Suns", year: "2020-21", champion: false, players: ["Chris Paul", "Devin Booker", "Mikal Bridges", "Jae Crowder", "Deandre Ayton"] },
  { name: "Heat", year: "2019-20", champion: false, players: ["Goran Dragic", "Jimmy Butler", "Duncan Robinson", "Jae Crowder", "Bam Adebayo"] },
  { name: "Warriors", year: "2018-19", champion: false, players: ["Stephen Curry", "Klay Thompson", "Andre Iguodala", "Draymond Green", "DeMarcus Cousins"] },
  { name: "Cavaliers", year: "2017-18", champion: false, players: ["George Hill", "J.R. Smith", "LeBron James", "Kevin Love", "Tristan Thompson"] },
  { name: "Cavaliers", year: "2016-17", champion: false, players: ["Kyrie Irving", "J.R. Smith", "LeBron James", "Kevin Love", "Tristan Thompson"] },
  { name: "Warriors", year: "2015-16", champion: false, players: ["Stephen Curry", "Klay Thompson", "Harrison Barnes", "Draymond Green", "Andrew Bogut"] },
  { name: "Cavaliers", year: "2014-15", champion: false, players: ["Kyrie Irving", "Iman Shumpert", "LeBron James", "Tristan Thompson", "Timofey Mozgov"] },
  { name: "Heat", year: "2013-14", champion: false, players: ["Mario Chalmers", "Dwyane Wade", "LeBron James", "Rashard Lewis", "Chris Bosh"] },
  { name: "Spurs", year: "2012-13", champion: false, players: ["Tony Parker", "Danny Green", "Kawhi Leonard", "Tim Duncan", "Tiago Splitter"] },
  { name: "Thunder", year: "2011-12", champion: false, players: ["Russell Westbrook", "James Harden", "Kevin Durant", "Serge Ibaka", "Kendrick Perkins"] },
  { name: "Heat", year: "2010-11", champion: false, players: ["Mike Bibby", "Dwyane Wade", "LeBron James", "Chris Bosh", "Joel Anthony"] },
  { name: "Celtics", year: "2009-10", champion: false, players: ["Rajon Rondo", "Ray Allen", "Paul Pierce", "Kevin Garnett", "Kendrick Perkins"] },
  { name: "Magic", year: "2008-09", champion: false, players: ["Rafer Alston", "J.J. Redick", "Hedo Turkoglu", "Rashard Lewis", "Dwight Howard"] },
  { name: "Lakers", year: "2007-08", champion: false, players: ["Derek Fisher", "Kobe Bryant", "Vladimir Radmanovic", "Lamar Odom", "Pau Gasol"] },
  { name: "Cavaliers", year: "2006-07", champion: false, players: ["Larry Hughes", "Sasha Pavlovic", "LeBron James", "Drew Gooden", "Zydrunas Ilgauskas"] },
  { name: "Mavericks", year: "2005-06", champion: false, players: ["Jason Terry", "Adrian Griffin", "Josh Howard", "Dirk Nowitzki", "Erick Dampier"] },
  { name: "Pistons", year: "2004-05", champion: false, players: ["Chauncey Billups", "Richard Hamilton", "Tayshaun Prince", "Rasheed Wallace", "Ben Wallace"] },
  { name: "Lakers", year: "2003-04", champion: false, players: ["Gary Payton", "Kobe Bryant", "Rick Fox", "Karl Malone", "Shaquille O'Neal"] },
  { name: "Nets", year: "2002-03", champion: false, players: ["Jason Kidd", "Kerry Kittles", "Richard Jefferson", "Kenyon Martin", "Jason Collins"] },
  { name: "Nets", year: "2001-02", champion: false, players: ["Jason Kidd", "Kerry Kittles", "Keith Van Horn", "Kenyon Martin", "Todd MacCulloch"] },
  { name: "76ers", year: "2000-01", champion: false, players: ["Eric Snow", "Allen Iverson", "Aaron McKie", "Tyrone Hill", "Dikembe Mutombo"] },
  { name: "Pacers", year: "1999-00", champion: false, players: ["Mark Jackson", "Reggie Miller", "Jalen Rose", "Dale Davis", "Rik Smits"] },
  { name: "Knicks", year: "1998-99", champion: false, players: ["Charlie Ward", "Allan Houston", "Latrell Sprewell", "Larry Johnson", "Patrick Ewing"] },
  { name: "Jazz", year: "1997-98", champion: false, players: ["John Stockton", "Jeff Hornacek", "Adam Keefe", "Karl Malone", "Greg Ostertag"] },
  { name: "Jazz", year: "1996-97", champion: false, players: ["John Stockton", "Jeff Hornacek", "Bryon Russell", "Karl Malone", "Greg Ostertag"] },
  { name: "Sonics", year: "1995-96", champion: false, players: ["Gary Payton", "Hersey Hawkins", "Detlef Schrempf", "Shawn Kemp", "Ervin Johnson"] },
  { name: "Magic", year: "1994-95", champion: false, players: ["Anfernee Hardaway", "Nick Anderson", "Dennis Scott", "Horace Grant", "Shaquille O'Neal"] },
  { name: "Celtics", year: "2023-24", champion: true, players: ["Jrue Holiday", "Derrick White", "Jaylen Brown", "Jayson Tatum", "Al Horford"] },
  { name: "Mavericks", year: "2023-24", champion: false, players: ["Luka Doncic", "Kyrie Irving", "P.J. Washington", "Derrick Jones Jr.", "Daniel Gafford"] },
];

export const ALL_HISTORICAL_TEAMS: Team[] = historicalTeamsData.map(t => {
  const players = t.players.map((name, index) => createPlayer(name, index + 1, t.name, t.year));
  return {
    id: `${t.year}_${t.name.replace(/\s+/g, '_')}`,
    name: `${t.name} ${t.year}`,
    abbreviation: t.name.substring(0, 3).toUpperCase(),
    type: 'ai',
    players,
    record: { wins: 0, losses: 0, pointsFor: 0, pointsAgainst: 0 },
    teamAttributes: {
      scoring: 0, shooting: 0, playmaking: 0, perimeterDefense: 0, interiorDefense: 0,
      rebounding: 0, iq: 0, attack: 0, defense: 0, spacing: 0, finalStrength: 0
    }
  };
});

export const LEAGUE_TEAMS: Team[] = ALL_HISTORICAL_TEAMS.filter(t => historicalTeamsData.find(hd => hd.name === t.name.split(' ')[0] && hd.year === t.name.split(' ')[1])?.champion).slice(0, 29);
