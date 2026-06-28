interface Props {
    onFileSelected: (path: string) => void;
}

// interface ElectronFile extends File {
//     path: string;
// }

function FileDrop({ onFileSelected }: Props) {

const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();

    const file = e.dataTransfer.files[0];

    if (!file) return;

    const path = window.electronAPI.getPathForFile(file);

    console.log(path);

    onFileSelected(path);
};

    return (
        <div
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
            style={{
                border: "2px dashed gray",
                padding: "40px",
                textAlign: "center"
            }}
        >
            Arrastre un archivo aquí
        </div>
    );
}

export default FileDrop;