export type LearnerTier = "beginner" | "intermediate" | "mastery";

export type PromptType = "warm_up" | "beyond_greetings" | "fidel_nuance";

export interface LessonCard {
  id: string;
  tier: LearnerTier;
  promptType: PromptType;
  fidel: string;
  phoneticHint: string;
  english: string;
  audioUrl?: string;
  notes?: string;
}