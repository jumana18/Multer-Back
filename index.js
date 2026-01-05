const express = require("express");
const app = express();
const multer = require("multer");


// upload Image and File
const storage = multer.diskStorage({
  destination: "./uploads",
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`),
});

const uploader = multer({ storage });

app.post("/upload", uploader.any(), (req, res) => {
  console.log("FIELDS:", req.body);
  console.log("FILES:", req.files);

  if (!req.files || req.files.length === 0) {
    return res.status(400).send("No file received");
  }

  res.send("Upload OK");
});



const PORT = 3000;

app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);
