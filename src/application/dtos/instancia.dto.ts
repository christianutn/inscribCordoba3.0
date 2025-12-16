import {
    IsNotEmpty,
    IsString,
    IsNumber,
    IsArray,
    IsBoolean,
    IsOptional,
    IsDateString,
    ValidateNested,
    MaxLength
} from "class-validator";
import { Type } from "class-transformer";

/**
 * Nested DTO for cohorts to allow proper validation
 */
class CohorteDto {
    @IsNotEmpty()
    @IsDateString()
    fechaCursadaDesde!: string;

    @IsNotEmpty()
    @IsDateString()
    fechaCursadaHasta!: string;

    @IsNotEmpty()
    @IsDateString()
    fechaInscripcionDesde!: string;

    @IsNotEmpty()
    @IsDateString()
    fechaInscripcionHasta!: string;
}

/**
 * Nested DTO for tutors
 */
class TutorDto {
    @IsNotEmpty()
    @IsString() // Based on SQL "asignado" is varchar(11)
    cuil!: string;
}

export class CreateInstanciaDto {

    @IsNotEmpty()
    @IsString()
    @MaxLength(15)
    curso!: string;

    @IsNotEmpty()
    @IsString()
    @MaxLength(15)
    tipo_capacitacion!: string;

    @IsNotEmpty()
    @IsString()
    @MaxLength(15)
    plataforma_dictado!: string;

    @IsNotEmpty()
    @IsString()
    @MaxLength(15)
    medio_inscripcion!: string;

    @IsNotEmpty()
    @IsNumber()
    cupo!: number;

    @IsNotEmpty()
    @IsNumber()
    cantidad_horas!: number;

    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => TutorDto)
    tutores!: TutorDto[];

    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => CohorteDto)
    cohortes!: CohorteDto[];

    @IsNotEmpty()
    @IsNumber() // Using number (0/1) as per your example, though SQL tinyint maps well to boolean
    es_autogestionado!: number;

    @IsNotEmpty()
    @IsNumber()
    es_publicada_portal_cc!: number;

    @IsOptional() // In SQL it's DEFAULT NULL
    @IsNumber()
    restriccion_edad_desde!: number;

    @IsOptional() // In SQL it's DEFAULT NULL
    @IsNumber()
    restriccion_edad_hasta!: number;

    @IsArray()
    @IsNumber({}, { each: true })
    departamentos!: number[];

    @IsArray()
    @IsString({ each: true })
    cursos_correlativos!: string[];
}
