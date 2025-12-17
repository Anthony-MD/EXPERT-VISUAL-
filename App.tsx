import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { FileUpload } from './components/FileUpload';
import { AnalysisCard } from './components/AnalysisCard';
import { CXAnalysisResult, UploadedFile } from './types';
import { analyzeCXMedia } from './services/geminiService';
import { ScanSearch, Loader2, Info, ChevronDown, ArrowRight, Sparkles } from 'lucide-react';

const App: React.FC = () => {
  const [file, setFile] = useState<UploadedFile | null>(null);
  const [result, setResult] = useState<CXAnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = async (uploadedFile: UploadedFile) => {
    setFile(uploadedFile);
    setResult(null);
    setError(null);
    setLoading(true);

    try {
      const analysis = await analyzeCXMedia(uploadedFile.file);
      setResult(analysis);
    } catch (err) {
      setError("No se pudo analizar el archivo. Por favor verifica tu API key e intenta nuevamente.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setFile(null);
    setResult(null);
    setError(null);
  };

  return (
    <div className="relative min-h-screen text-white pb-20">
      
      {/* Background Grid */}
      <div className="absolute inset-0 bg-grid-pattern pointer-events-none -z-10 h-[800px]" />

      {/* Header */}
      <header className="relative z-50 pt-6 px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-purple-500/20">
                <ScanSearch className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight">CXVision.Ai</span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
            <a href="#" className="hover:text-white transition-colors flex items-center gap-1">Características <ChevronDown className="w-3 h-3"/></a>
            <a href="#" className="hover:text-white transition-colors flex items-center gap-1">Soluciones <ChevronDown className="w-3 h-3"/></a>
            <a href="#" className="hover:text-white transition-colors">Para empresas</a>
            <a href="#" className="hover:text-white transition-colors">Precios</a>
          </nav>

          <button className="hidden sm:block px-5 py-2 rounded-full border border-white/20 hover:bg-white/10 transition-all text-sm font-medium">
            Iniciar aplicación
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-6xl mx-auto px-4 pt-16 md:pt-24 space-y-12">
        
        {/* Intro Text */}
        <div className="text-center space-y-6 animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight">
            Experiencia del Cliente <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-300 via-pink-300 to-white">
              descodificada.
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto font-light">
            Aproveche la IA generativa para interpretar emociones, detectar fricciones y optimizar cada punto de contacto en el journey de sus clientes.
          </p>
          
          <div className="flex items-center justify-center gap-4 pt-4">
             <button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white px-8 py-3 rounded-full font-medium transition-all shadow-lg shadow-purple-900/40 flex items-center gap-2">
               Comenzar ahora
             </button>
             <button className="text-gray-300 hover:text-white flex items-center gap-2 px-4 py-2 text-sm font-medium transition-colors">
               API para desarrolladores <ArrowRight className="w-4 h-4" />
             </button>
          </div>
        </div>

        {/* App Interface Container (Glassmorphism) */}
        <div className="relative mt-12 w-full rounded-3xl overflow-hidden border border-white/10 bg-[#0f0b1e]/80 backdrop-blur-xl shadow-2xl shadow-purple-900/20">
          
          {/* Mockup Toolbar */}
          <div className="h-12 border-b border-white/5 bg-black/20 flex items-center px-4 gap-2">
             <div className="flex gap-2">
               <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50"></div>
               <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50"></div>
               <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50"></div>
             </div>
             <div className="ml-4 px-3 py-1 rounded-md bg-white/5 text-xs text-gray-400 font-mono">
               gemini-2.5-flash-preview
             </div>
          </div>

          <div className="p-6 md:p-10 grid lg:grid-cols-5 gap-8 min-h-[600px]">
            
            {/* Left Sidebar (Visual only) */}
            <div className="hidden lg:block lg:col-span-1 space-y-6 border-r border-white/5 pr-6">
               <div className="space-y-2">
                  <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">Herramientas</div>
                  {['Análisis de Video', 'Mapa de Calor', 'Detección Facial', 'Reporte CX'].map((item, i) => (
                    <div key={i} className={`p-3 rounded-lg text-sm font-medium cursor-pointer transition-colors ${i === 0 ? 'bg-purple-500/20 text-purple-200' : 'text-gray-400 hover:bg-white/5 hover:text-gray-200'}`}>
                       {item}
                    </div>
                  ))}
               </div>
               
               <div className="p-4 rounded-xl bg-gradient-to-br from-indigo-900/40 to-purple-900/40 border border-white/5">
                  <div className="flex items-center gap-2 mb-2 text-purple-300">
                     <Sparkles className="w-4 h-4" />
                     <span className="text-xs font-bold">PRO TIPS</span>
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    Sube videos cortos para detectar micro-expresiones en tiempo real.
                  </p>
               </div>
            </div>

            {/* Main Area */}
            <div className="lg:col-span-4 space-y-8">
              
              <FileUpload 
                onFileSelect={handleFileSelect} 
                onClear={handleClear} 
                isLoading={loading}
              />

              {loading && (
                <div className="flex flex-col items-center justify-center py-12 space-y-4">
                  <div className="relative">
                     <div className="absolute inset-0 bg-purple-500 blur-xl opacity-20 animate-pulse rounded-full"></div>
                     <Loader2 className="w-12 h-12 text-purple-400 animate-spin relative z-10" />
                  </div>
                  <div className="text-center">
                    <p className="font-semibold text-purple-100">Procesando con Vision AI...</p>
                    <p className="text-sm text-gray-500">Analizando contexto y sentimiento</p>
                  </div>
                </div>
              )}

              {error && (
                <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 flex items-start gap-3">
                  <Info className="w-5 h-5 text-red-400 mt-0.5" />
                  <div>
                      <h3 className="font-semibold text-red-200">Error en el análisis</h3>
                      <p className="text-sm text-red-300/80">{error}</p>
                  </div>
                </div>
              )}

              {result && !loading && (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
                  <AnalysisCard result={result} />
                </div>
              )}
            </div>

          </div>
        </div>

      </main>
    </div>
  );
};

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Failed to find the root element');

const root = createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
