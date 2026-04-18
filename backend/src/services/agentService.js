const blobService = require("./blobService");
const pdfService = require("./pdfService");

exports.process = async (file, country) => {

  // Step 1: Upload to Azure
  const fileUrl = await blobService.uploadFile(file);

  // Step 2: Convert PDF → images (later real)
  const images = await pdfService.convert(file.path);

  return {
    status: "success",
    fileUrl,
    images,
    country
  };
};