import { DataSource } from 'typeorm';
import { Lesson } from './lesson/lesson.entity';
import { Student } from './student/student.entity';

export const AppDataSource = new DataSource({
  type: 'mongodb',
  url: 'mongodb://localhost/school',
  synchronize: true,
  useUnifiedTopology: true,
  entities: [Lesson, Student],
});
