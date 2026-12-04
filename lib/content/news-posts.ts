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
];
