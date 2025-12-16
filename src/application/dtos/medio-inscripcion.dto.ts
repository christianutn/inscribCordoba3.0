import { IsString, IsNotEmpty, MaxLength, IsOptional, IsBoolean } from 'class-validator';

export class CreateMedioInscripcionDto {
    @IsString({ message: 'El código debe ser una cadena de texto.' })
    @IsNotEmpty({ message: 'El código es obligatorio.' })
    @MaxLength(15, { message: 'El código no puede tener más de 15 caracteres.' })
    cod!: string;

    @IsString({ message: 'El nombre debe ser una cadena de texto.' })
    @IsOptional()
    @MaxLength(100, { message: 'El nombre no puede tener más de 100 caracteres.' })
    nombre?: string;

    @IsBoolean({ message: 'El valor de esVigente debe ser verdadero o falso.' })
    @IsOptional()
    esVigente?: boolean;
}

export class UpdateMedioInscripcionDto {
    @IsString({ message: 'El código debe ser una cadena de texto.' })
    @IsNotEmpty({ message: 'El código es obligatorio.' })
    @MaxLength(15, { message: 'El código no puede tener más de 15 caracteres.' })
    cod!: string;

    @IsString({ message: 'El nombre debe ser una cadena de texto.' })
    @IsOptional()
    @MaxLength(100, { message: 'El nombre no puede tener más de 100 caracteres.' })
    nombre?: string;

    @IsBoolean({ message: 'El valor de esVigente debe ser verdadero o falso.' })
    @IsOptional()
    esVigente?: boolean;
}
