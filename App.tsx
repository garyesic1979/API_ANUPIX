
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { ResultsDisplay } from './components/ResultsDisplay';
import { Loader } from './components/Loader';
import { GeneratedDesign, DesignStyle, DesignDetails } from './types';
import { analyzeImage, generateDecoratedImage, getDesignDetails } from './services/geminiService';
import { fileToDataUrl } from './utils/fileUtils';

const App: React.FC = () => {
    const [originalImage, setOriginalImage] = useState<{ file: File; dataUrl: string } | null>(null);
    const [imageAnalysis, setImageAnalysis] = useState<string>('');
    const [generatedDesigns, setGeneratedDesigns] = useState<GeneratedDesign[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [loadingMessage, setLoadingMessage] = useState<string>('');
    const [error, setError] = useState<string | null>(null);

    const handleImageUpload = useCallback(async (file: File) => {
        setIsLoading(true);
        setError(null);
        setGeneratedDesigns([]);
        setImageAnalysis('');

        try {
            const dataUrl = await fileToDataUrl(file);
            setOriginalImage({ file, dataUrl });

            setLoadingMessage('Analizando tu espacio...');
            const analysis = await analyzeImage(file);
            setImageAnalysis(analysis);

            setLoadingMessage('Generando propuestas de diseño...');
            const stylesToGenerate = [DesignStyle.Moderno, DesignStyle.Nordico, DesignStyle.Clasico];
            const designPromises = stylesToGenerate.map(async (style) => {
                const basePrompt = `Redecora esta habitación en un estilo ${style.toLowerCase()}`;
                const [imageUrl, details] = await Promise.all([
                    generateDecoratedImage(file, basePrompt),
                    getDesignDetails(file, style),
                ]);

                if (!imageUrl || !details) {
                    throw new Error(`Failed to generate design for ${style}`);
                }

                return {
                    style,
                    imageUrl,
                    details,
                    prompt: basePrompt,
                };
            });

            const designs = await Promise.all(designPromises);
            setGeneratedDesigns(designs);

        } catch (err) {
            console.error(err);
            setError(err instanceof Error ? err.message : 'Ocurrió un error inesperado.');
        } finally {
            setIsLoading(false);
            setLoadingMessage('');
        }
    }, []);
    
    const handleRefinement = useCallback(async (style: DesignStyle, refinementPrompt: string) => {
        if (!originalImage || !refinementPrompt.trim()) return;

        setIsLoading(true);
        setLoadingMessage(`Ajustando el diseño ${style.toLowerCase()}...`);
        setError(null);

        try {
            const designIndex = generatedDesigns.findIndex(d => d.style === style);
            if (designIndex === -1) throw new Error("Design not found");
            
            const currentDesign = generatedDesigns[designIndex];
            const newPrompt = `${currentDesign.prompt}. Adicionalmente: ${refinementPrompt}`;

            const newImageUrl = await generateDecoratedImage(originalImage.file, newPrompt);
            if (!newImageUrl) {
                throw new Error("Could not generate refined image.");
            }

            const updatedDesigns = [...generatedDesigns];
            updatedDesigns[designIndex] = {
                ...currentDesign,
                imageUrl: newImageUrl,
                prompt: newPrompt,
            };
            setGeneratedDesigns(updatedDesigns);

        } catch (err) {
            console.error(err);
            setError(err instanceof Error ? err.message : 'Ocurrió un error al refinar el diseño.');
        } finally {
            setIsLoading(false);
        }

    }, [originalImage, generatedDesigns]);

    const handleReset = () => {
        setOriginalImage(null);
        setGeneratedDesigns([]);
        setImageAnalysis('');
        setError(null);
    };

    return (
        <div className="min-h-screen bg-slate-50 text-slate-800">
            {isLoading && <Loader message={loadingMessage} />}
            <Header />
            <main className="container mx-auto p-4 md:p-8">
                {!originalImage ? (
                    <ImageUploader onImageUpload={handleImageUpload} />
                ) : (
                    <ResultsDisplay
                        originalImage={originalImage.dataUrl}
                        analysis={imageAnalysis}
                        designs={generatedDesigns}
                        onRefine={handleRefinement}
                        onReset={handleReset}
                    />
                )}
                 {error && (
                    <div className="mt-8 text-center bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
                        <strong className="font-bold">Error: </strong>
                        <span className="block sm:inline">{error}</span>
                    </div>
                )}
            </main>
        </div>
    );
};

export default App;
