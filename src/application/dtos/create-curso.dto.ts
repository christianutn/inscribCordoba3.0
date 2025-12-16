import {
    IsBoolean,
    IsInt,
    IsNotEmpty,
    IsOptional,
    IsString,
    MaxLength,
    Min,
} from 'class-validator';

export class CreateCursoDto {
    @IsString()
    @IsNotEmpty()
    @MaxLength(15)
    cod!: string;

    @IsString()
    @IsNotEmpty()
    @MaxLength(250)
    nombre!: string;

    @IsInt()
    @Min(1)
    cupo: number = 1;

    @IsInt()
    @Min(1)
    cantidadHoras: number = 1;

    @IsString()
    @IsNotEmpty()
    @MaxLength(15)
    medioInscripcion!: string;

    @IsString()
    @IsNotEmpty()
    @MaxLength(15)
    plataformaDictado!: string;

    @IsString()
    @IsNotEmpty()
    @MaxLength(15)
    tipoCapacitacion!: string;

    @IsString()
    @IsNotEmpty()
    @MaxLength(15)
    area!: string;

    @IsBoolean()
    @IsOptional()
    esVigente: boolean = true;

    @IsBoolean()
    @IsOptional()
    tieneEventoCreado: boolean = false;

    @IsBoolean()
    @IsOptional()
    esAutogestionado: boolean = false;

    @IsBoolean()
    @IsOptional()
    tieneRestriccionEdad: boolean = false;

    @IsBoolean()
    @IsOptional()
    tieneRestriccionDepartamento: boolean = false;

    @IsBoolean()
    @IsOptional()
    publicaPcc: boolean = false;

    @IsBoolean()
    @IsOptional()
    tieneCorrelatividad: boolean = false;

    @IsBoolean()
    @IsOptional()
    estaMaquetado: boolean = false;

    @IsBoolean()
    @IsOptional()
    estaConfigurado: boolean = false;

    @IsBoolean()
    @IsOptional()
    aplicaSincronizacionCertificados: boolean = false;

    @IsInt()
    @IsOptional()
    numeroEvento?: number | null;

    @IsString()
    @IsOptional()
    @MaxLength(500)
    urlCurso?: string | null;
}

export class UpdateCursoDto extends CreateCursoDto { }
