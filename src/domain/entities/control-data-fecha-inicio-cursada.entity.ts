/**
 * Represents the configuration data utilized to control course start dates and capacity limits.
 * This entity serves as a data holder for scheduling constraints.
 */
export class ControlDataFechaInicioCursada {

    /**
     * Creates a new instance of ControlDataFechaInicioCursada.
     * * @param id - Unique identifier.
     * @param maximoCursosXMes - Maximum courses allowed per month.
     * @param maximoCuposXMes - Maximum student slots allowed per month.
     * @param maximoCuposXDia - Maximum student slots allowed per day.
     * @param mesBloqueado - Specific month number that is blocked for scheduling (or null if none).
     * @param maximoCursosXDia - Maximum courses allowed per day.
     * @param maximoAcumulado - Maximum accumulated value allowed.
     * @returns A new instance of the class.
     */


    constructor(
        /** Unique identifier for the control configuration. */
        public id: number,

        /** Maximum number of courses that can be scheduled in a single month. */
        public maximoCursosXMes: number,

        /** Maximum total student slots (quotas) available in a single month. */
        public maximoCuposXMes: number,

        /** Maximum total student slots (quotas) available in a single day. */
        public maximoCuposXDia: number,

        /** * A specific month (1-12) that is blocked for new courses, 
         * or null if no month is blocked. 
         */
        public mesBloqueado: number | null,

        /** Maximum number of courses that can be scheduled in a single day. */
        public maximoCursosXDia: number,

        /** The maximum accumulated count allowed for the metric. */
        public maximoAcumulado: number
    ) { }
}