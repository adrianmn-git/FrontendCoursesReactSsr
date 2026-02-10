"use client";

import React, { createContext, useState } from "react";
import { Course } from "../entity/Course";
import { CourseRepository } from "./data/CourseRepository";

type CourseContextType = {
  courses: Course[];
  getCourses: () => void;
  getCourse: (id: string) => Promise<Course | null>;
  updateCourse: (course: Course) => Promise<void>;
  isLoading: boolean;
};


const CourseContext = createContext<CourseContextType | undefined>(undefined);

export const CourseProvider = ({ children }: { children: React.ReactNode }) => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const repository = CourseRepository.live();

  const getCourses = async () => {
    setIsLoading(true);
    const allCourses = await repository.getAll();
    setCourses(allCourses);
    setIsLoading(false);
  };

  const getCourse = async (id: string): Promise<Course | null> => {
    return await repository.get(id);
  };

  const updateCourse = async (course: Course) => {
    const updated = await repository.update(course);
    setCourses((prev) =>
      prev.map((c) => (c.id === updated.id ? updated : c))
    );
  };

  return (
    <CourseContext.Provider value={{ courses, getCourses, getCourse, updateCourse, isLoading }}>{children}</CourseContext.Provider>
  );
};

export default CourseContext;