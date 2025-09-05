import { useState } from "react";
import "./App.css";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Alert, AlertTitle } from "@/components/ui/alert";
import { AlertCircleIcon, CheckCircle2Icon, CopyIcon } from "lucide-react";
import axios from "axios";

function App() {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleRequest = async (e) => {
    e.preventDefault(); // prevent form reload
    setError("");
    setShortUrl("");
    setCopied(false);

    if (!url.trim()) {
      setError("Please enter a URL");
      return;
    }

    try {
      const res = await axios.post("http://localhost:3000/shorten", { url });
      setShortUrl(res.data.shortUrl);
    } catch (error) {
      setError(error.response?.data?.error || "Something went wrong");
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shortUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy: ", err);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-4">
      <h2 className="m-6 font-bold text-3xl">Lincel - URL Shortener</h2>
      <form
        onSubmit={handleRequest}
        className="flex w-full max-w-sm items-center gap-2"
      >
        <Input
          type="url"
          placeholder="Enter a valid URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          required
        />
        <Button type="submit" variant="outline">
          Shorten
        </Button>
      </form>

      {shortUrl && (
        <div className="grid w-full max-w-sm mt-7 items-start gap-4">
          <Alert>
            <CheckCircle2Icon size={20} className="text-green-600" />
            <AlertTitle>Short URL generated</AlertTitle>
          </Alert>
          <div className="flex w-full items-center gap-2">
            <Input type="text" value={shortUrl} readOnly />
            <Button variant="secondary" onClick={handleCopy}>
              {copied ? "Copied!" : <CopyIcon size={16} />}
            </Button>
          </div>
        </div>
      )}

      {error && !shortUrl && (
        <div className="grid w-full max-w-sm mt-7 items-start gap-4">
          <Alert variant="destructive">
            <AlertCircleIcon size={20} />
            <AlertTitle>{error}</AlertTitle>
          </Alert>
        </div>
      )}
    </div>
  );
}

export default App;
