import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ToolCard } from "@/components/ToolCard";
import { Image as ImageIcon, QrCode, KeyRound, ArrowLeft } from "lucide-react";
import { showError } from "@/utils/toast";

type OutputFormat = "webp" | "jpeg" | "png";

const ImageConverter = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [outputFormat, setOutputFormat] = useState<OutputFormat>("webp");
  const [convertedImageUrl, setConvertedImageUrl] = useState<string | null>(null);
  const [originalImageUrl, setOriginalImageUrl] = useState<string | null>(null);
  const [isConverting, setIsConverting] = useState(false);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (!file.type.startsWith("image/")) {
        showError("Please select a valid image file.");
        return;
      }
      setSelectedFile(file);
      setOriginalImageUrl(URL.createObjectURL(file));
      setConvertedImageUrl(null); // Reset converted image on new file selection
    }
  };

  const handleConvert = () => {
    if (!selectedFile) {
      showError("Please select a file first.");
      return;
    }

    setIsConverting(true);
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.drawImage(img, 0, 0);
          const dataUrl = canvas.toDataURL(`image/${outputFormat}`);
          setConvertedImageUrl(dataUrl);
        } else {
          showError("Could not process the image.");
        }
        setIsConverting(false);
      };
      img.onerror = () => {
        showError("Failed to load the image.");
        setIsConverting(false);
      };
      if (event.target?.result) {
        img.src = event.target.result as string;
      }
    };
    reader.onerror = () => {
      showError("Failed to read the file.");
      setIsConverting(false);
    };
    reader.readAsDataURL(selectedFile);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto max-w-4xl p-4 sm:p-6 lg:p-8">
        {/* Navigation */}
        <div className="mb-6">
          <Link to="/" className="inline-flex items-center text-sm font-medium text-primary hover:underline">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Tools
          </Link>
        </div>

        {/* Main converter card */}
        <Card className="w-full shadow-lg mb-8">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-bold">Image Converter</CardTitle>
            <CardDescription>Convert your images to WEBP, JPEG, or PNG format.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="image-upload">1. Upload Image</Label>
              <Input id="image-upload" type="file" accept="image/png, image/jpeg, image/gif, image/bmp" onChange={handleFileChange} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="output-format">2. Select Output Format</Label>
              <Select onValueChange={(value: OutputFormat) => setOutputFormat(value)} defaultValue={outputFormat}>
                <SelectTrigger id="output-format">
                  <SelectValue placeholder="Select format" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="webp">WEBP</SelectItem>
                  <SelectItem value="jpeg">JPEG</SelectItem>
                  <SelectItem value="png">PNG</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button onClick={handleConvert} className="w-full text-lg py-6" disabled={!selectedFile || isConverting}>
              {isConverting ? "Converting..." : "Convert Image"}
            </Button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
              <div className="space-y-2">
                <h3 className="text-lg font-semibold text-center">Original</h3>
                {originalImageUrl ? (
                  <img src={originalImageUrl} alt="Original" className="rounded-md border aspect-video object-contain" />
                ) : (
                  <div className="h-48 bg-muted rounded-md flex items-center justify-center text-muted-foreground">
                    Original image preview
                  </div>
                )}
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-semibold text-center">Converted</h3>
                {convertedImageUrl ? (
                  <div className="space-y-4">
                    <img src={convertedImageUrl} alt="Converted" className="rounded-md border aspect-video object-contain" />
                    <Button asChild className="w-full">
                      <a href={convertedImageUrl} download={`converted-image.${outputFormat}`}>
                        Download Converted Image
                      </a>
                    </Button>
                  </div>
                ) : (
                  <div className="h-48 bg-muted rounded-md flex items-center justify-center text-muted-foreground">
                    Converted image will appear here
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Other Tools Section */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">Other Tools</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" id="tools-grid">
            <ToolCard
              to="/qr-code-generator"
              icon={<QrCode className="h-6 w-6 text-teal-600" />}
              iconBg="bg-teal-100"
              title="QR Code Generator"
              description="Create QR codes"
            />
            <ToolCard
              to="/password-generator"
              icon={<KeyRound className="h-6 w-6 text-indigo-600" />}
              iconBg="bg-indigo-100"
              title="Password Generator"
              description="Generate passwords"
            />
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center text-sm text-muted-foreground mt-8">
          <p>
            Made with ❤️ by Jenios Labs |{" "}
            <a
              href="https://sarjanajoki.com" 
              target="_blank"
              className="hover:underline"
            >
              Sarjanajoki.com
            </a>
          </p>
        </footer>
      </div>
    </div>
  );
};

export default ImageConverter;