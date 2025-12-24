
import React from 'react';
import { ImageLayer } from '../types';
import { Trash2, Move, Maximize, Layers } from 'lucide-react';

interface Props {
  layer: ImageLayer;
  onUpdate: (id: string, updates: Partial<ImageLayer>) => void;
  onDelete: (id: string) => void;
}

export const ImageLayerControl: React.FC<Props> = ({ layer, onUpdate, onDelete }) => {
  return (
    <div className="p-4 rounded-lg border border-slate-200 bg-white shadow-sm mb-4 hover:border-blue-200 transition-all">
      <div className="flex justify-between items-center mb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded border bg-slate-50 overflow-hidden flex items-center justify-center">
            <img src={layer.url} alt="thumbnail" className="max-w-full max-h-full object-contain" />
          </div>
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Ảnh: {layer.id.substring(0, 8)}</span>
        </div>
        <button 
          onClick={() => onDelete(layer.id)}
          className="p-1.5 text-red-500 hover:bg-red-50 rounded-md transition-colors"
        >
          <Trash2 size={16} />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-[10px] font-bold text-slate-500 mb-1 flex items-center gap-1">
            <Maximize size={10} /> KÍCH THƯỚC (x{layer.scale.toFixed(1)})
          </label>
          <input
            type="range"
            min="0.1"
            max="3"
            step="0.1"
            value={layer.scale}
            onChange={(e) => onUpdate(layer.id, { scale: parseFloat(e.target.value) })}
            className="w-full accent-blue-600"
          />
        </div>
        <div>
          <label className="block text-[10px] font-bold text-slate-500 mb-1 flex items-center gap-1">
            <Layers size={10} /> ĐỘ MỜ ({(layer.opacity * 100).toFixed(0)}%)
          </label>
          <input
            type="range"
            min="0.1"
            max="1"
            step="0.1"
            value={layer.opacity}
            onChange={(e) => onUpdate(layer.id, { opacity: parseFloat(e.target.value) })}
            className="w-full accent-blue-600"
          />
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-3">
        <div>
          <label className="block text-[10px] font-bold text-slate-500 mb-1 flex items-center gap-1">
            <Move size={10} /> VỊ TRÍ X ({layer.x}%)
          </label>
          <input
            type="range"
            min="0"
            max="100"
            value={layer.x}
            onChange={(e) => onUpdate(layer.id, { x: parseInt(e.target.value) })}
            className="w-full accent-slate-600"
          />
        </div>
        <div>
          <label className="block text-[10px] font-bold text-slate-500 mb-1 flex items-center gap-1">
            <Move size={10} className="rotate-90" /> VỊ TRÍ Y ({layer.y}%)
          </label>
          <input
            type="range"
            min="0"
            max="100"
            value={layer.y}
            onChange={(e) => onUpdate(layer.id, { y: parseInt(e.target.value) })}
            className="w-full accent-slate-600"
          />
        </div>
      </div>
    </div>
  );
};
