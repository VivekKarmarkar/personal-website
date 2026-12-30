import { useState, useRef } from 'react';
import usePhone from '../../../../hooks/usePhone';
import { Compass2D } from './Compass2D';
import { dragScale } from '../lib/dragScale';
import { MagneticDipole2D } from '../lib/dipoleField';

interface DraggableCompass2DProps {
  dipole: MagneticDipole2D;
  visible: boolean;
  size: number;
  initialPosition: { x: number; y: number };
}

export function DraggableCompass2D({ dipole, visible, size, initialPosition }: DraggableCompass2DProps) {
  const [position, setPosition] = useState(initialPosition);
  const isPhone = usePhone();
  const [moved, setMoved] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef<{ startX: number; startY: number; startMouseX: number; startMouseY: number } | null>(null);

  if (!visible) return null;

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
    const scale = dragScale(e.currentTarget as SVGGElement, 0.8); // sensitivity

    dragRef.current = {
      startX: position.x,
      startY: position.y,
      startMouseX: e.clientX,
      startMouseY: e.clientY,
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!dragRef.current) return;

      const deltaX = e.clientX - dragRef.current.startMouseX;
      const deltaY = e.clientY - dragRef.current.startMouseY;

      const x = dragRef.current.startX + deltaX * scale;
      const y = dragRef.current.startY + deltaY * scale;
      setMoved(true);
      // On a phone it stays inside the picture, so that it can't be lost
      setPosition(isPhone ? { x: Math.max(-286, Math.min(244, x)), y: Math.max(-232, Math.min(81, y)) } : { x, y });
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      dragRef.current = null;
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  return (
    <g
      onMouseDown={handleMouseDown}
      style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
      className="draggable-compass"
    >
      <Compass2D position={position} dipole={dipole} visible={true} size={size} bold={isPhone} />
      {isPhone && !moved && (
        <text x={position.x} y={position.y + size + 24} textAnchor="middle" fontSize={20} fill="#fca5a5">drag me</text>
      )}
      {/* Invisible larger hit area for easier dragging */}
      <circle
        cx={position.x}
        cy={position.y}
        r={size + 10}
        fill="transparent"
        stroke="none"
        style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
      />
    </g>
  );
}
