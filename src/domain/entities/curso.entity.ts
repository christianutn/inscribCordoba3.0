export class Curso {
    constructor(
        private _cod: string,
        private _nombre: string,
        private _cupo: number,
        private _cantidadHoras: number,
        private _medioInscripcion: string,
        private _plataformaDictado: string,
        private _tipoCapacitacion: string,
        private _area: string,
        private _esVigente: boolean,
        private _tieneEventoCreado: boolean,
        private _esAutogestionado: boolean,
        private _tieneRestriccionEdad: boolean,
        private _tieneRestriccionDepartamento: boolean,
        private _publicaPcc: boolean,
        private _tieneCorrelatividad: boolean,
        private _estaMaquetado: boolean,
        private _estaConfigurado: boolean,
        private _aplicaSincronizacionCertificados: boolean,
        private _numeroEvento?: number | null,
        private _urlCurso?: string | null
    ) { }

    static create(
        cod: string,
        nombre: string,
        cupo: number,
        cantidadHoras: number,
        medioInscripcion: string,
        plataformaDictado: string,
        tipoCapacitacion: string,
        area: string,
        esVigente: boolean = true,
        tieneEventoCreado: boolean = false,
        esAutogestionado: boolean = false,
        tieneRestriccionEdad: boolean = false,
        tieneRestriccionDepartamento: boolean = false,
        publicaPcc: boolean = false,
        tieneCorrelatividad: boolean = false,
        estaMaquetado: boolean = false,
        estaConfigurado: boolean = false,
        aplicaSincronizacionCertificados: boolean = false,
        numeroEvento?: number | null,
        urlCurso?: string | null
    ): Curso {
        return new Curso(
            cod,
            nombre,
            cupo,
            cantidadHoras,
            medioInscripcion,
            plataformaDictado,
            tipoCapacitacion,
            area,
            esVigente,
            tieneEventoCreado,
            esAutogestionado,
            tieneRestriccionEdad,
            tieneRestriccionDepartamento,
            publicaPcc,
            tieneCorrelatividad,
            estaMaquetado,
            estaConfigurado,
            aplicaSincronizacionCertificados,
            numeroEvento,
            urlCurso
        );
    }

    static restore(
        cod: string,
        nombre: string,
        cupo: number,
        cantidadHoras: number,
        medioInscripcion: string,
        plataformaDictado: string,
        tipoCapacitacion: string,
        area: string,
        esVigente: boolean,
        tieneEventoCreado: boolean,
        esAutogestionado: boolean,
        tieneRestriccionEdad: boolean,
        tieneRestriccionDepartamento: boolean,
        publicaPcc: boolean,
        tieneCorrelatividad: boolean,
        estaMaquetado: boolean,
        estaConfigurado: boolean,
        aplicaSincronizacionCertificados: boolean,
        numeroEvento?: number | null,
        urlCurso?: string | null
    ): Curso {
        return new Curso(
            cod,
            nombre,
            cupo,
            cantidadHoras,
            medioInscripcion,
            plataformaDictado,
            tipoCapacitacion,
            area,
            esVigente,
            tieneEventoCreado,
            esAutogestionado,
            tieneRestriccionEdad,
            tieneRestriccionDepartamento,
            publicaPcc,
            tieneCorrelatividad,
            estaMaquetado,
            estaConfigurado,
            aplicaSincronizacionCertificados,
            numeroEvento,
            urlCurso
        );
    }

    get cod(): string {
        return this._cod;
    }

    get nombre(): string {
        return this._nombre;
    }

    get cupo(): number {
        return this._cupo;
    }

    get cantidadHoras(): number {
        return this._cantidadHoras;
    }

    get medioInscripcion(): string {
        return this._medioInscripcion;
    }

    get plataformaDictado(): string {
        return this._plataformaDictado;
    }

    get tipoCapacitacion(): string {
        return this._tipoCapacitacion;
    }

    get area(): string {
        return this._area;
    }

    get esVigente(): boolean {
        return this._esVigente;
    }

    get tieneEventoCreado(): boolean {
        return this._tieneEventoCreado;
    }

    get esAutogestionado(): boolean {
        return this._esAutogestionado;
    }

    get tieneRestriccionEdad(): boolean {
        return this._tieneRestriccionEdad;
    }

    get tieneRestriccionDepartamento(): boolean {
        return this._tieneRestriccionDepartamento;
    }

    get publicaPcc(): boolean {
        return this._publicaPcc;
    }

    get tieneCorrelatividad(): boolean {
        return this._tieneCorrelatividad;
    }

    get estaMaquetado(): boolean {
        return this._estaMaquetado;
    }

    get estaConfigurado(): boolean {
        return this._estaConfigurado;
    }

    get aplicaSincronizacionCertificados(): boolean {
        return this._aplicaSincronizacionCertificados;
    }

    get numeroEvento(): number | null | undefined {
        return this._numeroEvento;
    }

    get urlCurso(): string | null | undefined {
        return this._urlCurso;
    }
}
