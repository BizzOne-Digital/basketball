export type StandingRow = { team: string; wins: number; losses: number; highlight?: boolean };

export type StandingsDivision = {
  id: string;
  title: string;
  asOf: string;
  rows: StandingRow[];
  note?: string;
  image?: { path: string; alt: string; width?: number; height?: number };
};

export const SELECT_STANDINGS_CONTENT = {
  title: "P-O Select Basketball League Standings",
  intro:
    "Weekly standings for the P-O Select Elementary Winter League. Standings are updated after each weekend of play.",
  updated: "December 6, 2026",
  divisions: [
    {
      id: "6th-grade",
      title: "5th / 6th Grade Division",
      asOf: "Week 2 — December 5, 2026",
      rows: [
        { team: "P-O 6th Grade", wins: 4, losses: 0, highlight: true },
        { team: "Bellwood 6th Grade Blue", wins: 4, losses: 0 },
        { team: "Tyrone", wins: 3, losses: 1 },
        { team: "P-O 5th Grade", wins: 2, losses: 2, highlight: true },
        { team: "Punxsutawney", wins: 1, losses: 3 },
        { team: "West Branch 6th Grade", wins: 1, losses: 3 },
        { team: "Mo Valley", wins: 1, losses: 3 },
        { team: "Clearfield", wins: 0, losses: 4 },
      ],
      image: {
        path: "/images/standings/week-2-5th-6th-grade-2026-12-05.jpg",
        alt: "P-O Select Basketball League Week 2 standings, 5th/6th grade division, December 5, 2026",
        width: 1000,
        height: 1250,
      },
    },
    {
      id: "4th-grade",
      title: "4th Grade Select League",
      asOf: "Week 2 — December 6, 2026",
      rows: [
        { team: "Mifflin County 4th Grade Purple", wins: 4, losses: 0 },
        { team: "P-O 4th Grade", wins: 4, losses: 0, highlight: true },
        { team: "Punxsutawney", wins: 4, losses: 0 },
        { team: "Mifflin County Huskies", wins: 3, losses: 1 },
        { team: "Bellwood", wins: 2, losses: 2 },
        { team: "Clearfield Country Butcher", wins: 1, losses: 3 },
        { team: "Mo Valley Black", wins: 1, losses: 3 },
        { team: "Mo Valley Yellow", wins: 1, losses: 3 },
        { team: "P-O 3rd Grade", wins: 0, losses: 4, highlight: true },
        { team: "West Branch", wins: 0, losses: 4 },
      ],
      note: "Week 2 scores and game posters are in The Select League Press recap on the News page.",
      image: {
        path: "/images/standings/week-2-4th-grade-2026-12-06.jpg",
        alt: "P-O Select Basketball League Week 2 standings, 4th grade select league, December 6, 2026",
        width: 1000,
        height: 1250,
      },
    },
  ] as StandingsDivision[],
};
