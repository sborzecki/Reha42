export type SurgeryType = 'open' | 'laparoscopic';
export type Mesh = 'yes' | 'no' | 'unknown';

export interface ProfileInput {
  surgeryDate: string;
  surgeryType: SurgeryType;
  defectWidthCm: number;
  mesh: Mesh;
}

export interface ProfileFields {
  surgeryDate: string;
  surgeryType: string;
  defectWidthCm: string;
  mesh: string;
}

export interface Completion {
  programId: string;
  day: number;
  exerciseId: string;
  completed: true;
}

export interface ProgramState {
  schemaVersion: 1;
  programId: string;
  profile: ProfileInput;
  completions: Completion[];
  shownWeeks: number[];
}

export type ProfileErrors = Partial<Record<keyof ProfileFields, string>>;

export interface Exercise {
  id: string;
  name: string;
  instructions: string;
  precautions: string;
  imageAlt: string;
}

export interface StageExercise {
  exerciseId: string;
  suggestedDose: string;
  trackable: boolean;
}

export interface Stage {
  fromDay: number;
  toDay: number;
  title: string;
  exercises: StageExercise[];
}
