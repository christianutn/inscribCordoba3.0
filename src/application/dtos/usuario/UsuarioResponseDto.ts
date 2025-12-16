import { Expose, Type } from 'class-transformer';
import { PersonaResponseDto } from './PersonaResponseDto';

export class UsuarioResponseDto {
    @Expose()
    cuil!: string;

    @Expose()
    rol!: string;

    @Expose()
    area!: string | null;

    @Expose()
    activo!: boolean;

    @Expose()
    @Type(() => PersonaResponseDto)
    persona!: PersonaResponseDto | null;
}
