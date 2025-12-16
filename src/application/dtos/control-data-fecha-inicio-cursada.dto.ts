import { IsInt, Min, IsOptional } from 'class-validator';
import { Expose } from 'class-transformer';

export class CreateControlDataDto {
    @IsInt()
    @Min(1)
    id!: number;

    @IsInt()
    @Min(0)
    maximoCursosXMes!: number;

    @IsInt()
    @Min(0)
    maximoCuposXMes!: number;

    @IsInt()
    @Min(0)
    maximoCuposXDia!: number;

    @IsOptional()
    @IsInt()
    mesBloqueado!: number | null;

    @IsInt()
    @Min(0)
    maximoCursosXDia!: number;

    @IsInt()
    @Min(0)
    maximoAcumulado!: number;
}

export class UpdateControlDataDto {
    @IsOptional()
    @IsInt()
    @Min(0)
    maximoCursosXMes?: number;

    @IsOptional()
    @IsInt()
    @Min(0)
    maximoCuposXMes?: number;

    @IsOptional()
    @IsInt()
    @Min(0)
    maximoCuposXDia?: number;

    @IsOptional()
    @IsInt()
    mesBloqueado?: number | null;

    @IsOptional()
    @IsInt()
    @Min(0)
    maximoCursosXDia?: number;

    @IsOptional()
    @IsInt()
    @Min(0)
    maximoAcumulado?: number;
}

export class ControlDataResponseDto {
    @Expose()
    id!: number;

    @Expose()
    maximoCursosXMes!: number;

    @Expose()
    maximoCuposXMes!: number;

    @Expose()
    maximoCuposXDia!: number;

    @Expose()
    mesBloqueado!: number | null;

    @Expose()
    maximoCursosXDia!: number;

    @Expose()
    maximoAcumulado!: number;
}
