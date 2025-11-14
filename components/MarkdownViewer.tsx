import React, { useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

interface MarkdownViewerProps {
  filePath: string;
  title: string;
}

const MarkdownViewer: React.FC<MarkdownViewerProps> = ({ filePath, title }) => {
  const [content, setContent] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadMarkdown = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Wczytaj plik markdown z folderu Obio
        const response = await fetch(`/Obio/${filePath}`);
        if (!response.ok) {
          throw new Error(`Failed to load ${filePath}: ${response.statusText}`);
        }
        
        const text = await response.text();
        setContent(text);
      } catch (err) {
        console.error('Error loading markdown:', err);
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    };

    loadMarkdown();
  }, [filePath]);

  // Animacje GSAP
  useGSAP(() => {
    if (!loading && content) {
      gsap.fromTo('.markdown-content',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
      );

      gsap.fromTo('.markdown-title',
        { opacity: 0, x: -20 },
        { opacity: 1, x: 0, duration: 0.8, ease: 'power2.out' }
      );
    }
  }, [loading, content]);

  const renderMarkdown = (text: string) => {
    // Prosta konwersja markdown na HTML
    return text
      .replace(/^# (.*$)/gm, '<h1 class="text-2xl font-bold text-cyan-300 mb-4">$1</h1>')
      .replace(/^## (.*$)/gm, '<h2 class="text-xl font-bold text-cyan-300 mb-3">$1</h2>')
      .replace(/^### (.*$)/gm, '<h3 class="text-lg font-bold text-cyan-300 mb-2">$1</h3>')
      .replace(/\*\*(.*?)\*/g, '<strong class="text-white">$1</strong>')
      .replace(/\*(.*?)\*/g, '<em class="text-gray-300">$1</em>')
      .replace(/^- (.*$)/gm, '<li class="text-gray-200 mb-2">$1</li>')
      .replace(/^\d\. (.*$)/gm, '<li class="text-gray-200 mb-2 ml-4">$1</li>')
      .replace(/\n\n/g, '</li><li class="text-gray-200 mb-2">')
      .replace(/\n/g, '<br />');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-cyan-300 text-lg">Ładowanie treści...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="bg-red-900/50 rounded-lg p-6 max-w-md">
          <h3 className="text-red-300 font-bold mb-2">Błąd ładowania</h3>
          <p className="text-gray-300">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-800/50 backdrop-blur-md rounded-lg p-6 max-w-4xl mx-auto">
      <div className="mb-6">
        <h2 className="markdown-title text-2xl font-bold text-cyan-300 mb-4">
          {title}
        </h2>
      </div>
      
      <div className="markdown-content bg-gray-900/50 rounded-lg p-6 max-h-96 overflow-y-auto">
        <div 
          className="text-gray-200 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(content) }}
        />
      </div>
    </div>
  );
};

export { MarkdownViewer };