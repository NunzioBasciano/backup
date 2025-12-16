import { Student } from 'src/student/student.entity';
import {
  Column,
  Entity,
  JoinTable,
  ManyToMany,
  ObjectIdColumn,
  PrimaryColumn,
} from 'typeorm';

@Entity()
export class Lesson {
  @ObjectIdColumn()
  _id: string;

  @PrimaryColumn()
  id: string;

  @Column()
  name: string;

  @Column()
  startDate: string;

  @Column()
  endDate: string;

  // eslint-disable-next-line @typescript-eslint/no-unsafe-return
  @ManyToMany(() => Student, (student) => student.lessons)
  @JoinTable()
  students: Student[];
}
