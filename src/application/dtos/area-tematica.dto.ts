import { IsNotEmpty, IsString, MaxLength, ValidateIf } from 'class-validator';
import { Expose } from 'class-transformer';

export class CreateAreaTematicaDto {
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

export class UpdateAreaTematicaDto {
    @IsNotEmpty()
    @IsString()
    @MaxLength(15)
    @Expose()
    cod!: string;

    @ValidateIf((o) => o.descripcion !== null && o.descripcion !== undefined)
    @IsString()
    @MaxLength(250)
    @Expose()
    descripcion?: string;
}
