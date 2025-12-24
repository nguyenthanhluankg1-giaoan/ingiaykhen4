
import React, { useState, useRef } from 'react';
import { Users, Table, AlertCircle, Trash2, ChevronLeft, ChevronRight, FileSpreadsheet, Upload } from 'lucide-react';
import { BatchRecord } from '../types';
import * as XLSX from 'xlsx';

interface Props {
  records: BatchRecord[];
  onUpdateRecords: (records: BatchRecord[]) => void;
  onToggleMode: (isActive: boolean) => void;
  isActive: boolean;
  currentPreviewIndex: number;
  onPreviewIndexChange: (index: number) => void;
}

export const BatchMergeControl: React.FC<Props> = ({ 
  records, 
  onUpdateRecords, 
  onToggleMode, 
  isActive,
  currentPreviewIndex,
  onPreviewIndexChange
}) => {
  const [rawInput, setRawInput] = useState('');
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleProcessTextData = () => {
    if (!rawInput.trim()) return;
    
    const lines = rawInput.trim().split('\n');
    const newRecords: BatchRecord[] = lines.map((line, index) => ({
      id: `rec-${Date.now()}-${index}`,
      data: line.split(/[\t,]/).map(item => item.trim())
    }));
    
    onUpdateRecords(newRecords);
    onToggleMode(true);
    setRawInput('');
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const bstr = evt.target?.result;
        const wb = XLSX.read(bstr, { type: 'binary' });
        const wsname = wb.SheetNames[0];
        const ws = wb.Sheets[wsname];
        // Chuyển đổi thành mảng các mảng (array of arrays)
        const data = XLSX.utils.sheet_to_json(ws, { header: 1 }) as any[][];
        
        // Lọc bỏ các dòng trống
        const filteredData = data.filter(row => row.length > 0 && row.some(cell => cell !== null && cell !== ''));

        if (filteredData.length === 0) {
          alert("File Excel không có dữ liệu!");
          return;
        }

        const newRecords: BatchRecord[] = filteredData.map((row, index) => ({
          id: `rec-xl-${Date.now()}-${index}`,
          data: row.map(cell => String(cell ?? '').trim())
        }));

        onUpdateRecords(newRecords);
        onToggleMode(true);
      } catch (err) {
        console.error("Lỗi đọc file Excel:", err);
        alert("Đã xảy ra lỗi khi đọc file Excel. Vui lòng kiểm tra lại định dạng.");
      } finally {
        setLoading(false);
        if (fileInputRef.current) fileInputRef.current.value = '';
      }
    };
    reader.readAsBinaryString(file);
  };

  return (
    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm mb-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2 text-blue-700">
          <Users size={20} />
          <h3 className="font-bold text-sm uppercase tracking-wider">Trộn thư (In hàng loạt)</h3>
        </div>
        <div className="flex items-center gap-2">
          <label className="relative inline-flex items-center cursor-pointer">
            <input 
              type="checkbox" 
              className="sr-only peer" 
              checked={isActive} 
              onChange={(e) => onToggleMode(e.target.checked)} 
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
          </label>
        </div>
      </div>

      {!isActive ? (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={loading}
              className="flex flex-col items-center justify-center gap-2 p-4 border-2 border-dashed border-blue-200 rounded-xl hover:bg-blue-50 transition-colors group"
            >
              <div className="bg-blue-100 p-2 rounded-lg group-hover:bg-blue-200 transition-colors">
                <FileSpreadsheet size={24} className="text-blue-600" />
              </div>
              <span className="text-[11px] font-bold text-blue-700">Tải File Excel</span>
            </button>
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept=".xlsx, .xls, .csv" 
              onChange={handleFileUpload}
            />

            <div className="flex flex-col items-center justify-center gap-2 p-4 border-2 border-dashed border-slate-200 rounded-xl bg-slate-50 opacity-60">
              <Upload size={24} className="text-slate-400" />
              <span className="text-[11px] font-bold text-slate-500">Dán trực tiếp ↓</span>
            </div>
          </div>

          <div className="space-y-2">
            <textarea
              value={rawInput}
              onChange={(e) => setRawInput(e.target.value)}
              placeholder="Hoặc dán từ Sheets: Nguyễn Văn A, Học sinh giỏi, 5A..."
              className="w-full h-24 p-3 text-xs border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none font-mono"
            />
            <button
              onClick={handleProcessTextData}
              disabled={!rawInput.trim() || loading}
              className="w-full bg-slate-800 hover:bg-black text-white py-2 rounded-lg font-bold text-xs flex items-center justify-center gap-2 transition-all disabled:opacity-50"
            >
              <Table size={14} /> Nạp từ vùng dán
            </button>
          </div>
          
          <p className="text-[10px] text-slate-400 text-center px-4 italic">
            Hỗ trợ file Excel (.xlsx, .xls) và dữ liệu dạng bảng.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between bg-blue-50 p-2 rounded-lg border border-blue-100">
            <div className="flex items-center gap-2">
              <FileSpreadsheet size={14} className="text-blue-600" />
              <span className="text-xs font-bold text-blue-700">Đã nạp {records.length} bản ghi</span>
            </div>
            <button 
              onClick={() => { onUpdateRecords([]); onToggleMode(false); }}
              className="text-red-500 hover:bg-red-50 p-1 rounded transition-colors"
            >
              <Trash2 size={14} />
            </button>
          </div>

          <div className="flex items-center justify-center gap-4 py-2 border-y border-slate-100">
            <button 
              disabled={currentPreviewIndex <= 0}
              onClick={() => onPreviewIndexChange(currentPreviewIndex - 1)}
              className="p-1 hover:bg-slate-100 rounded disabled:opacity-30 transition-all active:scale-90"
            >
              <ChevronLeft size={24} className="text-slate-600" />
            </button>
            <div className="flex flex-col items-center">
              <span className="text-sm font-black text-slate-800 leading-none">
                {currentPreviewIndex + 1} / {records.length}
              </span>
              <span className="text-[9px] text-slate-400 font-bold uppercase mt-1">Trang hiện tại</span>
            </div>
            <button 
              disabled={currentPreviewIndex >= records.length - 1}
              onClick={() => onPreviewIndexChange(currentPreviewIndex + 1)}
              className="p-1 hover:bg-slate-100 rounded disabled:opacity-30 transition-all active:scale-90"
            >
              <ChevronRight size={24} className="text-slate-600" />
            </button>
          </div>

          <div className="bg-amber-50 p-3 rounded-lg flex gap-2 border border-amber-100">
            <AlertCircle size={16} className="text-amber-600 shrink-0" />
            <p className="text-[10px] text-amber-800 leading-tight">
              <b>Mẹo:</b> Để hiển thị dữ liệu lên giấy khen, bạn cần click vào từng lớp chữ bên dưới và gán cột tương ứng (Họ tên &#8594; Cột 1).
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
