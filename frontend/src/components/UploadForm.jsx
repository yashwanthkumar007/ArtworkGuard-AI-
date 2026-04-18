import { useState } from "react";
import { uploadPDF } from "../services/api";

export default function UploadForm() {
  const [file, setFile] = useState(null);

  const handleSubmit = async () => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("country", "India");

    const res = await uploadPDF(formData);
    console.log(res.data);
  };

  return (
    <div className="p-6">
      <input type="file" onChange={(e) => setFile(e.target.files[0])} />

      <button onClick={handleSubmit} className="bg-blue-500 text-white p-2">
        Analyze
      </button>
    </div>
  );
}