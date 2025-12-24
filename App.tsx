
import React, { useState, useRef, useEffect } from 'react';
import { Plus, Printer, Palette, Upload, Image as ImageIcon, Sparkles, Move, FileImage, Layers, FileText, Layout, Settings2, Download, FileBox, LogOut, User, Cloud, RefreshCw, Save, Trash2, CheckCircle2 } from 'lucide-react';
import { CertificateTemplate, TextLayer, ImageLayer, TextAlignment, BatchRecord, PaperSize } from './types';
import { FONTS, INITIAL_LAYERS } from './constants';
import { TextLayerControl } from './components/TextLayerControl';
import { ImageLayerControl } from './components/ImageLayerControl';
import { BatchMergeControl } from './components/BatchMergeControl';
import { AuthScreen } from './components/AuthScreen';

type PrintMode = 'full' | 'content-only';

const App: React.FC = () => {
  // Authentication State
  const [user, setUser] = useState<{ email: string } | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);

  const [selectedTemplate, setSelectedTemplate] = useState<CertificateTemplate | null>(null);
  const [layers, setLayers] = useState<TextLayer[]>(INITIAL_LAYERS);
  const [imageLayers, setImageLayers] = useState<ImageLayer[]>([]);
  const [printMode, setPrintMode] = useState<PrintMode>('full');
  const [paperSize, setPaperSize] = useState<PaperSize>(PaperSize.A4);
  
  // Danh sách phôi đã lưu
  const [savedTemplates, setSavedTemplates] = useState<CertificateTemplate[]>([]);
  
  // Trộn thư
  const [batchActive, setBatchActive] = useState(false);
  const [batchRecords, setBatchRecords] = useState<BatchRecord[]>([]);
  const [currentPreviewIndex, setCurrentPreviewIndex] = useState(0);

  // Auto-save state
  const [lastSaved, setLastSaved] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  // Kéo thả
  const [draggingId, setDraggingId] = useState<{id: string, type: 'text' | 'image'} | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);

  // Check login on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('hero_session');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsAuthLoading(false);
  }, []);

  // Khôi phục thiết kế đã lưu & Phôi mẫu khi đăng nhập
  useEffect(() => {
    if (user) {
      // 1. Khôi phục trạng thái làm việc gần nhất
      const savedDesign = localStorage.getItem(`hero_design_${user.email}`);
      if (savedDesign) {
        try {
          const data = JSON.parse(savedDesign);
          if (data.selectedTemplate) setSelectedTemplate(data.selectedTemplate);
          if (data.layers) setLayers(data.layers);
          if (data.imageLayers) setImageLayers(data.imageLayers);
          if (data.printMode) setPrintMode(data.printMode);
          if (data.paperSize) setPaperSize(data.paperSize);
          if (data.batchActive !== undefined) setBatchActive(data.batchActive);
          setLastSaved("Đã khôi phục");
        } catch (e) {
          console.error("Lỗi khôi phục thiết kế:", e);
        }
      }

      // 2. Tải danh sách phôi mẫu đã lưu của người dùng
      const userTemplates = localStorage.getItem(`hero_templates_${user.email}`);
      if (userTemplates) {
        setSavedTemplates(JSON.parse(userTemplates));
      }
    }
  }, [user]);

  // Tự động lưu trạng thái làm việc mỗi 30 giây
  useEffect(() => {
    if (!user || !selectedTemplate) return;

    const autoSave = () => {
      setIsSaving(true);
      const designData = {
        selectedTemplate,
        layers,
        imageLayers,
        printMode,
        paperSize,
        batchActive
      };
      localStorage.setItem(`hero_design_${user.email}`, JSON.stringify(designData));
      
      setTimeout(() => {
        setLastSaved(new Date().toLocaleTimeString());
        setIsSaving(false);
      }, 500);
    };

    const interval = setInterval(autoSave, 30000);
    return () => clearInterval(interval);
  }, [user, selectedTemplate, layers, imageLayers, printMode, paperSize, batchActive]);

  const handleSaveToLibrary = () => {
    if (!selectedTemplate || !user) return;
    
    const templateName = window.prompt("Nhập tên cho phôi mẫu này:", selectedTemplate.name || "Phôi mẫu mới");
    if (!templateName) return;

    const newTemplate: CertificateTemplate = {
      ...selectedTemplate,
      id: `lib-${Date.now()}`,
      name: templateName,
      defaultLayers: [...layers] // Lưu kèm cấu trúc layer hiện tại
    };

    const updatedTemplates = [newTemplate, ...savedTemplates];
    setSavedTemplates(updatedTemplates);
    localStorage.setItem(`hero_templates_${user.email}`, JSON.stringify(updatedTemplates));
    alert("Đã lưu phôi vào thư viện cá nhân!");
  };

  const handleDeleteTemplate = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (!user || !window.confirm("Xóa phôi mẫu này khỏi thư viện?")) return;
    
    const updatedTemplates = savedTemplates.filter(t => t.id !== id);
    setSavedTemplates(updatedTemplates);
    localStorage.setItem(`hero_templates_${user.email}`, JSON.stringify(updatedTemplates));
  };

  const handleLoadTemplate = (template: CertificateTemplate) => {
    if (window.confirm(`Tải phôi mẫu "${template.name}"? Các thay đổi chưa lưu sẽ bị mất.`)) {
      setSelectedTemplate(template);
      if (template.defaultLayers && template.defaultLayers.length > 0) {
        setLayers(template.defaultLayers);
      }
    }
  };

  const handleResetDesign = () => {
    if (window.confirm("Bạn có chắc chắn muốn xóa toàn bộ thiết kế hiện tại để làm lại từ đầu?")) {
      setSelectedTemplate(null);
      setLayers(INITIAL_LAYERS);
      setImageLayers([]);
      setBatchActive(false);
      setBatchRecords([]);
      if (user) {
        localStorage.removeItem(`hero_design_${user.email}`);
      }
      setLastSaved("Đã làm mới");
    }
  };

  const handleLoginSuccess = (userData: { email: string }) => {
    setUser(userData);
    localStorage.setItem('hero_session', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('hero_session');
  };

  const handleCustomUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageUrl = e.target?.result as string;
        const newTemplate: CertificateTemplate = {
          id: `custom-${Date.now()}`,
          name: 'Phôi mới tải lên',
          imageUrl,
          defaultLayers: layers
        };
        setSelectedTemplate(newTemplate);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImageLayerUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const url = e.target?.result as string;
        const newLayer: ImageLayer = {
          id: `img-${Date.now()}`,
          url,
          x: 72,
          y: 80,
          scale: 1,
          opacity: 1
        };
        setImageLayers(prev => [...prev, newLayer]);
      };
      reader.readAsDataURL(file);
    }
  };

  const updateLayer = (id: string, updates: Partial<TextLayer>) => {
    setLayers(prev => prev.map(l => l.id === id ? { ...l, ...updates } : l));
  };

  const updateImageLayer = (id: string, updates: Partial<ImageLayer>) => {
    setImageLayers(prev => prev.map(l => l.id === id ? { ...l, ...updates } : l));
  };

  const deleteLayer = (id: string) => {
    setLayers(prev => prev.filter(l => l.id !== id));
  };

  const deleteImageLayer = (id: string) => {
    setImageLayers(prev => prev.filter(l => l.id !== id));
  };

  const addLayer = () => {
    const newId = `layer-${Date.now()}`;
    const newLayer: TextLayer = {
      id: newId,
      content: 'Văn bản mới',
      x: 50,
      y: 50,
      fontSize: 20,
      color: '#000000',
      fontFamily: FONTS[0].value,
      fontWeight: 'normal',
      italic: false,
      alignment: TextAlignment.CENTER
    };
    setLayers(prev => [...prev, newLayer]);
  };

  const handlePrint = () => {
    if (!selectedTemplate) {
      alert("Vui lòng tải lên phôi giấy khen trước khi in!");
      return;
    }
    
    const originalTitle = document.title;
    document.title = ""; 
    
    window.print();
    
    setTimeout(() => {
      document.title = originalTitle;
    }, 500);
  };

  const handleMouseDown = (id: string, type: 'text' | 'image') => {
    setDraggingId({ id, type });
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!draggingId || !containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;

      const boundedX = Math.max(0, Math.min(100, x));
      const boundedY = Math.max(0, Math.min(100, y));

      if (draggingId.type === 'text') {
        updateLayer(draggingId.id, { x: Math.round(boundedX), y: Math.round(boundedY) });
      } else {
        updateImageLayer(draggingId.id, { x: Math.round(boundedX), y: Math.round(boundedY) });
      }
    };

    const handleMouseUp = () => {
      setDraggingId(null);
    };

    if (draggingId) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [draggingId]);

  const getLayerContent = (layer: TextLayer, recordIndex: number) => {
    if (batchActive && layer.mappingColumnIndex !== undefined && batchRecords[recordIndex]) {
      const recordValue = batchRecords[recordIndex].data[layer.mappingColumnIndex];
      return recordValue || layer.content;
    }
    return layer.content;
  };

  const renderCertificate = (recordIndex: number = 0, isPrint: boolean = false) => {
    if (!selectedTemplate) return null;
    
    const showBackground = !isPrint || printMode === 'full';
    const dimensions = paperSize === PaperSize.A4 ? { w: '297mm', h: '210mm' } : { w: '210mm', h: '148mm' };

    return (
      <div 
        key={`${recordIndex}-${isPrint ? 'print' : 'preview'}`}
        ref={!isPrint ? containerRef : null}
        className={`relative overflow-hidden transition-all duration-300 bg-white ${isPrint ? 'print-page' : 'shadow-[0_30px_60px_rgba(0,0,0,0.12)] select-none border border-slate-200 rounded-sm'}`}
        style={{
          width: isPrint ? dimensions.w : '100%',
          height: isPrint ? dimensions.h : 'auto',
          aspectRatio: '297 / 210',
          cursor: draggingId ? 'grabbing' : 'default',
          boxSizing: 'border-box',
          backgroundColor: '#fff'
        }}
      >
        {showBackground && (
          <img 
            src={selectedTemplate.imageUrl} 
            alt="" 
            className="absolute inset-0 w-full h-full object-fill pointer-events-none"
          />
        )}

        {imageLayers.map(img => {
          const isDragging = draggingId?.id === img.id;
          return (
            <div
              key={img.id}
              onMouseDown={() => !isPrint && handleMouseDown(img.id, 'image')}
              className={`${!isPrint ? 'group cursor-move hover:outline hover:outline-1 hover:outline-blue-400' : ''} ${isDragging ? 'outline outline-2 outline-blue-500 z-50' : ''}`}
              style={{
                position: 'absolute',
                left: `${img.x}%`,
                top: `${img.y}%`,
                transform: 'translate(-50%, -50%)',
                zIndex: isDragging ? 50 : 15,
                opacity: img.opacity,
              }}
            >
              <img 
                src={img.url} 
                alt="" 
                style={{ 
                  width: 'auto', 
                  height: `${100 * img.scale}px`, 
                  maxWidth: 'none' 
                }} 
                className="block pointer-events-none"
              />
            </div>
          );
        })}

        {layers.map(layer => {
          const isDragging = draggingId?.id === layer.id;
          return (
            <div
              key={layer.id}
              onMouseDown={() => !isPrint && handleMouseDown(layer.id, 'text')}
              className={`${!isPrint ? 'group cursor-move hover:bg-blue-400/5 hover:outline hover:outline-1 hover:outline-blue-400' : ''} ${isDragging ? 'outline outline-2 outline-blue-500 z-50' : ''}`}
              style={{
                position: 'absolute',
                left: `${layer.x}%`,
                top: `${layer.y}%`,
                width: '100%',
                transform: `translate(${layer.alignment === TextAlignment.CENTER ? '-50%' : layer.alignment === TextAlignment.RIGHT ? '-100%' : '0'}, -50%)`,
                textAlign: layer.alignment,
                fontSize: `${layer.fontSize}px`,
                color: layer.color,
                fontFamily: layer.fontFamily,
                fontWeight: layer.fontWeight,
                fontStyle: layer.italic ? 'italic' : 'normal',
                padding: '0 5%',
                lineHeight: 1.2,
                whiteSpace: 'pre-wrap',
                zIndex: isDragging ? 50 : 20,
              }}
            >
              {getLayerContent(layer, recordIndex)}
            </div>
          );
        })}
      </div>
    );
  };

  if (isAuthLoading) {
    return (
      <div className="h-screen flex items-center justify-center bg-white">
        <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) {
    return <AuthScreen onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#f8fafc]">
      {/* Sidebar Control */}
      <aside className="no-print w-full md:w-[400px] bg-blue-50 border-r border-blue-100 overflow-y-auto h-screen sticky top-0 z-20 shadow-sm flex flex-col">
        <div className="p-8 pb-4 flex-1">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <div className="bg-blue-600 p-2.5 rounded-2xl text-white shadow-lg shadow-blue-100">
                <Printer size={24} />
              </div>
              <div>
                <h1 className="text-xl font-black text-slate-800 tracking-tight leading-none italic">PRINTHERO</h1>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em] mt-1.5">In Giấy khen chuyên nghiệp</p>
              </div>
            </div>
          </div>

          {/* User Info & Save Status */}
          <div className="mb-8 p-5 bg-white rounded-2xl border border-blue-100 shadow-sm relative overflow-hidden">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 overflow-hidden">
                <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 shrink-0 border border-blue-100">
                  <User size={20} />
                </div>
                <div className="overflow-hidden">
                  <p className="text-[9px] font-black text-slate-400 uppercase leading-none mb-1 tracking-tighter">Tài khoản</p>
                  <p className="text-xs font-bold text-slate-700 truncate">{user.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                 <button 
                  onClick={handleLogout}
                  className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                  title="Đăng xuất"
                >
                  <LogOut size={18} />
                </button>
              </div>
            </div>
            
            <div className="mt-4 pt-4 border-t border-slate-50 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Cloud size={12} className={isSaving ? "text-blue-500 animate-pulse" : "text-slate-300"} />
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">
                  {isSaving ? "Đang lưu..." : lastSaved ? `Đã lưu: ${lastSaved}` : "Sẵn sàng lưu"}
                </span>
              </div>
              <button 
                onClick={handleResetDesign}
                className="flex items-center gap-1 text-[9px] font-black text-amber-600 hover:text-amber-700 bg-amber-50 hover:bg-amber-100 px-2 py-1 rounded-md transition-all uppercase"
              >
                <RefreshCw size={10} /> Làm mới
              </button>
            </div>
          </div>

          <div className="space-y-8">
            {/* Phôi cá nhân */}
            {savedTemplates.length > 0 && (
              <section>
                <h2 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                   <FileImage size={14} className="text-blue-500" /> Phôi Của Tôi ({savedTemplates.length})
                </h2>
                <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide">
                  {savedTemplates.map(tmpl => (
                    <div 
                      key={tmpl.id}
                      onClick={() => handleLoadTemplate(tmpl)}
                      className={`relative group shrink-0 w-24 aspect-[297/210] rounded-xl border-2 overflow-hidden cursor-pointer transition-all ${selectedTemplate?.id === tmpl.id ? 'border-blue-600 shadow-md ring-2 ring-blue-100' : 'border-slate-200 hover:border-blue-400'}`}
                    >
                      <img src={tmpl.imageUrl} className="w-full h-full object-cover" alt="" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                        <button 
                          onClick={(e) => handleDeleteTemplate(e, tmpl.id)}
                          className="bg-red-500 p-1.5 rounded-lg text-white hover:scale-110 transition-transform"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                      <div className="absolute bottom-0 inset-x-0 bg-white/90 backdrop-blur-sm px-1 py-0.5 border-t border-slate-100">
                        <p className="text-[8px] font-bold text-slate-700 truncate text-center">{tmpl.name}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Bước 1: Phôi */}
            <section>
              <h2 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                <span className="w-5 h-5 bg-blue-100 flex items-center justify-center rounded-full text-blue-600 text-[9px]">1</span> Phôi Giấy Khen
              </h2>
              <div className="grid grid-cols-2 gap-3">
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className={`py-4 rounded-2xl flex flex-col items-center justify-center gap-2 transition-all border-2 border-dashed ${selectedTemplate ? 'bg-white border-blue-400 text-blue-700 shadow-sm' : 'bg-white/50 border-blue-200 text-slate-500 hover:border-blue-300 hover:bg-white'}`}
                >
                  <Upload size={20} className={selectedTemplate ? 'text-blue-500' : 'text-blue-300'} />
                  <span className="text-[10px] font-bold">Tải phôi mới</span>
                </button>
                <button 
                  onClick={handleSaveToLibrary}
                  disabled={!selectedTemplate}
                  className={`py-4 rounded-2xl flex flex-col items-center justify-center gap-2 transition-all border-2 ${selectedTemplate ? 'bg-blue-600 border-blue-600 text-white shadow-xl shadow-blue-100 hover:bg-blue-700' : 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'}`}
                >
                  <Save size={20} />
                  <span className="text-[10px] font-bold uppercase tracking-tight">Lưu phôi mẫu</span>
                </button>
              </div>
              <input type="file" ref={fileInputRef} onChange={handleCustomUpload} accept="image/*" className="hidden" />
            </section>

            {selectedTemplate && (
              <>
                {/* Bước 2: Trộn thư */}
                <BatchMergeControl 
                  records={batchRecords}
                  onUpdateRecords={setBatchRecords}
                  isActive={batchActive}
                  onToggleMode={setBatchActive}
                  currentPreviewIndex={currentPreviewIndex}
                  onPreviewIndexChange={setCurrentPreviewIndex}
                />

                {/* Khổ giấy & Hình thức in */}
                <section className="bg-blue-100/50 border border-blue-200 p-6 rounded-[2rem] text-slate-800 shadow-xl shadow-blue-100/20">
                  <h2 className="text-[10px] font-black text-blue-700 uppercase tracking-widest mb-4 flex items-center gap-2">
                    <Settings2 size={14} className="text-blue-600" /> Cấu hình in ấn
                  </h2>

                  <div className="mb-6">
                    <label className="block text-[9px] font-black text-blue-600/70 uppercase tracking-tighter mb-2">Kích thước giấy</label>
                    <div className="grid grid-cols-2 gap-2">
                      <button 
                        onClick={() => setPaperSize(PaperSize.A4)}
                        className={`flex items-center justify-center gap-2 py-2.5 rounded-xl border text-[10px] font-bold transition-all ${paperSize === PaperSize.A4 ? 'bg-blue-600 border-blue-600 text-white shadow-md' : 'bg-white border-blue-200 text-blue-600 hover:bg-blue-50 hover:border-blue-300'}`}
                      >
                        <FileBox size={14} /> KHỔ A4
                      </button>
                      <button 
                        onClick={() => setPaperSize(PaperSize.A5)}
                        className={`flex items-center justify-center gap-2 py-2.5 rounded-xl border text-[10px] font-bold transition-all ${paperSize === PaperSize.A5 ? 'bg-blue-600 border-blue-600 text-white shadow-md' : 'bg-white border-blue-200 text-blue-600 hover:bg-blue-50 hover:border-blue-300'}`}
                      >
                        <FileBox size={14} className="scale-75" /> KHỔ A5
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <button 
                      onClick={() => setPrintMode('full')}
                      className={`flex flex-col items-center gap-2 p-3 rounded-2xl transition-all border ${printMode === 'full' ? 'bg-blue-600 text-white border-blue-600 shadow-md' : 'bg-white border-blue-200 text-blue-600 hover:bg-blue-50 hover:border-blue-300'}`}
                    >
                      <Layout size={18} />
                      <span className="text-[10px] font-bold uppercase">In toàn bộ</span>
                    </button>
                    <button 
                      onClick={() => setPrintMode('content-only')}
                      className={`flex flex-col items-center gap-2 p-3 rounded-2xl transition-all border ${printMode === 'content-only' ? 'bg-blue-600 text-white border-blue-600 shadow-md' : 'bg-white border-blue-200 text-blue-600 hover:bg-blue-50 hover:border-blue-300'}`}
                    >
                      <FileText size={18} />
                      <span className="text-[10px] font-bold uppercase">Chỉ nội dung</span>
                    </button>
                  </div>
                </section>

                {/* Các lớp nội dung */}
                <section className="space-y-6 pt-2">
                  <div className="flex justify-between items-center px-1">
                    <h2 className="text-[10px] font-black text-blue-400 uppercase tracking-widest">Ảnh đính kèm</h2>
                    <button onClick={() => imageInputRef.current?.click()} className="bg-blue-600 text-white p-2 rounded-xl shadow-lg shadow-blue-200 active:scale-95 transition-all">
                       <Plus size={16} />
                    </button>
                  </div>
                  <input type="file" ref={imageInputRef} onChange={handleImageLayerUpload} accept="image/*" className="hidden" />
                  <div className="space-y-4">
                    {imageLayers.map(img => (
                      <ImageLayerControl key={img.id} layer={img} onUpdate={updateImageLayer} onDelete={deleteImageLayer} />
                    ))}
                  </div>

                  <div className="flex justify-between items-center mt-10 pt-6 border-t border-blue-100 px-1">
                    <h2 className="text-[10px] font-black text-blue-400 uppercase tracking-widest">Lớp văn bản</h2>
                    <button onClick={addLayer} className="bg-slate-900 text-white p-2 rounded-xl active:scale-95 transition-all hover:bg-black">
                      <Plus size={16} />
                    </button>
                  </div>

                  <div className="space-y-4 pb-24">
                    {layers.map(layer => (
                      <TextLayerControl
                        key={layer.id}
                        layer={layer}
                        onUpdate={updateLayer}
                        onDelete={deleteLayer}
                        batchActive={batchActive}
                        sampleRecord={batchRecords[0]}
                      />
                    ))}
                  </div>
                </section>
              </>
            )}
          </div>
        </div>

        {/* Floating Print Button */}
        <div className="p-6 border-t border-blue-100 bg-blue-50/95 backdrop-blur-md sticky bottom-0 z-30">
          <button 
            onClick={handlePrint}
            disabled={!selectedTemplate}
            className={`w-full py-5 rounded-2xl font-black text-[13px] uppercase tracking-widest flex items-center justify-center gap-3 transition-all ${selectedTemplate ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-2xl shadow-blue-300 active:scale-[0.97]' : 'bg-slate-200 text-slate-400 cursor-not-allowed'}`}
          >
            <Printer size={20} /> {batchActive ? `XUẤT LỆNH IN (${batchRecords.length})` : 'XUẤT LỆNH IN'}
          </button>
        </div>
      </aside>

      {/* Main Preview Area */}
      <main className="flex-1 p-8 md:p-16 overflow-y-auto flex flex-col items-center">
        <div className="no-print w-full max-w-[297mm]">
          {selectedTemplate ? (
            <>
              <div className="mb-8 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="bg-white px-5 py-2.5 rounded-2xl border border-slate-200 text-[10px] font-black text-slate-500 uppercase shadow-sm tracking-widest flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" /> PREVIEW CANVAS
                  </div>
                  <div className={`px-5 py-2.5 rounded-2xl text-[10px] font-black uppercase shadow-sm ${printMode === 'full' ? 'bg-green-100 text-green-700 border border-green-200' : 'bg-amber-100 text-amber-700 border border-amber-200'}`}>
                    {printMode === 'full' ? 'FULL PRINT' : 'CONTENT ONLY'}
                  </div>
                  <div className="px-5 py-2.5 rounded-2xl text-[10px] font-black uppercase shadow-sm bg-blue-100 text-blue-700 border border-blue-200">
                    PAPER: {paperSize}
                  </div>
                </div>
                
                <div className="flex items-center gap-6">
                  <span className="text-slate-400 text-[10px] font-bold uppercase flex items-center gap-2">
                    <Move size={14} className="text-slate-300" /> Kéo thả tự do
                  </span>
                  {batchActive && (
                    <div className="bg-slate-900 text-white px-5 py-2.5 rounded-2xl text-[10px] font-black shadow-xl">
                      PAGE: {currentPreviewIndex + 1} / {batchRecords.length}
                    </div>
                  )}
                </div>
              </div>
              <div className="flex justify-center">
                <div style={{ maxWidth: '100%', width: paperSize === PaperSize.A4 ? '297mm' : '210mm' }}>
                  {renderCertificate(currentPreviewIndex)}
                </div>
              </div>
            </>
          ) : (
            <div className="h-[600px] w-full flex flex-col items-center justify-center border-2 border-dashed border-slate-200 rounded-[3rem] bg-white shadow-sm mt-12 transition-all hover:bg-slate-50/50">
              <div className="bg-blue-50 p-8 rounded-[2rem] mb-6 text-blue-500 shadow-inner animate-bounce">
                <ImageIcon size={64} />
              </div>
              <h3 className="text-3xl font-black text-slate-800 tracking-tight">VÙNG THIẾT KẾ</h3>
              <p className="text-slate-400 text-sm mt-3 max-w-sm text-center font-medium leading-relaxed">Hãy tải phôi giấy khen lên hoặc chọn từ thư viện cá nhân để bắt đầu.</p>
            </div>
          )}
        </div>

        {/* Hidden Print Container */}
        <div className="hidden print:block print-container">
          {batchActive && batchRecords.length > 0 ? (
            batchRecords.map((_, idx) => renderCertificate(idx, true))
          ) : (
            selectedTemplate && renderCertificate(0, true)
          )}
        </div>
      </main>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
        
        @media print {
          @page {
            size: ${paperSize} landscape;
            margin: 0 !important;
          }
          body {
            margin: 0 !important;
            padding: 0 !important;
            background: #fff !important;
            overflow: visible !important;
          }
          .no-print {
            display: none !important;
          }
          .print-container {
            display: block !important;
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
          }
          .print-page {
            display: block !important;
            width: ${paperSize === PaperSize.A4 ? '297mm' : '210mm'} !important;
            height: ${paperSize === PaperSize.A4 ? '210mm' : '148.5mm'} !important;
            position: relative !important;
            overflow: hidden !important;
            margin: 0 !important;
            padding: 0 !important;
            page-break-after: always !important;
            box-sizing: border-box !important;
            background: white !important;
          }
          .print-page:last-child {
            page-break-after: avoid !important;
          }
          * {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
            box-shadow: none !important;
            text-shadow: none !important;
          }
        }
      `}</style>
    </div>
  );
};

export default App;
