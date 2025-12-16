import { IsNotEmpty, IsString, MaxLength, ValidateIf } from 'class-validator';
import { Expose } from 'class-transformer';

export class CreatePerfilDto {
    @IsNotEmpty()
    @IsString()
    @MaxLength(15)
    @Expose()
    cod!: string;

    @IsNotEmpty()
    @IsString()
    @MaxLength(250)
    @Expose()
    descripcion!: string;
}

export class UpdatePerfilDto {
    @IsNotEmpty()
    @IsString()
    @MaxLength(15)
    @Expose()
    cod!: string; // Needed to identify which one to update if passed in body, though usually passed in params

    @ValidateIf((o) => o.descripcion !== null && o.descripcion !== undefined)
    @IsString()
    @MaxLength(250)
    @Expose()
    descripcion?: string;
}
