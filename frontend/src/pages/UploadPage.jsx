import { useState, useRef } from "react";
import MainLayout from "../components/layout/MainLayout";

export default function UploadPage() {
  const [file, setFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef();

  const handleFile = (selectedFile) => {
    if (!selectedFile) return;
    setFile(selectedFile);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    handleFile(e.dataTransfer.files[0]);
  };

  return (
    <MainLayout>
      <div className="flex items-center justify-center min-h-[80vh]">

        {/* CARD CONTAINER */}
        <div style={{ width: "480px" }} className="p-10">

          {/* HEADLINE */}
          <h1 className="text-3xl font-bold leading-tight mb-4 text-center">
            Analyze. Validate. Ensure Compliance.
          </h1>

          {/* SUBTEXT */}
          <p className="text-gray-300 text-center mb-8 text-sm">
            Upload pharmaceutical packaging artwork and detect regulatory
            violations using AI-powered analysis.
          </p>

          {/* DROP ZONE */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            onClick={() => inputRef.current.click()}
            className={`border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition
            ${isDragging
              ? "border-cyan-400 bg-white/20"
              : "border-white/30 hover:border-cyan-300"}`}
          >
            <p className="text-white mb-4">
              {file ? file.name : "Drag & drop your file here"}
            </p>
            <p className="text-sm text-gray-400 mb-6">
              or click to browse
            </p>
            <button
              className="bg-cyan-400 text-black px-6 py-2 rounded-lg font-medium hover:scale-105 transition mb-4"
              onClick={(e) => e.stopPropagation()}
            >
              Analyze
            </button>

            {/* Hidden Input */}
            <input
              ref={inputRef}
              type="file"
              className="hidden"
              onChange={(e) => handleFile(e.target.files[0])}
            />
          </div>

        </div>
      </div>
    </MainLayout>
  );
}