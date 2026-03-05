export interface Topic {
  id: string;
  title: string;
  file: string;
  prompt?: string;
}

export interface Subject {
  id: string;
  title: string;
  description: string;
  topics: Topic[];
}
