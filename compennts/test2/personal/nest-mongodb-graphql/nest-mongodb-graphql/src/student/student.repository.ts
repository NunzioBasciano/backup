import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { Student } from './student.entity';
import { StudentType } from './student.type';

@Injectable()
export class StudentRepository extends Repository<Student> {
  constructor(private dataSource: DataSource) {
    super(Student, dataSource.createEntityManager());
  }
  async createStudent(studentType: StudentType): Promise<Student> {
    const { firstName, lastName } = studentType;
    const student = this.create({
      firstName,
      lastName,
    });
    await this.save(student);
    return student;
  }
}
