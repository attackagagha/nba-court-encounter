// prompt-engine.ts

const NBA_STARS = [
  "Stephen Curry",
  "LeBron James",
  "Kevin Durant",
  "Luka Doncic",
  "Giannis Antetokounmpo",
  "Nikola Jokic",
  "Jayson Tatum"
];

const ACTIONS = [
  "executing a mid-air dunk",
  "performing an intense crossover",
  "releasing a buzzer-beater three pointer",
  "driving to the basket with explosive speed",
  "blocking a shot aggressively",
  "doing a fadeaway jumper"
];

const UNIFORMS = [
  "wearing a white home basketball uniform",
  "wearing a black alternate basketball uniform",
  "wearing a vibrant red away basketball uniform",
  "wearing a classic yellow basketball uniform"
];

const MODIFIERS = [
  "hyper-realistic sports photography",
  "stadium lighting",
  "sweat details on skin",
  "motion blur on background",
  "4k resolution",
  "shot on 85mm lens",
  "intense facial expression",
  "crowd cheering in the blurred background",
  "dramatic cinematic lighting"
];

export function generatePrompt(): string {
  const star = NBA_STARS[Math.floor(Math.random() * NBA_STARS.length)];
  const action = ACTIONS[Math.floor(Math.random() * ACTIONS.length)];
  const uniform = UNIFORMS[Math.floor(Math.random() * UNIFORMS.length)];

  return `The person in the reference image is ${action}, ${uniform}, on an NBA basketball court. In the background or defending is NBA superstar ${star}. ${MODIFIERS.join(", ")}. Ensure the face of the main subject matches the reference image perfectly. The overall scene should look like a professional sports photograph captured during a high-stakes playoff game.`;
}
