const plans=[
 {title:"Monday · Foundation",focus:"Build movement basics and balanced strength",items:[
  ["Goblet squat","3 × 10"],["Dumbbell bench press","3 × 10"],["Seated cable row","3 × 12"],["Dumbbell Romanian deadlift","2 × 10"],["Plank","3 × 20–30 sec"],["Farmer's carry","2 × 30 sec"]]},
 {title:"Wednesday · Strength",focus:"Develop strength, stability and control",items:[
  ["Leg press","3 × 10"],["Dumbbell shoulder press","3 × 10"],["Lat pulldown","3 × 10"],["Reverse lunge","2 × 10 each leg"],["Hip thrust","2 × 12"],["Pallof press","2 × 12 each side"]]},
 {title:"Friday · Athletic",focus:"Build coordination, muscular endurance and conditioning",items:[
  ["Dumbbell step-up","2 × 10 each leg"],["Incline dumbbell press","3 × 10"],["Chest-supported row","3 × 10"],["Dumbbell Romanian deadlift","2 × 10"],["Lateral raise","2 × 12"],["Dead bug","2 × 10 each side"],["Rowing intervals","6–8 min · 30 sec moderate / 30 sec easy"]]}
];

const guides = {
 "Goblet squat": {
  days: "Mon · A",
  equipment: "1 Dumbbell (or Kettlebell)",
  primary: ["Quadriceps", "Glutes"],
  secondary: ["Core", "Adductors", "Upper Back"],
  diagram: `<svg viewBox="0 0 360 150"><line x1="20" y1="135" x2="340" y2="135" stroke="#2a3850" stroke-width="2"/><text x="85" y="18" fill="#9aabc2" font-size="11" text-anchor="middle">START (Tall &amp; Braced)</text><circle cx="85" cy="36" r="9" fill="none" stroke="#71d6a2" stroke-width="2.5"/><line x1="85" y1="45" x2="85" y2="85" stroke="#71d6a2" stroke-width="2.5"/><line x1="85" y1="85" x2="85" y2="135" stroke="#71d6a2" stroke-width="2.5"/><rect x="91" y="50" width="10" height="14" rx="2" fill="#f5b971"/><line x1="85" y1="54" x2="96" y2="57" stroke="#71d6a2" stroke-width="2.5"/><text x="265" y="18" fill="#9aabc2" font-size="11" text-anchor="middle">BOTTOM (Elbows Inside Knees)</text><circle cx="268" cy="64" r="9" fill="none" stroke="#71d6a2" stroke-width="2.5"/><line x1="266" y1="73" x2="252" y2="106" stroke="#71d6a2" stroke-width="2.5"/><line x1="252" y1="106" x2="282" y2="104" stroke="#71d6a2" stroke-width="2.5"/><line x1="282" y1="104" x2="276" y2="135" stroke="#71d6a2" stroke-width="2.5"/><rect x="273" y="76" width="10" height="14" rx="2" fill="#f5b971"/><line x1="265" y1="80" x2="278" y2="83" stroke="#71d6a2" stroke-width="2.5"/></svg>`,
  caption: "Keep chest proud, heels planted, and drive knees out over your toes.",
  steps: [
   "Hold one dumbbell vertically against your upper chest, cupping the top plate with both palms and tucking your elbows down.",
   "Set your feet slightly wider than shoulder-width with toes angled out 15–30 degrees.",
   "Brace your core, push your hips back slightly, and bend your knees to lower until your thighs are at least parallel to the floor.",
   "Keep your elbows tracking inside your knees at the bottom without letting your heels lift.",
   "Drive evenly through your mid-foot and heel to stand back up tall."
  ],
  breathing: "Inhale deeply into your ribs before descending; hold your brace through the bottom, then exhale as you pass the sticking point on the way up.",
  mistakes: [
["Heels lifting off the floor", "Widen your stance slightly, turn toes out a bit more, or focus on sitting between your hips rather than shifting onto your toes."],
["Knees caving inward", "Actively push your knees outward in line with your second and third toes throughout the entire rep."],
["Lower back rounding at the bottom (butt wink)", "Stop just before your pelvis tucks under and work on ankle and hip mobility during warm-ups."]
],
alternative: "Box Goblet Squat — squat down to lightly tap a flat bench or plyo box to build depth consistency and control."
},
"Dumbbell bench press": {
days: "Mon · A",
equipment: "2 Dumbbells, Flat Bench",
primary: ["Pectorals (Chest)"],
secondary: ["Anterior Deltoids", "Triceps"],
diagram: `<svg viewBox="0 0 360 150"><rect x="30" y="105" width="120" height="10" rx="3" fill="#2a3850"/><line x1="50" y1="115" x2="50" y2="135" stroke="#2a3850" stroke-width="3"/><line x1="130" y1="115" x2="130" y2="135" stroke="#2a3850" stroke-width="3"/><text x="90" y="18" fill="#9aabc2" font-size="11" text-anchor="middle">START (Wrists Stacked)</text><circle cx="48" cy="95" r="8" fill="none" stroke="#71d6a2" stroke-width="2.5"/><line x1="56" y1="98" x2="125" y2="98" stroke="#71d6a2" stroke-width="2.5"/><line x1="78" y1="98" x2="78" y2="54" stroke="#71d6a2" stroke-width="2.5"/><rect x="70" y="46" width="16" height="8" rx="2" fill="#f5b971"/><rect x="210" y="105" width="120" height="10" rx="3" fill="#2a3850"/><line x1="230" y1="115" x2="230" y2="135" stroke="#2a3850" stroke-width="3"/><line x1="310" y1="115" x2="310" y2="135" stroke="#2a3850" stroke-width="3"/><text x="270" y="18" fill="#9aabc2" font-size="11" text-anchor="middle">BOTTOM (45° Elbow Tuck)</text><circle cx="228" cy="95" r="8" fill="none" stroke="#71d6a2" stroke-width="2.5"/><line x1="236" y1="98" x2="305" y2="98" stroke="#71d6a2" stroke-width="2.5"/><polyline points="258,98 258,114 258,86" fill="none" stroke="#71d6a2" stroke-width="2.5"/><rect x="250" y="78" width="16" height="8" rx="2" fill="#f5b971"/></svg>`,
caption: "Keep shoulder blades pinched into the bench and elbows angled ~45° from your torso.",
steps: [
"Sit on the bench with dumbbells on your thighs, then kick them up one by one as you lie back flat.",
"Plant your feet firmly on the floor, lightly arch your upper back, and pull your shoulder blades together and down into the pad.",
"Press the dumbbells over your mid-chest with wrists straight and palms facing forward (or slightly angled in).",
"Lower the weights under control for 2–3 seconds until your elbows dip just below bench level at a 45-degree angle to your ribs.",
"Press smoothly back up along a slight arc until the dumbbells are stacked over your shoulders."
],
breathing: "Inhale as you lower the dumbbells toward your chest; exhale steadily as you press back to the top.",
mistakes: [
["Flaring elbows straight out at 90 degrees", "Tuck elbows to a 45-degree arrow shape relative to your torso to protect your shoulder joints."],
["Bouncing weights at the bottom or clanging them at the top", "Pause briefly at chest level with control and stop just short of colliding the bells at lockout."],
["Feet lifting or shifting during hard reps", "Drive your heels into the floor to create full-body stability."]
],
alternative: "Dumbbell Floor Press — lying on the floor naturally limits elbow depth and teaches shoulder-blade stability."
},
"Seated cable row": {
days: "Mon · A",
equipment: "Cable Row Machine, V-Bar / Neutral Handle",
primary: ["Mid-Back (Rhomboids, Mid-Traps)", "Latissimus Dorsi"],
secondary: ["Rear Deltoids", "Biceps", "Forearms"],
diagram: `<svg viewBox="0 0 360 150"><line x1="20" y1="135" x2="340" y2="135" stroke="#2a3850" stroke-width="2"/><text x="90" y="18" fill="#9aabc2" font-size="11" text-anchor="middle">START (Full Reach, Tall Torso)</text><circle cx="115" cy="52" r="8" fill="none" stroke="#71d6a2" stroke-width="2.5"/><line x1="115" y1="60" x2="115" y2="108" stroke="#71d6a2" stroke-width="2.5"/><polyline points="115,108 75,102 45,115" fill="none" stroke="#71d6a2" stroke-width="2.5"/><line x1="115" y1="72" x2="62" y2="82" stroke="#71d6a2" stroke-width="2.5"/><line x1="25" y1="82" x2="62" y2="82" stroke="#f5b971" stroke-width="2"/><text x="270" y="18" fill="#9aabc2" font-size="11" text-anchor="middle">FINISH (Pull to Lower Ribs)</text><circle cx="295" cy="52" r="8" fill="none" stroke="#71d6a2" stroke-width="2.5"/><line x1="295" y1="60" x2="295" y2="108" stroke="#71d6a2" stroke-width="2.5"/><polyline points="295,108 255,102 225,115" fill="none" stroke="#71d6a2" stroke-width="2.5"/><polyline points="295,72 312,88 286,88" fill="none" stroke="#71d6a2" stroke-width="2.5"/><line x1="205" y1="88" x2="286" y2="88" stroke="#f5b971" stroke-width="2"/></svg>`,
caption: "Initiate by depressing and squeezing your shoulder blades—keep your torso upright without rocking.",
steps: [
"Sit tall on the bench with knees slightly bent, feet braced on the platform, and grip the V-bar with both hands.",
"Start with arms extended forward and shoulders lightly protracted while keeping your chest lifted and spine neutral.",
"Pull your shoulder blades back and down first, then drive your elbows straight back past your ribs.",
"Bring the handle to your lower sternum / upper abdomen, squeezing your mid-back for 1 second.",
"Extend your arms forward slowly until your shoulder blades stretch forward again."
],
breathing: "Exhale as you pull the handle into your torso; inhale as you return the weight under control.",
mistakes: [
["Swinging the torso backward to use momentum", "Keep your torso fixed at a vertical angle; reduce the weight if you have to lean back to finish a rep."],
["Shrugging shoulders toward your ears", "Keep your collarbones wide and press your shoulders down away from your ears throughout the pull."]
],
alternative: "Resistance Band Seated Row — loop a heavy band around a sturdy post or your feet and row with the same upright posture."
},
"Dumbbell Romanian deadlift": {
days: "Mon · A, Fri · C",
equipment: "2 Dumbbells",
primary: ["Hamstrings", "Glutes"],
secondary: ["Erector Spinae (Lower Back)", "Core", "Forearms"],
diagram: `<svg viewBox="0 0 360 150"><line x1="20" y1="135" x2="340" y2="135" stroke="#2a3850" stroke-width="2"/><text x="85" y="18" fill="#9aabc2" font-size="11" text-anchor="middle">START (Soft Knees, Brace)</text><circle cx="85" cy="34" r="8" fill="none" stroke="#71d6a2" stroke-width="2.5"/><line x1="85" y1="42" x2="85" y2="84" stroke="#71d6a2" stroke-width="2.5"/><line x1="85" y1="84" x2="85" y2="135" stroke="#71d6a2" stroke-width="2.5"/><line x1="85" y1="50" x2="90" y2="88" stroke="#71d6a2" stroke-width="2.5"/><rect x="84" y="86" width="12" height="7" rx="2" fill="#f5b971"/><text x="265" y="18" fill="#9aabc2" font-size="11" text-anchor="middle">HINGE (Hips Back, Flat Spine)</text><circle cx="295" cy="64" r="8" fill="none" stroke="#71d6a2" stroke-width="2.5"/><line x1="288" y1="68" x2="245" y2="88" stroke="#71d6a2" stroke-width="2.5"/><polyline points="245,88 254,112 252,135" fill="none" stroke="#71d6a2" stroke-width="2.5"/><line x1="280" y1="72" x2="275" y2="110" stroke="#71d6a2" stroke-width="2.5"/><rect x="269" y="108" width="12" height="7" rx="2" fill="#f5b971"/></svg>`,
caption: "Push your hips straight back as if closing a car door with your glutes; keep dumbbells skimming your legs.",
steps: [
"Stand with feet hip-width apart, toes pointing straight ahead, holding dumbbells in front of your thighs.",
"Unlock your knees slightly (about 15 degrees) and freeze that knee angle for the whole set.",
"Brace your abs, keep your lats engaged so the dumbbells stay close to your legs, and hinge your hips straight backward.",
"Lower the dumbbells down your shins until you feel a deep stretch in your hamstrings (typically mid-shin) while keeping your back completely flat.",
"Drive your hips forward by squeezing your glutes to return to a tall standing position."
],
breathing: "Inhale at the top and brace before hinging; exhale forcefully as you drive your hips forward to stand.",
mistakes: [
["Rounding the lower or upper back to reach lower", "Stop descending the moment your hips stop moving backward—depth is determined by hamstring flexibility, not touching the floor."],
["Turning the lift into a squat by bending the knees more", "Keep your shins nearly vertical; if your knees travel forward over your toes, push your hips back instead."]
],
alternative: "Bodyweight Good Morning (hands behind head) or Kettlebell Deadlift from an elevated step to practice pure hip hinging."
},
"Plank": {
days: "Mon · A",
equipment: "Bodyweight / Mat",
primary: ["Transverse Abdominis", "Rectus Abdominis"],
secondary: ["Obliques", "Glutes", "Serratus Anterior"],
diagram: `<svg viewBox="0 0 360 150"><line x1="20" y1="130" x2="340" y2="130" stroke="#2a3850" stroke-width="2"/><text x="180" y="20" fill="#9aabc2" font-size="11" text-anchor="middle">STRAIGHT LINE: Head · Ribs · Hips · Heels</text><circle cx="85" cy="92" r="8" fill="none" stroke="#71d6a2" stroke-width="2.5"/><polyline points="98,100 98,127 122,127" fill="none" stroke="#71d6a2" stroke-width="2.5"/><line x1="93" y1="96" x2="275" y2="112" stroke="#71d6a2" stroke-width="3"/><line x1="275" y1="112" x2="275" y2="128" stroke="#71d6a2" stroke-width="2.5"/></svg>`,
caption: "Tuck your tailbone slightly, squeeze glutes, and push the floor away with your forearms.",
steps: [
"Place your forearms on the floor with elbows stacked directly beneath your shoulders and hands unclenched.",
"Step both feet back until your legs are straight and feet are hip-width apart.",
"Gently tuck your pelvis under (posterior tilt), squeeze your glutes and quads hard, and brace your abs as if expecting a light punch.",
"Push your forearms into the mat so your upper back is broad rather than sinking between your shoulder blades.",
"Hold steady tension for the prescribed 20–30 seconds without holding your breath."
],
breathing: "Take slow, shallow breaths behind a braced core—inhale through your nose for 3 seconds, exhale tightly through pursed lips for 3–4 seconds.",
mistakes: [
["Hips sagging toward the floor (lower-back arch)", "Squeeze your glutes and pull your belt buckle toward your ribs to flatten your lower back."],
["Hips piked high in the air", "Lower your hips until ears, shoulders, hips, and ankles form a single straight line."]
],
alternative: "Incline Forearm Plank (forearms elevated on a bench) or Knee Plank while building core endurance."
},
"Farmer's carry": {
days: "Mon · A",
equipment: "2 Heavy Dumbbells or Kettlebells",
primary: ["Forearms & Grip", "Upper Trapezius", "Core (Quadratus Lumborum & Obliques)"],
secondary: ["Glutes", "Calves", "Rotator Cuff"],
diagram: `<svg viewBox="0 0 360 150"><line x1="20" y1="135" x2="340" y2="135" stroke="#2a3850" stroke-width="2"/><text x="180" y="18" fill="#9aabc2" font-size="11" text-anchor="middle">TALL POSTURE · CONTROLLED STRIDE</text><circle cx="175" cy="34" r="8" fill="none" stroke="#71d6a2" stroke-width="2.5"/><line x1="175" y1="42" x2="175" y2="85" stroke="#71d6a2" stroke-width="2.5"/><polyline points="175,85 160,110 152,135" fill="none" stroke="#71d6a2" stroke-width="2.5"/><polyline points="175,85 190,110 198,135" fill="none" stroke="#71d6a2" stroke-width="2.5"/><line x1="175" y1="50" x2="175" y2="90" stroke="#71d6a2" stroke-width="2.5"/><rect x="167" y="88" width="16" height="8" rx="2" fill="#f5b971"/></svg>`,
caption: "Walk smoothly with ribs stacked over pelvis—do not let the weights sway or pull you side-to-side.",
steps: [
"Stand between two heavy dumbbells, hinge down with a flat back, grip the handles firmly in the center, and stand up using your legs.",
"Pull your shoulders slightly back and down, lift your chest, and align your head directly over your ribcage.",
"Brace your core tightly so your torso stays level with every step.",
"Walk forward with short, crisp, controlled steps for 30 seconds without letting the dumbbells bang against your thighs.",
"Hinge your hips back to set the weights down safely when finished."
],
breathing: "Maintain steady, rhythmic nasal breathing while keeping your abdominal wall braced against side-to-side sway.",
mistakes: [
["Leaning forward or slumping shoulders", "Think 'crown of the head to the ceiling' and keep your shoulder blades packed down."],
["Rushing with long, sloppy strides", "Use smooth heel-to-toe steps so your core and hips stabilize each footstrike."]
],
alternative: "Lighter Dumbbell Carry or Suitcase Carry (one dumbbell at a time for 15 sec per side) to train anti-lateral flexion."
},
"Leg press": {
days: "Wed · B",
equipment: "45° or Horizontal Leg Press Machine",
primary: ["Quadriceps", "Glutes"],
secondary: ["Hamstrings", "Adductors"],
diagram: `<svg viewBox="0 0 360 150"><line x1="20" y1="135" x2="340" y2="135" stroke="#2a3850" stroke-width="2"/><text x="90" y="18" fill="#9aabc2" font-size="11" text-anchor="middle">START (Soft Knee Lockout)</text><polyline points="45,75 58,112 92,112" fill="none" stroke="#2a3850" stroke-width="4"/><circle cx="46" cy="64" r="7" fill="none" stroke="#71d6a2" stroke-width="2.5"/><polyline points="54,78 58,108 92,108 132,74" fill="none" stroke="#71d6a2" stroke-width="2.5"/><line x1="126" y1="62" x2="142" y2="82" stroke="#f5b971" stroke-width="4"/><text x="270" y="18" fill="#9aabc2" font-size="11" text-anchor="middle">BOTTOM (Hips Glued to Pad)</text><polyline points="225,75 238,112 272,112" fill="none" stroke="#2a3850" stroke-width="4"/><circle cx="226" cy="64" r="7" fill="none" stroke="#71d6a2" stroke-width="2.5"/><polyline points="234,78 238,108 265,86 286,96" fill="none" stroke="#71d6a2" stroke-width="2.5"/><line x1="280" y1="84" x2="296" y2="104" stroke="#f5b971" stroke-width="4"/></svg>`,
caption: "Keep your lower back and tailbone pressed flat against the backrest throughout the full range of motion.",
steps: [
"Sit firmly in the machine with your hips and lower back pressed completely flat against the seat pad.",
"Place your feet shoulder-width apart in the middle of the footplate with toes turned slightly outward.",
"Press the sled up to release the safety catches, keeping a tiny micro-bend in your knees at the top.",
"Lower the platform slowly for 2–3 seconds until your knees reach ~90 degrees (or as deep as possible before your tailbone curls off the seat).",
"Push through your whole foot (especially heels and mid-foot) to return to the start without snapping your knees locked."
],
breathing: "Inhale as you lower the sled toward your chest; exhale as you press the weight back up.",
mistakes: [
["Tailbone curling off the pad at the bottom", "Reduce depth slightly so your pelvis stays anchored against the backrest."],
["Snapping knees into hyperextension at the top", "Stop just shy of full knee lockout to maintain continuous muscle tension and joint safety."],
["Pushing on your knees with your hands", "Grip the side handles firmly to pull your hips down into the seat."]
],
alternative: "Goblet Squat or Bodyweight Squat to a bench if a leg press machine is unavailable."
},
"Dumbbell shoulder press": {
days: "Wed · B",
equipment: "2 Dumbbells, Upright Bench (or Standing)",
primary: ["Anterior & Lateral Deltoids"],
secondary: ["Triceps", "Upper Trapezius", "Core"],
diagram: `<svg viewBox="0 0 360 150"><line x1="20" y1="135" x2="340" y2="135" stroke="#2a3850" stroke-width="2"/><text x="90" y="18" fill="#9aabc2" font-size="11" text-anchor="middle">START (Ear Level, 30° Plane)</text><circle cx="90" cy="48" r="8" fill="none" stroke="#71d6a2" stroke-width="2.5"/><line x1="90" y1="56" x2="90" y2="102" stroke="#71d6a2" stroke-width="2.5"/><line x1="90" y1="102" x2="90" y2="135" stroke="#71d6a2" stroke-width="2.5"/><polyline points="90,64 68,72 68,50" fill="none" stroke="#71d6a2" stroke-width="2.5"/><rect x="60" y="43" width="15" height="7" rx="2" fill="#f5b971"/><text x="270" y="18" fill="#9aabc2" font-size="11" text-anchor="middle">FINISH (Ribs Down, Biceps by Ears)</text><circle cx="270" cy="48" r="8" fill="none" stroke="#71d6a2" stroke-width="2.5"/><line x1="270" y1="56" x2="270" y2="102" stroke="#71d6a2" stroke-width="2.5"/><line x1="270" y1="102" x2="270" y2="135" stroke="#71d6a2" stroke-width="2.5"/><line x1="278" y1="62" x2="278" y2="28" stroke="#71d6a2" stroke-width="2.5"/><rect x="270" y="21" width="15" height="7" rx="2" fill="#f5b971"/></svg>`,
caption: "Keep elbows slightly in front of your torso (scapular plane) and avoid flaring your lower ribs.",
steps: [
"Sit on an upright bench with back support (or stand with feet shoulder-width apart and glutes squeezed).",
"Bring the dumbbells to shoulder height just outside your ears, with elbows angled ~30 degrees forward of your torso.",
"Brace your abs so your lower ribs stay tucked down rather than flaring upward.",
"Press the dumbbells straight overhead until your arms are extended and biceps are beside your ears.",
"Lower the weights under control back to ear/chin level."
],
breathing: "Inhale and brace your core before pressing; exhale as the dumbbells pass forehead height.",
mistakes: [
["Over-arching the lower back to push the weight up", "Keep your lower back against the pad (or squeeze glutes if standing) and lower the weight if your ribs flare."],
["Elbows flared straight out to the sides", "Angle your elbows slightly forward in the scapular plane for smoother, pain-free shoulder mechanics."]
],
alternative: "Landmine Press or Half-Kneeling Single-Arm Dumbbell Press for easier core and shoulder alignment."
},
"Lat pulldown": {
days: "Wed · B",
equipment: "Lat Pulldown Cable Machine, Wide/Medium Bar",
primary: ["Latissimus Dorsi"],
secondary: ["Teres Major", "Mid/Lower Traps", "Biceps", "Rear Deltoids"],
diagram: `<svg viewBox="0 0 360 150"><line x1="20" y1="135" x2="340" y2="135" stroke="#2a3850" stroke-width="2"/><text x="90" y="18" fill="#9aabc2" font-size="11" text-anchor="middle">START (Full Overhead Stretch)</text><line x1="65" y1="30" x2="115" y2="30" stroke="#f5b971" stroke-width="3"/><circle cx="90" cy="58" r="8" fill="none" stroke="#71d6a2" stroke-width="2.5"/><line x1="90" y1="66" x2="90" y2="108" stroke="#71d6a2" stroke-width="2.5"/><polyline points="90,108 112,108 112,135" fill="none" stroke="#71d6a2" stroke-width="2.5"/><line x1="82" y1="70" x2="72" y2="30" stroke="#71d6a2" stroke-width="2.5"/><line x1="98" y1="70" x2="108" y2="30" stroke="#71d6a2" stroke-width="2.5"/><text x="270" y="18" fill="#9aabc2" font-size="11" text-anchor="middle">FINISH (Bar to Upper Chest)</text><circle cx="270" cy="58" r="8" fill="none" stroke="#71d6a2" stroke-width="2.5"/><line x1="270" y1="66" x2="264" y2="108" stroke="#71d6a2" stroke-width="2.5"/><polyline points="264,108 288,108 288,135" fill="none" stroke="#71d6a2" stroke-width="2.5"/><line x1="245" y1="74" x2="295" y2="74" stroke="#f5b971" stroke-width="3"/><polyline points="266,70 250,86 256,74" fill="none" stroke="#71d6a2" stroke-width="2.5"/></svg>`,
caption: "Drive your elbows down toward your back pockets and bring the bar to your collarbone.",
steps: [
"Adjust the thigh pad snugly over your legs so your hips stay anchored, and grip the bar slightly wider than shoulder-width.",
"Sit tall with a slight 10–15 degree lean back and lift your chest toward the bar.",
"Initiate the pull by depressing your shoulder blades down away from your ears.",
"Drive your elbows straight down toward your sides until the bar touches your upper chest / collarbone.",
"Control the bar back up until your arms are fully extended and your lats get a clean stretch."
],
breathing: "Exhale as you pull the bar down to your collarbone; inhale as you extend your arms back overhead.",
mistakes: [
["Pulling the bar behind the neck", "Always pull in front of your face to your upper chest to protect your cervical spine and shoulders."],
["Leaning far back into a horizontal row", "Keep your torso steady at a slight angle and let your lats do the pulling rather than body weight."]
],
alternative: "Neutral-Grip (Close-Grip) Pulldown or Band-Assisted Pull-Up."
},
"Reverse lunge": {
days: "Wed · B",
equipment: "Bodyweight or 2 Dumbbells",
primary: ["Quadriceps", "Glutes"],
secondary: ["Hamstrings", "Adductors", "Core"],
diagram: `<svg viewBox="0 0 360 150"><line x1="20" y1="135" x2="340" y2="135" stroke="#2a3850" stroke-width="2"/><text x="85" y="18" fill="#9aabc2" font-size="11" text-anchor="middle">START (Hip-Width Stance)</text><circle cx="85" cy="34" r="8" fill="none" stroke="#71d6a2" stroke-width="2.5"/><line x1="85" y1="42" x2="85" y2="85" stroke="#71d6a2" stroke-width="2.5"/><line x1="85" y1="85" x2="85" y2="135" stroke="#71d6a2" stroke-width="2.5"/><text x="265" y="18" fill="#9aabc2" font-size="11" text-anchor="middle">BOTTOM (90°/90° Split Stance)</text><circle cx="272" cy="52" r="8" fill="none" stroke="#71d6a2" stroke-width="2.5"/><line x1="270" y1="60" x2="266" y2="96" stroke="#71d6a2" stroke-width="2.5"/><polyline points="266,96 296,96 296,135" fill="none" stroke="#71d6a2" stroke-width="2.5"/><polyline points="266,96 242,126 226,126" fill="none" stroke="#71d6a2" stroke-width="2.5"/></svg>`,
caption: "Step back onto 'train tracks' (not a tightrope) and drive through your front heel to stand.",
steps: [
"Stand tall with feet hip-width apart, holding dumbbells at your sides (or hands on hips).",
"Step one foot straight backward onto the ball of your foot, maintaining hip-width spacing for balance.",
"Lower your back knee smoothly toward the floor until both knees form roughly 90-degree angles.",
"Keep your front shin nearly vertical and your torso upright with a slight natural forward lean.",
"Push firmly through your front whole foot to bring your back leg forward to the starting position."
],
breathing: "Inhale as you step back and lower your knee; exhale as you drive through the front leg to stand.",
mistakes: [
["Stepping directly behind the front foot (tightrope stance)", "Step straight back in line with your hip so you have a stable base of support."],
["Pushing off the back toes instead of the front leg", "Keep ~80% of your weight on your front leg so the front glute and quad do the work."]
],
alternative: "Split Squat (stationary feet) or Assisted Reverse Lunge lightly holding a rack/wall for balance."
},
"Hip thrust": {
days: "Wed · B",
equipment: "Bench, Barbell or Dumbbell, Pad",
primary: ["Gluteus Maximus"],
secondary: ["Hamstrings", "Core", "Adductors"],
diagram: `<svg viewBox="0 0 360 150"><line x1="20" y1="135" x2="340" y2="135" stroke="#2a3850" stroke-width="2"/><rect x="35" y="92" width="45" height="43" fill="#2a3850"/><text x="95" y="18" fill="#9aabc2" font-size="11" text-anchor="middle">START (Hips Hinged Low)</text><circle cx="72" cy="78" r="7" fill="none" stroke="#71d6a2" stroke-width="2.5"/><polyline points="78,86 96,122 124,102 132,135" fill="none" stroke="#71d6a2" stroke-width="2.5"/><rect x="205" y="92" width="45" height="43" fill="#2a3850"/><text x="275" y="18" fill="#9aabc2" font-size="11" text-anchor="middle">TOP (Tabletop, Vertical Shins)</text><circle cx="240" cy="82" r="7" fill="none" stroke="#71d6a2" stroke-width="2.5"/><polyline points="247,88 298,88 298,135" fill="none" stroke="#71d6a2" stroke-width="2.5"/><circle cx="272" cy="84" r="5" fill="#f5b971"/></svg>`,
caption: "Keep your chin tucked and eyes forward so your ribs stay down and your glutes do the lockout.",
steps: [
"Sit on the floor with your upper back (just below the shoulder blades) resting against the edge of a sturdy bench.",
"Place a dumbbell or padded barbell across your hip crease and plant your feet flat, hip-width apart.",
"Position your feet so that when your hips rise, your shins are vertical (90-degree knee angle).",
"Tuck your chin slightly toward your chest, brace your ribs down, and drive through your heels to lift your hips into a flat tabletop.",
"Squeeze your glutes hard for 1 full second at the top, then hinge down under control."
],
breathing: "Inhale at the bottom; exhale forcefully as you drive your hips up and squeeze your glutes.",
mistakes: [
["Hyperextending the lower back at the top", "Keep your gaze forward (not at the ceiling) and tuck your pelvis slightly at lockout."],
["Feet placed too close or too far away", "If you feel it mostly in your quads, move feet forward 2 inches; if in hamstrings, bring feet back 2 inches."]
],
alternative: "Floor Glute Bridge — perform the exact same hip extension lying flat on the mat."
},
"Pallof press": {
days: "Wed · B",
equipment: "Cable Machine (Chest Height) or Resistance Band",
primary: ["Obliques", "Transverse Abdominis"],
secondary: ["Glutes", "Rectus Abdominis", "Shoulders"],
diagram: `<svg viewBox="0 0 360 150"><line x1="20" y1="135" x2="340" y2="135" stroke="#2a3850" stroke-width="2"/><text x="95" y="18" fill="#9aabc2" font-size="11" text-anchor="middle">START (Hands at Sternum)</text><circle cx="105" cy="36" r="8" fill="none" stroke="#71d6a2" stroke-width="2.5"/><line x1="105" y1="44" x2="105" y2="90" stroke="#71d6a2" stroke-width="2.5"/><polyline points="96,90 92,135" fill="none" stroke="#71d6a2" stroke-width="2.5"/><polyline points="114,90 118,135" fill="none" stroke="#71d6a2" stroke-width="2.5"/><line x1="30" y1="64" x2="105" y2="64" stroke="#f5b971" stroke-width="2"/><text x="265" y="18" fill="#9aabc2" font-size="11" text-anchor="middle">PRESS (Resist Sideways Pull)</text><circle cx="275" cy="36" r="8" fill="none" stroke="#71d6a2" stroke-width="2.5"/><line x1="275" y1="44" x2="275" y2="90" stroke="#71d6a2" stroke-width="2.5"/><polyline points="266,90 262,135" fill="none" stroke="#71d6a2" stroke-width="2.5"/><polyline points="284,90 288,135" fill="none" stroke="#71d6a2" stroke-width="2.5"/><line x1="200" y1="64" x2="275" y2="64" stroke="#f5b971" stroke-width="2"/><circle cx="275" cy="64" r="4" fill="#71d6a2"/></svg>`,
caption: "Press straight out from the center of your chest—do not let the cable twist your shoulders or hips.",
steps: [
"Set a cable handle at sternum height, stand sideways to the machine, and step out until there is steady tension.",
"Set your feet shoulder-width apart with soft knees, glutes squeezed, and abs braced.",
"Hold the handle with both hands tight against the center of your chest.",
"Press your hands straight forward until your elbows are fully extended, resisting the sideways rotational pull.",
"Pause for 1–2 seconds with arms extended, then bring your hands slowly back to your sternum."
],
breathing: "Inhale at your chest; exhale steadily as you press straight out and hold the anti-rotation brace.",
mistakes: [
["Allowing the cable to pull your hands toward the machine", "Use a lighter weight so your hands move in a dead-straight line out from your sternum."],
["Shrugging shoulders or leaning sideways", "Keep your shoulders level and hips squared straight ahead."]
],
alternative: "Resistance Band Pallof Press anchored to a rack or doorframe."
},
"Dumbbell step-up": {
days: "Fri · C",
equipment: "Plyo Box or Bench (Knee Height or Lower), 2 Dumbbells",
primary: ["Quadriceps", "Glutes"],
secondary: ["Hamstrings", "Calves", "Core Stabilizers"],
diagram: `<svg viewBox="0 0 360 150"><line x1="20" y1="135" x2="340" y2="135" stroke="#2a3850" stroke-width="2"/><rect x="105" y="98" width="50" height="37" fill="#2a3850"/><text x="90" y="18" fill="#9aabc2" font-size="11" text-anchor="middle">START (Whole Foot on Box)</text><circle cx="88" cy="40" r="8" fill="none" stroke="#71d6a2" stroke-width="2.5"/><line x1="88" y1="48" x2="90" y2="88" stroke="#71d6a2" stroke-width="2.5"/><line x1="90" y1="88" x2="86" y2="135" stroke="#71d6a2" stroke-width="2.5"/><polyline points="90,88 122,74 122,98" fill="none" stroke="#71d6a2" stroke-width="2.5"/><rect x="275" y="98" width="50" height="37" fill="#2a3850"/><text x="270" y="18" fill="#9aabc2" font-size="11" text-anchor="middle">TOP (Controlled 2-Sec Descent)</text><circle cx="298" cy="22" r="7" fill="none" stroke="#71d6a2" stroke-width="2.5"/><line x1="298" y1="29" x2="298" y2="62" stroke="#71d6a2" stroke-width="2.5"/><line x1="298" y1="62" x2="298" y2="98" stroke="#71d6a2" stroke-width="2.5"/></svg>`,
caption: "Drive through the top heel without bouncing off your back foot, and lower down slowly.",
steps: [
"Stand facing a sturdy box or bench (12–18 inches high) holding dumbbells at your sides.",
"Place your entire working foot flat onto the center of the box.",
"Lean your torso slightly forward over your front foot and drive straight through that heel to stand all the way up on the box.",
"Tap your trailing foot lightly on top of the box without slamming it down.",
"Lower your trailing foot back to the floor over a controlled 2-second count, keeping your knee aligned over your toes."
],
breathing: "Inhale before stepping up; exhale as you drive through the elevated leg to stand on top.",
mistakes: [
["Pushing off the floor with the back calf (springboarding)", "Keep your bottom toes pulled up slightly so your top leg does 100% of the work."],
["Dropping quickly to the floor on the way down", "Control the descent—lowering slowly builds eccentric knee stability and balance."]
],
alternative: "Low Step-Up (6–10 inch step) or Bodyweight Step-Up holding onto a rack lightly for balance."
},
"Incline dumbbell press": {
days: "Fri · C",
equipment: "2 Dumbbells, Adjustable Bench (30–45°)",
primary: ["Upper Pectorals (Clavicular Chest)", "Anterior Deltoids"],
secondary: ["Triceps"],
diagram: `<svg viewBox="0 0 360 150"><line x1="20" y1="135" x2="340" y2="135" stroke="#2a3850" stroke-width="2"/><polyline points="45,75 88,112 130,112" fill="none" stroke="#2a3850" stroke-width="4"/><text x="90" y="18" fill="#9aabc2" font-size="11" text-anchor="middle">30–45° BENCH ANGLE</text><circle cx="52" cy="60" r="7" fill="none" stroke="#71d6a2" stroke-width="2.5"/><line x1="58" y1="66" x2="94" y2="100" stroke="#71d6a2" stroke-width="2.5"/><line x1="72" y1="78" x2="72" y2="38" stroke="#71d6a2" stroke-width="2.5"/><rect x="64" y="31" width="16" height="7" rx="2" fill="#f5b971"/><polyline points="225,75 268,112 310,112" fill="none" stroke="#2a3850" stroke-width="4"/><text x="270" y="18" fill="#9aabc2" font-size="11" text-anchor="middle">BOTTOM (Upper Chest Level)</text><circle cx="232" cy="60" r="7" fill="none" stroke="#71d6a2" stroke-width="2.5"/><line x1="238" y1="66" x2="274" y2="100" stroke="#71d6a2" stroke-width="2.5"/><polyline points="252,78 242,92 252,66" fill="none" stroke="#71d6a2" stroke-width="2.5"/><rect x="244" y="59" width="16" height="7" rx="2" fill="#f5b971"/></svg>`,
caption: "Set the bench to 30–45° (two notches up) and press vertically over your upper chest.",
steps: [
"Set an adjustable bench to a 30-to-45-degree incline (avoid setting it too steep, which turns it into a shoulder press).",
"Sit back with feet planted, shoulder blades retracted into the pad, and dumbbells held above your collarbone.",
"Lower the dumbbells under control until they reach the sides of your upper chest with elbows angled at 45 degrees.",
"Press the weights smoothly back up until your arms are extended directly above your upper chest."
],
breathing: "Inhale as you lower the dumbbells to your upper chest; exhale as you press back to lockout.",
mistakes: [
["Setting the bench angle too high (60°+)", "Keep the backrest at 30–45° so your upper chest remains the primary driver."],
["Hips sliding forward off the seat", "Press your feet into the floor to keep your glutes and upper back firmly planted."]
],
alternative: "Low-Incline Push-Up (hands on bench) or Flat Dumbbell Bench Press."
},
"Chest-supported row": {
days: "Fri · C",
equipment: "2 Dumbbells, Incline Bench (30–45°)",
primary: ["Mid-Back (Rhomboids, Traps)", "Latissimus Dorsi"],
secondary: ["Rear Deltoids", "Biceps"],
diagram: `<svg viewBox="0 0 360 150"><line x1="20" y1="135" x2="340" y2="135" stroke="#2a3850" stroke-width="2"/><polyline points="115,65 65,112 40,112" fill="none" stroke="#2a3850" stroke-width="4"/><text x="90" y="18" fill="#9aabc2" font-size="11" text-anchor="middle">START (Chest on Pad)</text><circle cx="116" cy="50" r="7" fill="none" stroke="#71d6a2" stroke-width="2.5"/><line x1="110" y1="56" x2="72" y2="95" stroke="#71d6a2" stroke-width="2.5"/><line x1="96" y1="68" x2="96" y2="112" stroke="#71d6a2" stroke-width="2.5"/><rect x="89" y="110" width="14" height="7" rx="2" fill="#f5b971"/><polyline points="295,65 245,112 220,112" fill="none" stroke="#2a3850" stroke-width="4"/><text x="270" y="18" fill="#9aabc2" font-size="11" text-anchor="middle">FINISH (Elbows Driven Back)</text><circle cx="296" cy="50" r="7" fill="none" stroke="#71d6a2" stroke-width="2.5"/><line x1="290" y1="56" x2="252" y2="95" stroke="#71d6a2" stroke-width="2.5"/><polyline points="276,68 258,76 266,92" fill="none" stroke="#71d6a2" stroke-width="2.5"/><rect x="259" y="90" width="14" height="7" rx="2" fill="#f5b971"/></svg>`,
caption: "Keep your sternum glued to the bench pad so there is zero lower-back momentum.",
steps: [
"Set an incline bench to 30–45 degrees and lie face-down with your chest supported on the pad and chin just over the top edge.",
"Plant your feet wide on the floor behind you and let the dumbbells hang straight down with palms facing each other.",
"Squeeze your shoulder blades together and drive your elbows back toward your hips.",
"Pause for 1 second at the top with your chest still resting on the pad, then lower the weights slowly."
],
breathing: "Exhale as you row the dumbbells toward your hips; inhale as you lower them to full arm extension.",
mistakes: [
["Lifting your chest off the pad on every rep", "Keep your sternum in contact with the bench throughout the entire set to isolate your upper back."],
["Pulling with your wrists curled inward", "Keep wrists neutral and imagine pulling from your elbows."]
],
alternative: "Single-Arm Dumbbell Row with one hand and knee braced on a flat bench."
},
"Lateral raise": {
days: "Fri · C",
equipment: "2 Light Dumbbells",
primary: ["Lateral (Side) Deltoids"],
secondary: ["Upper Trapezius", "Supraspinatus"],
diagram: `<svg viewBox="0 0 360 150"><line x1="20" y1="135" x2="340" y2="135" stroke="#2a3850" stroke-width="2"/><text x="90" y="18" fill="#9aabc2" font-size="11" text-anchor="middle">START (Slight Torso Lean)</text><circle cx="90" cy="36" r="8" fill="none" stroke="#71d6a2" stroke-width="2.5"/><line x1="90" y1="44" x2="90" y2="90" stroke="#71d6a2" stroke-width="2.5"/><line x1="84" y1="90" x2="82" y2="135" stroke="#71d6a2" stroke-width="2.5"/><line x1="96" y1="90" x2="98" y2="135" stroke="#71d6a2" stroke-width="2.5"/><line x1="78" y1="52" x2="72" y2="88" stroke="#71d6a2" stroke-width="2.5"/><line x1="102" y1="52" x2="108" y2="88" stroke="#71d6a2" stroke-width="2.5"/><text x="270" y="18" fill="#9aabc2" font-size="11" text-anchor="middle">TOP (Shoulder Height, Lead Elbows)</text><circle cx="270" cy="36" r="8" fill="none" stroke="#71d6a2" stroke-width="2.5"/><line x1="270" y1="44" x2="270" y2="90" stroke="#71d6a2" stroke-width="2.5"/><line x1="264" y1="90" x2="262" y2="135" stroke="#71d6a2" stroke-width="2.5"/><line x1="276" y1="90" x2="278" y2="135" stroke="#71d6a2" stroke-width="2.5"/><line x1="258" y1="52" x2="218" y2="52" stroke="#71d6a2" stroke-width="2.5"/><line x1="282" y1="52" x2="322" y2="52" stroke="#71d6a2" stroke-width="2.5"/><rect x="210" y="48" width="8" height="8" rx="2" fill="#f5b971"/><rect x="322" y="48" width="8" height="8" rx="2" fill="#f5b971"/></svg>`,
caption: "Reach out wide toward the walls rather than lifting up; stop at shoulder height.",
steps: [
"Stand tall with feet hip-width apart, holding light dumbbells at your sides with a soft bend in your elbows.",
"Hinge forward at the hips by just 5–10 degrees and keep your shoulders pressed down away from your ears.",
"Lead with your elbows and raise both arms out to the sides (angled ~20 degrees forward) until your hands reach shoulder height.",
"Keep your palms facing the floor (or pinky level with thumb—do not tilt thumbs down).",
"Lower the weights slowly over 2–3 seconds without letting them bounce off your thighs."
],
breathing: "Exhale as you raise the dumbbells out to shoulder height; inhale as you lower them slowly.",
mistakes: [
["Using heavy weights and swinging your hips", "Lateral raises respond best to strict, lightweight control—use a weight you can pause smoothly at the top."],
["Shrugging your traps up toward your ears", "Think about pushing the dumbbells out toward the side walls rather than lifting them upward."]
],
alternative: "Cable Lateral Raise (set at lowest pulley) or Seated Dumbbell Lateral Raise to eliminate body momentum."
},
"Dead bug": {
days: "Fri · C",
equipment: "Bodyweight / Mat",
primary: ["Transverse Abdominis", "Rectus Abdominis"],
secondary: ["Obliques", "Hip Flexors", "Pelvic Floor"],
diagram: `<svg viewBox="0 0 360 150"><line x1="20" y1="130" x2="340" y2="130" stroke="#2a3850" stroke-width="2"/><text x="90" y="18" fill="#9aabc2" font-size="11" text-anchor="middle">START (Lower Back Flat on Mat)</text><circle cx="52" cy="118" r="8" fill="none" stroke="#71d6a2" stroke-width="2.5"/><line x1="60" y1="122" x2="115" y2="122" stroke="#71d6a2" stroke-width="3"/><line x1="72" y1="122" x2="72" y2="85" stroke="#71d6a2" stroke-width="2.5"/><polyline points="115,122 115,92 142,92" fill="none" stroke="#71d6a2" stroke-width="2.5"/><text x="270" y="18" fill="#9aabc2" font-size="11" text-anchor="middle">EXTEND (Opposite Arm &amp; Leg)</text><circle cx="222" cy="118" r="8" fill="none" stroke="#71d6a2" stroke-width="2.5"/><line x1="230" y1="122" x2="285" y2="122" stroke="#71d6a2" stroke-width="3"/><line x1="242" y1="122" x2="205" y2="118" stroke="#71d6a2" stroke-width="2.5"/><line x1="285" y1="122" x2="332" y2="118" stroke="#71d6a2" stroke-width="2.5"/><polyline points="285,122 285,92 310,92" fill="none" stroke="#71d6a2" stroke-width="2.5"/></svg>`,
caption: "Press your lower back into the floor like you are squishing a grape underneath your waist.",
steps: [
"Lie flat on your back with your arms pointing straight toward the ceiling and knees bent at 90 degrees directly over your hips.",
"Exhale fully to pull your ribs down and press your lower back firmly into the floor (eliminate any gap under your waist).",
"Slowly extend your right leg straight out just above the floor while simultaneously reaching your left arm overhead.",
"Keep your lower back glued to the mat—stop lowering your leg the instant you feel your back begin to arch.",
"Return both limbs to the center, then repeat on the opposite arm and leg."
],
breathing: "Exhale slowly and completely as you extend the opposite arm and leg; inhale as you return to the starting position.",
mistakes: [
["Lower back arching off the floor as the leg lowers", "Don't lower your heel as close to the floor—only extend as far as your abs can keep your spine pinned flat."],
["Moving too fast", "Take 3 seconds out and 2 seconds back; slow tempo creates deep core stability."]
],
alternative: "Heel Taps (keep arms resting on the floor and tap one heel to the ground at a time)."
},
"Rowing intervals": {
days: "Fri · C",
equipment: "Rowing Ergometer (Concept2 or similar)",
primary: ["Cardiovascular System", "Full-Body Posterior Chain & Quads"],
secondary: ["Lats", "Mid-Back", "Core", "Calves"],
diagram: `<svg viewBox="0 0 360 150"><line x1="20" y1="135" x2="340" y2="135" stroke="#2a3850" stroke-width="2"/><text x="90" y="18" fill="#9aabc2" font-size="11" text-anchor="middle">CATCH (Shins Vertical, Forward Hinge)</text><circle cx="72" cy="54" r="8" fill="none" stroke="#71d6a2" stroke-width="2.5"/><line x1="70" y1="62" x2="58" y2="104" stroke="#71d6a2" stroke-width="2.5"/><polyline points="58,104 96,76 96,118" fill="none" stroke="#71d6a2" stroke-width="2.5"/><line x1="68" y1="70" x2="112" y2="76" stroke="#71d6a2" stroke-width="2.5"/><text x="270" y="18" fill="#9aabc2" font-size="11" text-anchor="middle">FINISH (Legs → Body → Arms)</text><circle cx="298" cy="56" r="8" fill="none" stroke="#71d6a2" stroke-width="2.5"/><line x1="295" y1="64" x2="282" y2="106" stroke="#71d6a2" stroke-width="2.5"/><line x1="282" y1="106" x2="225" y2="116" stroke="#71d6a2" stroke-width="2.5"/><polyline points="292,72 308,88 282,88" fill="none" stroke="#71d6a2" stroke-width="2.5"/></svg>`,
caption: "Drive sequence: 1) Legs push → 2) Hips hinge back → 3) Arms pull. Reverse on recovery: Arms → Body → Legs.",
steps: [
"Set the damper between 3 and 5, strap your feet snugly across the widest part of your foot, and sit tall.",
"Catch: Compress knees until shins are vertical, hinge forward slightly from the hips with arms straight.",
"Drive (1 count): Push hard through your legs first, then swing your torso slightly back (to 11 o'clock), then pull the handle to your lower ribs.",
"Recovery (2 counts): Extend your arms forward first, hinge your torso forward from the hips, then bend your knees to slide back to the catch.",
"Alternate 30 seconds at a crisp, moderate pace (24–28 strokes/min) with 30 seconds of easy, relaxed paddling for 6–8 minutes."
],
breathing: "Exhale sharply as you finish the pull at your lower ribs; take 1–2 relaxed breaths during the recovery slide forward.",
mistakes: [
["Bending knees before hands clear them on the return", "Follow 'Arms → Body → Legs' on the recovery so the handle moves in a smooth horizontal line without hopping over your knees."],
["Setting the damper to 10", "A damper setting of 3–5 mimics water resistance best and protects your lower back during intervals."]
],
alternative: "Stationary Bike or Brisk Incline Treadmill Walk intervals (30 sec moderate / 30 sec easy for 6–8 min)."
}
};
