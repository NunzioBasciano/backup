import { Column, Entity, PrimaryColumn, PrimaryGeneratedColumn } from 'typeorm';
import { ClassYear } from '../class-year.enum';
import { ClassSection } from '../class-section.enum';

@Entity()
export class ClassType {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  year: ClassYear;

  @Column()
  section: ClassSection;
}
