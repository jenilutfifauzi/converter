import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ToolCard } from "@/components/ToolCard";
import { QRCodeCanvas } from "qrcode.react";
import { Image as ImageIcon, KeyRound, ArrowLeft } from "lucide-react";

const QrCodeGenerator = () => {
  const [text, setText] = useState("");
  const [qrValue, setQrValue] = useState("");
  const qrRef = useRef<HTMLDivElement>(null);

  const handleGenerate = () => {
    setQrValue(text);
  };

  const handleDownload = () => {
    if (qrRef.current) {
      const canvas = qrRef.current.querySelector("canvas");
      if (canvas) {
        const pngUrl = canvas
          .toDataURL("image/png")
          .replace("image/png", "image/octet-stream");
        const downloadLink = document.createElement("a");
        downloadLink.href = pngUrl;
        downloadLink.download = "qrcode.png";
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
      }
    }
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

        {/* Main QR code generator card */}
        <Card className="w-full shadow-lg mb-8">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-bold">QR Code Generator</CardTitle>
            <CardDescription>Enter text or a URL to generate a QR code.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="qr-text">Text or URL</Label>
              <Input
                id="qr-text"
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="e.g., https://www.example.com/username"
              />
            </div>

            <Button onClick={handleGenerate} className="w-full text-lg py-6" disabled={!text}>
              Generate QR Code
            </Button>

            {qrValue && (
              <div className="space-y-4 text-center">
                <div className="p-4 bg-white inline-block rounded-lg border" ref={qrRef}>
                  <QRCodeCanvas value={qrValue} size={256} level={"H"} includeMargin={true} />
                </div>
                <div>
                  <Button onClick={handleDownload} variant="outline">
                    Download QR Code
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Other Tools Section */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">Other Tools</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" id="tools-grid">
            <ToolCard
              to="/image-converter"
              icon={<ImageIcon className="h-6 w-6 text-orange-600" />}
              iconBg="bg-orange-100"
              title="Image Converter"
              description="Convert image formats"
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

export default QrCodeGenerator;