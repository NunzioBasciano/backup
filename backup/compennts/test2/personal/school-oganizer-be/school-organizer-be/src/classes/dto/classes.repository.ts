import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { ClassType } from './class.entity';

@Injectable()
export class ClassesRepository extends Repository<ClassType> {
  constructor(private dataSource: DataSource) {
    super(ClassType, dataSource.createEntityManager());
  }
}
