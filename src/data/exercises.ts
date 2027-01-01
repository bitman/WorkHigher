export interface Exercise {
  title: string;
  description: string;
  instructions: string[];
  image: string;
  category: string;
  difficulty?: "Beginner" | "Intermediate" | "Advanced";
  tips?: string;
}

export type ExerciseCategoryKey =
  | "sitting"
  | "flexibility"
  | "balance"
  | "core"
  | "legs"
  | "taichi"
  | "theraband";

export const exercisesData: Record<ExerciseCategoryKey, Exercise[]> = {
  sitting: [
    {
      title: "Upper Body Twist",
      description: "Improves flexibility in the spine and shoulders.",
      instructions: [
        "Sit upright with feet flat on the floor.",
        "Cross your arms and place hands on your shoulders.",
        "Turn your upper body to the left as far as comfortable.",
        "Hold for 5 seconds, then return to centre.",
        "Repeat on the right side.",
        "Do 5 repetitions on each side.",
      ],
      image: "./illustrations/upper_body_twist.png",
      category: "Sitting",
      tips: "Keep your hips facing forward throughout the movement.",
    },
    {
      title: "Ankle Stretch",
      description: "Improves ankle flexibility and blood circulation.",
      instructions: [
        "Sit upright, holding the side of the chair.",
        "Straighten your left leg with your foot off the floor.",
        "Point your toes away from you.",
        "Point your toes back towards you.",
        "Try 2 sets of 5 stretches with each foot.",
      ],
      image: "./illustrations/ankle_stretch.png",
      category: "Sitting",
      tips: "Move slowly and deliberately.",
    },
    {
      title: "Sit to Stand",
      description: "Strengthens legs and improves balance.",
      instructions: [
        "Sit on the edge of the chair, feet hip-width apart.",
        "Lean slightly forward.",
        "Stand up slowly using your legs, not your arms.",
        "Look forward, not down.",
        "Sit back down slowly.",
        "Aim for 5 repetitions.",
      ],
      image: "./illustrations/sit_to_stand.png",
      category: "Sitting",
      difficulty: "Intermediate",
      tips: "Place the chair against a wall for safety.",
    },
  ],
  flexibility: [
    {
      title: "Neck Rotation",
      description: "Relieves neck tension and improves mobility.",
      instructions: [
        "Sit or stand upright with shoulders relaxed.",
        "Look straight ahead.",
        "Slowly turn your head towards your left shoulder.",
        "Hold for 5 seconds.",
        "Return to centre and repeat on the right.",
        "Do 3 rotations on each side.",
      ],
      image: "./illustrations/neck_rotation.png",
      category: "Flexibility",
      tips: "Do not tip your head backwards.",
    },
    {
      title: "Wall Press Up",
      description: "Strengthens arms, chest, and shoulders.",
      instructions: [
        "Stand arm's length from a wall.",
        "Place hands flat against the wall at chest height.",
        "Keep back straight and bend elbows to lean in.",
        "Push back to starting position.",
        "Aim for 3 sets of 10 repetitions.",
      ],
      image: "./illustrations/wall_press_up.png",
      category: "Strength",
      difficulty: "Intermediate",
    },
  ],
  balance: [
    {
      title: "Sideways Walking",
      description: "Improves balance and hip strength.",
      instructions: [
        "Stand with feet together, knees slightly bent.",
        "Step sideways in a slow and controlled manner.",
        "Move one foot to the side first.",
        "Move the other to join it.",
        "Perform 10 steps each way.",
      ],
      image: "./illustrations/sideways_walking.png",
      category: "Balance",
      tips: "Keep your back straight and look forward.",
    },
    {
      title: "One Leg Stand",
      description: "Improves static balance and leg strength.",
      instructions: [
        "Stand facing a wall or chair for support.",
        "Lift one leg up, keeping the knee bent.",
        "Hold for 5-10 seconds.",
        "Lower leg and repeat with the other leg.",
        "Aim for 3 repetitions on each leg.",
      ],
      image: "./illustrations/one_leg_stand.png",
      category: "Balance",
      difficulty: "Intermediate",
    },
  ],
  core: [
    {
      title: "Seated Torso Twist",
      description: "Strengthens oblique muscles and improves spinal mobility.",
      instructions: [
        "Sit tall in a sturdy chair with feet flat on the floor.",
        "Place hands on your shoulders with elbows out.",
        "Exhale and gently twist your upper body to the right.",
        "Inhale and return to centre.",
        "Exhale and twist to the left.",
        "Repeat 8-10 times on each side.",
      ],
      image: "./illustrations/seated_torso_twist.png",
      category: "Core Strength",
      tips: "Keep your hips stable on the chair while twisting.",
    },
    {
      title: "Seated Knee Lifts",
      description: "Engages lower abdominal muscles safely.",
      instructions: [
        "Sit upright near the front edge of the chair.",
        "Hold the sides of the chair for support.",
        "Engage your core and lift one knee towards your chest.",
        "Lower slowly and repeat with the other leg.",
        "Perform 10-12 alternating lifts.",
      ],
      image: "./illustrations/seated_knee_lift.png",
      category: "Core Strength",
      tips: "Avoid leaning back as you lift your knee.",
    },
    {
      title: "Seated Side Bends",
      description: "Strengthens side abdominal muscles.",
      instructions: [
        "Sit tall with feet flat on the floor.",
        "Raise your right arm overhead.",
        "Gently lean to the left, feeling a stretch on your right side.",
        "Return to centre and switch arms.",
        "Repeat 8-10 times on each side.",
      ],
      image: "./illustrations/seated_side_bend.png",
      category: "Core Strength",
      tips: "Imagine moving between two panes of glass - don't lean forward or back.",
    },
    {
      title: "Standing March",
      description: "Engages core for stability while moving.",
      instructions: [
        "Stand tall with a chair or wall nearby for support.",
        "Engage your abdominal muscles.",
        "Lift your right knee as high as comfortable.",
        "Lower it and lift your left knee.",
        "March in place for 30-60 seconds.",
      ],
      image: "./illustrations/standing_march.png",
      category: "Core Strength",
      difficulty: "Intermediate",
      tips: "Keep your chest lifted and look straight ahead.",
    },
  ],
  legs: [
    {
      title: "Chair Squats",
      description: "Functional exercise for leg strength and independence.",
      instructions: [
        "Stand in front of a chair with feet hip-width apart.",
        "Extend arms forward for balance.",
        "Push hips back and bend knees to lower towards the chair.",
        "Tap the chair lightly with your buttocks (don't sit fully).",
        "Push through heels to stand back up.",
        "Repeat 8-10 times.",
      ],
      image: "./illustrations/chair_squat.png",
      category: "Legs & Balance",
      difficulty: "Intermediate",
      tips: "Keep knees behind toes as you lower down.",
    },
    {
      title: "Calf Raises",
      description: "Strengthens lower legs and ankles for stability.",
      instructions: [
        "Stand behind a chair holding onto the backrest.",
        "Rise up onto your toes as high as possible.",
        "Hold for a brief second at the top.",
        "Lower heels slowly back to the floor.",
        "Repeat 10-15 times.",
      ],
      image: "./illustrations/calf_raises.png",
      category: "Legs & Balance",
      tips: "Control the movement on the way down.",
    },
    {
      title: "Seated Leg Extensions",
      description: "Strengthens quadriceps (thigh muscles).",
      instructions: [
        "Sit in a chair with back straight.",
        "Slowly extend one leg until it is straight out in front.",
        "Hold for 2-3 seconds while squeezing thigh muscles.",
        "Lower slowly back to the floor.",
        "Repeat 10 times on each leg.",
      ],
      image: "./illustrations/seated_leg_extension.png",
      category: "Legs & Balance",
      tips: "Keep your foot flexed (toes pointing up) at the top.",
    },
    {
      title: "Side Leg Raises",
      description: "Strengthens hip muscles crucial for balance.",
      instructions: [
        "Stand behind a chair for support.",
        "Keep your toes facing forward.",
        "Lift one leg out to the side without leaning your body.",
        "Hold briefly, then lower slowly.",
        "Repeat 10 times on each leg.",
      ],
      image: "./illustrations/side_leg_raise.png",
      category: "Legs & Balance",
      difficulty: "Intermediate",
      tips: "Keep your upper body still and upright.",
    },
    {
      title: "Heel-to-Toe Walk",
      description: "Advanced balance exercise.",
      instructions: [
        "Position your heel just in front of the toes of the other foot.",
        "Select a spot ahead of you and focus on it to keep you steady.",
        "Step forward, placing heel directly in front of toes.",
        "Take 10 steps forward.",
        "Turn around and repeat.",
      ],
      image: "./illustrations/heel_to_toe_walk.png",
      category: "Legs & Balance",
      difficulty: "Advanced",
      tips: "Use a wall for support if needed.",
    },
  ],
  taichi: [
    {
      title: "Wu Chi Stance (Opening)",
      description: "Foundational posture for grounding and centring.",
      instructions: [
        "Stand with feet shoulder-width apart.",
        "Unlock your knees (slight bend).",
        "Relax shoulders down and let arms hang loosely.",
        "Tuck chin slightly and lengthen spine.",
        "Breathe deeply into your belly for 1-2 minutes.",
      ],
      image: "./illustrations/tai_chi_opening.png",
      category: "Adapted Tai Chi",
      tips: "Imagine a string pulling the top of your head towards the sky.",
    },
    {
      title: "Raising Hands",
      description: "Gentle movement to coordinate breath and motion.",
      instructions: [
        "Start in Wu Chi stance.",
        "Inhale and slowly float arms up to shoulder height.",
        "Keep wrists relaxed and elbows slightly heavy.",
        "Exhale and slowly float arms back down.",
        "Repeat 6-8 times with slow, deep breaths.",
      ],
      image: "./illustrations/tai_chi_raising_hands.png",
      category: "Adapted Tai Chi",
      tips: "Move as if your arms are floating in water.",
    },
    {
      title: "Cloud Hands",
      description: "Flowing movement for coordination and weight shifting.",
      instructions: [
        "Stand with feet wider than shoulders.",
        "Shift weight to right leg, turn waist slightly right.",
        "Right hand floats up, left hand floats down.",
        "Shift weight to left leg, turn waist slightly left.",
        "Switch hand positions as you turn.",
        "Continue flowing side to side for 1-2 minutes.",
      ],
      image: "./illustrations/tai_chi_cloud_hands.png",
      category: "Adapted Tai Chi",
      difficulty: "Intermediate",
      tips: "Let the waist turn drive the arm movement.",
    },
    {
      title: "Hold the Ball",
      description:
        "Gentle coordination drill that prepares the arms and waist for flowing forms.",
      instructions: [
        "Stand in Wu Chi stance.",
        "Raise your hands as if holding a large beach ball.",
        "Top palm faces down, bottom palm faces up.",
        "Keep elbows soft and shoulders relaxed.",
        "Hold for 3-4 slow breaths, then switch which hand is on top.",
        "Repeat 4 times.",
      ],
      image: "./illustrations/tai_chi_hold_the_ball.png",
      category: "Adapted Tai Chi",
      tips: "Imagine the ball is light and slightly springy.",
    },
    {
      title: "Parting the Wild Horse's Mane",
      description: "Side-to-side weight shift with a long, relaxed arm stroke.",
      instructions: [
        "Stand with feet a little wider than your hips.",
        "Hold an imaginary ball, right hand on top.",
        "Shift your weight onto the left leg.",
        "Let the right hand float forward to shoulder height as the left hand sinks by the hip.",
        "Return to the ball and switch sides.",
        "Repeat 6 times, 3 on each side.",
      ],
      image: "./illustrations/tai_chi_parting_horses_mane.png",
      category: "Adapted Tai Chi",
      difficulty: "Intermediate",
      tips: "Keep both feet on the floor. Take a tiny step only if you feel steady.",
    },
    {
      title: "White Crane Spreads Wings",
      description:
        "Opens the chest and shoulders while keeping both feet planted.",
      instructions: [
        "Stand with feet hip-width apart, knees soft.",
        "Bring the right hand up beside the ear, palm facing out.",
        "Let the left hand float down by the left hip, palm facing back.",
        "Open the chest gently without arching your back.",
        "Hold for a breath, then switch sides.",
        "Repeat 4-6 times.",
      ],
      image: "./illustrations/tai_chi_white_crane.png",
      category: "Adapted Tai Chi",
      tips: "Keep both feet planted. Use a chair nearby if you feel unsteady.",
    },
    {
      title: "Brush Knee and Push",
      description:
        "Opposite-hand coordination that supports everyday reaching and stepping.",
      instructions: [
        "Stand with feet hip-width apart.",
        "Shift your weight onto the left leg.",
        "Left hand brushes past the left hip (do not bend down).",
        "Right hand pushes softly forward at chest height.",
        "Return to centre and switch sides.",
        "Repeat 6 times, 3 on each side.",
      ],
      image: "./illustrations/tai_chi_brush_knee.png",
      category: "Adapted Tai Chi",
      difficulty: "Intermediate",
      tips: "Stay tall. The brush is a gentle sweep at hip height, not a toe touch.",
    },
    {
      title: "Play the Lute",
      description:
        "Quiet balance and shoulder mobility with the front toes lightly touching.",
      instructions: [
        "Stand with most of your weight on the back (left) foot.",
        "Rest the right toes lightly on the floor in front.",
        "Bring both hands in front of the chest as if holding a small lute.",
        "Soften the elbows and keep the shoulders down.",
        "Hold for 2-3 breaths, then switch the front foot and hands.",
        "Repeat 4 times.",
      ],
      image: "./illustrations/tai_chi_play_the_lute.png",
      category: "Adapted Tai Chi",
      tips: "Keep the front foot touching the floor for balance. Hold a chair if needed.",
    },
    {
      title: "Closing Form",
      description:
        "Settles the practice and returns the body to a calm, grounded stance.",
      instructions: [
        "Stand in Wu Chi stance.",
        "Inhale and slowly raise the arms out to the sides and up.",
        "Turn the palms down at shoulder height.",
        "Exhale and float the arms down in front of the body.",
        "Rest the hands over the lower belly.",
        "Stand quietly for 3 slow breaths.",
      ],
      image: "./illustrations/tai_chi_closing.png",
      category: "Adapted Tai Chi",
      tips: "Finish unhurried and grounded, as if a string still lifts the crown of your head.",
    },
  ],

  // Wording adapted from Sue's "Strong & Steady - Strength 6in6" poster
  // (FFF/Freedom Flow/Printing/6in6-strength-poster.pdf).
  theraband: [
    {
      title: "Seated Row",
      description: "A seated resistance band exercise for the upper back.",
      instructions: [
        "Sit in the front half of your chair with the band around both feet.",
        "Hold one end of the band in each hand.",
        "Pull the band towards you, pushing your elbows backwards as far as is comfortable.",
        "Squeeze your shoulder blades together, keeping your shoulders down.",
        "Slowly move your arms back to the start.",
        "Repeat 8–10 times.",
      ],
      image: "./illustrations/theraband_seated_row.webp",
      category: "TheraBand",
      tips: "Keep sitting tall and avoid leaning backwards as you pull.",
    },
    {
      title: "Chest Press",
      description: "A seated resistance band exercise for the chest and arms.",
      instructions: [
        "Sit in the back of your chair and pass the band around the backrest.",
        "Hold one end of the band in each hand.",
        "Start with your hands at your chest and your elbows at shoulder height.",
        "Push your hands forwards, extending your arms, but do not fully straighten them.",
        "Bring your hands back towards your chest.",
        "Repeat 8–10 times.",
      ],
      image: "./illustrations/theraband_chest_press.webp",
      category: "TheraBand",
      tips: "Make sure the band stays securely around the backrest and does not slip.",
    },
    {
      title: "Bicep Curls",
      description: "A seated resistance band exercise for the arms.",
      instructions: [
        "Sit in the front half of your chair, with the middle of the band beneath your feet.",
        "Hold one end of the band in each hand, with your hands down by your sides.",
        "Keeping your elbows tucked into your sides, bring your hands towards your shoulders, like taking a drink.",
        "Slowly lower your arms back down to your sides.",
        "Repeat 8–10 times.",
      ],
      image: "./illustrations/theraband_bicep_curl.webp",
      category: "TheraBand",
      tips: "Keep both feet firmly on the middle of the band so it stays in place.",
    },
    {
      title: "Leg Extension",
      description: "A seated resistance band exercise for the legs.",
      instructions: [
        "Sit tall, place one foot in the centre of the band and hold one end of the band in each hand.",
        "Raise your knee on the band side and tuck your hands into your hips.",
        "Keeping your hands at your hips, drive your foot forwards until your leg is extended.",
        "Return to the start.",
        "Repeat 8–10 times on each leg.",
      ],
      image: "./illustrations/theraband_leg_extension.webp",
      category: "TheraBand",
      tips: "Keep your other foot flat on the floor to help you stay steady.",
    },
  ],
};
