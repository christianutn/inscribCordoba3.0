import { IsString, IsNotEmpty, MaxLength, ValidateIf } from 'class-validator';

/**
 * DTO for creating a new EstadoInstancia.
 */
export class CreateEstadoInstanciaDto {
    /**
     * Unique code for the EstadoInstancia.
     * Must be a string, not empty, and max 15 characters.
     */
    @IsString()
    @IsNotEmpty()
    @MaxLength(15)
    cod!: string;

    /**
     * Description of the EstadoInstancia.
     * Optional. If present, must be a string and max 45 characters.
     */
    @ValidateIf((o) => o.descripcion !== null && o.descripcion !== undefined)
    @IsString()
    @MaxLength(45)
    descripcion?: string | null;
}

/**
 * DTO for updating an existing EstadoInstancia.
 */
export class UpdateEstadoInstanciaDto {
    /**
     * Unique code for the EstadoInstancia.
     * Cannot be updated, but required for identification.
     * Must be a string, not empty, and max 15 characters.
     */
    @IsString()
    @IsNotEmpty()
    @MaxLength(15)
    cod!: string;

    /**
     * Description of the EstadoInstancia.
     * Optional. If present, must be a string and max 45 characters.
     */
    @ValidateIf((o) => o.descripcion !== null && o.descripcion !== undefined)
    @IsString()
    @MaxLength(45)
    descripcion?: string | null;
}
