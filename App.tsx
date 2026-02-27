
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Subject, DayRecord } from './types';
import { DEFAULT_SUBJECTS, createEmptyDay } from './constants';
import MainDashboard from './components/MainDashboard';
import { Download, Loader, Command, Share2, ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';
import html2canvas from 'html2canvas';

const App: React.FC = () => {
  const dashboardRef = useRef<HTMLDivElement>(null);

  const [isExporting, setIsExporting] = useState(false);
  const [isSaved, setIsSaved] = useState(true);
  const [userName, setUserName] = useState(() => localStorage.getItem('studydash_username') || 'AFIF TOHLU');
  


  const [subjects, setSubjects] = useState<Subject[]>(() => {
    const saved = localStorage.getItem('studydash_subjects');
    return saved ? JSON.parse(saved) : DEFAULT_SUBJECTS;
  });
  const [logs, setLogs] = useState<Record<string, DayRecord>>(() => {
    const saved = localStorage.getItem('studydash_logs');
    return saved ? JSON.parse(saved) : {};
  });

  const getLocalDateString = () => new Date().toISOString().split('T')[0];
  const [currentDate, setCurrentDate] = useState(() => localStorage.getItem('studydash_current_date') || getLocalDateString());
  const [activeSubjectId, setActiveSubjectId] = useState<string | null>(null);

  useEffect(() => { 
    localStorage.setItem('studydash_username', userName); 
    setIsSaved(false);
    const timer = setTimeout(() => setIsSaved(true), 1000);
    return () => clearTimeout(timer);
  }, [userName]);

  useEffect(() => { 
    localStorage.setItem('studydash_subjects', JSON.stringify(subjects)); 
    setIsSaved(false);
    const timer = setTimeout(() => setIsSaved(true), 1000);
    return () => clearTimeout(timer);
  }, [subjects]);

  useEffect(() => { 
    localStorage.setItem('studydash_logs', JSON.stringify(logs)); 
    setIsSaved(false);
    const timer = setTimeout(() => setIsSaved(true), 1000);
    return () => clearTimeout(timer);
  }, [logs]);

  useEffect(() => { 
    localStorage.setItem('studydash_current_date', currentDate); 
    setIsSaved(false);
    const timer = setTimeout(() => setIsSaved(true), 1000);
    return () => clearTimeout(timer);
  }, [currentDate]);

  const currentRecord = useMemo(() => logs[currentDate] || createEmptyDay(currentDate), [logs, currentDate]);

  const updateCurrentRecord = (updates: Partial<DayRecord>) => {
    setLogs(prev => ({
      ...prev,
      [currentDate]: { ...(prev[currentDate] || createEmptyDay(currentDate)), ...updates }
    }));
  };

  const getCanvas = async () => {
    if (!dashboardRef.current) return null;
    
    await document.fonts.ready;

    return await html2canvas(dashboardRef.current, { 
      scale: 3, 
      useCORS: true,
      backgroundColor: '#ffffff',
      logging: false,
      windowWidth: 794,
      windowHeight: 1123,
      onclone: (clonedDoc) => {
        const container = clonedDoc.getElementById('a4-document') as HTMLElement;
        if (container) {
          container.style.boxShadow = 'none';
          container.style.borderRadius = '0';
          container.style.border = 'none';
          container.style.setProperty('--tw-scale-x', '1');
          container.style.setProperty('--tw-scale-y', '1');
          container.style.transform = 'none';

          const parent = container.parentElement;
          if (parent) {
            parent.style.transform = 'none';
            parent.style.setProperty('--tw-scale-x', '1');
            parent.style.setProperty('--tw-scale-y', '1');
            parent.style.margin = '0';
            parent.style.padding = '0';
            parent.style.display = 'block';
            parent.style.width = '210mm';
            parent.style.height = '297mm';
          }
        }
      }
    });
  };

  const navigateDate = (days: number) => {
    const d = new Date(currentDate);
    d.setDate(d.getDate() + days);
    setCurrentDate(d.toISOString().split('T')[0]);
  };

  const handleExport = async () => {
    setIsExporting(true);
    try {
      const canvas = await getCanvas();
      if (!canvas) return;

      const fileName = `SILENT-LOG-${currentDate}.png`;
      
      // Convert to blob for Share API (Best for iPad/Mobile Gallery)
      const blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, 'image/png', 1.0));

      if (blob && navigator.share && navigator.canShare) {
        const file = new File([blob], fileName, { type: 'image/png' });
        if (navigator.canShare({ files: [file] })) {
          try {
            await navigator.share({
              files: [file],
              title: fileName,
            });
            return; // Successfully shared/saved
          } catch (err) {
            // User cancelled or error, fallback to normal download
            console.log("Share cancelled or failed, falling back to download");
          }
        }
      }

      // Standard Download Fallback (for Desktop or browsers without Share API)
      const link = document.createElement('a');
      link.download = fileName;
      link.href = canvas.toDataURL('image/png', 1.0);
      link.click();
    } catch (err) {
      console.error("Export failed:", err);
      alert("บันทึกไม่สำเร็จ กรุณาลองใหม่อีกครั้ง");
    } finally {
      setIsExporting(false);
    }
  };




  return (
    <div className="min-h-screen bg-[#0f1115] flex flex-col selection:bg-blue-500/20 selection:text-white">
      {isExporting && (
        <div className="fixed inset-0 bg-[#0f1115]/90 backdrop-blur-2xl z-[100] flex flex-col items-center justify-center text-center px-6">
          <div className="w-16 h-16 relative mb-8">
            <div className="absolute inset-0 border-4 border-white/5 rounded-full"></div>
            <div className="absolute inset-0 border-4 border-t-white rounded-full animate-spin"></div>
          </div>
          <p className="text-[12px] font-bold text-neutral-300 uppercase tracking-[0.8em] animate-pulse">
            Finalizing.Architecture
          </p>
          <p className="text-[10px] text-neutral-500 uppercase tracking-widest mt-4">
            Building High-Resolution Blueprint...
          </p>
        </div>
      )}



      <header className="fixed top-0 w-full z-50 bg-[#0f1115]/90 backdrop-blur-xl border-b border-white/[0.03] no-print px-8 py-4 flex justify-between items-center transition-all">
        <div className="flex items-center gap-6">
          <div className="flex flex-col">
            <h1 className="font-bold text-[11px] tracking-[0.5em] uppercase text-white/90 leading-none">Silent.Studio</h1>
            <div className="flex items-center gap-2 mt-2">
              <div className={`w-1 h-1 rounded-full transition-colors duration-500 ${isSaved ? 'bg-emerald-500' : 'bg-amber-500 animate-pulse'}`}></div>
              <span className="text-[7px] font-bold text-white/20 tracking-[0.2em] uppercase">
                {isSaved ? 'Sync.Success' : 'Syncing.Data...'}
              </span>
            </div>
          </div>
        </div>

        <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-8">
          <button 
            onClick={() => navigateDate(-1)} 
            className="text-white/20 hover:text-white transition-all p-2 hover:bg-white/5 rounded-full"
          >
            <ChevronLeft size={16} />
          </button>
          
          <div className="flex flex-col items-center">
            <span className="text-[12px] font-mono font-bold tracking-[0.4em] text-white">
              {currentDate.replace(/-/g, '.')}
            </span>
            <span className="text-[7px] font-bold text-white/20 uppercase tracking-[0.3em] mt-1">Timeline Index</span>
          </div>

          <button 
            onClick={() => navigateDate(1)} 
            className="text-white/20 hover:text-white transition-all p-2 hover:bg-white/5 rounded-full"
          >
            <ChevronRight size={16} />
          </button>
        </div>
        
        <div className="flex items-center gap-4">
          <button 
            onClick={handleExport} 
            disabled={isExporting} 
            className={`group relative overflow-hidden px-8 py-2.5 rounded-full text-[9px] font-bold uppercase tracking-[0.4em] transition-all active:scale-95 disabled:opacity-30 
              ${isExporting ? 'bg-white/5 text-white/40' : 'bg-white text-black hover:bg-emerald-50'}`}
          >
            <div className="flex items-center gap-3 relative z-10">
              {isExporting ? <Loader className="animate-spin" size={12} /> : <Download size={12} strokeWidth={2.5} />} 
              Commit
            </div>
          </button>
        </div>
      </header>

      <main className="pt-16">
        <MainDashboard 
          ref={dashboardRef} 
          record={currentRecord} 
          subjects={subjects} 
          onSubjectsChange={setSubjects}
          userName={userName} 
          onUserNameChange={setUserName} 
          activeSubjectId={activeSubjectId} 
          onDateChange={setCurrentDate} 
          onUpdateRecord={updateCurrentRecord}
          onSlotSet={(key, val) => updateCurrentRecord({ timeSlots: { ...currentRecord.timeSlots, [key]: val } })}
          onSubjectSelect={setActiveSubjectId}
          onTaskChange={(id, text) => updateCurrentRecord({ mustDo: currentRecord.mustDo.map(t => t.id === id ? { ...t, text } : t) })}
          onToggleTask={(id) => updateCurrentRecord({ mustDo: currentRecord.mustDo.map(t => t.id === id ? { ...t, completed: !t.completed } : t) })}
        />
      </main>
    </div>
  );
};

export default App;
