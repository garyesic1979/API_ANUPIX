
import React from 'react';
import { SparklesIcon } from './icons/SparklesIcon';

interface LoaderProps {
    message: string;
}

export const Loader: React.FC<LoaderProps> = ({ message }) => {
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="flex flex-col items-center text-white">
                 <div className="relative">
                    <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
                    <SparklesIcon className="w-8 h-8 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white" />
                </div>
                <p className="mt-4 text-lg font-semibold">{message}</p>
            </div>
        </div>
    );
};
