import { Expose } from 'class-transformer';

export class CursoResponseDto {
    @Expose()
    cod!: string;

    @Expose()
    nombre!: string;

    @Expose()
    cupo!: number;

    @Expose()
    cantidadHoras!: number;

    @Expose()
    medioInscripcion!: string;

    @Expose()
    plataformaDictado!: string;

    @Expose()
    tipoCapacitacion!: string;

    @Expose()
    area!: string;

    @Expose()
    esVigente!: boolean;

    @Expose()
    tieneEventoCreado!: boolean;

    @Expose()
    esAutogestionado!: boolean;

    @Expose()
    tieneRestriccionEdad!: boolean;

    @Expose()
    tieneRestriccionDepartamento!: boolean;

    @Expose()
    publicaPcc!: boolean;

    @Expose()
    tieneCorrelatividad!: boolean;

    @Expose()
    estaMaquetado!: boolean;

    @Expose()
    estaConfigurado!: boolean;

    @Expose()
    aplicaSincronizacionCertificados!: boolean;

    @Expose()
    numeroEvento?: number;

    @Expose()
    urlCurso?: string;
}
