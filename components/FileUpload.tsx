import React, { useRef, useState } from 'react';
import { Upload, Video, Image as ImageIcon, X } from 'lucide-react';
import { UploadedFile, FileType } from '../types';

interface FileUploadProps {
  onFileSelect: (file: UploadedFile) => void;
  onClear: () => void;
  isLoading: boolean;
}

export const FileUpload: React.FC<FileUploadProps> = ({ onFileSelect, onClear, isLoading }) => {
  const [dragActive, setDragActive] = useState(false);
  const [currentFile, setCurrentFile] = useState<UploadedFile | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const processFile = (file: File) => {
    if (!file) return;
    
    // Simple validation
    const isImage = file.type.startsWith('image/');
    const isVideo = file.type.startsWith('video/');

    if (!isImage && !isVideo) {
      alert("Por favor sube solo imágenes o videos.");
      return;
    }

    if (file.size > 20 * 1024 * 1024) {
      alert("El archivo es demasiado grande. Intenta con uno menor a 20MB.");
      return;
    }

    const fileType = isVideo ? FileType.VIDEO : FileType.IMAGE;
    const previewUrl = URL.createObjectURL(file);
    
    const uploaded: UploadedFile = {
      file,
      previewUrl,
      type: fileType
    };

    setCurrentFile(uploaded);
    onFileSelect(uploaded);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const handleRemove = () => {
    if (currentFile) {
      URL.revokeObjectURL(currentFile.previewUrl);
    }
    setCurrentFile(null);
    if (inputRef.current) {
      inputRef.current.value = '';
    }
    onClear();
  };

  if (currentFile) {
    return (
      <div className="w-full relative rounded-2xl overflow-hidden bg-black/40 border border-white/10 shadow-xl max-h-[500px] flex items-center justify-center group">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60 pointer-events-none z-10" />
        
        {currentFile.type === FileType.IMAGE ? (
          <img 
            src={currentFile.previewUrl} 
            alt="Preview" 
            className="w-full h-full object-contain max-h-[500px]"
          />
        ) : (
          <video 
            src={currentFile.previewUrl} 
            controls 
            className="w-full h-full object-contain max-h-[500px]"
          />
        )}
        
        {!isLoading && (
            <button 
            onClick={handleRemove}
            className="absolute top-4 right-4 z-20 bg-black/50 hover:bg-red-500/80 text-white p-2 rounded-full backdrop-blur-md transition-all border border-white/10"
            >
            <X className="w-5 h-5" />
            </button>
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-80 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center transition-all duration-300 ease-out cursor-pointer group
        ${dragActive 
          ? "border-purple-400 bg-purple-500/10" 
          : "border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20"
        }
        ${isLoading ? "opacity-50 pointer-events-none" : ""}
      `}
      onDragEnter={handleDrag}
      onDragLeave={handleDrag}
      onDragOver={handleDrag}
      onDrop={handleDrop}
      onClick={() => inputRef.current?.click()}
    >
      <input
        ref={inputRef}
        type="file"
        className="hidden"
        accept="image/*,video/*"
        onChange={handleChange}
        disabled={isLoading}
      />
      
      {/* Decorative Glow */}
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-purple-500/10 blur-xl" />

      <div className="flex flex-col items-center text-gray-300 relative z-10">
        <div className="mb-6 p-5 bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl shadow-lg border border-white/5 group-hover:scale-110 transition-transform duration-300">
          <Upload className="w-8 h-8 text-purple-400" />
        </div>
        <p className="font-semibold text-xl text-white tracking-tight">Arrastra tu imagen o video</p>
        <p className="text-sm mt-2 text-gray-400 font-light">Soporta JPG, PNG, MP4 hasta 20MB</p>
        
        <div className="flex items-center gap-6 mt-8">
          <span className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-gray-500 bg-white/5 px-3 py-1.5 rounded-full border border-white/5">
            <ImageIcon className="w-3.5 h-3.5" /> Imagen
          </span>
          <span className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-gray-500 bg-white/5 px-3 py-1.5 rounded-full border border-white/5">
            <Video className="w-3.5 h-3.5" /> Video
          </span>
        </div>
      </div>
    </div>
  );
};
