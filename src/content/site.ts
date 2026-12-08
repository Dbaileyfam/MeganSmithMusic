import portrait from "@/assets/megan-smith.jpg";
import hero from "@/assets/megan-hero.jpg";
import liveOnStage from "@/assets/live-on-stage.jpg";
import liveAtTheMic from "@/assets/live-at-the-mic.jpg";
import liveInMotion from "@/assets/live-in-motion.jpg";
import liveFullVoice from "@/assets/live-full-voice.jpg";
import liveOpenHand from "@/assets/live-open-hand.jpg";
import liveArmsWide from "@/assets/live-arms-wide.jpg";
import liveHighNote from "@/assets/live-high-note.jpg";
import liveInThePocket from "@/assets/live-in-the-pocket.jpg";
import liveReach from "@/assets/live-reach.jpg";
import miniFestPoster from "@/assets/salt-lake-city-minifest.jpg";
import hopkinsPoster from "@/assets/hopkins-brewing-anniversary.png";
import { routes } from "@/lib/routes";

/**
 * Megan Smith Music copy and listings.
 * Fill in bio, shows, photos, videos, and links as they come in.
 */

export const site = {
  name: "Megan Smith Music",
  artist: "Megan Smith",
  description:
    "Soulful live music rooted in R&B, blues, funk, jazz and pop. Megan Smith is a vocalist, performer, and songwriter.",
  social: {
    instagram: "https://www.instagram.com/megan.sarah.smith",
    youtube: "https://www.youtube.com/@megansmithmusic",
    facebook: null as string | null,
  },
  booking: {
    representative: null as string | null,
    email: null as string | null,
    phone: null as string | null,
    form: "https://docs.google.com/forms/d/e/1FAIpQLSctiiEBfK0UpmJGfcmOWNDjmwRlwGxoLej83hwadquoiobh0A/viewform",
  },
} as const;

export const navLinks = [
  { to: routes.home, label: "Home" },
  { to: routes.shows, label: "Shows" },
  { to: routes.media, label: "Media" },
  { to: routes.contact, label: "Contact" },
  { to: routes.epk, label: "EPK" },
] as const;

export const identity = {
  genres: ["Soul", "R&B", "Blues", "Jazz"],
  roles: ["Vocalist", "Performer", "Songwriter"],
  events: ["Weddings", "Corporate", "Private Events", "Venues"],
  headline: "Music that makes you feel something",
  cta: "Come hear me live",
} as const;

export const bio = {
  short: "Soulful live music rooted in R&B, blues, funk, jazz and pop.",
  long: [
    "I’m Megan Smith, a vocalist, performer, and songwriter drawn to music that makes you feel something.",
    "My sound lives at the intersection of soul, R&B, blues, funk, jazz, and pop. Whether I’m performing an intimate acoustic set, bringing a soulful energy to a wedding or corporate event, or sharing my own original music, I want every performance to feel honest, expressive, and alive.",
    "For me, music isn’t just about hitting the right notes. It’s about connection—the moment a song makes someone stop, listen, remember, or feel understood.",
    "I’m currently performing throughout Utah while developing my original music and growing as a live artist.",
  ],
};

export const quickFacts = [
  { label: "Based in", value: "Utah" },
  { label: "Roles", value: "Vocalist, performer, songwriter" },
  { label: "Sound", value: "Soul, R&B, blues, funk, jazz, and pop" },
  { label: "Bookings", value: "Weddings, corporate, private events, venues" },
] as const;

export const bookingFits = [
  "Weddings",
  "Corporate",
  "Private events",
  "Venues",
] as const;

export const epkNav = [
  { id: "bio", label: "Bio" },
  { id: "music", label: "Music" },
  { id: "photos", label: "Photos" },
  { id: "contact", label: "Booking" },
] as const;

export type Show = {
  date: string;
  dateLabel: string;
  venue: string;
  location: string;
  time?: string;
  event?: string;
  lineup?: string;
  sound?: string;
  address?: string;
  ticketUrl?: string;
  poster?: string;
};

export const shows: Show[] = [
  {
    date: "2026-10-08",
    dateLabel: "Oct 8",
    venue: "Mint Tapas & Sushi",
    location: "Sugar House, Salt Lake City",
    time: "6–8pm",
    address: "2121 S McClelland St, Salt Lake City, UT 84106",
  },
  {
    date: "2026-10-10",
    dateLabel: "Oct 10",
    event: "Grand Opening",
    venue: "Rockwell Ice Cream",
    location: "Daybreak, South Jordan",
    time: "10–11pm",
    address: "5446 Center Field Dr, South Jordan, UT 84009",
  },
  {
    date: "2026-10-11",
    dateLabel: "Oct 11",
    venue: "Piper Down Pub",
    location: "Salt Lake City",
    time: "7pm",
    address: "1492 S State St, Salt Lake City, UT 84115",
  },
  {
    date: "2026-10-14",
    dateLabel: "Oct 14",
    venue: "Athena VII",
    location: "Sandy",
    time: "6pm",
    address: "111 W 9000 S, Sandy, UT 84070",
  },
  {
    date: "2026-10-22",
    dateLabel: "Oct 22",
    venue: "Mint Tapas & Sushi",
    location: "Sugar House, Salt Lake City",
    time: "6–8pm",
    address: "2121 S McClelland St, Salt Lake City, UT 84106",
  },
  {
    date: "2026-10-28",
    dateLabel: "Oct 28",
    venue: "Athena VII",
    location: "Sandy",
    time: "6pm",
    address: "111 W 9000 S, Sandy, UT 84070",
  },
  {
    date: "2026-11-06",
    dateLabel: "Nov 6",
    event: "Salt Lake City MiniFest",
    venue: "The Pearl on Main",
    location: "Midvale",
    address: "7711 S Main St, Midvale, UT 84047",
    poster: miniFestPoster,
  },
  {
    date: "2026-11-12",
    dateLabel: "Nov 12",
    venue: "Mint Tapas & Sushi",
    location: "Holladay",
    time: "6–9pm",
    address: "4640 S Holladay Village Plaza, Holladay, UT 84117",
  },
  {
    date: "2026-11-19",
    dateLabel: "Nov 19",
    event: "Showcase",
    venue: "Piper Down Pub",
    location: "Salt Lake City",
    time: "10pm",
    address: "1492 S State St, Salt Lake City, UT 84115",
  },
  {
    date: "2026-12-11",
    dateLabel: "Dec 11",
    event: "Pink Floyd Tribute",
    venue: "The Pearl on Main",
    location: "Midvale",
    time: "7pm",
    address: "7711 S Main St, Midvale, UT 84047",
  },
  {
    date: "2026-12-19",
    dateLabel: "Dec 19",
    event: "8th Anniversary Celebration",
    venue: "Hopkins Brewing Co.",
    lineup: "Megan Smith & The Fresh Press",
    location: "Sugar House, Salt Lake City",
    time: "8–11pm",
    sound: "Soul, blues, funk, and R&B",
    address: "1048 E 2100 S, Salt Lake City, UT 84106",
    poster: hopkinsPoster,
  },
  {
    date: "2027-01-24",
    dateLabel: "Jan 24",
    venue: "Slackwater Pizzeria",
    location: "Sandy",
    time: "5:30–7:30pm",
    address: "10290 S State St, Sandy, UT 84070",
  },
  {
    date: "2027-03-19",
    dateLabel: "Mar 19",
    venue: "Slackwater Pizzeria",
    location: "Sandy",
    time: "6:30–8:30pm",
    address: "10290 S State St, Sandy, UT 84070",
  },
  {
    date: "2027-05-06",
    dateLabel: "May 6",
    venue: "Slackwater Pizzeria",
    location: "Sandy",
    time: "6:30–8:30pm",
    address: "10290 S State St, Sandy, UT 84070",
  },
  {
    date: "2027-06-11",
    dateLabel: "Jun 11",
    venue: "Slackwater Pizzeria",
    location: "Sandy",
    time: "6:30–8:30pm",
    address: "10290 S State St, Sandy, UT 84070",
  },
  {
    date: "2027-08-22",
    dateLabel: "Aug 22",
    venue: "Slackwater Pizzeria",
    location: "Sandy",
    time: "5:30–7:30pm",
    address: "10290 S State St, Sandy, UT 84070",
  },
  {
    date: "2027-10-29",
    dateLabel: "Oct 29",
    venue: "Slackwater Pizzeria",
    location: "Sandy",
    time: "6:30–8:30pm",
    address: "10290 S State St, Sandy, UT 84070",
  },
  {
    date: "2027-11-19",
    dateLabel: "Nov 19",
    venue: "Slackwater Pizzeria",
    location: "Sandy",
    time: "6:30–8:30pm",
    address: "10290 S State St, Sandy, UT 84070",
  },
];

export function showMapQuery(show: Show) {
  return encodeURIComponent(show.address || `${show.venue}, ${show.location}`);
}

export function showMapEmbedSrc(show: Show) {
  return `https://maps.google.com/maps?hl=en&q=${showMapQuery(show)}&z=15&output=embed`;
}

export function showDirectionsHref(show: Show) {
  return `https://www.google.com/maps/dir/?api=1&destination=${showMapQuery(show)}`;
}

function localTodayIso(now = new Date()) {
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

export function partitionShows(now = new Date()) {
  const today = localTodayIso(now);
  const upcoming = shows
    .filter((show) => show.date >= today)
    .slice()
    .sort((a, b) => a.date.localeCompare(b.date));
  const past = shows
    .filter((show) => show.date < today)
    .slice()
    .sort((a, b) => b.date.localeCompare(a.date));
  return { upcoming, past };
}

export type MediaPhoto = {
  src: string;
  alt: string;
  title: string;
};

export type MediaVideo = {
  youtubeId: string;
  title: string;
  alt: string;
  portrait?: boolean;
  embed?: boolean;
};

export const spotifyEmbed = {
  title: "Lose Control",
  src: "https://open.spotify.com/embed/track/4JiGw9TjVHSS81MUe45H3E?utm_source=generator&theme=0",
} as const;

export const streamingLinks = [
  {
    label: "Spotify",
    href: "https://open.spotify.com/artist/4XzpneNPPEbFztdGL6Qx87",
  },
  {
    label: "Apple Music",
    href: "https://music.apple.com/ca/artist/megan-sarah-smith/1736040615",
  },
] as const;

export const mediaPhotos: MediaPhoto[] = [
  {
    src: hero,
    alt: "Megan Smith in a teal dress, holding a vintage microphone",
    title: "Vintage mic",
  },
  {
    src: portrait,
    alt: "Portrait of Megan Smith",
    title: "Portrait",
  },
  {
    src: liveOnStage,
    alt: "Megan Smith singing on stage in leopard pants, one hand on the microphone",
    title: "On stage",
  },
  {
    src: liveAtTheMic,
    alt: "Megan Smith leaning into the microphone on stage",
    title: "At the mic",
  },
  {
    src: liveInMotion,
    alt: "Megan Smith singing with her hair in motion",
    title: "In motion",
  },
  {
    src: liveFullVoice,
    alt: "Megan Smith singing with full voice into the microphone",
    title: "Full voice",
  },
  {
    src: liveOpenHand,
    alt: "Megan Smith singing with one arm extended",
    title: "Open hand",
  },
  {
    src: liveArmsWide,
    alt: "Megan Smith singing in a floral dress with both arms raised",
    title: "Arms wide",
  },
  {
    src: liveHighNote,
    alt: "Megan Smith singing a high note in a floral dress",
    title: "The high note",
  },
  {
    src: liveInThePocket,
    alt: "Megan Smith singing and gesturing on stage in a floral dress",
    title: "In the pocket",
  },
  {
    src: liveReach,
    alt: "Megan Smith singing with one arm stretched out",
    title: "Reach",
  },
];

export const mediaVideos: MediaVideo[] = [
  {
    youtubeId: "ExyjIKfm9Zo",
    title: "The Game — Live at The Pearl",
    alt: "Megan Smith performing The Game live at The Pearl on Main",
  },
  {
    youtubeId: "1_JBUQVti-8",
    title: "So Easy (To Fall in Love) — Olivia Dean",
    alt: "Megan Smith singing So Easy (To Fall in Love)",
    portrait: true,
  },
  {
    youtubeId: "A_oh5W6ssac",
    title: "Still I Rise — Live at The Pearl",
    alt: "Megan Smith performing Still I Rise live at The Pearl on Main",
    portrait: true,
  },
  {
    youtubeId: "e2po9SO7QgM",
    title: "At Last — Etta James",
    alt: "Megan Smith singing At Last",
    portrait: true,
  },
  {
    youtubeId: "RVNIpwAiix8",
    title: "Respect — Aretha Franklin",
    alt: "Megan Smith singing Respect",
    portrait: true,
  },
];
