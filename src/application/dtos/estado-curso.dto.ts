import { IsString, IsNotEmpty, MaxLength, ValidateIf } from 'class-validator';

/**
 * DTO for creating a new EstadoCurso.
 */
export class CreateEstadoCursoDto {
    /**
     * Unique code for the EstadoCurso.
     * Must be a string, not empty, and max 10 characters.
     */
    @IsString()
    @IsNotEmpty()
    @MaxLength(10)
    codigo!: string;

    /**
     * Description of the EstadoCurso.
     * Must be a string, not empty, and max 45 characters.
     */
    @IsString()
    @IsNotEmpty()
    @MaxLength(45)
    descripcion!: string;
}

/**
 * DTO for updating an existing EstadoCurso.
 */
export class UpdateEstadoCursoDto {
    /**
     * Unique code for the EstadoCurso.
     * Cannot be updated, but required for identification.
     * Must be a string, not empty, and max 10 characters.
     */
    @IsString()
    @IsNotEmpty()
    @MaxLength(10)
    codigo!: string;

    /**
     * Description of the EstadoCurso.
     * Optional. If present, must be a string and max 45 characters.
     */
    @ValidateIf((o) => o.descripcion !== null && o.descripcion !== undefined)
    @IsString()
    @MaxLength(45)
    descripcion?: string;
}
