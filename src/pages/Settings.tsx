import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Type, Volume2, Smartphone, Headphones, MessageSquare, Info, ChevronRight, X, Check } from 'lucide-react';

interface SettingsProps {
  fontSize: 'small' | 'medium' | 'large';
  setFontSize: (size: 'small' | 'medium' | 'large') => void;
  voiceEnabled: boolean;
  setVoiceEnabled: (enabled: boolean) => void;
  vibrationEnabled: boolean;
  setVibrationEnabled: (enabled: boolean) => void;
}

export default function Settings({
  fontSize,
  setFontSize,
  voiceEnabled,
  setVoiceEnabled,
  vibrationEnabled,
  setVibrationEnabled,
}: SettingsProps) {
  const [showContactModal, setShowContactModal] = useState(false);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [showAboutModal, setShowAboutModal] = useState(false);
  const [feedbackType, setFeedbackType] = useState<'problem' | 'suggestion'>('problem');
  const [feedbackContent, setFeedbackContent] = useState('');
  const [feedbackContact, setFeedbackContact] = useState('');
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);

  const handleFeedbackSubmit = () => {
    if (feedbackContent.trim()) {
      setFeedbackSubmitted(true);
      setTimeout(() => {
        setShowFeedbackModal(false);
        setFeedbackContent('');
        setFeedbackContact('');
        setFeedbackSubmitted(false);
      }, 1500);
    }
  };

  const SettingItem = ({ icon: Icon, title, subtitle, onClick, rightContent }: any) => (
    <motion.button
      onClick={onClick}
      className="w-full flex items-center justify-between p-4 bg-white rounded-xl mb-3"
      whileTap={{ scale: 0.98 }}
    >
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
          <Icon size={20} className="text-blue-600" />
        </div>
        <div>
          <p className="font-medium text-gray-800">{title}</p>
          {subtitle && <p className="text-xs text-gray-400">{subtitle}</p>}
        </div>
      </div>
      {rightContent || <ChevronRight size={20} className="text-gray-400" />}
    </motion.button>
  );

  const ToggleSwitch = ({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) => (
    <motion.button
      onClick={() => onChange(!checked)}
      className={`w-12 h-7 rounded-full relative ${checked ? 'bg-blue-500' : 'bg-gray-300'}`}
      whileTap={{ scale: 0.95 }}
    >
      <motion.div
        className="w-5 h-5 bg-white rounded-full absolute top-1"
        animate={{ left: checked ? '22px' : '4px' }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      />
    </motion.button>
  );

  return (
    <div className="h-full bg-gray-50 p-4 overflow-y-auto">
      <h1 className="text-xl font-bold text-gray-800 mb-6">设置</h1>

      <div className="mb-6">
        <p className="text-xs text-gray-400 mb-3 px-1">显示设置</p>
        <div className="bg-white rounded-xl p-4 mb-3">
          <div className="flex items-center gap-3 mb-4">
            <Type size={20} className="text-blue-600" />
            <span className="font-medium text-gray-800">字体大小</span>
          </div>
          <div className="flex gap-3">
            {(['small', 'medium', 'large'] as const).map((size) => (
              <motion.button
                key={size}
                onClick={() => setFontSize(size)}
                className={`flex-1 py-2 rounded-lg text-sm font-medium ${
                  fontSize === size
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 text-gray-600'
                }`}
                whileTap={{ scale: 0.95 }}
              >
                {size === 'small' ? '小号' : size === 'medium' ? '中号' : '大号'}
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      <div className="mb-6">
        <p className="text-xs text-gray-400 mb-3 px-1">功能设置</p>
        <SettingItem
          icon={Volume2}
          title="语音播报"
          subtitle="计算结果语音播报"
          onClick={() => {}}
          rightContent={<ToggleSwitch checked={voiceEnabled} onChange={setVoiceEnabled} />}
        />
        <SettingItem
          icon={Smartphone}
          title="按键震动"
          subtitle="点击按键时震动反馈"
          onClick={() => {}}
          rightContent={<ToggleSwitch checked={vibrationEnabled} onChange={setVibrationEnabled} />}
        />
      </div>

      <div className="mb-6">
        <p className="text-xs text-gray-400 mb-3 px-1">帮助与反馈</p>
        <SettingItem
          icon={Headphones}
          title="联系客服"
          onClick={() => setShowContactModal(true)}
        />
        <SettingItem
          icon={MessageSquare}
          title="建议反馈"
          onClick={() => setShowFeedbackModal(true)}
        />
        <SettingItem
          icon={Info}
          title="关于我们"
          onClick={() => setShowAboutModal(true)}
        />
      </div>

      <AnimatePresence>
        {showContactModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={() => setShowContactModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl p-6 w-full max-w-xs"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold">联系客服</h3>
                <button onClick={() => setShowContactModal(false)}>
                  <X size={24} className="text-gray-400" />
                </button>
              </div>
              <div className="bg-gray-100 rounded-xl p-8 mb-4 flex items-center justify-center">
                <div className="w-32 h-32 bg-white rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-gray-200 rounded-lg mb-2 flex items-center justify-center">
                      <span className="text-xs text-gray-400">二维码</span>
                    </div>
                    <span className="text-xs text-gray-500">扫码添加客服</span>
                  </div>
                </div>
              </div>
              <p className="text-sm text-gray-500 text-center">工作时间：9:00-18:00</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showFeedbackModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={() => setShowFeedbackModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl p-6 w-full max-w-sm"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold">建议反馈</h3>
                <button onClick={() => setShowFeedbackModal(false)}>
                  <X size={24} className="text-gray-400" />
                </button>
              </div>

              {feedbackSubmitted ? (
                <div className="py-8 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4"
                  >
                    <Check size={32} className="text-green-500" />
                  </motion.div>
                  <p className="text-gray-700">感谢您的反馈！</p>
                </div>
              ) : (
                <>
                  <div className="flex gap-2 mb-4">
                    <button
                      onClick={() => setFeedbackType('problem')}
                      className={`flex-1 py-2 rounded-lg text-sm ${
                        feedbackType === 'problem'
                          ? 'bg-red-50 text-red-600 border border-red-200'
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      问题反馈
                    </button>
                    <button
                      onClick={() => setFeedbackType('suggestion')}
                      className={`flex-1 py-2 rounded-lg text-sm ${
                        feedbackType === 'suggestion'
                          ? 'bg-blue-50 text-blue-600 border border-blue-200'
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      优化建议
                    </button>
                  </div>
                  <textarea
                    value={feedbackContent}
                    onChange={(e) => setFeedbackContent(e.target.value.slice(0, 200))}
                    placeholder={feedbackType === 'problem' ? '请描述您遇到的问题...' : '请输入您的建议...'}
                    className="w-full h-28 p-3 bg-gray-50 rounded-xl text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <p className="text-xs text-gray-400 text-right mt-1">{feedbackContent.length}/200</p>
                  <input
                    type="text"
                    value={feedbackContact}
                    onChange={(e) => setFeedbackContact(e.target.value)}
                    placeholder="联系方式（选填）"
                    className="w-full mt-3 p-3 bg-gray-50 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <motion.button
                    onClick={handleFeedbackSubmit}
                    disabled={!feedbackContent.trim()}
                    className="w-full mt-4 py-3 bg-blue-500 text-white rounded-xl font-medium disabled:bg-gray-300"
                    whileTap={{ scale: 0.98 }}
                  >
                    提交反馈
                  </motion.button>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showAboutModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={() => setShowAboutModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl p-6 w-full max-w-sm"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold">关于我们</h3>
                <button onClick={() => setShowAboutModal(false)}>
                  <X size={24} className="text-gray-400" />
                </button>
              </div>
              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-blue-500 rounded-2xl mx-auto mb-3 flex items-center justify-center">
                  <span className="text-white text-2xl font-bold">精</span>
                </div>
                <h4 className="text-lg font-bold">精算大师</h4>
                <p className="text-sm text-gray-400">版本 1.0.0</p>
              </div>
              <div className="space-y-3">
                {['用户协议', '隐私政策', '个人信息收集清单', '第三方信息共享清单'].map((item) => (
                  <button key={item} className="w-full flex justify-between items-center py-2 text-sm text-gray-600">
                    <span>{item}</span>
                    <ChevronRight size={16} className="text-gray-400" />
                  </button>
                ))}
              </div>
              <p className="text-xs text-gray-400 text-center mt-6">备案号：京ICP备XXXXXXXX号</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}