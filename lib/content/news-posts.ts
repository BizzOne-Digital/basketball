import type { BlogPostDocument } from "@/types";

/**
 * Code-managed news posts. They are merged with posts saved in the admin
 * (database). If the admin has a post with the same slug, the admin version wins.
 * Photos live in `public/images/news/`.
 */
export const STATIC_NEWS_POSTS: BlogPostDocument[] = [
  {
    slug: "meet-the-mounties-night-at-p-o",
    title: "Meet the Mounties Night at P-O!",
    excerpt:
      "Our winter teams came together under the MOUNTIE PRIDE banner to kick off the winter season at Philipsburg-Osceola High School.",
    content: `<p>It was great to see our winter teams together under the MOUNTIE PRIDE banner last night at Philipsburg-Osceola High School. From basketball and cheerleading to wrestling and Unified Bocce, we loved seeing our student-athletes cheer each other on as we kicked off the winter season.</p>
<p>I’m proud of the work our junior high, JV, and varsity boys basketball players have put in to get ready for this season. Thank you to our families and everyone in Mountie Nation who came out to support them and all of our winter athletes. We look forward to seeing you back in the stands this winter!</p>
<p><strong>One Team. One Goal. One Purpose.</strong></p>
<p>Go Mounties!</p>
<p>Coach Anderson</p>
<p>#MountiePride #MountieNation #POBasketball</p>`,
    coverImage: {
      path: "/images/news/meet-the-mounties-night-group.jpg",
      alt: "P-O winter athletes and cheerleaders together under the MOUNTIE PRIDE banner at Meet the Mounties Night",
      width: 1600,
      height: 900,
    },
    gallery: [
      {
        path: "/images/news/meet-the-mounties-night-varsity.jpg",
        alt: "The P-O Mountie varsity boys basketball team and coaching staff at Meet the Mounties Night",
        width: 1600,
        height: 900,
        caption: "Varsity boys basketball",
      },
      {
        path: "/images/news/meet-the-mounties-night-junior-high.jpg",
        alt: "The P-O Mountie junior high boys basketball team and coaches at Meet the Mounties Night",
        width: 1600,
        height: 900,
        caption: "Junior high boys basketball",
      },
    ],
    authorName: "Tj Anderson",
    publishedAt: new Date("2026-12-04T12:00:00-05:00"),
    tags: ["announcement", "community", "winter-season"],
    status: "published",
  },
  {
    slug: "select-league-press-week-2-recap",
    title: "The Select League Press: Week 2 Recap",
    excerpt:
      "Week 2 of the P-O Select Elementary Winter League at P-O Middle School, with final scores, player highlights and game posters.",
    content: `<p>What a Sunday of basketball at P-O Middle School! On December 6, our 3rd/4th Grade Select League teams took the court for Week 2, including an all-Mounties matchup and a second-half comeback by Clearfield Country Butcher.</p>
<h2>Week 2 Final Scores</h2>
<ul>
<li>Mifflin County 4th Grade Purple 29, Mo Valley Yellow 1</li>
<li>Mifflin County Huskies 24, Mo Valley Yellow 6</li>
<li>Mifflin County 4th Grade Purple 25, Mifflin County Huskies 12</li>
<li>Clearfield Country Butcher 18, P-O 3rd Grade 11</li>
<li>P-O 4th Grade 58, P-O 3rd Grade 11</li>
<li>P-O 4th Grade 33, Clearfield Country Butcher 6</li>
<li>Punxsutawney 25, Mo Valley Black 10</li>
<li>Punxsutawney 53, West Branch 1</li>
<li>Bellwood 21, Mo Valley Black 14</li>
<li>Bellwood 35, West Branch 4</li>
</ul>
<h2>Around the League</h2>
<p>J. Crist scored 26 points in the all-Mounties game, and G. Willis led P-O's fourth graders with 13 against Clearfield. Clearfield rallied from a 6-4 halftime deficit to beat P-O's third graders, outscoring the Mounties 14-5 after the break.</p>
<p>Mifflin County Purple won both of its games, with Stetson Bordell scoring nine against Mo Valley Yellow and Karis Jordan scoring 13 against the Huskies. The Huskies earned a win of their own behind eight points apiece from Miles Harbor and Henry Kauffman.</p>
<p>Punxsutawney and Bellwood also picked up two wins each. Bennett Roberts scored 14 against Mo Valley Black, Hold Hanley scored 18 against West Branch, and Landon Hettinger put up 18 for Bellwood against West Branch. Jaxon Jordan scored 10 for Mo Valley Black against Bellwood.</p>
<p>Thank you to the players, coaches, officials, volunteers, and families who made Week 2 possible. See the game posters below for more from each game. See you back on the court for Week 3! Current records are on the <a href="/standings">Select League Standings</a> page.</p>
<p><strong>One Team. One Goal. One Purpose.</strong></p>
<p>#SelectLeaguePress #POSelectBasketball #WhenLHACMeetsICC</p>`,
    coverImage: {
      path: "/images/news/select-w2-po-4th-po-3rd.jpg",
      alt: "The Select League Press poster: P-O Fourth Grade wins all-Mounties matchup 58-11 over P-O Third Grade",
      width: 900,
      height: 1200,
    },
    gallery: [
      ["mc-purple-mo-valley-yellow", "Mifflin County 4th Grade Purple 29, Mo Valley Yellow 1"],
      ["huskies-mo-valley-yellow", "Mifflin County Huskies 24, Mo Valley Yellow 6"],
      ["mc-purple-huskies", "Mifflin County 4th Grade Purple 25, Mifflin County Huskies 12"],
      ["clearfield-po-3rd", "Clearfield Country Butcher 18, P-O 3rd Grade 11"],
      ["po-4th-clearfield", "P-O 4th Grade 33, Clearfield Country Butcher 6"],
      ["punxsutawney-mo-valley-black", "Punxsutawney 25, Mo Valley Black 10"],
      ["punxsutawney-west-branch", "Punxsutawney 53, West Branch 1"],
      ["bellwood-mo-valley-black", "Bellwood 21, Mo Valley Black 14"],
      ["bellwood-west-branch", "Bellwood 35, West Branch 4"],
    ].map(([file, score]) => ({
      path: `/images/news/select-w2-${file}.jpg`,
      alt: `The Select League Press poster: ${score}`,
      width: 900,
      height: 1200,
      caption: score,
    })),
    authorName: "The Select League Press",
    publishedAt: new Date("2026-12-06T21:14:00-05:00"),
    tags: ["select-league", "recap", "week-2"],
    status: "published",
  },
  ...[
    {
      slug: "varsity-road-win-at-west-branch",
      title: "Road Win at West Branch: Varsity Wins 55-39",
      excerpt:
        "The P-O varsity boys basketball team won on the road at West Branch, 55-39. Four players earned team awards.",
      date: "2026-12-16T21:00:00-05:00",
      image: "varsity-road-win-west-branch",
      height: 1250,
      alt: "P-O Boys Basketball road win graphic: P-O 55, West Branch 39, with the varsity team in the locker room and player awards",
      tags: ["varsity", "recap"],
      content: `<p>The Mounties picked up a road win at West Branch, taking the game 55-39.</p>
<h2>Player Awards</h2>
<ul>
<li><strong>Nick DeSimone</strong> — Went to Work &amp; Leadership</li>
<li><strong>David Kendziora</strong> — Lock Down</li>
<li><strong>Mason Klingler</strong> — Championship</li>
<li><strong>Dylan Novais</strong> — Energy</li>
</ul>
<p><strong>One Team. One Goal. One Purpose.</strong></p>`,
    },
    {
      slug: "junior-high-b-edges-west-branch-18-17",
      title: "Mounties Edge West Branch: Junior High B Wins 18-17",
      excerpt:
        "The P-O Junior High B team held on for an 18-17 win at West Branch. Israel Davis led with 13 points and seven rebounds.",
      date: "2026-12-16T20:00:00-05:00",
      image: "jh-b-west-branch-dec-16",
      height: 1314,
      alt: "The Mountie Musket recap: Mounties edge West Branch 18-17, with Israel Davis as player spotlight",
      tags: ["junior-high", "recap"],
      content: `<p>Israel Davis scored 13 points and grabbed seven rebounds as Philipsburg-Osceola edged West Branch 18-17.</p>
<p>P-O led 12-9 at halftime and held on for the win. The Mounties recorded nine steals and committed just three turnovers. Santino Reinke hit a three-pointer and Nolan Potter added two points.</p>
<h2>Player Spotlight</h2>
<p><strong>Israel Davis, No. 25</strong> — 13 points, 7 rebounds, 3 steals.</p>
<p><strong>One Team. One Goal. One Purpose.</strong></p>`,
    },
    {
      slug: "junior-high-a-rallies-past-west-branch-43-34",
      title: "Mounties Rally Past West Branch: Junior High A Wins 43-34",
      excerpt:
        "The P-O Junior High A team came back from a nine-point halftime deficit to win 43-34. Rylan Wooster had 17 points and 11 rebounds.",
      date: "2026-12-16T19:00:00-05:00",
      image: "jh-a-west-branch-dec-16",
      height: 1314,
      alt: "The Mountie Musket recap: Mounties rally past West Branch 43-34, with Rylan Wooster as player spotlight",
      tags: ["junior-high", "recap"],
      content: `<p>Rylan Wooster posted 17 points and 11 rebounds as Philipsburg-Osceola rallied from a nine-point halftime deficit to beat West Branch 43-34.</p>
<p>P-O outscored West Branch 16-4 in the third quarter to take a 33-30 lead, then held West Branch to four points in the fourth. Israel Davis scored 12 points and Jace Potter added eight. Both hit two three-pointers.</p>
<h2>Player Spotlight</h2>
<p><strong>Rylan Wooster, No. 24</strong> — 17 points, 11 rebounds, 5 steals, 2 assists.</p>
<p><strong>One Team. One Goal. One Purpose.</strong></p>`,
    },
    {
      slug: "junior-high-b-tops-park-forest-31-21",
      title: "Mounties Top Park Forest: Junior High B Earns 31-21 Home Win",
      excerpt:
        "Israel Davis scored 20 points and grabbed nine rebounds as the P-O Junior High B team beat Park Forest 31-21.",
      date: "2026-12-15T21:00:00-05:00",
      image: "jh-b-park-forest-dec-15",
      height: 1314,
      alt: "The Mountie Musket recap: Mounties top Park Forest 31-21, with Israel Davis as player spotlight",
      tags: ["junior-high", "recap"],
      content: `<p>Israel Davis scored 20 points and grabbed nine rebounds as Philipsburg-Osceola beat Park Forest 31-21 at home.</p>
<p>P-O led 19-11 at halftime and held Park Forest to two points in the fourth quarter. Jace Potter added six points and two steals. The Mounties finished with 25 rebounds and eight steals.</p>
<h2>Player Spotlight</h2>
<p><strong>Israel Davis, No. 25</strong> — 20 points, 9 rebounds, 3 steals.</p>
<p><strong>One Team. One Goal. One Purpose.</strong></p>`,
    },
    {
      slug: "junior-high-b-rallies-past-bald-eagle-area-29-27",
      title: "Mounties Rally to Win: Junior High B Edges Bald Eagle Area 29-27",
      excerpt:
        "The P-O Junior High B team came back in the fourth quarter to win its home opener on Camo Night, 29-27.",
      date: "2026-12-09T21:00:00-05:00",
      image: "jh-b-bald-eagle-dec-9",
      height: 1314,
      alt: "The Mountie Musket recap: Mounties edge Bald Eagle Area 29-27, with Israel Davis as player spotlight",
      extraImage: {
        file: "jh-b-bald-eagle-dec-9-alt",
        height: 1428,
        alt: "The Mountie Musket recap: Mounties rally to win, with Jace Potter as player spotlight",
        caption: "Player spotlight: Jace Potter, No. 23",
      },
      tags: ["junior-high", "recap"],
      content: `<p>Israel Davis scored a team-high 14 points as Philipsburg-Osceola beat Bald Eagle Area 29-27 in its home opener on Camo Night.</p>
<p>The Mounties trailed 20-18 entering the fourth quarter, then outscored Bald Eagle Area 11-7 to earn the win. Davis scored seven of his points in the fourth. Jace Potter, Nolan Potter and Santino Reinke added five points apiece. Davis and Nolan Potter each had four steals.</p>
<h2>Player Spotlight</h2>
<p><strong>Israel Davis, No. 25</strong> — 14 points, 4 steals, 3 rebounds.</p>
<p><strong>Jace Potter, No. 23</strong> — 5 points.</p>
<p><strong>One Team. One Goal. One Purpose.</strong></p>`,
    },
    {
      slug: "varsity-falls-to-bald-eagle-area-55-51",
      title: "Mounties Fall By Four: Bald Eagle Area Edges P-O 55-51",
      excerpt:
        "Nick DeSimone led P-O with 15 points and David Kendziora added 14 in the varsity home opener on Camo Night.",
      date: "2026-12-09T21:30:00-05:00",
      image: "varsity-bald-eagle-dec-9",
      height: 1500,
      alt: "The Mountie Musket recap: Bald Eagle Area 55, Philipsburg-Osceola 51, with the Mountie coaches talking to the team",
      tags: ["varsity", "recap"],
      content: `<p>Bald Eagle Area edged Philipsburg-Osceola 55-51 in the varsity home opener on Camo Night at P-O High School.</p>
<p>The Mounties and Eagles were tied 15-15 after the first quarter. Bald Eagle Area led 29-27 at halftime and 40-36 entering the fourth. Both teams scored 15 in the final period.</p>
<p>Nick DeSimone led Philipsburg-Osceola with 15 points, and David Kendziora added 14.</p>
<p><strong>One Team. One Goal. One Purpose.</strong></p>`,
    },
    {
      slug: "varsity-desimone-scores-20-central-66-36",
      title: "DeSimone Scores 20 as Mounties Fall to Central, 66-36",
      excerpt:
        "Nick DeSimone led P-O with 20 points and three three-pointers in a 66-36 varsity road loss at Central High School.",
      date: "2026-12-23T22:30:00-05:00",
      image: "varsity-central-dec-23",
      height: 1094,
      alt: "The Mountie Musket recap: Central tops Mounties 66-36, with Nick DeSimone as player spotlight",
      tags: ["varsity", "recap"],
      content: `<p>Nick DeSimone led Philipsburg-Osceola with 20 points and three three-pointers in a 66-36 varsity boys basketball loss Wednesday at Central High School.</p>
<p>The Mounties trailed 17-12 after the first quarter. Central outscored P-O 20-2 in the second to take a 37-14 halftime lead. The Mounties scored 11 points in each of the final two quarters.</p>
<p>L. Foley added five points for P-O, Brady Mason scored four and Mason Klingler hit a three-pointer. Robert McClenahan and Lucas Beish finished with two points apiece. Dickson led Central with 17 points, and Mathler added 14.</p>
<h2>Player Spotlight</h2>
<p><strong>Nick DeSimone, No. 13</strong> — 20 points, 3 three-pointers.</p>
<p><strong>One Team. One Goal. One Purpose.</strong></p>`,
    },
    {
      slug: "junior-high-b-davis-leads-mounties-past-central-34-24",
      title: "Davis Leads Mounties Past Central, 34-24",
      excerpt:
        "Israel Davis scored 18 points and had seven steals as the Junior High B team beat Central 34-24.",
      date: "2026-12-23T22:20:00-05:00",
      image: "jh-b-central-dec-23",
      height: 1500,
      alt: "The Mountie Musket recap: Mounties pull away from Central 34-24, with Israel Davis as player spotlight",
      tags: ["junior-high", "recap"],
      content: `<p>Israel Davis scored 18 points and came up with seven steals as the Philipsburg-Osceola Junior High B Team beat Central 34-24 on Wednesday.</p>
<p>The Mounties trailed 8-4 after the first quarter but held Central to two points in the second to take a 14-10 halftime lead. P-O outscored Central 14-8 in the third quarter, stretching its lead to 28-18 heading into the fourth.</p>
<p>Davis shot 7-for-12 from the field and added three rebounds and two assists. Rylan Wooster chipped in six points and four rebounds. Jace Potter and Nolan Potter each hit a three-pointer, with Jace adding four steals and Nolan handing out a team-high three assists.</p>
<p>P-O finished with 14 steals and 10 fast-break points. Davis accounted for half of the Mounties' steals and more than half of their scoring.</p>
<h2>Player Spotlight</h2>
<p><strong>Israel Davis, No. 25</strong> — 18 points, 7 steals, 3 rebounds, 2 assists.</p>
<p><strong>One Team. One Goal. One Purpose.</strong></p>`,
    },
    {
      slug: "junior-high-a-wooster-scores-13-central-48-33",
      title: "Wooster Scores 13 as Mounties Fall to Central, 48-33",
      excerpt:
        "Rylan Wooster scored a team-high 13 points and Israel Davis added 12 as the Junior High A team fell 48-33 at Central High School.",
      date: "2026-12-23T22:10:00-05:00",
      image: "jh-a-central-dec-23",
      height: 1500,
      alt: "The Mountie Musket recap: Central tops Mounties 48-33, with Rylan Wooster as player spotlight",
      tags: ["junior-high", "recap"],
      content: `<p>Rylan Wooster scored a team-high 13 points and Israel Davis added 12 as the Philipsburg-Osceola Junior High A Team fell 48-33 on Wednesday at Central High School.</p>
<p>Central jumped out to a 17-7 lead after the first quarter and outscored P-O 15-6 in the third. The Mounties had their best scoring quarter in the fourth, putting up 12 points while holding Central to eight.</p>
<p>Jace Potter and Nolan Potter each knocked down a three-pointer for P-O, and Santino Reinke added two points.</p>
<h2>Player Spotlight</h2>
<p><strong>Rylan Wooster, No. 34</strong> — 13 points, team high.</p>
<p><strong>One Team. One Goal. One Purpose.</strong></p>`,
    },
    {
      slug: "jv-central-tops-mounties-45-15",
      title: "Central Tops JV Mounties, 45-15",
      excerpt:
        "L. Foley scored a team-high six points as the P-O JV boys fell 45-15 at Central High School.",
      date: "2026-12-23T22:00:00-05:00",
      image: "jv-central-dec-23",
      height: 1500,
      alt: "The Mountie Musket recap: Central tops JV Mounties 45-15, with P-O scoring leaders listed",
      tags: ["jv", "recap"],
      content: `<p>L. Foley scored a team-high six points as the Philipsburg-Osceola JV boys fell 45-15 on Wednesday at Central High School.</p>
<p>Central led 17-7 after the first quarter and held P-O scoreless in the second to take a 22-7 halftime lead. The Mounties had their best offensive quarter in the third, scoring eight points, four of them from Foley.</p>
<p>B. Coutriaux finished with five points, including P-O's only three-pointer. Brady Mason and Robert McClenahan added two points apiece.</p>
<h2>P-O Scoring</h2>
<ul>
<li>L. Foley — 6</li>
<li>B. Coutriaux — 5</li>
<li>Brady Mason — 2</li>
<li>Robert McClenahan — 2</li>
</ul>
<p><strong>One Team. One Goal. One Purpose.</strong></p>`,
    },
    {
      slug: "varsity-clearfield-64-48-1976-team-anniversary",
      title: "Clearfield Pulls Away in Fourth as P-O Honors Its 1976 Mounties",
      excerpt:
        "Nick DeSimone scored 12 points as the varsity fell to Clearfield 64-48. P-O also marked the 50th anniversary of its 1976 boys basketball team.",
      date: "2026-12-21T17:36:00-05:00",
      image: "varsity-clearfield-dec-21",
      height: 1310,
      alt: "The Mountie Musket recap: Clearfield wins 64-48 as P-O honors its 1976 team on its 50th anniversary, with Nick DeSimone as player spotlight",
      tags: ["varsity", "recap", "alumni"],
      content: `<p>Nick DeSimone scored a team-high 12 points as the Philipsburg-Osceola varsity boys fell to Clearfield 64-48 on Monday at P-O High School. The evening also marked the 50th anniversary of P-O's 1976 boys basketball team.</p>
<p>Clearfield led 8-6 after the first quarter and extended its advantage to 26-19 at halftime. P-O had its best offensive quarter in the third, scoring 18 points to stay within eight at 45-37 heading into the fourth. The Bison then outscored the Mounties 19-11 in the final period to secure the win.</p>
<p>David Kendziora added 11 points for P-O, and L. Beish finished with 10. J. Kendziora scored eight, and Dylan Novais chipped in seven.</p>
<h2>Honoring the 1976 Mounties</h2>
<p>P-O welcomed members of the 1976 team back to the gym for the anniversary recognition. The alumni joined the current Mounties and their coaches for a group photo in front of a banner that read, "Alumni, thank you for paving the way!"</p>
<h2>Scoring by Quarter</h2>
<ul>
<li>Clearfield: 8, 18, 19, 19 — 64</li>
<li>P-O: 6, 13, 18, 11 — 48</li>
</ul>
<h2>Player Spotlight</h2>
<p><strong>Nick DeSimone, No. 13</strong> — 12 points.</p>
<p><strong>One Team. One Goal. One Purpose.</strong></p>`,
    },
    {
      slug: "junior-high-a-falls-to-clearfield-41-30",
      title: "Clearfield Pulls Away in Second Half to Top Junior High Mounties",
      excerpt:
        "Rylan Wooster scored 14 points and Santino Reinke hit three 3-pointers as the Junior High A team fell to Clearfield 41-30.",
      date: "2026-12-21T17:27:00-05:00",
      image: "jh-a-clearfield-dec-21",
      height: 1311,
      alt: "The Mountie Musket recap: Clearfield wins Junior High A game 41-30, with Rylan Wooster as player spotlight",
      tags: ["junior-high", "recap"],
      content: `<p>Rylan Wooster scored a team-high 14 points, and Santino Reinke hit three 3-pointers as the Philipsburg-Osceola Junior High A Team fell to Clearfield 41-30 on Monday at P-O High School.</p>
<p>The Mounties led 12-9 after the first quarter and held a 15-14 edge at halftime. Clearfield took control in the third, outscoring P-O 14-6 to turn its one-point deficit into a 28-21 lead heading into the fourth.</p>
<p>Reinke hit his third 3-pointer in the final period, and Cam Richards added a three of his own. Clearfield scored 13 points in the quarter to secure the win.</p>
<p>Reinke finished with nine points for P-O. Jace Potter added four, and Richards finished with three.</p>
<h2>Player Spotlight</h2>
<p><strong>Rylan Wooster, No. 24</strong> — 14 points, P-O leading scorer.</p>
<p><strong>One Team. One Goal. One Purpose.</strong></p>`,
    },
    {
      slug: "junior-high-b-rally-falls-short-against-clearfield-28-25",
      title: "Mounties' Fourth-Quarter Rally Falls Short Against Clearfield",
      excerpt:
        "Jace Potter hit two fourth-quarter 3-pointers and scored 10 points, but the Junior High B team fell to Clearfield 28-25.",
      date: "2026-12-21T17:18:00-05:00",
      image: "jh-b-clearfield-dec-21",
      height: 1305,
      alt: "The Mountie Musket recap: Clearfield wins Junior High B game 28-25, with Jace Potter as player spotlight",
      tags: ["junior-high", "recap"],
      content: `<p>Jace Potter hit two 3-pointers in the fourth quarter and finished with a team-high 10 points, but the Philipsburg-Osceola Junior High B Team fell to Clearfield 28-25 on Monday at P-O High School.</p>
<p>Clearfield led 9-3 after the first quarter. The Mounties outscored the Bison 10-8 in the second to cut the deficit to 17-13 at halftime. Clearfield held P-O to two points in the third and carried a 22-15 lead into the final quarter.</p>
<p>Potter's two 3-pointers accounted for six of P-O's 10 fourth-quarter points. The Mounties held Clearfield to six points in the period and trimmed the seven-point deficit to three by the final buzzer.</p>
<p>Rylan Wooster added six points for P-O, and Santino Reinke scored five. Cam Richards and Nolan Potter finished with two points apiece. J. Johnson led Clearfield with nine points.</p>
<h2>Player Spotlight</h2>
<p><strong>Jace Potter</strong> — 10 points, two 3-pointers in the fourth.</p>
<p><strong>One Team. One Goal. One Purpose.</strong></p>`,
    },
    {
      slug: "varsity-falls-to-central-cambria-83-54",
      title: "Mounties Rally in Third: Central Cambria Wins 83-54",
      excerpt:
        "Nick DeSimone scored 20 points on Jersey Night. P-O scored 23 in the third quarter in the varsity crossover.",
      date: "2026-12-11T21:00:00-05:00",
      image: "varsity-central-cambria-dec-11",
      height: 1314,
      alt: "The Mountie Musket recap: Central Cambria wins 83-54, with David Kendziora as player spotlight",
      tags: ["varsity", "recap"],
      content: `<p>Philipsburg-Osceola scored 23 points in the third quarter to cut Central Cambria's lead to 56-44 at P-O High School.</p>
<p>The Red Devils answered with 27 points in the fourth to win the varsity crossover, 83-54. Nick DeSimone led the Mounties with 20 points on Jersey Night. David Kendziora added 10. John Brouse led Central Cambria with 30.</p>
<h2>Player Spotlight</h2>
<p><strong>David Kendziora, No. 12</strong> — 10 points.</p>
<p><strong>One Team. One Goal. One Purpose.</strong></p>`,
    },
  ].map(
    (r): BlogPostDocument => ({
      slug: r.slug,
      title: r.title,
      excerpt: r.excerpt,
      content: r.content,
      coverImage: {
        path: `/images/news/recap-${r.image}.jpg`,
        alt: r.alt,
        width: 1000,
        height: r.height,
      },
      gallery: r.extraImage
        ? [
            {
              path: `/images/news/recap-${r.extraImage.file}.jpg`,
              alt: r.extraImage.alt,
              width: 1000,
              height: r.extraImage.height,
              caption: r.extraImage.caption,
            },
          ]
        : undefined,
      authorName: "The Mountie Musket Staff",
      publishedAt: new Date(r.date),
      tags: r.tags,
      status: "published",
    }),
  ),
];
