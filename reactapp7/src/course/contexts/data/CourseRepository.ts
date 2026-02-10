import { CourseDataSource } from './sources/CourseDataSource';
import { Course } from '../../entity/Course';


export class CourseRepository {

  static COURSE_RECORDS = 'COURSE'

  constructor(
    private readonly courseDatasource: CourseDataSource
  ) { }

  public static live(
    networkDatasource: () => CourseDataSource = () =>
      new CourseDataSource()
  ): CourseDataSource {
    return new CourseRepository(
      networkDatasource()
    );
  }

  async getAll(): Promise<Course[]> {
    return await this.courseDatasource.getAll();
  }

  async get(id: string): Promise<Course | null> {
    return await this.courseDatasource.get(id);
  }

  async update(course: Course): Promise<Course> {
    return await this.courseDatasource.update(course);
  }


}