import { useState } from "react";
import FileDrop from "./components/FileDrop";
import FileInfo from "./components/FileInfo";
import { FileData } from "./types";
import { Toaster } from "react-hot-toast";
import toast from "react-hot-toast";

function App() {

    //
    const [path, setPath] = useState("");
    const [file, setFile] = useState<FileData | null>(null);
    const [password, setPassword] =
    useState("");

    async function loadFile(filePath: string) {
      let data
        try {
            data = await window.electronAPI.getFileInfo(filePath);

            setFile(data);
            setPath(filePath);
            toast.success("Archivo cargado correctamente");
        } catch {
            setFile(null)
            setPath("")
            toast.error("Archivo no encontrado");
        }
    }

    async function encrypt(password:string,path?:string) {
        if(!path){
                    toast.error("Debes seleccionar un archivo")
                    return;
                  }
        const result = await window.electronAPI.encryptFile(
            path,
            password
        );
        setTimeout(() => {
                toast.success("Archivo cifrado con exito\n"+result);
            }, 0);
        return 
    }

    async function decrypt(password:string,path?:string) {
        if(!path){
                    toast.error("Debes seleccionar un archivo")
                    return;
                    }
        try {

            const result = await window.electronAPI.decryptFile(
                path,
                password
            );
            toast.success("Archivo descifrado con exito \n"+ result)
            return 
            
        } catch (error) {
            toast.error("error en el descifrado")
            
        }
        
    }

    /*
    Diseño grafico de la APP
    */
    return (
        <div style={{ padding: "20px" }}>
            <h1>Encriptador de Archivos</h1>
            <Toaster />
            <input
                type="text"
                value={path}
                onChange={(e) => setPath(e.target.value)}
                placeholder="Ingrese una ruta"
                style={{ width: "500px" }}
            />

            <button onClick={() => loadFile(path)}>
                Analizar
            </button>

            <br /><br />

            <FileDrop onFileSelected={loadFile} />

            <br />

            <FileInfo file={file} />
            <input
                  type="password"
                  placeholder="Contraseña"
                  value={password}
                  onChange={(e) =>
                      setPassword(e.target.value)
                  }
              />
            <button
                onClick={ () => { encrypt(password,file?.path)}}
            >
                Encriptar
            </button>
            <button
                onClick={async () => { decrypt(password,file?.path)}}
            >
                Desencriptar
            </button>
        </div>
    );
}

export default App;