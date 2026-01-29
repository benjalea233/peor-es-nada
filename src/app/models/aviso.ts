export interface Aviso {
    id?: number;
    titulo: string;
    descripcion: string;
    categoria: string;
    fecha: Date;
    imagen?: string;
}

export enum CategoriaAviso {
    MASCOTA_PERDIDA = "Mascota perdida",
    PERTENENCIA_ENCONTRADA = "Pertenencia encontrada",
    PERTENENCIA_PERDIDA = "Pertenencia perdida",
    SITUACION_SOSPECHOSA = "Situación sospechosa",
    CRIMEN_ATESTIGUADO = "Crimen atestiguado",
    DENUNCIA = "Denuncia",
    ACCIDENTE_SINIESTRO = "Accidente/siniestro",
    OTRO = "otro",
}
