/**
 * Represents a Persona (Person) in the system.
 */
import { Persona } from "./persona.entity";
import { Area } from "./area.entity";
export class Tutor {
    /**
     * Creates a new instance of Tutor.
     * @param persona Associated Persona entity.
     * @param area Associated Area entity.
     * @param esReferente Whether the tutor is a referent.
     */
    constructor(
        public persona: Persona,
        public area: Area,
        public esReferente: boolean
    ) { }

    static create(persona: Persona, area: Area, esReferente: boolean): Tutor {
        return new Tutor(persona, area, esReferente);
    }
}
