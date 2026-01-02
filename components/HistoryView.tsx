import React, { useState, useEffect } from 'react';
import { DiagnosisResult } from '../types';
import { fetchHistory, deleteHistoryItem } from '../services/apiService';
import { Clock, User, Sprout, ChevronRight, Trash2, FileText, Calendar, Loader2 } from 'lucide-react';

interface HistoryViewProps {
  onViewResult: (result: DiagnosisResult) => void;
  userId: number;
}

const HistoryView: React.FC<HistoryViewProps> = ({ onViewResult, userId }) => {
  const [history, setHistory] = useState<DiagnosisResult[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadHistory();
  }, [userId]);

  const loadHistory = async () => {
    setLoading(true);
    try {
      const data = await fetchHistory(userId);
      setHistory(data);
    } catch (e) {
      console.error("Failed to load history", e);
    } finally {
      setLoading(false);
    }
  };

  const deleteItem = async (e: React.MouseEvent, id?: number) => {
    e.stopPropagation();
    if (!id) return;
    
    // Optimistic update
    const previous = [...history];
    setHistory(history.filter(h => h.id !== id));

    try {
      const success = await deleteHistoryItem(userId, id);
      if (!success) setHistory(previous);
    } catch (e) {
      setHistory(previous);
      alert("Failed to delete item");
    }
  };

  const formatDate = (isoString?: string) => {
    if (!isoString) return '';
    const date = new Date(isoString);
    return date.toLocaleDateString('en-IN', { 
      day: 'numeric', month: 'short', year: 'numeric',
      hour: '2-digit', minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <Loader2 className="w-8 h-8 animate-spin text-green-600" />
      </div>
    );
  }

  if (history.length === 0) {
    return (
      <div className="text-center py-16 bg-white rounded-2xl shadow-xl border border-gray-100 animate-fade-in-up">
        <div className="w-20 h-20 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Clock className="w-10 h-10 text-stone-400" />
        </div>
        <h3 className="text-xl font-bold text-gray-800">No Reports Yet</h3>
        <p className="text-gray-500 max-w-xs mx-auto mt-2">
          Your diagnosis history will appear here. Useful for Agents tracking multiple farmers.
        </p>
      </div>
    );
  }

  return (
    <div className="animate-fade-in-up pb-12">
      <div className="bg-white rounded-2xl shadow-xl p-6 border-t-4 border-stone-600 mb-8">
         <h2 className="text-2xl font-bold text-stone-800 flex items-center gap-2">
            <FileText className="w-6 h-6" />
            Kisan Diary (History)
         </h2>
         <p className="text-stone-500 text-sm mt-1">
           Saved reports for your farm visits (Synced from Cloud).
         </p>
      </div>

      <div className="space-y-4">
        {history.map((item) => (
          <div 
            key={item.id}
            onClick={() => onViewResult(item)}
            className="bg-white rounded-xl p-5 shadow-sm border border-stone-200 hover:shadow-md hover:border-green-300 transition-all cursor-pointer group relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-1 h-full bg-green-500"></div>
            
            <div className="flex justify-between items-start mb-2">
               <div className="flex items-center gap-2">
                  <span className="bg-green-100 text-green-800 text-xs font-bold px-2 py-1 rounded-md flex items-center gap-1">
                    <Sprout className="w-3 h-3" /> {item.farmerName ? 'Agent Report' : 'Self Check'}
                  </span>
                  <span className="text-xs text-stone-400 flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> {formatDate(item.timestamp)}
                  </span>
               </div>
               <button 
                 onClick={(e) => deleteItem(e, item.id)}
                 className="p-2 text-stone-300 hover:text-red-500 transition-colors z-10"
                 title="Delete Report"
               >
                 <Trash2 className="w-4 h-4" />
               </button>
            </div>

            <div className="flex justify-between items-center">
              <div>
                {item.farmerName && (
                  <div className="flex items-center gap-1.5 text-orange-700 font-bold text-sm mb-1">
                    <User className="w-3.5 h-3.5" />
                    {item.farmerName}
                  </div>
                )}
                <h3 className="text-lg font-bold text-gray-900 group-hover:text-green-700 transition-colors">
                  {item.data.issue_name}
                </h3>
                <p className="text-sm text-gray-500 line-clamp-1">
                   {item.data.symptoms_list.join(', ')}
                </p>
              </div>
              
              <div className="bg-stone-50 p-2 rounded-full group-hover:bg-green-50 transition-colors">
                <ChevronRight className="w-5 h-5 text-stone-400 group-hover:text-green-600" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HistoryView;