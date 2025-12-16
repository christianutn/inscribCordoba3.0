import { IsBoolean, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateAreaDto {
    @IsString({ message: 'El código debe ser una cadena de texto.' })
    @IsNotEmpty({ message: 'El código es obligatorio y no puede estar vacío.' })
    @MaxLength(15, { message: 'El código no puede tener más de 15 caracteres.' })
    cod!: string;

    @IsString({ message: 'El nombre debe ser una cadena de texto.' })
    @IsOptional()
    @MaxLength(250, { message: 'El nombre no puede tener más de 250 caracteres.' })
    nombre?: string;

    @IsString({ message: 'El ministerio debe ser una cadena de texto.' })
    @IsOptional()
    @MaxLength(15, { message: 'El ministerio no puede tener más de 15 caracteres.' })
    ministerio?: string;

    @IsBoolean({ message: 'El valor de esVigente debe ser verdadero o falso.' })
    @IsOptional()
    esVigente?: boolean;
}

export class UpdateAreaDto {
    @IsString({ message: 'El código debe ser una cadena de texto.' })
    @IsNotEmpty({ message: 'El código es obligatorio y no puede estar vacío.' })
    @MaxLength(15, { message: 'El código no puede tener más de 15 caracteres.' })
    cod!: string;

    @IsString({ message: 'El nombre debe ser una cadena de texto.' })
    @IsOptional()
    @MaxLength(250, { message: 'El nombre no puede tener más de 250 caracteres.' })
    nombre?: string;

    @IsString({ message: 'El ministerio debe ser una cadena de texto.' })
    @IsOptional()
    @MaxLength(15, { message: 'El ministerio no puede tener más de 15 caracteres.' })
    ministerio?: string;

    @IsBoolean({ message: 'El valor de esVigente debe ser verdadero o falso.' })
    @IsOptional()
    esVigente?: boolean;
}
