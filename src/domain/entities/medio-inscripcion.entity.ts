export class MedioInscripcion {
    private constructor(
        public readonly cod: string,
        public readonly nombre: string | null,
        public readonly esVigente: boolean | null
    ) { }

    static create(cod: string, nombre: string | null, esVigente: boolean | null): MedioInscripcion {
        return new MedioInscripcion(cod, nombre, esVigente);
    }
}
