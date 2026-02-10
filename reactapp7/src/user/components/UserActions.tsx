import { User } from "../entity/User";
import { Course } from "@/course/entity/Course";

interface Rating {
  rate: number;
  count: number;
  comment: string;
}

export const joinCourse = (user: User, course: Course): User => {
    
  const isAlreadyJoined = user.inscriptedCourses.some((courseJoined) => courseJoined.id === course.id);

  if (isAlreadyJoined) return user;

  return {
    ...user,
    inscriptedCourses: [...user.inscriptedCourses, course],
  };
};

export const completeCourse = (user: User, course: Course, rating: Rating): User => {

  return {
    ...user,
    ratings: [...user.ratings, rating],
    completedCourses: [...user.completedCourses, course]
  };
};
