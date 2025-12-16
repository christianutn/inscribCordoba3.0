import { IsString, IsNotEmpty, Length } from 'class-validator';

export class CreateDepartamentoDto {
    @IsString()
    @IsNotEmpty()
    @Length(1, 255)
    declare nombre: string;
}

export class UpdateDepartamentoDto {
    @IsString()
    @IsNotEmpty()
    @Length(1, 255)
    declare nombre: string;
}
