import { IsEnum } from 'class-validator';
import { ClassYear } from '../class-year.enum';
import { ClassSection } from '../class-section.enum';

export class CreateClassDto {
  @IsEnum(ClassYear, {
    message:
      'Gli anni selezionabili possono essere soltanto (I, II, III, IV, V)',
  })
  year: ClassYear;

  @IsEnum(ClassSection, {
    message: 'Le sezioni disponibili al momento sono solo (A, B, C, D, E)',
  })
  section: ClassSection;
}
