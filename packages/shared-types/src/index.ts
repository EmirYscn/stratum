export type RenderMode = "clay" | "matcap" | "wire";

export type Difficulty = "beginner" | "intermediate" | "advanced";

export type Category =
  | "anatomy"
  | "character"
  | "creature"
  | "hard surface"
  | "environment"
  | "study";

export interface Annotation {
  stageIndex: number;
  text: string;
}

export interface Stage {
  index: number;
  label: string;
  frameCount: number;
}

export interface PieceMeta {
  id: string;
  title: string;
  artist: string;
  description: string;
  createdAt: string;
  thumbnail: string;
  angleCount: number;
  modes: RenderMode[];
  stages: Stage[];
  model: string;
  tags: string[];
  software: string[];
  renderEngine: string;
  polycount: number;
  duration: number;
  category: Category;
  difficulty: Difficulty;
  series?: string;
  featured?: boolean;
  annotations?: Annotation[];
}
