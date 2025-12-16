import { IsString, IsNotEmpty, MaxLength, IsOptional, IsInt } from 'class-validator';

export class CreateCategoriaChatbotDto {
    @IsString({ message: 'El nombre debe ser una cadena de texto.' })
    @IsNotEmpty({ message: 'El nombre es obligatorio.' })
    @MaxLength(100, { message: 'El nombre no puede tener más de 100 caracteres.' })
    nombre!: string;
}

export class UpdateCategoriaChatbotDto {
    @IsInt({ message: 'El id debe ser un número entero.' })
    @IsNotEmpty({ message: 'El id es obligatorio.' })
    id!: number;

    @IsString({ message: 'El nombre debe ser una cadena de texto.' })
    @IsOptional()
    @MaxLength(100, { message: 'El nombre no puede tener más de 100 caracteres.' })
    nombre?: string;
}
