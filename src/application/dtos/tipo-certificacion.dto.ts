import { IsNotEmpty, IsString, MaxLength, ValidateIf } from 'class-validator';
import { Expose } from 'class-transformer';

export class CreateTipoCertificacionDto {
    @IsNotEmpty()
    @IsString()
    @MaxLength(15)
    @Expose()
    cod!: string;

    @IsNotEmpty()
    @IsString()
    @MaxLength(255)
    @Expose()
    descripcion!: string;
}

export class UpdateTipoCertificacionDto {
    @IsNotEmpty()
    @IsString()
    @MaxLength(15)
    @Expose()
    cod!: string;

    @ValidateIf((o) => o.descripcion !== null && o.descripcion !== undefined)
    @IsString()
    @MaxLength(255)
    @Expose()
    descripcion?: string;
}
