import { IsBoolean, IsNotEmpty, IsOptional, IsString, Length } from 'class-validator';

export class CreateUsuarioDto {
    @IsString()
    @IsNotEmpty()
    @Length(11, 11)
    cuil!: string;

    @IsString()
    @IsNotEmpty()
    @Length(4, 100) // Assuming min password length of 4
    contrasenia!: string;

    @IsString()
    @IsNotEmpty()
    rol!: string;

    @IsOptional()
    @IsString()
    area?: string;

    @IsString()
    @IsNotEmpty()
    nombre!: string;

    @IsString()
    @IsNotEmpty()
    apellido!: string;

    @IsOptional()
    @IsString()
    mail?: string;

    @IsOptional()
    @IsString()
    celular?: string;

    @IsOptional()
    @IsBoolean()
    activo?: boolean;
}
