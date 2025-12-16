import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { Lesson } from './lesson.entity';
import { LessonType } from './lesson.type';

@Injectable()
export class LessonRepository extends Repository<Lesson> {
  constructor(private dataSource: DataSource) {
    super(Lesson, dataSource.createEntityManager());
  }
  async createLesson(lessonType: LessonType): Promise<Lesson> {
    const { name, startDate, endDate } = lessonType;
    const lesson = this.create({
      name,
      startDate,
      endDate,
    });
    await this.save(lesson);
    return lesson;
  }
}
