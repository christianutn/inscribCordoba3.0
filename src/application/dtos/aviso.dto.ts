import { IsString, IsNotEmpty, MaxLength, IsOptional, IsBoolean, IsInt } from 'class-validator';

export class CreateAvisoDto {
    @IsString({ message: 'El título debe ser una cadena de texto.' })
    @IsNotEmpty({ message: 'El título es obligatorio.' })
    @MaxLength(255, { message: 'El título no puede tener más de 255 caracteres.' })
    titulo!: string;

    @IsString({ message: 'El contenido debe ser una cadena de texto.' })
    @IsNotEmpty({ message: 'El contenido es obligatorio.' })
    contenido!: string;

    @IsString({ message: 'El ícono debe ser una cadena de texto.' })
    @IsNotEmpty({ message: 'El ícono es obligatorio.' })
    @MaxLength(5, { message: 'El ícono no puede tener más de 5 caracteres.' })
    icono!: string;

    @IsBoolean({ message: 'Visible debe ser verdadero o falso.' })
    @IsOptional()
    visible?: boolean;
}

export class UpdateAvisoDto {
    @IsInt({ message: 'El id debe ser un número entero.' })
    @IsNotEmpty({ message: 'El id es obligatorio.' })
    id!: number;

    @IsString({ message: 'El título debe ser una cadena de texto.' })
    @IsOptional()
    @MaxLength(255, { message: 'El título no puede tener más de 255 caracteres.' })
    titulo?: string;

    @IsString({ message: 'El contenido debe ser una cadena de texto.' })
    @IsOptional()
    contenido?: string;

    @IsString({ message: 'El ícono debe ser una cadena de texto.' })
    @IsOptional()
    @MaxLength(5, { message: 'El ícono no puede tener más de 5 caracteres.' })
    icono?: string;

    @IsBoolean({ message: 'Visible debe ser verdadero o falso.' })
    @IsOptional()
    visible?: boolean;
}
