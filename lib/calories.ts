export type Gender = "male" | "female" | "other";

export type ActivityLevel =
  | "sedentary"
  | "light"
  | "moderate"
  | "very"
  | "extra";

export const ACTIVITY_MULTIPLIERS: Record<ActivityLevel, number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  very: 1.725,
  extra: 1.9,
};

// Mifflin-St Jeor constant added at the end of the BMR formula.
// "other" uses the midpoint of the male (+5) and female (-161) values.
const GENDER_CONSTANTS: Record<Gender, number> = {
  male: 5,
  female: -161,
  other: -78,
};

export function isGender(value: unknown): value is Gender {
  return typeof value === "string" && value in GENDER_CONSTANTS;
}

export function isActivityLevel(value: unknown): value is ActivityLevel {
  return typeof value === "string" && value in ACTIVITY_MULTIPLIERS;
}

/**
 * Maintenance calories (TDEE) using the Mifflin-St Jeor equation.
 * weight in kg, height in cm, age in years.
 */
export function maintenanceCalories({
  weight,
  height,
  age,
  gender,
  activity,
}: {
  weight: number;
  height: number;
  age: number;
  gender: Gender;
  activity: ActivityLevel;
}): number {
  const bmr = 10 * weight + 6.25 * height - 5 * age + GENDER_CONSTANTS[gender];
  return bmr * ACTIVITY_MULTIPLIERS[activity];
}
