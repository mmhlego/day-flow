export interface Person {
  id: string;
  name: string;
  color: string;
}

export interface TimelineEvent {
  id: string;
  time: string;
  title: string;
  personIds: string[];
  completedAt: string | null;
}

export interface Timeline {
  id: string;
  date: string;
  title: string;
  people: Person[];
  events: TimelineEvent[];
}
