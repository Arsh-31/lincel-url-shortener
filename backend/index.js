import express from "express";
import { customAlphabet } from "nanoid";
import cors from "cors";

const app = express();
const port = process.env.PORT || 3000;

const corsOptions = {
  origin: "http://localhost:5173",
  methods: ["GET", "POST"],
  allowedHeaders: ["Content-Type"],
  optionsSuccessStatus: 200,
};

app.use(cors(corsOptions));
app.use(express.json());

const url_prefix = "http://localhost:3000/";

const db = {};
const nano = customAlphabet("abcdefghijklmnopqrstuvwxyz0123456789", 6);

app.post("/shorten", (req, res) => {
  const { url } = req.body;

  if (!url) {
    return res.status(400).json({ error: "URL is required" });
  }

  // validate the url
  const isValid = validateUrl(url);
  if (!isValid) {
    return res.status(400).json({ error: "Invalid URL" });
  }

  // generate unique short code
  const code = nano();
  db[code] = url;

  //save it in db
  res.json({ shortUrl: url_prefix + code });
});

const validateUrl = (url) => {
  try {
    new URL(url);
    return true;
  } catch (error) {
    return false;
  }
};

app.get("/:code", (req, res) => {
  const { code } = req.params;
  const url = db[code];
  if (url) {
    return res.redirect(url);
  } else {
    return res.status(404).json({ error: "URL not found" });
  }
});

app.listen(port, () => {
  console.log(`Server is running on port: ${port}`);
});
