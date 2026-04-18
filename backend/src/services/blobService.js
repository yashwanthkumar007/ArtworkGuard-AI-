const blobServiceClient = require("../config/azure");

exports.uploadFile = async (file) => {
  const containerName = process.env.AZURE_CONTAINER_NAME;
  const containerClient = blobServiceClient.getContainerClient(containerName);

  const blobName = Date.now() + "-" + file.originalname;

  const blockBlobClient = containerClient.getBlockBlobClient(blobName);

  await blockBlobClient.uploadFile(file.path);

  return blockBlobClient.url;
};