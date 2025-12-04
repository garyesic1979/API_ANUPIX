import React from 'react';
import { CloseIcon } from './icons/CloseIcon';

interface ImageModalProps {
    imageUrl: string;
    onClose: () => void;
}

export const ImageModal: React.FC<ImageModalProps> = ({ imageUrl, onClose }) => {
    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-80 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
        >
            <button
                onClick={onClose}
                className="absolute top-4 right-4 text-white hover:text-slate-300 transition-colors"
                aria-label="Cerrar visor de imagen"
            >
                <CloseIcon className="w-8 h-8" />
            </button>
            <div 
                className="relative max-w-full max-h-full"
                onClick={(e) => e.stopPropagation()} // Evita que el clic en la imagen cierre el modal
            >
                <img 
                    src={imageUrl} 
                    alt="Vista ampliada" 
                    className="object-contain max-w-full max-h-[90vh] rounded-lg shadow-2xl"
                />
            </div>
        </div>
    );
};