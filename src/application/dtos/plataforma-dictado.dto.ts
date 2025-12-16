import { IsString, IsNotEmpty, ValidateIf, MaxLength, IsBoolean } from 'class-validator';

/**
 * DTO for creating a new PlataformaDictado.
 */
export class CreatePlataformaDictadoDto {
    /**
     * Unique code for the PlataformaDictado.
     * Must be a string, not empty, and max 15 characters.
     */
    @IsString()
    @IsNotEmpty()
    @MaxLength(15)
    cod!: string;

    /**
     * Name of the PlataformaDictado.
     * Optional. If present, must be a string and max 100 characters.
     */
    @ValidateIf((o) => o.nombre !== null && o.nombre !== undefined)
    @IsString()
    @MaxLength(100)
    nombre?: string | null;

    /**
     * Indicates if the PlataformaDictado is active.
     * Optional. If present, must be a boolean.
     */
    @ValidateIf((o) => o.esVigente !== null && o.esVigente !== undefined)
    @IsBoolean()
    esVigente?: boolean | null;
}

/**
 * DTO for updating an existing PlataformaDictado.
 */
export class UpdatePlataformaDictadoDto {
    /**
     * Unique code for the PlataformaDictado.
     * Cannot be updated, but required for identification.
     * Must be a string, not empty, and max 15 characters.
     */
    @IsString()
    @IsNotEmpty()
    @MaxLength(15)
    cod!: string;

    /**
     * Name of the PlataformaDictado.
     * Optional. If present, must be a string and max 100 characters.
     */
    @ValidateIf((o) => o.nombre !== null && o.nombre !== undefined)
    @IsString()
    @MaxLength(100)
    nombre?: string | null;

    /**
     * Indicates if the PlataformaDictado is active.
     * Optional. If present, must be a boolean.
     */
    @ValidateIf((o) => o.esVigente !== null && o.esVigente !== undefined)
    @IsBoolean()
    esVigente?: boolean | null;
}
