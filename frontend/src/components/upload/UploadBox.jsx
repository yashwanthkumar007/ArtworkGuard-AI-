import { useState } from "react";
import { Box, Typography, LinearProgress } from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import InsertDriveFileIcon from "@mui/icons-material/InsertDriveFile";
import GlassCard from "../ui/GlassCard";
import { uploadPDF } from "../../services/api";
import { useNavigate } from "react-router-dom";

export default function UploadBox() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);

  const navigate = useNavigate();

  const handleFile = (selectedFile) => {
    setFile(selectedFile);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    handleFile(e.dataTransfer.files[0]);
  };

  const handleUpload = async () => {
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);
    formData.append("country", "India");

    setLoading(true);

    try {
      const res = await uploadPDF(formData, {
        onUploadProgress: (progressEvent) => {
          const percent = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
          );
          setProgress(percent);
        },
      });

      console.log(res.data);

      navigate("/report", { state: res.data });

    } catch (err) {
      console.error(err);
    }

    setLoading(false);
  };

  return (
    <GlassCard className="p-8 w-[500px] text-center">

      {!file ? (
        <Box
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          className="border-2 border-dashed border-white/30 p-10 rounded-xl cursor-pointer hover:border-blue-400 transition"
        >
          <CloudUploadIcon sx={{ fontSize: 50 }} />
          <Typography className="mt-2">
            Drag & Drop PDF here
          </Typography>
        </Box>
      ) : (
        <Box className="flex items-center gap-3 mb-4">
          <InsertDriveFileIcon />
          <Typography>{file.name}</Typography>
        </Box>
      )}

      {loading && (
        <Box className="mt-4">
          <LinearProgress variant="determinate" value={progress} />
          <Typography className="text-sm mt-2">
            Uploading... {progress}%
          </Typography>
        </Box>
      )}

      <button
        onClick={handleUpload}
        disabled={!file || loading}
        className="bg-blue-500 mt-6 px-6 py-2 rounded w-full hover:bg-blue-600 transition"
      >
        {loading ? "Processing..." : "Analyze"}
      </button>

    </GlassCard>
  );
}