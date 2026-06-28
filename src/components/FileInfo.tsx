import {FileData} from "../types";

interface Props {
    file: FileData | null;
}

function FileInfo({ file }: Props) {

    if (!file) return null;

    return (
        <div>
            <h2>Información</h2>

            <p>Nombre: {file.name}</p>

            <p>Ruta: {file.path}</p>

            <p>Extensión: {file.extension}</p>

            <p>Tamaño: {file.size} bytes</p>

            <p>Creado: {file.created}</p>

            <p>Modificado: {file.modified}</p>
        </div>
    );
}

export default FileInfo;