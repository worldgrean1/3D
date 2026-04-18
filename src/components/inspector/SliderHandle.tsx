import React from 'react';

interface SliderHandleProps {
  position: string;
}

const SliderHandle = ({ position }: SliderHandleProps) => (
  <div
    className="absolute h-[80%] w-3 rounded-sm border border-brand bg-brand/10 flex items-center justify-center gap-[2px] cursor-ew-resize top-[10%]"
    style={{ left: position, transform: 'translateX(-50%)' }}
  >
    <div className="w-[1px] h-2.5 bg-brand/60 rounded-full"></div>
    <div className="w-[1px] h-2.5 bg-brand/60 rounded-full"></div>
  </div>
);

export default SliderHandle;
