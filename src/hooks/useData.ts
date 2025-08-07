import { useLocalStorage } from './useLocalStorage';
import { 
  SchoolProfile, 
  Teacher, 
  Student, 
  Announcement, 
  News, 
  Event, 
  Facility, 
  Achievement, 
  Extracurricular 
} from '../types';
import { 
  schoolProfile as initialProfile,
  teachers as initialTeachers,
  students as initialStudents,
  announcements as initialAnnouncements,
  news as initialNews,
  events as initialEvents,
  facilities as initialFacilities,
  achievements as initialAchievements,
  extracurriculars as initialExtracurriculars
} from '../data/dummy';

export const useData = () => {
  const [schoolProfile, setSchoolProfile] = useLocalStorage<SchoolProfile>('schoolProfile', initialProfile);
  const [teachers, setTeachers] = useLocalStorage<Teacher[]>('teachers', initialTeachers);
  const [students, setStudents] = useLocalStorage<Student[]>('students', initialStudents);
  const [announcements, setAnnouncements] = useLocalStorage<Announcement[]>('announcements', initialAnnouncements);
  const [news, setNews] = useLocalStorage<News[]>('news', initialNews);
  const [events, setEvents] = useLocalStorage<Event[]>('events', initialEvents);
  const [facilities, setFacilities] = useLocalStorage<Facility[]>('facilities', initialFacilities);
  const [achievements, setAchievements] = useLocalStorage<Achievement[]>('achievements', initialAchievements);
  const [extracurriculars, setExtracurriculars] = useLocalStorage<Extracurricular[]>('extracurriculars', initialExtracurriculars);

  // CRUD operations for each entity
  const addTeacher = (teacher: Omit<Teacher, 'id'>) => {
    const newTeacher = { ...teacher, id: Date.now().toString() };
    setTeachers([...teachers, newTeacher]);
  };

  const updateTeacher = (id: string, updatedTeacher: Partial<Teacher>) => {
    setTeachers(teachers.map(t => t.id === id ? { ...t, ...updatedTeacher } : t));
  };

  const deleteTeacher = (id: string) => {
    setTeachers(teachers.filter(t => t.id !== id));
  };

  const addStudent = (student: Omit<Student, 'id'>) => {
    const newStudent = { ...student, id: Date.now().toString() };
    setStudents([...students, newStudent]);
  };

  const updateStudent = (id: string, updatedStudent: Partial<Student>) => {
    setStudents(students.map(s => s.id === id ? { ...s, ...updatedStudent } : s));
  };

  const deleteStudent = (id: string) => {
    setStudents(students.filter(s => s.id !== id));
  };

  const addAnnouncement = (announcement: Omit<Announcement, 'id'>) => {
    const newAnnouncement = { ...announcement, id: Date.now().toString() };
    setAnnouncements([newAnnouncement, ...announcements]);
  };

  const updateAnnouncement = (id: string, updatedAnnouncement: Partial<Announcement>) => {
    setAnnouncements(announcements.map(a => a.id === id ? { ...a, ...updatedAnnouncement } : a));
  };

  const deleteAnnouncement = (id: string) => {
    setAnnouncements(announcements.filter(a => a.id !== id));
  };

  const addNews = (newsItem: Omit<News, 'id'>) => {
    const newNews = { ...newsItem, id: Date.now().toString() };
    setNews([newNews, ...news]);
  };

  const updateNews = (id: string, updatedNews: Partial<News>) => {
    setNews(news.map(n => n.id === id ? { ...n, ...updatedNews } : n));
  };

  const deleteNews = (id: string) => {
    setNews(news.filter(n => n.id !== id));
  };

  const addEvent = (event: Omit<Event, 'id'>) => {
    const newEvent = { ...event, id: Date.now().toString() };
    setEvents([newEvent, ...events]);
  };

  const updateEvent = (id: string, updatedEvent: Partial<Event>) => {
    setEvents(events.map(e => e.id === id ? { ...e, ...updatedEvent } : e));
  };

  const deleteEvent = (id: string) => {
    setEvents(events.filter(e => e.id !== id));
  };

  const addFacility = (facility: Omit<Facility, 'id'>) => {
    const newFacility = { ...facility, id: Date.now().toString() };
    setFacilities([...facilities, newFacility]);
  };

  const updateFacility = (id: string, updatedFacility: Partial<Facility>) => {
    setFacilities(facilities.map(f => f.id === id ? { ...f, ...updatedFacility } : f));
  };

  const deleteFacility = (id: string) => {
    setFacilities(facilities.filter(f => f.id !== id));
  };

  const addAchievement = (achievement: Omit<Achievement, 'id'>) => {
    const newAchievement = { ...achievement, id: Date.now().toString() };
    setAchievements([newAchievement, ...achievements]);
  };

  const updateAchievement = (id: string, updatedAchievement: Partial<Achievement>) => {
    setAchievements(achievements.map(a => a.id === id ? { ...a, ...updatedAchievement } : a));
  };

  const deleteAchievement = (id: string) => {
    setAchievements(achievements.filter(a => a.id !== id));
  };

  const addExtracurricular = (extracurricular: Omit<Extracurricular, 'id'>) => {
    const newExtracurricular = { ...extracurricular, id: Date.now().toString() };
    setExtracurriculars([...extracurriculars, newExtracurricular]);
  };

  const updateExtracurricular = (id: string, updatedExtracurricular: Partial<Extracurricular>) => {
    setExtracurriculars(extracurriculars.map(e => e.id === id ? { ...e, ...updatedExtracurricular } : e));
  };

  const deleteExtracurricular = (id: string) => {
    setExtracurriculars(extracurriculars.filter(e => e.id !== id));
  };

  return {
    // Data
    schoolProfile,
    teachers,
    students,
    announcements,
    news,
    events,
    facilities,
    achievements,
    extracurriculars,
    
    // School Profile
    setSchoolProfile,
    
    // Teachers
    addTeacher,
    updateTeacher,
    deleteTeacher,
    
    // Students
    addStudent,
    updateStudent,
    deleteStudent,
    
    // Announcements
    addAnnouncement,
    updateAnnouncement,
    deleteAnnouncement,
    
    // News
    addNews,
    updateNews,
    deleteNews,
    
    // Events
    addEvent,
    updateEvent,
    deleteEvent,
    
    // Facilities
    addFacility,
    updateFacility,
    deleteFacility,
    
    // Achievements
    addAchievement,
    updateAchievement,
    deleteAchievement,
    
    // Extracurriculars
    addExtracurricular,
    updateExtracurricular,
    deleteExtracurricular,
  };
};