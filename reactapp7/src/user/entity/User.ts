import { Course } from "@/course/entity/Course";

interface Rating {
  rate: number;
  count: number;
  comment: string;
}

export interface User {
  id: string,
  username: string,
  email: string,
  inscriptedCourses: Course[];
  createdCourses: Course[];
  ratings: Rating[];
  completedCourses: Course[];
}