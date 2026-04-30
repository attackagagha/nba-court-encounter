"use client";

import { useState, useEffect } from "react";
import ApiKeyModal from "@/components/ApiKeyModal";
import HeroSection from "@/components/HeroSection";
import PhotoUploader from "@/components/PhotoUploader";
import GenerationLoading from "@/components/GenerationLoading";
import ResultShowcase from "@/components/ResultShowcase";

export default function Home() {
  const [apiKey, setApiKey] = useState("");
  const [isClient, setIsClient] = useState(false);
  
  // App states: "idle" | "uploading" | "generating" | "result"
  const [appState, setAppState] = useState<"idle" | "uploading" | "generating" | "result">("idle");
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [resultImageUrl, setResultImageUrl] = useState<string | null>(null);

  useEffect(() => {
    setIsClient(true);
    const storedKey = localStorage.getItem("gemini_api_key");
    if (storedKey) {
      setApiKey(storedKey);
    }
  }, []);

  const handleSaveApiKey = (key: string) => {
    localStorage.setItem("gemini_api_key", key);
    setApiKey(key);
  };

  const handleUploadComplete = (file: File) => {
    setUploadedFile(file);
    setAppState("generating");
    generateImage(file);
  };

  const generateImage = async (file: File) => {
    try {
      const formData = new FormData();
      formData.append("image", file);
      formData.append("apiKey", apiKey);

      const response = await fetch("/api/generate", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate image");
      }

      setResultImageUrl(data.imageUrl);
      setAppState("result");
    } catch (error: any) {
      console.error("Generation error:", error);
      alert(`Error generating image: ${error.message}`);
      setAppState("idle");
    }
  };

  const handleReset = () => {
    setUploadedFile(null);
    setResultImageUrl(null);
    setAppState("idle");
  };

  if (!isClient) return null; // Avoid hydration mismatch

  return (
    <main className="flex min-h-screen flex-col items-center p-4 sm:p-8 md:p-24">
      {/* 顶栏 */}
      <div className="w-full max-w-5xl flex justify-between items-center mb-8">
        <h1 className="text-2xl md:text-3xl font-heading text-primary font-bold tracking-wider italic">
          NBA COURT ENCOUNTER
        </h1>
        {apiKey && (
          <button 
            onClick={() => setApiKey("")} 
            className="text-xs text-zinc-400 hover:text-white transition-colors"
          >
            Clear API Key
          </button>
        )}
      </div>

      {!apiKey && <ApiKeyModal onSave={handleSaveApiKey} />}

      {apiKey && (
        <div className="w-full max-w-5xl flex flex-col items-center justify-center flex-1">
          {appState === "idle" && (
            <div className="w-full flex flex-col items-center gap-12 animate-in fade-in zoom-in duration-500">
              <HeroSection />
              <PhotoUploader onUpload={handleUploadComplete} />
            </div>
          )}
          
          {appState === "generating" && (
            <GenerationLoading />
          )}

          {appState === "result" && resultImageUrl && (
            <ResultShowcase 
              imageUrl={resultImageUrl} 
              onReset={handleReset} 
            />
          )}
        </div>
      )}
    </main>
  );
}

