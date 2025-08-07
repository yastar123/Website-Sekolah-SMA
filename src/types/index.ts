export interface User {
  id: string;
  email: string;
  role: 'admin' | 'user';
}

export interface SchoolProfile {
  id: string;
  name: string;
  vision: string;
  mission: string[];
  history: string;
  principal: {
    name: string;
    photo: string;
    message: string;
  };
}

export interface Teacher {
  id: string;
  name: string;
  subject: string;
  photo: string;
  education: string;
  experience: string;
}

export interface Student {
  id: string;
  name: string;
  class: string;
  nis: string;
  photo: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  date: string;
  type: 'academic' | 'event' | 'general';
  priority: 'high' | 'medium' | 'low';
}

export interface News {
  id: string;
  title: string;
  content: string;
  date: string;
  author: string;
  image: string;
  category: string;
}

export interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  image: string;
}

export interface Facility {
  id: string;
  name: string;
  description: string;
  image: string;
  capacity?: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  date: string;
  category: string;
  image: string;
}

export interface Extracurricular {
  id: string;
  name: string;
  description: string;
  instructor: string;
  schedule: string;
  image: string;
}