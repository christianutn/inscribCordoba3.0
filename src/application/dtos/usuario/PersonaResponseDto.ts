import { Expose } from 'class-transformer';

export class PersonaResponseDto {
    @Expose()
    cuil!: string;

    @Expose()
    nombre!: string;

    @Expose()
    apellido!: string;

    @Expose()
    mail!: string | null;

    @Expose()
    celular!: string | null;
}
