import {
    IsString,
    IsNotEmpty,
    IsBoolean,
    Length,
    IsEmail,
    IsOptional,
} from 'class-validator';

/**
 * DTO for creating a new Tutor.
 * Contains both Tutor specific data and Persona data (as per design discussion).
 */
export class CreateTutorDto {
    @IsString()
    @IsNotEmpty()
    @Length(11, 11)
    cuil!: string;

    @IsString()
    @IsNotEmpty()
    @Length(1, 100)
    nombre!: string;

    @IsString()
    @IsNotEmpty()
    @Length(1, 100)
    apellido!: string;

    @IsOptional()
    @IsEmail()
    mail?: string;

    @IsOptional()
    @IsString()
    celular?: string;

    @IsString()
    @IsNotEmpty()
    areaId!: string; // Maps to 'area' in DB

    @IsBoolean()
    esReferente!: boolean;
}
