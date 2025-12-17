import React from 'react';
import { CXAnalysisResult } from '../types';
import { 
  AlertCircle, 
  CheckCircle2, 
  MinusCircle, 
  MapPin, 
  HeartPulse, 
  Lightbulb,
  Search
} from 'lucide-react';

interface AnalysisCardProps {
  result: CXAnalysisResult;
}

export const AnalysisCard: React.FC<AnalysisCardProps> = ({ result }) => {
  const getSentimentConfig = (sentiment: string) => {
    switch (sentiment) {
      case 'Positivo':
        return { color: 'text-green-400', bg: 'bg-green-500/10', border: 'border-green-500/20', icon: CheckCircle2 };
      case 'Negativo':
        return { color: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/20', icon: AlertCircle };
      default:
        return { color: 'text-gray-400', bg: 'bg-gray-500/10', border: 'border-gray-500/20', icon: MinusCircle };
    }
  };

  const sentimentConfig = getSentimentConfig(result.sentimiento);
  const SentimentIcon = sentimentConfig.icon;

  return (
    <div className="w-full space-y-6">
      
      {/* Top Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        {/* Journey Stage */}
        <div className="bg-white/5 p-5 rounded-2xl border border-white/10 backdrop-blur-sm flex flex-col items-start hover:bg-white/10 transition-colors">
            <div className="flex items-center gap-2 mb-3 text-purple-300">
                <MapPin className="w-4 h-4" />
                <span className="text-xs font-bold uppercase tracking-wider">Etapa</span>
            </div>
            <div className="text-xl font-bold text-white leading-tight">
                {result.etapa}
            </div>
        </div>

        {/* Sentiment */}
        <div className={`p-5 rounded-2xl border backdrop-blur-sm flex flex-col items-start transition-colors ${sentimentConfig.bg} ${sentimentConfig.border}`}>
            <div className={`flex items-center gap-2 mb-3 ${sentimentConfig.color}`}>
                <HeartPulse className="w-4 h-4" />
                <span className="text-xs font-bold uppercase tracking-wider">Sentimiento</span>
            </div>
            <div className={`text-xl font-bold flex items-center gap-2 text-white`}>
                <SentimentIcon className={`w-5 h-5 ${sentimentConfig.color}`} />
                {result.sentimiento}
            </div>
        </div>

        {/* Pain Point Indicator */}
        <div className={`p-5 rounded-2xl border backdrop-blur-sm flex flex-col items-start transition-colors ${result.puntoDeDolor ? 'bg-orange-500/10 border-orange-500/20' : 'bg-blue-500/10 border-blue-500/20'}`}>
            <div className={`flex items-center gap-2 mb-3 ${result.puntoDeDolor ? 'text-orange-400' : 'text-blue-400'}`}>
                <Search className="w-4 h-4" />
                <span className="text-xs font-bold uppercase tracking-wider">Punto de Dolor</span>
            </div>
            <div className="text-xl font-bold text-white">
                {result.puntoDeDolor ? 'DETECTADO' : 'NO DETECTADO'}
            </div>
        </div>
      </div>

      {/* Explanation & Details */}
      <div className="bg-[#1a1528] rounded-2xl border border-white/10 overflow-hidden shadow-xl">
        <div className="p-6 border-b border-white/5">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4">Evidencia Observada</h3>
          <p className="text-gray-200 leading-relaxed text-lg font-light">
            {result.explicacion}
          </p>
        </div>

        <div className="p-6 bg-gradient-to-r from-indigo-900/30 to-purple-900/30">
           <div className="flex gap-4">
                <div className="flex-shrink-0 mt-1">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-purple-900/50">
                        <Lightbulb className="w-5 h-5" />
                    </div>
                </div>
                <div>
                    <h3 className="text-purple-200 font-bold mb-1">Recomendación de IA</h3>
                    <p className="text-gray-300 text-sm leading-relaxed">
                        {result.recomendacion}
                    </p>
                </div>
           </div>
        </div>
      </div>

    </div>
  );
};
