import dynamic from "next/dynamic";

import type { IconComponent } from "./registry";

// Each drawing is tens of KB of path data: split per icon so a page ships only the ones it shows.
export const CUSTOM_ICONS = {
  bicycle: dynamic(() => import("./bicycle").then((m) => m.IconBicycle)),
  bullseye: dynamic(() => import("./bullseye").then((m) => m.IconBullseye)),
  calendar: dynamic(() => import("./calendar").then((m) => m.IconCalendar)),
  cleats: dynamic(() => import("./cleats").then((m) => m.IconCleats)),
  "dumb-bells": dynamic(() =>
    import("./dumbells").then((m) => m.IconDumbBells),
  ),
  "dumb-bells2": dynamic(() =>
    import("./dumbells2").then((m) => m.IconDumbBells2),
  ),
  "first-aid": dynamic(() => import("./first-aid").then((m) => m.IconFirstAid)),
  "headlth-watch": dynamic(() =>
    import("./health-watch").then((m) => m.IconHealthWatch),
  ),
  health: dynamic(() => import("./health").then((m) => m.IconHealth)),
  "heavy-bag": dynamic(() => import("./heavy-bag").then((m) => m.IconHeavyBag)),
  homework: dynamic(() => import("./homework").then((m) => m.IconHomework)),
  "location-marker": dynamic(() =>
    import("./location-marker").then((m) => m.IconLocationMarker),
  ),
  lockers: dynamic(() => import("./lockers").then((m) => m.IconLockers)),
  lockers2: dynamic(() => import("./lockers2").then((m) => m.IconLockers2)),
  medal: dynamic(() => import("./medal").then((m) => m.IconMedal)),
  medal2: dynamic(() => import("./medal2").then((m) => m.IconMedal2)),
  "mountain-peak": dynamic(() =>
    import("./mountain-peak").then((m) => m.IconMountainPeak),
  ),
  phone: dynamic(() => import("./phone").then((m) => m.IconPhone)),
  "podium-awards": dynamic(() =>
    import("./podium-awards").then((m) => m.IconPodiumAwards),
  ),
  "pool-ladder": dynamic(() =>
    import("./pool-ladder").then((m) => m.IconPoolLadder),
  ),
  "racing-flags": dynamic(() =>
    import("./racing-flags").then((m) => m.IconRacingFlags),
  ),
  rook: dynamic(() => import("./rook").then((m) => m.IconRook)),
  scale: dynamic(() => import("./scale").then((m) => m.IconScale)),
  "soccer-ball": dynamic(() =>
    import("./soccer-ball").then((m) => m.IconSoccerBall),
  ),
  "soccer-ball2": dynamic(() =>
    import("./soccer-ball2").then((m) => m.IconSoccerBall2),
  ),
  "soccer-desk": dynamic(() =>
    import("./soccer-desk").then((m) => m.IconSoccerDesk),
  ),
  "soccer-field": dynamic(() =>
    import("./soccer-field").then((m) => m.IconSoccerField),
  ),
  "soccer-field2": dynamic(() =>
    import("./soccer-field2").then((m) => m.IconSoccerField2),
  ),
  "speed-bag": dynamic(() => import("./speed-bag").then((m) => m.IconSpeedBag)),
  "speed-bike": dynamic(() =>
    import("./speed-bike").then((m) => m.IconSpeedBike),
  ),
  "stop-watch": dynamic(() =>
    import("./stop-watch").then((m) => m.IconStopWatch),
  ),
  "stop-watch2": dynamic(() =>
    import("./stop-watch2").then((m) => m.IconStopWatch2),
  ),
  sunset: dynamic(() => import("./sunset").then((m) => m.IconSunset)),
  supplements: dynamic(() =>
    import("./supplements").then((m) => m.IconSupplements),
  ),
  target: dynamic(() => import("./target").then((m) => m.IconTarget)),
  television: dynamic(() =>
    import("./television").then((m) => m.IconTelevision),
  ),
  tickets: dynamic(() => import("./tickets").then((m) => m.IconTickets)),
  torch: dynamic(() => import("./torch").then((m) => m.IconTorch)),
  treadmill: dynamic(() => import("./treadmill").then((m) => m.IconTreadmill)),
  trophy: dynamic(() => import("./trophy").then((m) => m.IconTrophy)),
  trophy2: dynamic(() => import("./trophy2").then((m) => m.IconTrophy2)),
  "volley-net": dynamic(() =>
    import("./volley-net").then((m) => m.IconVolleyNet),
  ),
  "volley-net2": dynamic(() =>
    import("./volley-net2").then((m) => m.IconVolleyNet2),
  ),
  "watch-film": dynamic(() =>
    import("./watch-film").then((m) => m.IconWatchFilm),
  ),
  "water-bottle": dynamic(() =>
    import("./water-bottle").then((m) => m.IconWaterBottle),
  ),
  weights: dynamic(() => import("./weights").then((m) => m.IconWeights)),
  whistle: dynamic(() => import("./whistle").then((m) => m.IconWhistle)),
} as const satisfies Record<string, IconComponent>;
