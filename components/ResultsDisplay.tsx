import React, { useState } from 'react';
import { GeneratedDesign, DesignStyle } from '../types';
import { DesignCard } from './DesignCard';
import { ImageModal } from './ImageModal';

interface ResultsDisplayProps {
    originalImage: string;
    analysis: string;
    designs: GeneratedDesign[];
    onRefine: (style: DesignStyle, prompt: string) => void;
    onReset: () => void;
}

export const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ originalImage, analysis, designs, onRefine, onReset }) => {
    const [zoomedImage, setZoomedImage] = useState<string | null>(null);

    return (
        <>
            {zoomedImage && <ImageModal imageUrl={zoomedImage} onClose={() => setZoomedImage(null)} />}
            <div className="space-y-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
                    <div className="md:col-span-1 space-y-4">
                        <h2 className="text-2xl font-bold text-slate-900">Tu Espacio</h2>
                        <img 
                            src={originalImage} 
                            alt="Habitación original" 
                            className="rounded-lg shadow-lg w-full cursor-pointer hover:opacity-90 transition-opacity" 
                            onClick={() => setZoomedImage(originalImage)}
                        />
                        <button
                            onClick={onReset}
                            className="w-full mt-4 bg-slate-600 hover:bg-slate-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200"
                        >
                            Empezar de nuevo
                        </button>
                    </div>
                    <div className="md:col-span-2 bg-white p-6 rounded-lg shadow-lg border border-slate-200">
                        <h3 className="text-xl font-semibold text-slate-800 mb-2">Análisis de la IA</h3>
                        <p className="text-slate-600">{analysis || 'Analizando...'}</p>
                    </div>
                </div>

                <div>
                    <h2 className="text-2xl font-bold text-center text-slate-900 mb-8">Propuestas de Diseño</h2>
                    {designs.length > 0 ? (
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            {designs.map((design) => (
                                <DesignCard 
                                    key={design.style} 
                                    design={design} 
                                    onRefine={onRefine} 
                                    onImageClick={() => setZoomedImage(design.imageUrl)}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="bg-white rounded-xl shadow-lg border border-slate-200 p-4 animate-pulse">
                                    <div className="bg-slate-200 h-64 w-full rounded-lg mb-4"></div>
                                    <div className="h-6 bg-slate-200 rounded w-3/4 mb-2"></div>
                                    <div className="h-4 bg-slate-200 rounded w-full mb-1"></div>
                                    <div className="h-4 bg-slate-200 rounded w-5/6"></div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};