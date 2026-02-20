import React from 'react';

// 1. Refactored to accept a single props object (destructured)
function InfoBuilder({ text, description }) {
  return (
    <div className='grid grid-cols-2 p-4 mb-10 border-t-2 border-t-white/40 text-white'>
      <div className='w-fit'>
        <h1 className='text-3xl w-[80%]'>{text}</h1>
      </div>
      <p className='text-2xl'>{description}</p>
    </div>
  );
}

export default function InfoSection({ stories }) {
  return (
    <div className="w-full h-full">
      {stories.map((story, index) => (
        // 2. Pass props correctly to the component
        <InfoBuilder
          key={index} // Always place the key on the component itself
          text={story.text}
          description={story.description}
        />
      ))}
    </div>
  );
}