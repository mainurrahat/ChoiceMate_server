import React, { useRef, useState, useEffect } from "react";

interface Block {
  id: number;
  x: number;
  y: number;
  parentId?: number;
}

const rand = (min: number, max: number) =>
  Math.round(Math.random() * (max - min) + min);

const BlockGraph: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [blocks, setBlocks] = useState<Block[]>([]);
  const idCounter = useRef(0);

  const dragBlock = useRef<Block | null>(null);
  const offset = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!containerRef.current) return;
    const w = containerRef.current.clientWidth;
    const h = containerRef.current.clientHeight;

    
    setBlocks([
      { id: idCounter.current++, x: rand(50, w - 50), y: rand(50, h - 50) },
    ]);
  }, []);

  const addChild = (parentId: number) => {
    if (!containerRef.current) return;
    const w = containerRef.current.clientWidth;
    const h = containerRef.current.clientHeight;

    const newBlock: Block = {
      id: idCounter.current++,
      x: rand(50, w - 50),
      y: rand(50, h - 50),
      parentId,
    };

    setBlocks((prev) => [...prev, newBlock]);
  };

  const handleMouseDown = (e: React.MouseEvent, block: Block) => {
    dragBlock.current = block;
    offset.current = {
      x: e.clientX - block.x,
      y: e.clientY - block.y,
    };
  };

 
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!dragBlock.current) return;
    const x = e.clientX - offset.current.x;
    const y = e.clientY - offset.current.y;

    setBlocks((prev) =>
      prev.map((b) => (b.id === dragBlock.current!.id ? { ...b, x, y } : b))
    );
  };


  const handleMouseUp = () => {
    dragBlock.current = null;
  };

  return (
    <div
      ref={containerRef}
      className="w-full h-screen relative bg-gray-100"
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
    >
      {/* SVG Lines */}
      <svg className="absolute top-0 left-0 w-full h-full pointer-events-none">
        {blocks.map((b) => {
          if (b.parentId === undefined) return null;
          const parent = blocks.find((p) => p.id === b.parentId);
          if (!parent) return null;
          return (
            <line
              key={`line-${b.id}`}
              x1={parent.x + 48} 
              y1={parent.y + 32} 
              x2={b.x + 48}
              y2={b.y + 32}
              stroke="black"
              strokeWidth={2}
              strokeDasharray="5,5"
              strokeLinecap="round"
            />
          );
        })}
      </svg>

      {/* Blocks */}
      {blocks.map((block) => (
        <div
          key={block.id}
          className="absolute w-24 h-16 bg-blue-200 rounded-md flex items-center justify-center text-black cursor-move shadow-md"
          style={{ left: block.x, top: block.y }}
          onMouseDown={(e) => handleMouseDown(e, block)}
        >
          {/* Number */}
          <span className="absolute top-1 left-1 font-bold">{block.id}</span>

          {/* Plus button */}
          <button
            className="text-black font-bold ml-1"
            onClick={() => addChild(block.id)}
          >
            +
          </button>
        </div>
      ))}
    </div>
  );
};

export default BlockGraph;
