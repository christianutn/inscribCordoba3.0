import { IsString, IsNotEmpty, MaxLength, ValidateIf } from 'class-validator';

/**
 * DTO for creating a new RolTutor.
 */
export class CreateRolTutorDto {
    /**
     * Unique code for the RolTutor.
     * Must be a string, not empty, and max 15 characters.
     */
    @IsString()
    @IsNotEmpty()
    @MaxLength(15)
    cod!: string;

    /**
     * Name of the RolTutor.
     * Optional. If present, must be a string and max 100 characters.
     */
    @ValidateIf((o) => o.nombre !== null && o.nombre !== undefined)
    @IsString()
    @MaxLength(100)
    nombre?: string | null;
}

/**
 * DTO for updating an existing RolTutor.
 */
export class UpdateRolTutorDto {
    /**
     * Unique code for the RolTutor.
     * Cannot be updated, but required for identification.
     * Must be a string, not empty, and max 15 characters.
     */
    @IsString()
    @IsNotEmpty()
    @MaxLength(15)
    cod!: string;

    /**
     * Name of the RolTutor.
     * Optional. If present, must be a string and max 100 characters.
     */
    @ValidateIf((o) => o.nombre !== null && o.nombre !== undefined)
    @IsString()
    @MaxLength(100)
    nombre?: string | null;
}
