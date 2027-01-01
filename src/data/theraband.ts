export interface TheraBandExercise {
  title: string;
  image: string;
  alt: string;
  steps: string[];
  reps: string;
  tip: string;
}

// Wording adapted from Sue's "Strong & Steady – Strength 6in6" poster
// (FFF/Freedom Flow/Printing/6in6-strength-poster.pdf).
export const theraBandExercises: TheraBandExercise[] = [
  {
    title: "Seated Row",
    image: "./illustrations/theraband_seated_row.webp",
    alt: "Older adult sitting on a chair with a resistance band around both feet, pulling the band back towards the tummy",
    steps: [
      "Sit in the front half of your chair with the band around both feet.",
      "Hold one end of the band in each hand.",
      "Pull the band towards you, pushing your elbows backwards as far as is comfortable.",
      "Squeeze your shoulder blades together, keeping your shoulders down.",
      "Slowly move your arms back to the start.",
    ],
    reps: "Repeat 8–10 times",
    tip: "Keep sitting tall and avoid leaning backwards as you pull.",
  },
  {
    title: "Chest Press",
    image: "./illustrations/theraband_chest_press.webp",
    alt: "Older adult sitting back in a chair with a resistance band passed around the backrest, pushing both hands forwards",
    steps: [
      "Sit in the back of your chair and pass the band around the backrest.",
      "Hold one end of the band in each hand.",
      "Start with your hands at your chest and your elbows at shoulder height.",
      "Push your hands forwards, extending your arms, but do not fully straighten them.",
      "Bring your hands back towards your chest.",
    ],
    reps: "Repeat 8–10 times",
    tip: "Make sure the band stays securely around the backrest and does not slip.",
  },
  {
    title: "Bicep Curls",
    image: "./illustrations/theraband_bicep_curl.webp",
    alt: "Older adult sitting on a chair with the middle of a resistance band under both feet, curling the hands up towards the shoulders",
    steps: [
      "Sit in the front half of your chair, with the middle of the band beneath your feet.",
      "Hold one end of the band in each hand, with your hands down by your sides.",
      "Keeping your elbows tucked into your sides, bring your hands towards your shoulders, like taking a drink.",
      "Slowly lower your arms back down to your sides.",
    ],
    reps: "Repeat 8–10 times",
    tip: "Keep both feet firmly on the middle of the band so it stays in place.",
  },
  {
    title: "Leg Extension",
    image: "./illustrations/theraband_leg_extension.webp",
    alt: "Older adult sitting tall on a chair with a resistance band around one foot, straightening that leg forwards while holding the band at the hips",
    steps: [
      "Sit tall, place one foot in the centre of the band and hold one end of the band in each hand.",
      "Raise your knee on the band side and tuck your hands into your hips.",
      "Keeping your hands at your hips, drive your foot forwards until your leg is extended.",
      "Return to the start.",
    ],
    reps: "Repeat 8–10 times on each leg",
    tip: "Keep your other foot flat on the floor to help you stay steady.",
  },
];
