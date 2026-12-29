export const IMAGES = {
  heroStadium: '/src/assets/images/hero_cricket_stadium_1798532327073.jpg',
  testDetail: '/src/assets/images/test_cricket_detail_1798532326506.jpg',
  whiteBall: '/src/assets/images/white_ball_cricket_1798532327869.jpg',
  vintagePavilion: '/src/assets/images/cricket_legends_vintage_1798532328834.jpg',
  historicGround: '/src/assets/images/historic_ground_pavilion_1798532328116.jpg',
} as const;

export type FormatId = 'test' | 'odi' | 't20';

export interface FormatDetail {
  id: FormatId;
  name: string;
  shortName: string;
  inauguralYear: string;
  duration: string;
  innings: string;
  oversPerSide: string;
  ballType: string;
  clothing: string;
  powerplayRules: string;
  image: string;
  imageCaption: string;
  summary: string;
  character: string;
  keyStats: Array<{ label: string; value: string; context: string }>;
  iconicMatch: {
    title: string;
    venue: string;
    year: string;
    note: string;
  };
}

export const FORMATS: FormatDetail[] = [
  {
    id: 'test',
    name: 'Test Cricket',
    shortName: 'Test',
    inauguralYear: '1877',
    duration: 'Up to 5 days',
    innings: '2 innings per team',
    oversPerSide: 'Unlimited (90 overs/day target)',
    ballType: 'Red leather (pink for day-night)',
    clothing: 'Traditional cream whites',
    powerplayRules: 'No fielding restrictions beyond 2 on-side behind square',
    image: IMAGES.testDetail,
    imageCaption: 'Fig. 2 — Traditional hand-stitched red leather ball, willow bat, and ash stumps.',
    summary:
      'The oldest and longest form of the game, Test cricket is played over five consecutive days across four innings. It rewards patience, technique, tactical captaincy, and the shifting chemistry of a wearing pitch.',
    character:
      'A contest where weather, pitch deterioration, new-ball swing, and evening shadows rewrite the balance of power session by session. Unlike limited-overs formats, victory can also come through securing a draw against relentless pressure.',
    keyStats: [
      { label: 'First Match', value: '1877', context: 'Australia vs England, MCG' },
      { label: 'Most Runs', value: '15,921', context: 'Sachin Tendulkar (India)' },
      { label: 'Most Wickets', value: '800', context: 'Muttiah Muralitharan (Sri Lanka)' },
      { label: 'Highest Score', value: '400*', context: 'Brian Lara vs England, 2004' },
    ],
    iconicMatch: {
      title: 'Australia vs West Indies — First Tied Test',
      venue: 'The Gabba, Brisbane',
      year: '1960',
      note: 'After five days of shifting momentum, the match ended in a dramatic tie on the penultimate ball when Ian Meckiff was run out by Joe Solomon.',
    },
  },
  {
    id: 'odi',
    name: 'One Day International',
    shortName: 'ODI',
    inauguralYear: '1971',
    duration: '1 day (approx. 7–8 hours)',
    innings: '1 innings per team',
    oversPerSide: '50 overs per side',
    ballType: 'Two new white leather balls',
    clothing: 'Colored team kits',
    powerplayRules: '3 phases: P1 (1–10 overs), P2 (11–40), P3 (41–50)',
    image: IMAGES.whiteBall,
    imageCaption: 'Fig. 3 — Evening floodlights transforming the tempo of limited-overs cricket.',
    summary:
      'Conceived in Melbourne in 1971 after a rain-ruined Test match, the 50-over format balances classical innings construction with decisive finishing power. Teams manage tempo across three distinct fielding powerplays.',
    character:
      'Long enough for a seam bowler to spell out a threat or a batter to build a paced century, yet finite enough that every dot ball exerts real scoreboard pressure by the fortieth over.',
    keyStats: [
      { label: 'First Match', value: '1971', context: 'Australia vs England, MCG' },
      { label: 'Most Runs', value: '18,426', context: 'Sachin Tendulkar (India)' },
      { label: 'Most Wickets', value: '534', context: 'Muttiah Muralitharan (Sri Lanka)' },
      { label: 'Highest Score', value: '264', context: 'Rohit Sharma vs Sri Lanka, 2014' },
    ],
    iconicMatch: {
      title: 'England vs New Zealand — World Cup Final',
      venue: "Lord's, London",
      year: '2019',
      note: 'Tied after 100 overs and tied again after a Super Over, decided in England’s favor at the Home of Cricket.',
    },
  },
  {
    id: 't20',
    name: 'Twenty20 International',
    shortName: 'T20I',
    inauguralYear: '2005',
    duration: 'Approx. 3 hours',
    innings: '1 innings per team',
    oversPerSide: '20 overs per side',
    ballType: 'White leather',
    clothing: 'Colored team kits',
    powerplayRules: 'Overs 1–6: max 2 fielders outside 30-yard circle',
    image: IMAGES.vintagePavilion,
    imageCaption: 'Fig. 4 — Cricket’s evolving lineage from pavilion scorebooks to modern high-speed contests.',
    summary:
      'The shortest recognized international format compresses cricket’s entire strategic arc into roughly 180 minutes. Innovation thrives here: reverse ramps, slower yorkers, matchup bowling, and razor-thin margins.',
    character:
      'Every over represents five percent of an innings. A single wicket maiden or a 24-run assault can turn a contest completely, rewarding bold tactical gambles and athletic boundary fielding.',
    keyStats: [
      { label: 'First Match', value: '2005', context: 'Australia vs New Zealand, Auckland' },
      { label: 'Max Overs / Bowler', value: '4', context: 'Requires at least five bowlers' },
      { label: 'Highest Team Total', value: '344/4', context: 'Zimbabwe vs Gambia, 2024' },
      { label: 'Fastest Century', value: '27 balls', context: 'Sahil Chauhan (Estonia), 2024' },
    ],
    iconicMatch: {
      title: 'India vs Pakistan — Inaugural World T20 Final',
      venue: 'Wanderers, Johannesburg',
      year: '2007',
      note: 'Settled in the final over by a scoop caught at short fine leg, accelerating the global rise of Twenty20 cricket.',
    },
  },
];

export type FieldFormationId = 'attacking' | 'powerplay' | 'spin' | 'death';

export interface FielderSpot {
  id: string;
  label: string;
  shortLabel: string;
  /** X position on a 600x600 SVG canvas for a right-handed batter facing DOWN (bowler from bottom) */
  x: number;
  y: number;
  zone: 'Close-in' | 'Inner Ring' | 'Boundary';
  side: 'Off side' | 'Leg side' | 'Behind / Straight';
  description: string;
  tacticalUse: string;
}

export interface FieldFormation {
  id: FieldFormationId;
  name: string;
  formatTag: string;
  summary: string;
  positions: FielderSpot[];
}

export const FIELD_FORMATIONS: FieldFormation[] = [
  {
    id: 'attacking',
    name: 'Standard Attacking',
    formatTag: 'Red Ball · New Ball',
    summary:
      'A classic pace-bowling cordon designed to take edges behind the stumps while patrolling the primary driving arcs off the front foot.',
    positions: [
      {
        id: 'wk',
        label: 'Wicketkeeper',
        shortLabel: 'WK',
        x: 300,
        y: 205,
        zone: 'Close-in',
        side: 'Behind / Straight',
        description: 'Stands behind the batter’s stumps to collect deliveries, take edges, and effect stumpings and run-outs.',
        tacticalUse: 'Stands back to pace bowlers and up to the stumps for spinners or medium pacers.',
      },
      {
        id: 'p1',
        label: 'First Slip',
        shortLabel: '1S',
        x: 268,
        y: 214,
        zone: 'Close-in',
        side: 'Off side',
        description: 'Anchored immediately outside the wicketkeeper on the off side to catch thick or fine edges off defensive strokes.',
        tacticalUse: 'The cornerstone of red-ball cricket whenever the ball swings or seams away.',
      },
      {
        id: 'p2',
        label: 'Second Slip',
        shortLabel: '2S',
        x: 242,
        y: 224,
        zone: 'Close-in',
        side: 'Off side',
        description: 'Forms a continuous catching arc beside first slip, covering edges angled wider from the bat face.',
        tacticalUse: 'Essential early in an innings when bounce and carry are fresh.',
      },
      {
        id: 'p3',
        label: 'Gully',
        shortLabel: 'GL',
        x: 210,
        y: 244,
        zone: 'Close-in',
        side: 'Off side',
        description: 'Positioned slightly squarer than the slips to snare sliced drives, upper cuts, and hard-handed pushes.',
        tacticalUse: 'Particularly productive on bouncy pitches in Australia, South Africa, and England.',
      },
      {
        id: 'p4',
        label: 'Backward Point',
        shortLabel: 'BP',
        x: 162,
        y: 274,
        zone: 'Inner Ring',
        side: 'Off side',
        description: 'Patrols the cutting lane just behind square on the off side, saving sharp boundaries and targeting run-outs.',
        tacticalUse: 'Often assigned to the side’s quickest horizontal diver.',
      },
      {
        id: 'p5',
        label: 'Cover',
        shortLabel: 'CV',
        x: 158,
        y: 342,
        zone: 'Inner Ring',
        side: 'Off side',
        description: 'Guards the classic extra-cover driving corridor where front-foot batters push through the line.',
        tacticalUse: 'Saves singles and tempts batters into lofting over the ring.',
      },
      {
        id: 'p6',
        label: 'Mid-off',
        shortLabel: 'MO',
        x: 242,
        y: 416,
        zone: 'Inner Ring',
        side: 'Off side',
        description: 'Set straight down the ground to the bowler’s right to cut off straight drives and relay tactical feedback.',
        tacticalUse: 'Common position for the captain during pace bowling spells.',
      },
      {
        id: 'p7',
        label: 'Mid-on',
        shortLabel: 'MN',
        x: 358,
        y: 416,
        zone: 'Inner Ring',
        side: 'Leg side',
        description: 'Mirrors mid-off on the leg side, cutting off clips played straight off the pads.',
        tacticalUse: 'Works in tandem with mid-off to prevent easy rotation along the ground.',
      },
      {
        id: 'p8',
        label: 'Midwicket',
        shortLabel: 'MW',
        x: 425,
        y: 328,
        zone: 'Inner Ring',
        side: 'Leg side',
        description: 'Sits between mid-on and square leg to intercept pulled and worked strokes into the on side.',
        tacticalUse: 'Pressures batters who favor whipping fuller deliveries across the line.',
      },
      {
        id: 'p9',
        label: 'Fine Leg',
        shortLabel: 'FL',
        x: 388,
        y: 118,
        zone: 'Boundary',
        side: 'Leg side',
        description: 'Positioned deep behind the batter’s legs to sweep up glanced deliveries and errant short balls down leg.',
        tacticalUse: 'Acts as boundary insurance for express pacers targeting the ribcage.',
      },
    ],
  },
  {
    id: 'powerplay',
    name: 'Powerplay Ring',
    formatTag: 'ODI & T20 · Overs 1–6',
    summary:
      'With only two fielders permitted outside the 30-yard circle, captains crowd catching lanes and straight rings to stop quick boundaries.',
    positions: [
      {
        id: 'wk',
        label: 'Wicketkeeper',
        shortLabel: 'WK',
        x: 300,
        y: 205,
        zone: 'Close-in',
        side: 'Behind / Straight',
        description: 'Covers the stumps for edges and sharp deflections during the opening burst of white-ball swing.',
        tacticalUse: 'Sets the energy and vocal pace for the inner ring.',
      },
      {
        id: 'p1',
        label: 'First Slip',
        shortLabel: '1S',
        x: 266,
        y: 215,
        zone: 'Close-in',
        side: 'Off side',
        description: 'Stays in place during the early overs to capitalize on hard white-ball swing.',
        tacticalUse: 'Typically moves into the ring after the ball stops moving sideways.',
      },
      {
        id: 'p2',
        label: 'Point',
        shortLabel: 'PT',
        x: 164,
        y: 292,
        zone: 'Inner Ring',
        side: 'Off side',
        description: 'Sits squarely on the off side to choke horizontal cuts and slash boundaries.',
        tacticalUse: 'Critical ring fielder during hard new-ball hitting.',
      },
      {
        id: 'p3',
        label: 'Extra Cover',
        shortLabel: 'EC',
        x: 184,
        y: 368,
        zone: 'Inner Ring',
        side: 'Off side',
        description: 'Covers the gap between cover and mid-off where batters seek piercing four-ball gaps.',
        tacticalUse: 'Encourages risk if a bowler drags length slightly wider.',
      },
      {
        id: 'p4',
        label: 'Mid-off',
        shortLabel: 'MO',
        x: 244,
        y: 412,
        zone: 'Inner Ring',
        side: 'Off side',
        description: 'Remains inside the circle, tempting batters to clear the straight infield.',
        tacticalUse: 'Protects the straight V while giving the bowler a catching chance off a mistimed loft.',
      },
      {
        id: 'p5',
        label: 'Mid-on',
        shortLabel: 'MN',
        x: 356,
        y: 412,
        zone: 'Inner Ring',
        side: 'Leg side',
        description: 'Prevents effortless flicks past the bowler for four.',
        tacticalUse: 'Locks down the straight line during tight powerplay overs.',
      },
      {
        id: 'p6',
        label: 'Midwicket',
        shortLabel: 'MW',
        x: 418,
        y: 332,
        zone: 'Inner Ring',
        side: 'Leg side',
        description: 'Stationed inside the 30-yard circle to halt on-side pulls and glances.',
        tacticalUse: 'Controls strike rotation through the heart of the leg side.',
      },
      {
        id: 'p7',
        label: 'Short Fine Leg',
        shortLabel: 'SF',
        x: 362,
        y: 222,
        zone: 'Inner Ring',
        side: 'Leg side',
        description: 'Tight behind square on the leg side to intercept paddles, scoops, and glances.',
        tacticalUse: 'Deters risky lap shots over the keeper.',
      },
      {
        id: 'p8',
        label: 'Third Man',
        shortLabel: 'TM',
        x: 170,
        y: 120,
        zone: 'Boundary',
        side: 'Off side',
        description: 'One of two permitted boundary fielders, preventing late cuts and thick edges from racing to the rope.',
        tacticalUse: 'Reduces boundary damage against batters with quick hands.',
      },
      {
        id: 'p9',
        label: 'Deep Square Leg',
        shortLabel: 'DS',
        x: 504,
        y: 280,
        zone: 'Boundary',
        side: 'Leg side',
        description: 'Second boundary sweeper patrolling the hook and pull zone.',
        tacticalUse: 'Pairs with short-pitched bowling into the batter’s body.',
      },
    ],
  },
  {
    id: 'spin',
    name: 'Spin Trap',
    formatTag: 'Test Day 4–5 · Turning Track',
    summary:
      'When a pitch dries and breaks open, spinners ring the bat with close catchers awaiting inside edges, glove pops, and pad deflections.',
    positions: [
      {
        id: 'wk',
        label: 'Wicketkeeper',
        shortLabel: 'WK',
        x: 300,
        y: 238,
        zone: 'Close-in',
        side: 'Behind / Straight',
        description: 'Stands right up to the stumps to threaten stumpings whenever a batter leaves the crease.',
        tacticalUse: 'Must possess lightning reflexes for deflected edges onto pads.',
      },
      {
        id: 'p1',
        label: 'First Slip',
        shortLabel: '1S',
        x: 272,
        y: 238,
        zone: 'Close-in',
        side: 'Off side',
        description: 'Stationed tighter than against pace, watching for sharp turn taking the outside edge.',
        tacticalUse: 'Vital for off-spinners beating the left-hander or leg-spinners turning away.',
      },
      {
        id: 'p2',
        label: 'Silly Point',
        shortLabel: 'SP',
        x: 266,
        y: 272,
        zone: 'Close-in',
        side: 'Off side',
        description: 'Crouches inches from the bat on the off side to smother defensive blocks that pop off bat-pad.',
        tacticalUse: 'Creates intense psychological pressure on a spinning day-five surface.',
      },
      {
        id: 'p3',
        label: 'Short Leg',
        shortLabel: 'SL',
        x: 336,
        y: 272,
        zone: 'Close-in',
        side: 'Leg side',
        description: 'Mirrors silly point on the leg side, poised to snatch bat-pad catches deflected by turning deliveries.',
        tacticalUse: 'Key dismissal zone for off-spinners bowling into the rough.',
      },
      {
        id: 'p4',
        label: 'Leg Slip',
        shortLabel: 'LS',
        x: 330,
        y: 238,
        zone: 'Close-in',
        side: 'Leg side',
        description: 'Watches for fine glances or turning balls spinning past the inside edge behind the stumps.',
        tacticalUse: 'Adds a second close threat down the leg side against sweeping batters.',
      },
      {
        id: 'p5',
        label: 'Cover',
        shortLabel: 'CV',
        x: 162,
        y: 330,
        zone: 'Inner Ring',
        side: 'Off side',
        description: 'Saves the lofted drive and forces the batter to play against sharp turn.',
        tacticalUse: 'Gives protection outside off without retreating to the boundary.',
      },
      {
        id: 'p6',
        label: 'Mid-off',
        shortLabel: 'MO',
        x: 242,
        y: 416,
        zone: 'Inner Ring',
        side: 'Off side',
        description: 'Encourages the batter to dance down the track and risk being stumped or caught.',
        tacticalUse: 'Holds the straight gate while keeping singles honest.',
      },
      {
        id: 'p7',
        label: 'Mid-on',
        shortLabel: 'MN',
        x: 358,
        y: 416,
        zone: 'Inner Ring',
        side: 'Leg side',
        description: 'Maintains a catching ring straight down the pitch on the on side.',
        tacticalUse: 'Ready to surge forward for mishit lofted drives.',
      },
      {
        id: 'p8',
        label: 'Deep Midwicket',
        shortLabel: 'DM',
        x: 494,
        y: 354,
        zone: 'Boundary',
        side: 'Leg side',
        description: 'Protects against the slog sweep when batters attempt to break free of close fielders.',
        tacticalUse: 'Forces batters to take risk toward the longest pocket of the ground.',
      },
      {
        id: 'p9',
        label: 'Long-on',
        shortLabel: 'LN',
        x: 396,
        y: 498,
        zone: 'Boundary',
        side: 'Leg side',
        description: 'Positioned directly along the rope for mistimed straight aerial hits.',
        tacticalUse: 'Completes the snare when a spinner flighted a ball inviting a big strike.',
      },
    ],
  },
  {
    id: 'death',
    name: 'Death Overs',
    formatTag: 'T20 & ODI · Final Overs',
    summary:
      'In the decisive closing overs, five fielders drop back to the boundary rope to turn sixes into singles and eliminate high-value arcs.',
    positions: [
      {
        id: 'wk',
        label: 'Wicketkeeper',
        shortLabel: 'WK',
        x: 300,
        y: 205,
        zone: 'Close-in',
        side: 'Behind / Straight',
        description: 'Ready for wide yorkers, slow off-cutters, and rapid run-out throws at the striker’s end.',
        tacticalUse: 'Crucial relay point when batters attempt risky two-run sprints.',
      },
      {
        id: 'p1',
        label: 'Third Man',
        shortLabel: 'TM',
        x: 170,
        y: 120,
        zone: 'Boundary',
        side: 'Off side',
        description: 'Covers reverse sweeps, open-faced guides, and bottom-edged yorkers behind square.',
        tacticalUse: 'Essential when bowlers mix in wide slower balls outside off.',
      },
      {
        id: 'p2',
        label: 'Deep Point',
        shortLabel: 'DP',
        x: 92,
        y: 290,
        zone: 'Boundary',
        side: 'Off side',
        description: 'Protects the square-cut rope against batters freeing their arms toward the shorter side.',
        tacticalUse: 'Works alongside wide-line pace plans.',
      },
      {
        id: 'p3',
        label: 'Long-off',
        shortLabel: 'LO',
        x: 206,
        y: 498,
        zone: 'Boundary',
        side: 'Off side',
        description: 'Stationed on the straight rope for full-blooded lofted strikes into the V.',
        tacticalUse: 'Takes crucial leaping catches near the boundary cushions.',
      },
      {
        id: 'p4',
        label: 'Long-on',
        shortLabel: 'LN',
        x: 394,
        y: 498,
        zone: 'Boundary',
        side: 'Leg side',
        description: 'Guards the most productive six-hitting arc in death-overs cricket.',
        tacticalUse: 'Non-negotiable anchor for both yorker and slower-ball bowling.',
      },
      {
        id: 'p5',
        label: 'Deep Midwicket',
        shortLabel: 'DM',
        x: 496,
        y: 356,
        zone: 'Boundary',
        side: 'Leg side',
        description: 'Sweeps the cow-corner boundary where power-hitters launch cross-batted pulls.',
        tacticalUse: 'Saves both fours and flat sixes into the stands.',
      },
      {
        id: 'p6',
        label: 'Short Fine Leg',
        shortLabel: 'SF',
        x: 360,
        y: 224,
        zone: 'Inner Ring',
        side: 'Leg side',
        description: 'Stays up inside the ring when the bowling side protects straight and square ropes.',
        tacticalUse: 'Forces batters to scoop cleanly over the circle if aiming fine.',
      },
      {
        id: 'p7',
        label: 'Cover',
        shortLabel: 'CV',
        x: 170,
        y: 342,
        zone: 'Inner Ring',
        side: 'Off side',
        description: 'Cuts off the quick single on mistimed wide drives.',
        tacticalUse: 'Dashes in to pressure batters trying to turn one into two.',
      },
      {
        id: 'p8',
        label: 'Mid-off',
        shortLabel: 'MO',
        x: 248,
        y: 392,
        zone: 'Inner Ring',
        side: 'Off side',
        description: 'Patrols the inner straight circle alongside the bowler.',
        tacticalUse: 'Stops drilled straight singles off bunted yorkers.',
      },
      {
        id: 'p9',
        label: 'Square Leg',
        shortLabel: 'SLG',
        x: 422,
        y: 274,
        zone: 'Inner Ring',
        side: 'Leg side',
        description: 'Closes down hard pushes behind the front pad.',
        tacticalUse: 'Applies pressure on run-out opportunities from the leg side.',
      },
    ],
  },
];

export interface HistoricalEra {
  id: string;
  range: string;
  title: string;
  headline: string;
  narrative: string;
  turningPoint: string;
  landmarkEvent: string;
}

export const HISTORICAL_ERAS: HistoricalEra[] = [
  {
    id: 'origins',
    range: '1744–1876',
    title: 'Origins & the First Laws',
    headline: 'From village greens to a codified global pastime.',
    narrative:
      'Though early ball-and-stick ancestors were played across southern England by the 16th century, the first surviving written Laws of Cricket appeared in 1744. Over the next century the game evolved from underarm rolling to round-arm and finally legal overarm bowling in 1864.',
    turningPoint: 'Legalization of overarm bowling (1864)',
    landmarkEvent: 'Marylebone Cricket Club (MCC) founded at Lord’s, 1787',
  },
  {
    id: 'golden-age',
    range: '1877–1914',
    title: 'The Golden Age',
    headline: 'Test cricket is born across the oceans.',
    narrative:
      'In March 1877, Australia defeated England by 45 runs in Melbourne in what is recognized as the first Test match. Five years later, Australia’s victory at The Oval prompted a mock obituary giving rise to The Ashes—cricket’s most storied rivalry.',
    turningPoint: 'Birth of The Ashes (1882)',
    landmarkEvent: 'First Test match played in Melbourne, March 1877',
  },
  {
    id: 'uncovered',
    range: '1930–1970',
    title: 'Uncovered Pitches & Classics',
    headline: 'Bradman’s standard, fierce pace, and timeless Tests.',
    narrative:
      'Don Bradman redefined batting probability with a Test average of 99.94, a statistical outlier unmatched in major team sport. With uncovered pitches left exposed to rain and sun, adaptability separated greats like Gary Sobers, Len Hutton, and Richie Benaud.',
    turningPoint: 'First Tied Test at Brisbane (1960)',
    landmarkEvent: 'Don Bradman finishes career with 99.94 average (1948)',
  },
  {
    id: 'limited-overs',
    range: '1971–2002',
    title: 'One-Day Cricket & Floodlights',
    headline: 'White balls, colored kits, and global broadcasts.',
    narrative:
      'A washed-out Ashes Test sparked an impromptu 40-over exhibition in 1971, birthing One Day Internationals. World Series Cricket soon added night matches, drop-in pitches, and field circles, paving the way for the World Cup’s explosive growth across South Asia and beyond.',
    turningPoint: 'First Men’s Cricket World Cup (1975)',
    landmarkEvent: 'India wins the 1983 World Cup at Lord’s, reshaping the game’s economy',
  },
  {
    id: 'modern',
    range: '2003–Present',
    title: 'The Modern Hybrid Era',
    headline: 'Three thriving formats sharing one stage.',
    narrative:
      'Twenty20 revolutionized scoring rates, athletic fielding, and franchise leagues, while Decision Review Systems and pink-ball day-night Tests revitalized the five-day game. Today, women’s international cricket and Test championships draw record stadiums worldwide.',
    turningPoint: 'Decision Review System & pink-ball Tests',
    landmarkEvent: 'World Test Championship final inaugurates a global Test cycle (2021)',
  },
];

export interface VenueRecord {
  id: string;
  name: string;
  city: string;
  country: string;
  established: string;
  capacity: string;
  signatureTrait: string;
  description: string;
}

export const ICONIC_GROUNDS: VenueRecord[] = [
  {
    id: 'lords',
    name: "Lord's Cricket Ground",
    city: 'London',
    country: 'England',
    established: '1814',
    capacity: '31,100',
    signatureTrait: '2.5-metre cross-slope across the square',
    description:
      'Known as the Home of Cricket, Lord’s pairs its Grade II-listed Victorian Pavilion with the Honors Boards reserved for Test centuries and five-wicket hauls.',
  },
  {
    id: 'mcg',
    name: 'Melbourne Cricket Ground',
    city: 'Melbourne',
    country: 'Australia',
    established: '1853',
    capacity: '100,024',
    signatureTrait: 'Enormous square boundaries and Boxing Day atmosphere',
    description:
      'Host of both the inaugural Test match (1877) and first ODI (1971), the MCG remains the sport’s grandest amphitheater with sweeping drop-in pitches.',
  },
  {
    id: 'eden',
    name: 'Eden Gardens',
    city: 'Kolkata',
    country: 'India',
    established: '1864',
    capacity: '68,000',
    signatureTrait: 'Electric acoustics and late-afternoon reverse swing',
    description:
      'India’s oldest cricket ground and witness to some of Test cricket’s most extraordinary turnarounds, including the 2001 victory over Australia after following on.',
  },
  {
    id: 'newlands',
    name: 'Newlands Cricket Ground',
    city: 'Cape Town',
    country: 'South Africa',
    established: '1888',
    capacity: '25,000',
    signatureTrait: 'Table Mountain backdrop and brisk Cape Doctor breeze',
    description:
      'Widely admired as one of the world’s most scenic sporting settings, offering crisp seam movement in the morning and lively bounce under southern skies.',
  },
];

export interface RecordRow {
  id: string;
  format: 'Test' | 'ODI' | 'T20I';
  category: 'Batting' | 'Bowling';
  achievement: string;
  player: string;
  country: string;
  statLabel: string;
  numericValue: number;
  displayValue: string;
  year: string;
}

export const ALL_TIME_RECORDS: RecordRow[] = [
  {
    id: 't-bat-1',
    format: 'Test',
    category: 'Batting',
    achievement: 'Most career runs',
    player: 'Sachin Tendulkar',
    country: 'India',
    statLabel: 'Runs',
    numericValue: 15921,
    displayValue: '15,921',
    year: '1989–2013',
  },
  {
    id: 't-bat-2',
    format: 'Test',
    category: 'Batting',
    achievement: 'Highest batting average (min. 20 inn.)',
    player: 'Don Bradman',
    country: 'Australia',
    statLabel: 'Average',
    numericValue: 99.94,
    displayValue: '99.94',
    year: '1928–1948',
  },
  {
    id: 't-bat-3',
    format: 'Test',
    category: 'Batting',
    achievement: 'Highest individual innings score',
    player: 'Brian Lara',
    country: 'West Indies',
    statLabel: 'Runs',
    numericValue: 400,
    displayValue: '400*',
    year: '2004',
  },
  {
    id: 't-bat-4',
    format: 'Test',
    category: 'Batting',
    achievement: 'Most Test centuries',
    player: 'Sachin Tendulkar',
    country: 'India',
    statLabel: '100s',
    numericValue: 51,
    displayValue: '51',
    year: '1989–2013',
  },
  {
    id: 't-bowl-1',
    format: 'Test',
    category: 'Bowling',
    achievement: 'Most career wickets',
    player: 'Muttiah Muralitharan',
    country: 'Sri Lanka',
    statLabel: 'Wickets',
    numericValue: 800,
    displayValue: '800',
    year: '1992–2010',
  },
  {
    id: 't-bowl-2',
    format: 'Test',
    category: 'Bowling',
    achievement: 'Most wickets by a pace bowler',
    player: 'James Anderson',
    country: 'England',
    statLabel: 'Wickets',
    numericValue: 704,
    displayValue: '704',
    year: '2003–2024',
  },
  {
    id: 't-bowl-3',
    format: 'Test',
    category: 'Bowling',
    achievement: 'Best bowling figures in a match',
    player: 'Jim Laker',
    country: 'England',
    statLabel: 'Figures',
    numericValue: 19,
    displayValue: '19/90',
    year: '1956',
  },
  {
    id: 't-bowl-4',
    format: 'Test',
    category: 'Bowling',
    achievement: 'Second most career wickets',
    player: 'Shane Warne',
    country: 'Australia',
    statLabel: 'Wickets',
    numericValue: 708,
    displayValue: '708',
    year: '1992–2007',
  },
  {
    id: 'o-bat-1',
    format: 'ODI',
    category: 'Batting',
    achievement: 'Most career runs',
    player: 'Sachin Tendulkar',
    country: 'India',
    statLabel: 'Runs',
    numericValue: 18426,
    displayValue: '18,426',
    year: '1989–2012',
  },
  {
    id: 'o-bat-2',
    format: 'ODI',
    category: 'Batting',
    achievement: 'Most ODI centuries',
    player: 'Virat Kohli',
    country: 'India',
    statLabel: '100s',
    numericValue: 50,
    displayValue: '50',
    year: '2008–Present',
  },
  {
    id: 'o-bat-3',
    format: 'ODI',
    category: 'Batting',
    achievement: 'Highest individual score',
    player: 'Rohit Sharma',
    country: 'India',
    statLabel: 'Runs',
    numericValue: 264,
    displayValue: '264',
    year: '2014',
  },
  {
    id: 'o-bowl-1',
    format: 'ODI',
    category: 'Bowling',
    achievement: 'Most career wickets',
    player: 'Muttiah Muralitharan',
    country: 'Sri Lanka',
    statLabel: 'Wickets',
    numericValue: 534,
    displayValue: '534',
    year: '1993–2011',
  },
  {
    id: 'o-bowl-2',
    format: 'ODI',
    category: 'Bowling',
    achievement: 'Best bowling figures in an innings',
    player: 'Chaminda Vaas',
    country: 'Sri Lanka',
    statLabel: 'Figures',
    numericValue: 8,
    displayValue: '8/19',
    year: '2001',
  },
  {
    id: 'o-bowl-3',
    format: 'ODI',
    category: 'Bowling',
    achievement: 'Fastest to 100 wickets (pace)',
    player: 'Mitchell Starc',
    country: 'Australia',
    statLabel: 'Matches',
    numericValue: 52,
    displayValue: '52 mat.',
    year: '2016',
  },
  {
    id: 't20-bat-1',
    format: 'T20I',
    category: 'Batting',
    achievement: 'Most career runs (retired)',
    player: 'Rohit Sharma',
    country: 'India',
    statLabel: 'Runs',
    numericValue: 4231,
    displayValue: '4,231',
    year: '2007–2024',
  },
  {
    id: 't20-bat-2',
    format: 'T20I',
    category: 'Batting',
    achievement: 'Most career centuries',
    player: 'Glenn Maxwell & Rohit Sharma',
    country: 'AUS / IND',
    statLabel: '100s',
    numericValue: 5,
    displayValue: '5',
    year: '2012–2024',
  },
  {
    id: 't20-bowl-1',
    format: 'T20I',
    category: 'Bowling',
    achievement: 'Most career wickets',
    player: 'Tim Southee',
    country: 'New Zealand',
    statLabel: 'Wickets',
    numericValue: 164,
    displayValue: '164',
    year: '2008–2024',
  },
  {
    id: 't20-bowl-2',
    format: 'T20I',
    category: 'Bowling',
    achievement: 'Best bowling figures in an innings',
    player: 'Syazrul Idrus',
    country: 'Malaysia',
    statLabel: 'Figures',
    numericValue: 7,
    displayValue: '7/8',
    year: '2023',
  },
];

export interface GlossaryTerm {
  term: string;
  category: 'Batting' | 'Bowling' | 'Dismissal' | 'Tactics';
  definition: string;
}

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    term: 'Bouncer',
    category: 'Bowling',
    definition: 'A fast, short-pitched delivery designed to rear up toward the batter’s chest or head, forcing awkward defensive shots or risky hooks.',
  },
  {
    term: 'Doosra',
    category: 'Bowling',
    definition: 'Literally “the other one” in Urdu — an off-spinner’s surprise delivery that turns in the opposite direction to their stock off-break.',
  },
  {
    term: 'Duck',
    category: 'Batting',
    definition: 'A score of zero. A “golden duck” occurs when a batter is dismissed on the very first ball they face.',
  },
  {
    term: 'Follow-on',
    category: 'Tactics',
    definition: 'In Test cricket, if the team batting first leads by 200 or more runs after the first innings, they may compel their opponents to bat again immediately.',
  },
  {
    term: 'Googly',
    category: 'Bowling',
    definition: 'A wrist-spinner’s deceptive delivery disguised as a normal leg-break that instead spins back into a right-handed batter.',
  },
  {
    term: 'LBW (Leg Before Wicket)',
    category: 'Dismissal',
    definition: 'A batter is out if the ball hits their body (usually the pad) instead of the bat when it would otherwise have gone on to strike the stumps.',
  },
  {
    term: 'Nightwatchman',
    category: 'Tactics',
    definition: 'A lower-order batter sent in shortly before the close of play in a Test match to protect a specialist batter until the next morning.',
  },
  {
    term: 'Reverse Swing',
    category: 'Bowling',
    definition: 'Late lateral movement achieved with an older, scuffed ball where one side is kept shiny and smooth, causing the ball to swing opposite to conventional movement.',
  },
  {
    term: 'Silly Point',
    category: 'Tactics',
    definition: 'An audaciously close off-side fielding position right beside the batter’s crease, reserved mainly for turning tracks against spin bowling.',
  },
  {
    term: 'Yorker',
    category: 'Bowling',
    definition: 'A full delivery pitched precisely at or around the popping crease near the batter’s toes, extremely difficult to dig out or elevate for boundaries.',
  },
];

export const DISMISSAL_MODES = [
  { name: 'Caught', detail: 'A fielder or wicketkeeper cleanly catches the ball off the bat before it touches the ground.' },
  { name: 'Bowled', detail: 'The bowled delivery strikes the stumps and dislodges at least one bail.' },
  { name: 'LBW', detail: 'The ball strikes the batter’s pad in front of the stumps when judged likely to hit.' },
  { name: 'Run out', detail: 'A fielder breaks the wickets while a batter is out of their crease attempting a run.' },
  { name: 'Stumped', detail: 'The wicketkeeper breaks the stumps while the batter steps forward out of their ground without attempting a run.' },
  { name: 'Hit wicket', detail: 'The batter accidentally knocks a bail off their own stumps while playing a shot or setting off for a run.' },
];
