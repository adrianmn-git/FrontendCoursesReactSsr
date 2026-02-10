import { useContext } from "react";
import CourseContext from "../contexts/UserContext";

export const useUser = () => {
    const context = useContext(CourseContext);
    if (!context) {
      throw new Error("useUser debe ser usado dentro de UserProvider");
    }
    return context;
  }; 