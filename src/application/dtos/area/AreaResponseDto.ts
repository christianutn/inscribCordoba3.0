import { Expose } from 'class-transformer';

export class AreaResponseDto {
    @Expose()
    cod!: string;

    @Expose()
    nombre!: string | null;

    @Expose()
    ministerio!: string | null;

    @Expose()
    esVigente!: boolean | null;
}
