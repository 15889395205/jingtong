import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Ruler, Droplets, Square, Thermometer, Weight, MoreHorizontal, Home, TrendingUp, PiggyBank, Wallet, Building2, Shield, ChevronRight } from 'lucide-react';

interface ToolCategory {
  id: string;
  title: string;
  icon: React.ElementType;
  tools: ToolItem[];
}

interface ToolItem {
  id: string;
  name: string;
  icon: React.ElementType;
}

const toolCategories: ToolCategory[] = [
  {
    id: 'unit',
    title: '单位换算',
    icon: Ruler,
    tools: [
      { id: 'length', name: '长度换算', icon: Ruler },
      { id: 'volume', name: '体积换算', icon: Droplets },
      { id: 'area', name: '面积换算', icon: Square },
      { id: 'heat', name: '热力换算', icon: Thermometer },
      { id: 'weight', name: '重量换算', icon: Weight },
      { id: 'more', name: '更多换算', icon: MoreHorizontal },
    ],
  },
  {
    id: 'finance',
    title: '金融计算',
    icon: TrendingUp,
    tools: [
      { id: 'mortgage', name: '房贷计算', icon: Home },
      { id: 'investment', name: '投资收益', icon: TrendingUp },
      { id: 'deposit', name: '存款利息', icon: PiggyBank },
    ],
  },
  {
    id: 'personal',
    title: '个人财务',
    icon: Wallet,
    tools: [
      { id: 'accounting', name: '收支记账', icon: Wallet },
      { id: 'provident', name: '公积金', icon: Building2 },
      { id: 'social', name: '社保', icon: Shield },
    ],
  },
];

export default function Toolbox() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const handleToolClick = (toolId: string) => {
    console.log('Tool clicked:', toolId);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-md mx-auto">
        <h1 className="text-xl font-bold text-gray-800 mb-4">工具箱</h1>
        
        {toolCategories.map((category) => (
          <motion.div
            key={category.id}
            className="mb-4 bg-white rounded-2xl shadow-sm overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div
              className="flex items-center justify-between p-4 cursor-pointer"
              onClick={() => setActiveCategory(activeCategory === category.id ? null : category.id)}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
                  <category.icon size={20} className="text-blue-600" />
                </div>
                <span className="font-semibold text-gray-800">{category.title}</span>
              </div>
              <motion.div
                animate={{ rotate: activeCategory === category.id ? 90 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronRight size={20} className="text-gray-400" />
              </motion.div>
            </div>
            
            <AnimatePresence>
              {(activeCategory === category.id || activeCategory === null) && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="px-4 pb-4 grid grid-cols-3 gap-3">
                    {category.tools.map((tool) => (
                      <motion.button
                        key={tool.id}
                        onClick={() => handleToolClick(tool.id)}
                        className="flex flex-col items-center justify-center p-3 rounded-xl bg-gray-50 hover:bg-blue-50 transition-colors"
                        whileTap={{ scale: 0.95 }}
                      >
                        <tool.icon size={24} className="text-gray-600 mb-2" />
                        <span className="text-xs text-gray-700">{tool.name}</span>
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
