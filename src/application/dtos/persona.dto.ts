import { IsString, IsNotEmpty, IsOptional, MaxLength, Length, IsEmail } from 'class-validator';

export class CreatePersonaDto {
    @IsString({ message: 'El CUIL debe ser una cadena de texto.' })
    @IsNotEmpty({ message: 'El CUIL es obligatorio.' })
    @Length(11, 11, { message: 'El CUIL debe tener exactamente 11 caracteres.' })
    cuil!: string;

    @IsString({ message: 'El nombre debe ser una cadena de texto.' })
    @IsNotEmpty({ message: 'El nombre es obligatorio.' })
    @MaxLength(100, { message: 'El nombre no puede tener más de 100 caracteres.' })
    nombre!: string;

    @IsString({ message: 'El apellido debe ser una cadena de texto.' })
    @IsNotEmpty({ message: 'El apellido es obligatorio.' })
    @MaxLength(100, { message: 'El apellido no puede tener más de 100 caracteres.' })
    apellido!: string;

    @IsString({ message: 'El mail debe ser una cadena de texto.' })
    @IsEmail({}, { message: 'El mail debe tener un formato de correo válido.' })
    @IsOptional()
    @MaxLength(100, { message: 'El mail no puede tener más de 100 caracteres.' })
    mail?: string;

    @IsString({ message: 'El celular debe ser una cadena de texto.' })
    @IsOptional()
    @MaxLength(10, { message: 'El celular no puede tener más de 10 caracteres.' })
    celular?: string;
}

export class UpdatePersonaDto {
    @IsString({ message: 'El CUIL debe ser una cadena de texto.' })
    @IsNotEmpty({ message: 'El CUIL es obligatorio.' })
    @Length(11, 11, { message: 'El CUIL debe tener exactamente 11 caracteres.' })
    cuil!: string;

    @IsString({ message: 'El nombre debe ser una cadena de texto.' })
    @IsNotEmpty({ message: 'El nombre es obligatorio.' })
    @MaxLength(100, { message: 'El nombre no puede tener más de 100 caracteres.' })
    nombre!: string;

    @IsString({ message: 'El apellido debe ser una cadena de texto.' })
    @IsNotEmpty({ message: 'El apellido es obligatorio.' })
    @MaxLength(100, { message: 'El apellido no puede tener más de 100 caracteres.' })
    apellido!: string;

    @IsString({ message: 'El mail debe ser una cadena de texto.' })
    @IsEmail({}, { message: 'El mail debe tener un formato de correo válido.' })
    @IsOptional()
    @MaxLength(100, { message: 'El mail no puede tener más de 100 caracteres.' })
    mail?: string;

    @IsString({ message: 'El celular debe ser una cadena de texto.' })
    @IsOptional()
    @MaxLength(10, { message: 'El celular no puede tener más de 10 caracteres.' })
    celular?: string;
}
