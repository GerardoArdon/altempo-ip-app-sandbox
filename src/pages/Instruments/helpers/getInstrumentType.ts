export const getInstrumentType = (type: string) => {
    switch (type.toLowerCase()) {
        case 'instrumento_musical':
            return 'Instrumento Musical';
        case 'escenografía':
            return 'Escenografía';
     }

     return 'Otro';
}
