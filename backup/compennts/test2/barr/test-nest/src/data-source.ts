import { DataSource } from 'typeorm';
import { TasksRepository } from './tasks/dto/tasks.repository';
import { UsersRepository } from './auth/users.repository';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: 'localhost',
  port: 5432,
  username: 'postgres',
  password: 'postgres',
  database: 'task-management',
  entities: [TasksRepository, UsersRepository], // Assicurati di registrare tutte le entità qui
  synchronize: true, // SOLO in sviluppo! In produzione usa le migrazioni
});
