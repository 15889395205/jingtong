import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Trash2, X, Clock, Calculator, FlaskConical } from 'lucide-react';
import { useApp, CalculationRecord } from '../context/AppContext';
import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';

export default function History() {
  const { records, deleteRecord, clearRecords, searchRecords } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const displayRecords = searchQuery ? searchRecords(searchQuery) : records;

  const handleClear = () => {
    clearRecords();
    setShowClearConfirm(false);
  };

  return (
    <div className="h-full bg-gray-50">
      <div className="bg-white px-4 py-3 border-b border-gray-200 sticky top-0 z-10">
        <div className="flex items-center justify-between mb-3">
          <h1 className="text-lg font-bold text-gray-900">计算记录</h1>
          {records.length > 0 && (
            <button
              onClick={() => setShowClearConfirm(true)}
              className="text-red-500 text-sm flex items-center gap-1 px-2 py-1 rounded-lg hover:bg-red-50 transition-colors"
            >
              <Trash2 size={16} />
              清空
            </button>
          )}
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="搜索表达式、结果或备注"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-gray-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
            >
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      <div className="p-4 pb-20">
        {displayRecords.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400">
            <Clock size={48} className="mb-4 opacity-50" />
            <p className="text-sm">{searchQuery ? '未找到匹配记录' : '暂无计算记录'}</p>
          </div>
        ) : (
          <div className="space-y-3">
            <AnimatePresence>
              {displayRecords.map((record) => (
                <RecordItem key={record.id} record={record} onDelete={deleteRecord} />
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      {showClearConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-2xl p-5 w-full max-w-xs"
          >
            <h3 className="text-lg font-bold text-gray-900 mb-2">确认清空</h3>
            <p className="text-gray-600 text-sm mb-4">确定要清空所有计算记录吗？此操作不可恢复。</p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowClearConfirm(false)}
                className="flex-1 py-2.5 text-gray-600 bg-gray-100 rounded-xl font-medium"
              >
                取消
              </button>
              <button
                onClick={handleClear}
                className="flex-1 py-2.5 text-white bg-red-500 rounded-xl font-medium"
              >
                清空
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

function RecordItem({ record, onDelete }: { record: CalculationRecord; onDelete: (id: string) => void }) {
  const [showDelete, setShowDelete] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -100 }}
      className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className={`text-xs px-2 py-0.5 rounded-full flex items-center gap-1 ${
              record.type === 'scientific' ? 'bg-purple-100 text-purple-600' : 'bg-blue-100 text-blue-600'
            }`}>
              {record.type === 'scientific' ? <FlaskConical size={12} /> : <Calculator size={12} />}
              {record.type === 'scientific' ? '科学' : '通用'}
            </span>
            <span className="text-xs text-gray-400">
              {format(record.timestamp, 'MM-dd HH:mm', { locale: zhCN })}
            </span>
          </div>
          <div className="text-gray-900 font-medium text-base mb-1">{record.expression}</div>
          <div className="text-blue-600 font-bold text-lg">= {record.result}</div>
          {record.note && (
            <div className="text-gray-500 text-sm mt-2 bg-gray-50 px-2 py-1 rounded">{record.note}</div>
          )}
        </div>
        <button
          onClick={() => setShowDelete(true)}
          className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
        >
          <Trash2 size={18} />
        </button>
      </div>

      {showDelete && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-2xl p-5 w-full max-w-xs"
          >
            <h3 className="text-lg font-bold text-gray-900 mb-2">删除记录</h3>
            <p className="text-gray-600 text-sm mb-4">确定要删除这条计算记录吗？</p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowDelete(false)}
                className="flex-1 py-2.5 text-gray-600 bg-gray-100 rounded-xl font-medium"
              >
                取消
              </button>
              <button
                onClick={() => { onDelete(record.id); setShowDelete(false); }}
                className="flex-1 py-2.5 text-white bg-red-500 rounded-xl font-medium"
              >
                删除
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
}
