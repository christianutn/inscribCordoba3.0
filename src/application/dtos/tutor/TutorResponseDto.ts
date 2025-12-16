import { Expose, Type } from 'class-transformer';
import { PersonaResponseDto } from '../usuario/PersonaResponseDto';
import { AreaResponseDto } from '../area/AreaResponseDto';

export class TutorResponseDto {
    @Expose()
    @Type(() => PersonaResponseDto)
    persona!: PersonaResponseDto;

    @Expose()
    @Type(() => AreaResponseDto)
    area!: AreaResponseDto;

    @Expose()
    esReferente!: boolean;
}
