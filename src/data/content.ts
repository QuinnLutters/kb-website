import type { PhotoId } from "./photos";

// Example content for the Eindhoven version. People, stories, events and books are made up.
// Four photos show people you can recognise (punk-reno-divorce, punk-the-nomads,
// students-robot-football, students-lego). Those only get a description, never a made-up story.

export const interests = ["Philips", "Carnival", "Football", "Punk", "Students"] as const;
export type Interest = (typeof interests)[number];

export const MAX_INTERESTS = 3;
export const defaultInterests: Interest[] = ["Philips", "Football", "Punk"];

export const user = { name: "Lotte", age: 21 };

// Decades you can pick when you share something. The archive only shows the ones that have memories.
export const decades = ["1950s", "1960s", "1970s", "1980s", "1990s", "2000s", "2010s", "2020s"];

export type Memory = {
  kind: "memory"; id: string; category: Interest; type: "Photo" | "Story" | "Song" | "Video";
  title: string; photo: PhotoId; year: number; place: string; sharedBy: string; saves: number;
  reason: string; story: string;
};

export const memories: Memory[] = [
  {
    kind: "memory", id: "clock-building", category: "Philips", type: "Photo",
    title: "The clock that spells Philips", photo: "philips-clock-building", year: 2022, place: "Strijp-S",
    sharedBy: "Henk, 71", saves: 24, reason: "Shared near you, on Strijp-S",
    story: "I worked behind those windows for years. There are no numbers on the clock, only the letters of Philips. My grandchildren go to concerts in that same building now, and I still look up to check the time.",
  },
  {
    kind: "memory", id: "first-light-bulb", category: "Philips", type: "Story",
    title: "The light bulb in the museum", photo: "philips-light-bulb", year: 2025, place: "City centre",
    sharedBy: "Yasmina, 34", saves: 11, reason: "Shared near you, in the city centre",
    story: "We went to the Philips Museum on a rainy Sunday. My son is six, and he stood in front of this old bulb for ten minutes. He wanted to know who turns it off at night.",
  },
  {
    kind: "memory", id: "evening-in-the-evoluon", category: "Philips", type: "Photo",
    title: "Back in the Evoluon, 2023", photo: "philips-evoluon", year: 2023, place: "Evoluon",
    sharedBy: "Marian, 66", saves: 18, reason: "Popular near you this week",
    story: "I came here on a school trip when I was a girl. I remembered it as a flying saucer full of buttons. When I went back for the exhibition about the future, it felt just as big.",
  },
  {
    kind: "memory", id: "parade-float", category: "Carnival", type: "Photo",
    title: "The float with the big laugh", photo: "carnival-float", year: 2026, place: "City centre",
    sharedBy: "Ad, 59", saves: 15, reason: "Shared near you, in the city centre",
    story: "You hear the parade before you see it. Then that enormous head comes around the corner and everyone starts waving. During carnival Eindhoven is called Lampegat, and this is the moment it feels like it.",
  },
  {
    kind: "memory", id: "carnival-from-above", category: "Carnival", type: "Photo",
    title: "Carnival from above, 2026", photo: "carnival-from-above", year: 2026, place: "City centre",
    sharedBy: "Lotte, 21", saves: 12, reason: "Popular near you this week",
    story: "We found a window above the square and watched the whole parade go by. From up there you see how many people came. We went down for the last part, of course.",
  },
  {
    kind: "memory", id: "carnival-light-tower", category: "Carnival", type: "Photo",
    title: "Carnival by the Light Tower", photo: "carnival-light-tower", year: 2026, place: "City centre",
    sharedBy: "Sjors, 28", saves: 9, reason: "Shared near you, in the city centre",
    story: "Cold hands, loud music, and the Light Tower behind us. My friends and I meet at the same spot every year, so nobody has to call anybody.",
  },
  {
    kind: "memory", id: "psv-rangers-2011", category: "Football", type: "Photo",
    title: "Just before PSV - Rangers, 2011", photo: "football-psv-rangers", year: 2011, place: "Philips Stadion",
    sharedBy: "Twan, 47", saves: 31, reason: "Popular near you this week",
    story: "The banner went over our heads and for a moment it was dark. You only hear people singing then. I remember that better than the match itself.",
  },
  {
    kind: "memory", id: "stadium-in-the-snow", category: "Football", type: "Photo",
    title: "The stadium in the snow, 2010", photo: "football-stadium-snow", year: 2010, place: "Philips Stadion",
    sharedBy: "Carla, 62", saves: 8, reason: "Shared near you, by the Philips Stadion",
    story: "The streets were quiet that winter. I cycled past the stadium every day to work, but with snow around it, it looked like a ship.",
  },
  {
    kind: "memory", id: "empty-stands", category: "Football", type: "Story",
    title: "My seat, without a seat", photo: "football-empty-stadium", year: 2016, place: "Philips Stadion",
    sharedBy: "Bram, 38", saves: 14, reason: "Shared near you, by the Philips Stadion",
    story: "In the summer of 2016 they were working on the stands. I looked for our row and it was just concrete. My dad and I have sat there together since I was eight.",
  },
  {
    kind: "memory", id: "reno-divorce-rambler", category: "Punk", type: "Photo",
    title: "Reno Divorce at The Rambler, 2012", photo: "punk-reno-divorce", year: 2012, place: "Elsewhere in Eindhoven",
    sharedBy: "the library archive", saves: 7, reason: "Popular near you this week",
    story: "The band Reno Divorce on the small stage of The Rambler in Eindhoven, in May 2012. Were you there that night? Tell the library what you remember.",
  },
  {
    kind: "memory", id: "the-nomads-klokgebouw", category: "Punk", type: "Photo",
    title: "The Nomads in the Klokgebouw, 2018", photo: "punk-the-nomads", year: 2018, place: "Strijp-S",
    sharedBy: "the library archive", saves: 10, reason: "Shared near you, on Strijp-S",
    story: "The Nomads during the Faster and Louder Festival on 17 March 2018. The Klokgebouw used to be a Philips factory. Were you there that night? Tell the library what you remember.",
  },
  {
    kind: "memory", id: "green-light-waalre", category: "Punk", type: "Photo",
    title: "Green light in Waalre, 2015", photo: "punk-peter-pan-speedrock", year: 2015, place: "Waalre",
    sharedBy: "Kim, 33", saves: 16, reason: "Shared near you, in Waalre",
    story: "Peter Pan Speedrock at Kempenerpop. I had lost my friends and one shoe was soaked, and it was still the best night of that summer.",
  },
  {
    kind: "memory", id: "robot-football-2013", category: "Students", type: "Photo",
    title: "Robots in the final, 2013", photo: "students-robot-football", year: 2013, place: "Elsewhere in Eindhoven",
    sharedBy: "the library archive", saves: 13, reason: "Popular with students near you",
    story: "The final of the RoboCup world championship in Eindhoven, on 30 June 2013. The team of Eindhoven University of Technology gets its football robots ready. Were you in the stands?",
  },
  {
    kind: "memory", id: "lego-on-the-stairs", category: "Students", type: "Photo",
    title: "Lego on the stairs, 2010", photo: "students-lego", year: 2010, place: "TU/e",
    sharedBy: "the library archive", saves: 6, reason: "Popular with students near you",
    story: "Architecture students at TU/e building with Lego, in February 2010. Do you know what they were making? Tell the library.",
  },
  {
    kind: "memory", id: "storm-motorbike", category: "Students", type: "Story",
    title: "A motorbike built by students", photo: "students-storm", year: 2015, place: "Elsewhere in Eindhoven",
    sharedBy: "Joris, 31", saves: 20, reason: "Popular with students near you",
    story: "Students of TU/e designed STORM, an electric motorbike for long trips. I lived across the hall from someone who worked on it. You could tell how it was going from how late the lights stayed on.",
  },
];

export type Book = {
  kind: "book"; id: string; category: Interest; title: string; lines: string[]; author: string;
  genre: string; language: "English" | "Dutch"; pages: number; reason: string; onShelf: boolean;
  shelf: string; second: string; story: string;
};

export const books: Book[] = [
  {
    kind: "book", id: "light-for-the-street", category: "Philips", title: "Light for the Whole Street",
    lines: ["Light for", "the Whole", "Street"], author: "Noor Hendriks", genre: "Novel", language: "English", pages: 264,
    reason: "Goes with memories in the archive", onShelf: true, shelf: "2 copies on the shelf, first floor, novels",
    second: "1 copy on the shelf",
    story: "Three sisters work in the same light bulb factory, on three different shifts. They only see each other on Sundays, until the factory closes one of its halls.",
  },
  {
    kind: "book", id: "drie-dagen-lampegat", category: "Carnival", title: "Drie dagen Lampegat",
    lines: ["Drie dagen", "Lampegat"], author: "Joost van Gils", genre: "Stories", language: "Dutch", pages: 142,
    reason: "Often borrowed near you", onShelf: true, shelf: "1 copy on the shelf, ground floor, stories",
    second: "2 copies on the shelf",
    story: "Eleven short stories that all take place during the same carnival weekend. About a lost trumpet, a float that doesn't fit through the street, and a mayor with the wrong key.",
  },
  {
    kind: "book", id: "row-twelve", category: "Football", title: "Row Twelve",
    lines: ["Row", "Twelve"], author: "Karim Aydin", genre: "Non-fiction", language: "English", pages: 198,
    reason: "On the shelf at your branch", onShelf: true, shelf: "1 copy on the shelf, first floor, sport",
    second: "On loan",
    story: "The same row in a football stadium, forty years long. The writer talks to everyone who ever had a season ticket there, from the first grandfather to the youngest fan.",
  },
  {
    kind: "book", id: "three-chords-one-basement", category: "Punk", title: "Three Chords, One Basement",
    lines: ["Three", "Chords, One", "Basement"], author: "Mila Verhagen", genre: "Music", language: "English", pages: 176,
    reason: "Popular with people aged 18 to 30", onShelf: true, shelf: "2 copies on the shelf, first floor, music",
    second: "1 copy on the shelf",
    story: "How to start a band when nobody can play yet. With tips about practice rooms, posters and your first show, and interviews with people who did it badly and kept going.",
  },
  {
    kind: "book", id: "room-for-rent", category: "Students", title: "Room for Rent, No View",
    lines: ["Room for", "Rent,", "No View"], author: "Ines Maas", genre: "Novel", language: "English", pages: 231,
    reason: "This month in the book club", onShelf: false, shelf: "On loan, expected back next week",
    second: "1 copy on the shelf",
    story: "Six students, one kitchen and a list of chores nobody follows. When the landlord wants to sell the house, they find out how much they like living there.",
  },
];

export type LibraryEvent = {
  kind: "event"; id: string; category: Interest; title: string; photo: PhotoId; weekday: number;
  time: string; place: string; placesLeft: string; subtitle: string; reason: string; text: string;
  interested: number; meetup?: boolean;
};

const FREE = "At your library. Free, no membership needed";

export const events: LibraryEvent[] = [
  {
    kind: "event", id: "walk-strijp-s", category: "Philips", title: "Walk: from factory to Strijp-S",
    photo: "philips-light-tower", weekday: 6, time: "14:00 to 16:00", place: "Start at the Light Tower", placesLeft: "8",
    subtitle: FREE, reason: "Happening this week", interested: 31,
    text: "We walk from the Light Tower to Strijp-S with someone who used to work at Philips. Bring an old photo if you have one, then we look for the spot where it was taken.",
  },
  {
    kind: "event", id: "carnival-costume-swap", category: "Carnival", title: "Carnival costume swap",
    photo: "carnival-float-crowd", weekday: 3, time: "19:00 to 21:00", place: "Reading café, ground floor", placesLeft: "Walk in, no sign-up",
    subtitle: FREE, reason: "Popular with people aged 18 to 30", interested: 42,
    text: "Bring a costume you won't wear again and take another one home. There are sewing machines and people who know how to use them.",
  },
  {
    kind: "event", id: "football-stories-night", category: "Football", title: "Football stories night",
    photo: "football-mural", weekday: 4, time: "19:30 to 21:00", place: "Theatre hall", placesLeft: "40",
    subtitle: FREE, reason: "Happening this week", interested: 57,
    text: "Five fans tell about one match they will never forget. After the break the stage is open for your own story, and you can have it recorded for the archive.",
  },
  {
    kind: "event", id: "punk-zine-night", category: "Punk", title: "Make your own punk zine",
    photo: "punk-mural", weekday: 5, time: "20:00 to 22:00", place: "Workshop room, first floor", placesLeft: "6",
    subtitle: FREE, reason: "Popular with people aged 18 to 30", interested: 23,
    text: "Scissors, glue, a copy machine and loud music. You make a small magazine of eight pages, and one copy stays in the library.",
  },
  {
    kind: "event", id: "exam-weeks-study-night", category: "Students", title: "Exam weeks: study night",
    photo: "students-exam-weeks", weekday: 2, time: "18:00 to 23:00", place: "Study floor, second floor", placesLeft: "Walk in, no sign-up",
    subtitle: FREE, reason: "Popular with students near you", interested: 64,
    text: "The library stays open late for everyone with exams. Quiet upstairs, talking downstairs, and free soup at eight.",
  },
  {
    kind: "event", id: "meetup-carnival-memories", category: "Carnival", title: "Meetup: your carnival memories", meetup: true,
    photo: "carnival-light-tower", weekday: 6, time: "11:00 to 12:30", place: "Reading café, ground floor", placesLeft: "12",
    subtitle: "Made for you and 14 others. Free", reason: "Because you shared a memory", interested: 15,
    text: "You and 14 others shared or saved memories of carnival. Look at the photos together, tell the stories behind them, and help put names and years to them.",
  },
];

// Lotte's own memories on the profile page
export const profileMemories: {
  title: string; type: string; status: string; photo: PhotoId; meta: string; note: string; href?: string;
}[] = [
  { title: "The Light Tower during GLOW, 2018", type: "Photo", status: "In review", photo: "philips-light-tower", meta: "City centre · 2010s", note: "Waiting for review" },
  { title: "Carnival from above, 2026", type: "Photo", status: "Shared", photo: "carnival-from-above", meta: "City centre · 2020s", note: "Saved 12 times", href: "/archive/carnival-from-above" },
  { title: "Our meeting point on Strijp-S", type: "Photo", status: "Private", photo: "punk-mural", meta: "Strijp-S · 2020s", note: "Only you can see this" },
];

export type Item = Memory | Book | LibraryEvent;
export const era = (m: Memory) => `${Math.floor(m.year / 10) * 10}s`;
export const href = (i: Item) =>
  i.kind === "memory" ? `/archive/${i.id}` : i.kind === "book" ? `/books/${i.id}` : `/events/${i.id}`;
export const weekEvents = events.filter((e) => !e.meetup);
