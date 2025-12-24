
import React from 'react';
import { TextLayer, TextAlignment, BatchRecord } from '../types';
import { FONTS } from '../constants';
import { Trash2, Move, AlignLeft, AlignCenter, AlignRight, Bold, Italic, Link2 } from 'lucide-react';

interface Props {
  layer: TextLayer;
  onUpdate: (id: string, updates: Partial<TextLayer>) => void;
  onDelete: (id: string) => void;
  batchActive: boolean;
  sampleRecord?: BatchRecord;
}

export const TextLayerControl: React.FC<Props> = ({ layer, onUpdate, onDelete, batchActive, sampleRecord }) => {
  return (
    <div className={`p-4 rounded-lg border shadow-sm mb-4 transition-all ${batchActive && layer.mappingColumnIndex !== undefined ? 'bg-blue-50/30 border-blue-200' : 'bg-white border-slate-200 hover:border-blue-200'}`}>
      <div className="flex justify-between items-center mb-3">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
          Lớp Văn Bản: <span className="text-blue-800 font-black">{layer.id}</span>
        </span>
        <button 
          onClick={() => onDelete(layer.id)}
          className="p-1.5 text-red-500 hover:bg-red-50 rounded-md transition-colors"
        >
          <Trash2 size={16} />
        </button>
      </div>

      {batchActive && (
        <div className="mb-3 bg-indigo-50 p-2 rounded border border-indigo-100">
          <label className="flex items-center gap-1.5 text-[10px] font-black text-indigo-700 uppercase mb-2">
            <Link2 size={12} /> Ánh xạ dữ liệu trộn thư
          </label>
          <select
            value={layer.mappingColumnIndex ?? ""}
            onChange={(e) => onUpdate(layer.id, { mappingColumnIndex: e.target.value === "" ? undefined : parseInt(e.target.value) })}
            className="w-full p-1.5 border border-indigo-200 rounded text-xs bg-white text-indigo-800"
          >
            <option value="">-- Không trộn (Dùng mặc định) --</option>
            {sampleRecord?.data.map((val, idx) => (
              <option key={idx} value={idx}>Cột {idx + 1}: {val.substring(0, 20)}{val.length > 20 ? '...' : ''}</option>
            ))}
          </select>
        </div>
      )}

      <div className="relative mb-3">
        <textarea
          value={layer.content}
          onChange={(e) => onUpdate(layer.id, { content: e.target.value })}
          disabled={batchActive && layer.mappingColumnIndex !== undefined}
          className={`w-full p-2 border border-slate-200 rounded text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none min-h-[60px] ${batchActive && layer.mappingColumnIndex !== undefined ? 'bg-slate-50 text-slate-400' : ''}`}
          placeholder="Nhập nội dung..."
        />
      </div>

      <div className="grid grid-cols-2 gap-3 mb-3">
        <div>
          <label className="block text-[10px] font-bold text-slate-500 mb-1">FONT CHỮ</label>
          <select
            value={layer.fontFamily}
            onChange={(e) => onUpdate(layer.id, { fontFamily: e.target.value })}
            className="w-full p-1.5 border border-slate-200 rounded text-xs"
          >
            {FONTS.map(f => <option key={f.value} value={f.value}>{f.name}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-[10px] font-bold text-slate-500 mb-1">CỠ CHỮ ({layer.fontSize}px)</label>
          <input
            type="range"
            min="8"
            max="120"
            value={layer.fontSize}
            onChange={(e) => onUpdate(layer.id, { fontSize: parseInt(e.target.value) })}
            className="w-full"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2 items-center">
        <div className="flex bg-slate-100 rounded p-1">
          <button 
            onClick={() => onUpdate(layer.id, { alignment: TextAlignment.LEFT })}
            className={`p-1 rounded ${layer.alignment === TextAlignment.LEFT ? 'bg-white shadow-sm' : ''}`}
          >
            <AlignLeft size={14} />
          </button>
          <button 
            onClick={() => onUpdate(layer.id, { alignment: TextAlignment.CENTER })}
            className={`p-1 rounded ${layer.alignment === TextAlignment.CENTER ? 'bg-white shadow-sm' : ''}`}
          >
            <AlignCenter size={14} />
          </button>
          <button 
            onClick={() => onUpdate(layer.id, { alignment: TextAlignment.RIGHT })}
            className={`p-1 rounded ${layer.alignment === TextAlignment.RIGHT ? 'bg-white shadow-sm' : ''}`}
          >
            <AlignRight size={14} />
          </button>
        </div>

        <button 
          onClick={() => onUpdate(layer.id, { fontWeight: layer.fontWeight === 'bold' ? 'normal' : 'bold' })}
          className={`p-2 rounded border ${layer.fontWeight === 'bold' ? 'bg-blue-50 border-blue-200 text-blue-600' : 'bg-white border-slate-200'}`}
        >
          <Bold size={14} />
        </button>
        
        <button 
          onClick={() => onUpdate(layer.id, { italic: !layer.italic })}
          className={`p-2 rounded border ${layer.italic ? 'bg-blue-50 border-blue-200 text-blue-600' : 'bg-white border-slate-200'}`}
        >
          <Italic size={14} />
        </button>

        <input
          type="color"
          value={layer.color}
          onChange={(e) => onUpdate(layer.id, { color: e.target.value })}
          className="w-8 h-8 rounded border-0 cursor-pointer p-0"
        />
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
            className="w-full"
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
            className="w-full"
          />
        </div>
      </div>
    </div>
  );
};
