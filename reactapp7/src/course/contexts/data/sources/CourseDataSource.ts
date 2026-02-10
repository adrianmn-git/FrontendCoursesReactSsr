import { Course } from "../../../entity/Course";
import { User } from "../../../../user/entity/User";

export class CourseDataSource {
  async getAll(): Promise<Course[]> {
    try {
      const res = await fetch('https://fakestoreapi.com/products');
      const apiCourses: Course[] = await res.json();

      const userJSON = localStorage.getItem('user');
      let createdCourses: Course[] = [];

      if (userJSON) {
        const user: User = JSON.parse(userJSON);
        createdCourses = user.createdCourses || [];
      }

      return [...apiCourses, ...createdCourses];
    } catch (error) {
      console.error(error);
      return [];
    }
  }

  async get(id: string): Promise<Course | null> {
    try {
      const res = await fetch(`https://fakestoreapi.com/products/${id}`);

      if (!res.ok) throw new Error();

      const course: Course = await res.json();
      return course;
    } catch (error) {
      const userJSON = localStorage.getItem('user');
      if (userJSON) {
        const user: User = JSON.parse(userJSON);
        const createdCourses = user.createdCourses || [];
        const userCourse = createdCourses.find(course => course.id === id);
        return userCourse || null;
      }
      return null;
    }
  }

  async update(course: Course): Promise<Course> {
    const userJSON = localStorage.getItem('user');

    if (!userJSON) throw new Error();

    const user: User = JSON.parse(userJSON);
    const index = user.createdCourses.findIndex((c) => c.id === course.id);

    if (index !== -1) {
      user.createdCourses[index] = course;
      localStorage.setItem('user', JSON.stringify(user));
    }

    return course;
  }

}
