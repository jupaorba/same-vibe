'use client';

import React from 'react';

interface RichContentProps {
  content: string;
}

// Regex para detectar URLs (incluyendo http/https y www)
const URL_REGEX = /(https?:\/\/[^\s]+|(?<!:\/\/)www\.[^\s]+)/gi;

export default function RichContent({ content }: RichContentProps) {
  if (!content) {
    return <div className="text-muted-foreground">No content available.</div>;
  }

  // Dividir el contenido por líneas para mantener formato
  const lines = content.split('\n');

  return (
    <div className="space-y-4">
      {lines.map((line, lineIndex) => {
        // Si la línea está vacía, mostrar un salto de línea
        if (!line.trim()) {
          return <div key={lineIndex} className="h-2" />;
        }

        // Encontrar URLs en la línea
        const urlMatches = [...line.matchAll(URL_REGEX)];

        if (urlMatches.length === 0) {
          // Si no hay URLs, retornar la línea como está
          return (
            <p key={lineIndex} className="break-words">
              {line}
            </p>
          );
        }

        // Procesar URLs encontradas
        const parts: React.ReactNode[] = [];
        let lastIndex = 0;

        urlMatches.forEach((match, matchIndex) => {
          const url = match[0];
          const startIndex = match.index!;

          // Agregar texto antes de la URL
          if (startIndex > lastIndex) {
            parts.push(
              <span key={`text-${lastIndex}`}>
                {line.substring(lastIndex, startIndex)}
              </span>
            );
          }

          // Agregar la URL como enlace
          let fullUrl = url;
          if (!url.startsWith('http://') && !url.startsWith('https://')) {
            fullUrl = 'https://' + url;
          }

          parts.push(
            <a
              key={`link-${matchIndex}`}
              href={fullUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-primary/80 underline hover:underline-offset-2 break-words transition-colors"
            >
              {url}
            </a>
          );

          lastIndex = startIndex + url.length;
        });

        // Agregar texto restante después de la última URL
        if (lastIndex < line.length) {
          parts.push(
            <span key={`text-end-${lineIndex}`}>
              {line.substring(lastIndex)}
            </span>
          );
        }

        return (
          <p key={lineIndex} className="break-words">
            {parts}
          </p>
        );
      })}
    </div>
  );
}
