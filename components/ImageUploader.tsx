import React from 'react';
import { CameraIcon } from './icons/CameraIcon';
import { GalleryIcon } from './icons/GalleryIcon';

interface ImageUploaderProps {
    onImageUpload: (file: File) => void;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageUpload }) => {
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            onImageUpload(e.target.files[0]);
        }
        // Reset value to allow uploading the same file again
        e.target.value = '';
    };

    return (
        <div className="max-w-md mx-auto text-center p-8 bg-white rounded-xl shadow-lg border border-slate-200">
            <h2 className="text-2xl font-semibold text-slate-800 mb-2">Comienza tu transformación</h2>
            <p className="text-slate-500 mb-8">Elige una opción para subir una foto de tu espacio.</p>
            
            <div className="space-y-4">
                {/* Botón para tomar fotografía */}
                <label htmlFor="camera-upload" className="w-full flex items-center justify-center text-left p-4 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer transition-colors duration-200 border border-slate-200">
                    <CameraIcon className="w-8 h-8 text-blue-600 mr-4 shrink-0" />
                    <div>
                        <span className="font-semibold text-slate-800">Tomar Fotografía</span>
                        <p className="text-sm text-slate-500">Usa la cámara de tu dispositivo</p>
                    </div>
                </label>
                <input
                    id="camera-upload"
                    type="file"
                    className="sr-only"
                    accept="image/*"
                    capture="environment"
                    onChange={handleFileChange}
                />

                {/* Botón para añadir desde galería */}
                <label htmlFor="gallery-upload" className="w-full flex items-center justify-center text-left p-4 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer transition-colors duration-200 border border-slate-200">
                    <GalleryIcon className="w-8 h-8 text-blue-600 mr-4 shrink-0" />
                    <div>
                        <span className="font-semibold text-slate-800">Añadir desde Galería</span>
                        <p className="text-sm text-slate-500">Selecciona una imagen guardada</p>
                    </div>
                </label>
                <input
                    id="gallery-upload"
                    type="file"
                    className="sr-only"
                    accept="image/png, image/jpeg, image/webp"
                    onChange={handleFileChange}
                />
            </div>
        </div>
    );
};