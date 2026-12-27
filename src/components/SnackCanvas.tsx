import { useEffect, useRef } from 'react';
import { cloneCanvas, PreparedBalajiFlavour } from '../balajiAssets';

interface SnackCanvasProps {
  art: PreparedBalajiFlavour | null | undefined;
  cell: number;
  className?: string;
  style?: React.CSSProperties;
}

export function SnackCanvas({ art, cell, className = '', style }: SnackCanvasProps) {
  const holderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const holder = holderRef.current;
    if (!holder) return;
    if (!art || !art.cells[cell]) {
      holder.replaceChildren();
      return;
    }
    const canvas = cloneCanvas(art.cells[cell]);
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.objectFit = 'contain';
    canvas.style.display = 'block';
    holder.replaceChildren(canvas);
  }, [art, cell]);

  return <div ref={holderRef} className={className} style={style} aria-hidden="true" />;
}
