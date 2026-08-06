import { useState } from 'react';

export default function ImageGallery({ images = [], title }) {
  const [active, setActive] = useState(0);
  return (
    <div>
      <div className="overflow-hidden rounded-lg">
        <img src={images[active]} alt={title} className="h-[320px] w-full object-cover md:h-[520px]" />
      </div>
      <div className="mt-3 grid grid-cols-3 gap-3">
        {images.map((image, index) => (
          <button key={image} className={`overflow-hidden rounded-lg border-2 ${active === index ? 'border-brand-600' : 'border-transparent'}`} onClick={() => setActive(index)}>
            <img src={image} alt={`${title} ${index + 1}`} className="h-24 w-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
