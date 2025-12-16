import { IsBoolean, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateMinisterioDto {
    @IsString({ message: 'El código debe ser una cadena de texto.' })
    @IsNotEmpty({ message: 'El código es obligatorio y no puede estar vacío.' })
    @MaxLength(15, { message: 'El código no puede tener más de 15 caracteres (límite de la base de datos).' })
    cod!: string; // Corresponde a VARCHAR(15) NOT NULL

    @IsString({ message: 'El nombre debe ser una cadena de texto.' })
    @IsNotEmpty({ message: 'El nombre del ministerio es obligatorio.' })
    @MaxLength(100, { message: 'El nombre es demasiado largo (máximo 100 caracteres).' })
    nombre!: string; // Corresponde a VARCHAR(100) NOT NULL

    @IsOptional() // Permite que el campo no esté presente
    @IsBoolean({ message: 'El valor de esVigente debe ser verdadero o falso.' })
    esVigente?: boolean; // Corresponde a tinyint(1)
}

export class UpdateMinisterioDTO {

    @IsString({ message: 'El código debe ser una cadena de texto.' })
    @IsNotEmpty({ message: 'El código es obligatorio y no puede estar vacío.' })
    @MaxLength(15, { message: 'El código no puede tener más de 15 caracteres (límite de la base de datos).' })
    cod!: string; // Corresponde a VARCHAR(15) NOT NULL

    @IsString({ message: 'El nombre debe ser una cadena de texto.' })
    @IsNotEmpty({ message: 'El nombre del ministerio es obligatorio.' })
    @MaxLength(100, { message: 'El nombre es demasiado largo (máximo 100 caracteres).' })
    nombre!: string; // Corresponde a VARCHAR(100) NOT NULL

    @IsOptional() // Permite que el campo no esté presente
    @IsBoolean({ message: 'El valor de esVigente debe ser verdadero o falso.' })
    esVigente?: boolean; // Corresponde a tinyint(1)
}