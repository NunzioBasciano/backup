import { DataSource } from 'typeorm';
import { ClassesRepository } from './classes/dto/classes.repository';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: 'localhost',
  port: 5432,
  username: 'postgres',
  password: 'postgres',
  database: 'class-management',
  entities: [ClassesRepository],
  synchronize: true,
});
