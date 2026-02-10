import { useContext } from "react";
import CourseContext from "../contexts/CourseContext";

export const useCourse = () => {
    const context = useContext(CourseContext);
    if (!context) {
      throw new Error("useCourse debe ser usado dentro de CourseProvider");
    }
    return context;
  }; 