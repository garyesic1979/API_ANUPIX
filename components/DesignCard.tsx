import React, { useState } from 'react';
import { GeneratedDesign, DesignStyle } from '../types';
import { SparklesIcon } from './icons/SparklesIcon';

interface DesignCardProps {
    design: GeneratedDesign;
    onRefine: (style: DesignStyle, prompt: string) => void;
    onImageClick: () => void;
}

export const DesignCard: React.FC<DesignCardProps> = ({ design, onRefine, onImageClick }) => {
    const [refinementText, setRefinementText] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onRefine(design.style, refinementText);
        setRefinementText('');
    };
    
    return (
        <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden flex flex-col transition-shadow hover:shadow-2xl">
            <img 
                src={design.imageUrl} 
                alt={`Diseño estilo ${design.style}`} 
                className="w-full h-64 object-cover cursor-pointer hover:opacity-90 transition-opacity" 
                onClick={onImageClick}
            />
            <div className="p-6 flex-grow flex flex-col">
                <h3 className="text-xl font-bold text-slate-900 mb-2">Estilo {design.style}</h3>
                <p className="text-slate-600 text-sm mb-4 flex-grow">{design.details.description}</p>

                <div className="space-y-4 mb-6">
                    <div>
                        <h4 className="font-semibold text-slate-800">Recomendaciones:</h4>
                        <p className="text-slate-600 text-sm">{design.details.recommendations}</p>
                    </div>
                    <div>
                        <h4 className="font-semibold text-slate-800">Objetos sugeridos:</h4>
                        <ul className="list-disc list-inside text-sm text-slate-600">
                            {design.details.products.map((product) => (
                                <li key={product.name}>
                                    <a href={product.link} className="text-blue-600 hover:underline">{product.name}</a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="mt-auto">
                    <label htmlFor={`refine-${design.style}`} className="sr-only">Ajustar detalles</label>
                    <div className="flex items-center gap-2">
                         <input
                            id={`refine-${design.style}`}
                            type="text"
                            value={refinementText}
                            onChange={(e) => setRefinementText(e.target.value)}
                            placeholder="Ej: 'Añade una planta grande'"
                            className="w-full bg-slate-100 border border-slate-300 rounded-md py-2 px-3 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                        />
                        <button
                            type="submit"
                            className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-md transition-colors duration-200 shrink-0"
                            aria-label="Generar ajuste"
                        >
                            <SparklesIcon className="w-5 h-5" />
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};