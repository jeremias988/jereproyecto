// para crear el models uso el comando ng g i "models/ nombre del modelo"

export interface Tarjeta {  
    id: number | string;
    titulo: string;
    descripcio: string;
    precio:number;
    img: string;
    alt: string;
}
