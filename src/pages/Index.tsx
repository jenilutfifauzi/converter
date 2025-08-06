import { Link } from "react-router-dom";
import { Image as ImageIcon, QrCode, KeyRound, FileText } from "lucide-react";
import { ToolCard } from "@/components/ToolCard";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="container mx-auto max-w-4xl p-4 sm:p-6 lg:p-8">
        <header className="text-left mb-8">
          <h1 className="text-3xl font-bold tracking-tight">
            Converter Tools Gratis
          </h1>
          <p className="text-muted-foreground mt-2">
            Sebuah kumpulan tools converter gratis yang dapat kamu gunakan
            untuk mengkonversi berbagai format file secara online.
          </p>
        </header>

        <main className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" id="tools-grid">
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
            <ToolCard
              to="/password-generator"
              icon={<KeyRound className="h-6 w-6 text-indigo-600" />}
              iconBg="bg-indigo-100"
              title="Password Generator"
              description="Generate passwords"
            />
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">History</h2>
              <Link to="#" className="text-sm font-medium text-primary">
                {/* See All */}
              </Link>
            </div>
            <div className="text-center py-16 px-8 bg-card rounded-xl shadow-sm">
              <div className="flex justify-center items-center mb-4">
                <div className="relative w-16 h-16">
                  <FileText className="w-full h-full text-gray-300" />
                  <div className="absolute -bottom-1 -right-1 bg-primary text-primary-foreground text-xs font-bold px-1.5 py-0.5 rounded">
                    FILE
                  </div>
                </div>
              </div>
              <h3 className="text-lg font-semibold">No Files</h3>
              <p className="text-muted-foreground mt-1">
                List of the files you have converted will appear here
              </p>
            </div>
          </div>
          <footer className="text-center text-sm text-muted-foreground mt-8">
            <p>
              Made with ❤️ by{"Jenios Labs"} |{" "}
              <a
                href="https://sarjanajoki.com" target="_blank">Sarjanajoki.com</a>
            </p>
          </footer>
        </main>
      </div>
    </div>
  );
};

export default Index;