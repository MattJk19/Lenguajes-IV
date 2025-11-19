import { useState } from "react";

export default function ImageUploader() {
  const [preview, setPreview] = useState(null);
  const [error, setError] = useState("");

  const handleFile = (e) => {
    const file = e.target.files[0];
    setError("");
    setPreview(null);

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("El archivo seleccionado no es una imagen.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (ev) => {
      setPreview(ev.target.result);
    };

    reader.readAsDataURL(file);
  };

  return (
    <div>
      <h2>Subir imagen</h2>
      <input type="file" onChange={handleFile} />

      {error && <p style={{ color: "red" }}>{error}</p>}

      {preview && (
        <img
          src={preview}
          alt="preview"
          style={{ width: "300px", marginTop: "20px" }}
        />
      )}
    </div>
  );
}
