import type { StaticImageData } from "next/image";
import acharyaAward from "@/assets/photos/acharya-award.webp";
import acharyaLab from "@/assets/photos/acharya-lab.webp";
import amityCampus from "@/assets/photos/amity-campus.webp";
import amityPortrait from "@/assets/photos/amity-portrait.webp";
import batch from "@/assets/photos/batch.webp";
import bloodDonation from "@/assets/photos/blood-donation.webp";
import cap from "@/assets/photos/cap.webp";
import cookingDosa from "@/assets/photos/cooking-dosa.webp";
import cookingLittiPoster from "@/assets/photos/cooking-litti-poster.webp";
import cookingPans from "@/assets/photos/cooking-pans.webp";
import delhiPolice from "@/assets/photos/delhi-police.webp";
import drummers from "@/assets/photos/drummers.webp";
import graduation from "@/assets/photos/graduation.webp";
import hackathonBadge from "@/assets/photos/hackathon-badge.webp";
import hackathonFloor from "@/assets/photos/hackathon-floor.webp";
import hackathonTeam from "@/assets/photos/hackathon-team.webp";
import hillRailing from "@/assets/photos/hill-railing.webp";
import hillTown from "@/assets/photos/hill-town.webp";
import library from "@/assets/photos/library.webp";
import mtcHarness from "@/assets/photos/mtc-harness.webp";
import mtcRopesPoster from "@/assets/photos/mtc-ropes-poster.webp";
import mtcTeam from "@/assets/photos/mtc-team.webp";
import mussoorieSelfie from "@/assets/photos/mussoorie-selfie.webp";
import nightLamp from "@/assets/photos/night-lamp.webp";
import porsche from "@/assets/photos/porsche.webp";
import pwlPoster from "@/assets/photos/pwl-night-poster.webp";
import rjRaunac from "@/assets/photos/rj-raunac.webp";
import rockSeat from "@/assets/photos/rock-seat.webp";
import spiritual from "@/assets/photos/spiritual.webp";
import stadium from "@/assets/photos/stadium.webp";
import suit from "@/assets/photos/suit.webp";
import templeVisit from "@/assets/photos/temple-visit.webp";
import wrestler from "@/assets/photos/wrestler.webp";
import yssAward from "@/assets/photos/yss-award.webp";
import yssConference from "@/assets/photos/yss-conference.webp";
import yssDonation from "@/assets/photos/yss-donation.webp";
import yssHoli from "@/assets/photos/yss-holi.webp";
import yssStadium from "@/assets/photos/yss-stadium.webp";

/* Photos for both sides of the site. To add one: save it in src/assets/photos, import it, add a line. */

export interface Photo {
  src: StaticImageData;
  alt: string;
  caption: string;
  /** Path under public/ for a clip. `src` is then its still image. */
  video?: string;
}

export interface Chapter {
  id: string;
  title: string;
  intro: string;
  photos: Photo[];
}

/** Shown on the professional page. */
export const workPhotos: Photo[] = [
  { src: hackathonFloor, alt: "Abhishek and teammates working at laptops in a busy hackathon hall", caption: "Building at the Surakshit Bharat Innovation Challenge, December 2026" },
  { src: hackathonBadge, alt: "Participant badge for the Surakshit Bharat Innovation Challenge on an Amity University notebook, beside the event schedule", caption: "Badge, schedule, 36 hours to go" },
  { src: hackathonTeam, alt: "Abhishek with five hackathon teammates in formal wear outside a campus building", caption: "Hackathon team" },
  { src: graduation, alt: "Abhishek in a graduation cap and gown receiving a certificate at Acharya", caption: "BCA graduation, Acharya" },
  { src: suit, alt: "Abhishek in a dark suit on a tree-lined campus path", caption: "On campus" },
  { src: acharyaLab, alt: "Students gathered around an open equipment cabinet during a demonstration", caption: "Equipment demo at Acharya, 2023" },
  { src: amityPortrait, alt: "Abhishek in a black shirt in front of Amity University's red-brick buildings", caption: "Amity University, Noida" },
];

export const chapters: Chapter[] = [
  {
    id: "wandering",
    title: "Wandering",
    intro: "Hill towns, big rocks and temple courtyards.",
    photos: [
      { src: hillTown, alt: "Abhishek giving two thumbs up above a hillside town", caption: "Above the hill town" },
      { src: hillRailing, alt: "Abhishek in a checked scarf at a railing with mountain ridges behind", caption: "Ridge after ridge" },
      { src: rockSeat, alt: "Abhishek sitting on a granite slope with green hills behind", caption: "Best seat on the rock" },
      { src: mussoorieSelfie, alt: "Abhishek in a beanie and round sunglasses in Mussoorie", caption: "Mussoorie" },
      { src: nightLamp, alt: "Abhishek looking up at a street lamp at night", caption: "Looking up, late" },
      { src: templeVisit, alt: "Abhishek in a white veshti in front of a temple gopuram", caption: "Temple visit" },
      { src: spiritual, alt: "Abhishek in a red kurta with folded hands beside a shrine", caption: "A quiet moment" },
      { src: drummers, alt: "Abhishek posing between two golden drummer statues", caption: "Joined the band" },
    ],
  },
  {
    id: "giving-back",
    title: "Giving back",
    intro: "Volunteering with YSS Foundation, and showing up when it counts.",
    photos: [
      { src: yssHoli, alt: "Four volunteers covered in Holi colours in front of a YSS Foundation banner", caption: "Rang De Khushiya, Holi with YSS Foundation" },
      { src: yssDonation, alt: "Abhishek, covered in Holi colour, handing out sweets and water guns", caption: "Handing out sweets and pichkaris" },
      { src: yssAward, alt: "Abhishek holding a wooden plaque and wearing an orange stole", caption: "Honoured for helping coordinate a cow shelter inauguration" },
      { src: bloodDonation, alt: "Abhishek giving a thumbs up while donating blood", caption: "Blood donation at Amity" },
      { src: yssConference, alt: "A group of attendees at the Swachhata Samvaad 2026 backdrop", caption: "Swachhata Samvaad 2026, with YSS Foundation at Amity" },
      { src: yssStadium, alt: "Five YSS Foundation volunteers posing in matching white polo shirts", caption: "On duty with YSS Foundation, Noida stadium" },
    ],
  },
  {
    id: "training",
    title: "Boots on",
    intro: "MTC training: tents, harnesses and rope crossings.",
    photos: [
      { src: mtcTeam, alt: "Four trainees in camouflage uniform in front of an army tent", caption: "The tent crew" },
      { src: mtcHarness, alt: "Abhishek in camouflage, a red helmet and a parachute harness", caption: "Strapped in" },
      { src: mtcRopesPoster, alt: "A trainee in camouflage crossing a slope on ropes", caption: "Rope crossing", video: "/video/mtc-ropes.mp4" },
    ],
  },
  {
    id: "campus",
    title: "Campus years",
    intro: "Acharya in Bengaluru, then Amity in Noida.",
    photos: [
      { src: batch, alt: "A large group of classmates in blue and white laughing on a sports field", caption: "Photoshoot day, Acharya" },
      { src: stadium, alt: "Abhishek standing on a tiger paw painted on a stadium pitch", caption: "Centre pitch, Acharya stadium" },
      { src: library, alt: "Abhishek in a mask between library shelves", caption: "Acharya library" },
      { src: acharyaAward, alt: "Abhishek receiving a prize on stage at Acharya", caption: "Prize for a fun activity, Acharya" },
      { src: amityCampus, alt: "Abhishek with arms open in front of the Amity University campus", caption: "New campus, same energy" },
    ],
  },
  {
    id: "good-company",
    title: "Good company",
    intro: "People I got to meet, and a car I got to stand next to.",
    photos: [
      { src: wrestler, alt: "Abhishek and a wrestler smiling at a Pro Wrestling League event", caption: "With a wrestler at the Pro Wrestling League" },
      { src: rjRaunac, alt: "RJ Raunac taking a selfie with Abhishek and friends", caption: "Selfie with RJ Raunac" },
      { src: pwlPoster, alt: "Abhishek watching a packed wrestling arena", caption: "The night Shehnaaz Gill and Elvish Yadav were there", video: "/video/pwl-night.mp4" },
      { src: delhiPolice, alt: "Abhishek beside a large Dil Ki Police sign", caption: "At a Delhi Police event" },
      { src: porsche, alt: "Abhishek at night with a hand on a silver and black Porsche", caption: "After dark, with a Porsche" },
      { src: cap, alt: "Abhishek in a black cap and T-shirt looking sideways", caption: "Off duty" },
    ],
  },
  {
    id: "kitchen",
    title: "In the kitchen",
    intro: "Another place where timing and order matter.",
    photos: [
      { src: cookingDosa, alt: "A dosa on the pan beside a steamer of idlis, bowls of batter and a tray of chutneys", caption: "Dosa on the pan, idli in the steamer" },
      { src: cookingLittiPoster, alt: "Stuffed dough balls browning in a pan next to a plate with mash, onion and lemon", caption: "Litti chokha", video: "/video/cooking.mp4" },
      { src: cookingPans, alt: "A thick red gravy being stirred, with a second pan frying behind it", caption: "Two pans at once" },
    ],
  },
];
