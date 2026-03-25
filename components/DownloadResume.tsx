"use client";
import { Download } from "lucide-react";
import { Button } from "./ui/button";

export default function DownloadResume() {
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/resume.pdf"; // public ichidagi fayl
    link.download = "Obiljon_Rakhimov_Resume.pdf"; // yuklanganda nomi
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  return (
    <Button
      onClick={handleDownload}
      size="lg"
      className="group relative overflow-hidden px-8 py-6 cursor-pointer"
    >
      <span className="relative z-10 flex items-center gap-2">
        <Download className="h-5 w-5" />
        Download Resume
      </span>
      <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
    </Button>
  );
}
