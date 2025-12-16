import { IsString, IsNotEmpty, MaxLength, ValidateIf } from 'class-validator';

/**
 * DTO for creating a new EstadoNotaAutorizacion.
 */
export class CreateEstadoNotaAutorizacionDto {
    /**
     * Unique code for the EstadoNotaAutorizacion.
     * Must be a string, not empty, and max 15 characters.
     */
    @IsString()
    @IsNotEmpty()
    @MaxLength(15)
    cod!: string;

    /**
     * Name of the EstadoNotaAutorizacion.
     * Must be a string, not empty, and max 45 characters.
     */
    @IsString()
    @IsNotEmpty()
    @MaxLength(45)
    nombre!: string;
}

/**
 * DTO for updating an existing EstadoNotaAutorizacion.
 */
export class UpdateEstadoNotaAutorizacionDto {
    /**
     * Unique code for the EstadoNotaAutorizacion.
     * Cannot be updated, but required for identification.
     * Must be a string, not empty, and max 15 characters.
     */
    @IsString()
    @IsNotEmpty()
    @MaxLength(15)
    cod!: string;

    /**
     * Name of the EstadoNotaAutorizacion.
     * Optional. If present, must be a string and max 45 characters.
     */
    @ValidateIf((o) => o.nombre !== null && o.nombre !== undefined)
    @IsString()
    @MaxLength(45)
    nombre?: string;
}
