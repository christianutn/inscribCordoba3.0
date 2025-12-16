import { IsString, IsNotEmpty, MaxLength, IsOptional } from 'class-validator';

export class CreateRolDto {
    @IsString({ message: 'El código debe ser una cadena de texto.' })
    @IsNotEmpty({ message: 'El código es obligatorio.' })
    @MaxLength(15, { message: 'El código no puede tener más de 15 caracteres.' })
    cod!: string;

    @IsString({ message: 'El nombre debe ser una cadena de texto.' })
    @IsNotEmpty({ message: 'El nombre es obligatorio.' })
    @MaxLength(100, { message: 'El nombre no puede tener más de 100 caracteres.' })
    nombre!: string;
}

export class UpdateRolDto {
    @IsString({ message: 'El código debe ser una cadena de texto.' })
    @IsNotEmpty({ message: 'El código es obligatorio.' })
    @MaxLength(15, { message: 'El código no puede tener más de 15 caracteres.' })
    cod!: string;

    @IsString({ message: 'El nombre debe ser una cadena de texto.' })
    @IsOptional()
    @MaxLength(100, { message: 'El nombre no puede tener más de 100 caracteres.' })
    nombre?: string;
}
