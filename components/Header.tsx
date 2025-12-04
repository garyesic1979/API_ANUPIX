
import React from 'react';
import { SparklesIcon } from './icons/SparklesIcon';

export const Header: React.FC = () => {
    return (
        <header className="bg-white shadow-sm">
            <div className="container mx-auto px-4 md:px-8 py-4 flex items-center justify-center text-center">
                <SparklesIcon className="h-8 w-8 text-blue-500 mr-3" />
                <div>
                    <h1 className="text-2xl md:text-3xl font-bold text-slate-900">
                        DecorIA
                    </h1>
                    <p className="text-sm md:text-base text-slate-500">
                        Diseña tu hogar con IA
                    </p>
                </div>
            </div>
        </header>
    );
};
