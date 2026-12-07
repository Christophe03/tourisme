'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Compass } from 'lucide-react';

interface MaliImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  priority?: boolean;
}

export function MaliImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  priority = false,
}: MaliImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-light-primary-container via-light-primary to-[#142C22] text-light-on-primary p-6 text-center ${className}`}
      >
        <Compass
          className="w-8 h-8 text-light-on-primary-container"
          aria-hidden="true"
        />
        <span className="font-headline text-sm text-light-on-primary/90 max-w-xs line-clamp-2">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={1200}
      height={800}
      priority={priority}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
