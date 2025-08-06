import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { ToolCard } from "@/components/ToolCard";
import { showSuccess } from "@/utils/toast";
import { Copy, Image as ImageIcon, QrCode, ArrowLeft } from "lucide-react";

const PasswordGenerator = () => {
  const [length, setLength] = useState(16);
  const [includeUppercase, setIncludeUppercase] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [password, setPassword] = useState("");

  const generatePassword = () => {
    const lowercaseChars = "abcdefghijklmnopqrstuvwxyz";
    const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numberChars = "0123456789";
    const symbolChars = "!@#$%^&*()_+-=[]{}|;:,.<>?";

    let charPool = lowercaseChars;
    if (includeUppercase) charPool += uppercaseChars;
    if (includeNumbers) charPool += numberChars;
    if (includeSymbols) charPool += symbolChars;

    let newPassword = "";
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * charPool.length);
      newPassword += charPool[randomIndex];
    }
    setPassword(newPassword);
  };

  const copyToClipboard = () => {
    if (password) {
      navigator.clipboard.writeText(password);
      showSuccess("Password copied to clipboard!");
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

        {/* Main password generator card */}
        <Card className="w-full shadow-lg mb-8">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-bold">Password Generator</CardTitle>
            <CardDescription>Create a strong and secure password.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="relative">
              <Input
                readOnly
                value={password}
                placeholder="Your generated password will appear here"
                className="pr-10 text-lg h-12"
              />
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-1/2 right-2 -translate-y-1/2"
                onClick={copyToClipboard}
                disabled={!password}
              >
                <Copy className="h-5 w-5" />
              </Button>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <Label>Password Length</Label>
                <span className="font-bold text-primary">{length}</span>
              </div>
              <Slider
                min={8}
                max={64}
                step={1}
                value={[length]}
                onValueChange={(value) => setLength(value[0])}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center space-x-2">
                <Checkbox id="uppercase" checked={includeUppercase} onCheckedChange={(checked) => setIncludeUppercase(!!checked)} />
                <Label htmlFor="uppercase">Include Uppercase</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="numbers" checked={includeNumbers} onCheckedChange={(checked) => setIncludeNumbers(!!checked)} />
                <Label htmlFor="numbers">Include Numbers</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="symbols" checked={includeSymbols} onCheckedChange={(checked) => setIncludeSymbols(!!checked)} />
                <Label htmlFor="symbols">Include Symbols</Label>
              </div>
            </div>

            <Button onClick={generatePassword} className="w-full text-lg py-6">
              Generate Password
            </Button>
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
              to="/qr-code-generator"
              icon={<QrCode className="h-6 w-6 text-teal-600" />}
              iconBg="bg-teal-100"
              title="QR Code Generator"
              description="Create QR codes"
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

export default PasswordGenerator;