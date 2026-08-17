export interface Person {
  id: number;
  name: string;
  color: string;
}

export interface TimelineEvent {
  id: number;
  time: string;
  title: string;
  personIds: number[];
  completedAt: string | null;
}

export interface Timeline {
  date: string;
  title: string;
  people: Person[];
  events: TimelineEvent[];
  nextId: number;
}
