/**
 * Domain Entity: Instancia
 * Follows strict DDD patterns.
 * Encapsulates all fields from the 'instancias' table.
 */
export class Instancia {
    private constructor(
        // Primary Key components
        public readonly curso: string,
        public readonly fechaInicioCurso: Date,

        // Core dates
        public readonly fechaFinCurso: Date,
        public readonly fechaInicioInscripcion: Date,
        public readonly fechaFinInscripcion: Date,

        // Flags & Metadata
        public readonly esPublicadaPortalCc: boolean | null,
        public readonly cupo: number | null,
        public readonly cantidadHoras: number | null,
        public readonly esAutogestionado: boolean | null,
        public readonly tieneCorrelatividad: boolean | null,
        public readonly tieneRestriccionEdad: boolean | null,
        public readonly tieneRestriccionDepartamento: boolean | null,

        // Strings & Status
        public readonly datosSolicitud: string | null,
        public readonly estadoInstancia: string | null,
        public readonly medioInscripcion: string | null,
        public readonly plataformaDictado: string | null,
        public readonly tipoCapacitacion: string | null,
        public readonly comentario: string | null,
        public readonly asignado: string | null,

        // Counters
        public readonly cantidadInscriptos: number,
        public readonly cantidadCertificados: number,
        public readonly fechaSubaCertificados: Date | null,

        // Specific restrictions
        public readonly restriccionEdadDesde: number | null,
        public readonly restriccionEdadHasta: number | null

        // relaci
    ) {
        // Here you would call business invariant validations
        this.validateDates();
        this.validateCapacity();
    }

    /**
     * Strict Factory Method
     */
    public static create(props: {
        curso: string;
        fechaInicioCurso: Date;
        fechaFinCurso: Date;
        fechaInicioInscripcion: Date;
        fechaFinInscripcion: Date;
        esPublicadaPortalCc?: boolean | null;
        cupo?: number | null;
        cantidadHoras?: number | null;
        esAutogestionado?: boolean | null;
        tieneCorrelatividad?: boolean | null;
        tieneRestriccionEdad?: boolean | null;
        tieneRestriccionDepartamento?: boolean | null;
        datosSolicitud?: string | null;
        estadoInstancia?: string | null;
        medioInscripcion?: string | null;
        plataformaDictado?: string | null;
        tipoCapacitacion?: string | null;
        comentario?: string | null;
        asignado?: string | null;
        cantidadInscriptos?: number;
        cantidadCertificados?: number;
        fechaSubaCertificados?: Date | null;
        restriccionEdadDesde?: number | null;
        restriccionEdadHasta?: number | null;
    }): Instancia {
        // Business Rule: Start must be before end
        if (props.fechaInicioCurso > props.fechaFinCurso) {
            throw new Error("Course start date cannot be after the end date.");
        }

        return new Instancia(
            props.curso,
            props.fechaInicioCurso,
            props.fechaFinCurso,
            props.fechaInicioInscripcion,
            props.fechaFinInscripcion,
            props.esPublicadaPortalCc ?? null,
            props.cupo ?? null,
            props.cantidadHoras ?? null,
            props.esAutogestionado ?? null,
            props.tieneCorrelatividad ?? null,
            props.tieneRestriccionEdad ?? null,
            props.tieneRestriccionDepartamento ?? null,
            props.datosSolicitud ?? null,
            props.estadoInstancia ?? null,
            props.medioInscripcion ?? null,
            props.plataformaDictado ?? null,
            props.tipoCapacitacion ?? null,
            props.comentario ?? null,
            props.asignado ?? null,
            props.cantidadInscriptos ?? 0,
            props.cantidadCertificados ?? 0,
            props.fechaSubaCertificados ?? null,
            props.restriccionEdadDesde ?? null,
            props.restriccionEdadHasta ?? null
        );
    }

    private validateDates(): void {
        if (this.fechaInicioInscripcion > this.fechaInicioCurso) {
            throw new Error("Enrollment cannot start after the course has already begun.");
        }
    }

    private validateCapacity(): void {
        if (this.cupo !== null && this.cupo < 0) {
            throw new Error("Capacity (cupo) cannot be a negative number.");
        }
    }

    // Example of Domain Logic (Behavior over Data)
    public canAcceptMoreStudents(): boolean {
        if (this.cupo === null) return true;
        return this.cantidadInscriptos < this.cupo;
    }
}