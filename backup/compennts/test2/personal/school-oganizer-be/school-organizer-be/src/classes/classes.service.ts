import { BadRequestException, Injectable } from '@nestjs/common';
import { ClassesRepository } from './dto/classes.repository';
import { ClassType } from './dto/class.entity';
import { isUUID } from 'class-validator';

@Injectable()
export class ClassesService {
  constructor(private classRepository: ClassesRepository) {}
  // getAllClasses(): ClassType[] {
  //   return this.classes;
  // }
  // getClassesWithFilter(filterDto: getTaskFilterDto): ClassType[] {
  //   const { year, section } = filterDto;
  //   let classes = this.getAllClasses();
  //   if (year) {
  //     classes = classes.filter((el) => el.year === year);
  //   }
  //   if (section) {
  //     classes = classes.filter((el) => el.section === section);
  //   }
  //   return classes;
  // }
  getClassById(id: string): Promise<ClassType | null> {
    if (!isUUID(id)) {
      throw new BadRequestException(`Invalid UUID format: ${id}`);
    }
    const classFound = this.classRepository.findOne({ where: { id } });
    if (!classFound) {
      throw new BadRequestException(`Class with ID ${id} not found`);
    }
    return classFound;
  }
  // createClass(createClassDto: CreateClassDto): ClassType {
  //   const { year, section } = createClassDto;
  //   const newClass: ClassType = {
  //     id: uuid(),
  //     year,
  //     section,
  //   };
  //   this.classes.push(newClass);
  //   return newClass;
  // }
  // deleteClass(id: string): void {
  //   this.classes = this.classes.filter((el) => el.id !== id);
  // }
  // updateClass(id: string, createClassDto: CreateClassDto) {
  //   const { year, section } = createClassDto;
  //   const updateClass = this.getClassById(id);
  //   if (updateClass) {
  //     updateClass.section = section;
  //     updateClass.year = year;
  //     return updateClass;
  //   } else {
  //     return null;
  //   }
  // }
}
