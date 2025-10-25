import { IBannerProps } from '@/types/components/IBannerProps';
import Image from 'next/image';
import { ReactElement } from 'react';

export default function Banner({ imageURL, alt, title, description }: IBannerProps): ReactElement {
  function renderDescription() {
    return (
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center text-white px-4">
          {title ? <h1 className="text-4xl md:text-6xl font-bold mb-4">{title}</h1> : null}

          {description ? <p className="text-xl md:text-2xl">{description}</p> : null}
        </div>
      </div>
    );
  }

  return (
    <div className="mb-8">
      <div className="w-full h-64 md:h-96 relative overflow-hidden rounded-lg">
        <Image src={imageURL} alt={alt} fill priority className="w-full h-full object-cover" />

        {!title && !description ? null : renderDescription()}
      </div>
    </div>
  );
}
