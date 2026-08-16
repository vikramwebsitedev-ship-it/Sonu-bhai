import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Upload, RotateCcw, Check, Sparkles, Image as ImageIcon, Calendar, User, Heart, Gift } from 'lucide-react';
import { BirthdayConfig } from '../types';

interface CustomizerModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: BirthdayConfig;
  onSaveConfig: (newConfig: BirthdayConfig) => void;
  onResetConfig: () => void;
}

export const CustomizerModal: React.FC<CustomizerModalProps> = ({
  isOpen,
  onClose,
  config,
  onSaveConfig,
  onResetConfig
}) => {
  const [formData, setFormData] = useState<BirthdayConfig>(config);
  const [activeTab, setActiveTab] = useState<'details' | 'photos' | 'message'>('details');
  const [savedAlert, setSavedAlert] = useState<boolean>(false);

  if (!isOpen) return null;

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>, photoIndex: number) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (loadEvt) => {
        const result = loadEvt.target?.result as string;
        if (result) {
          const updatedPhotos = [...formData.photos];
          updatedPhotos[photoIndex] = result;

          const updatedMemories = formData.memories.map((m, idx) => {
            if (idx === photoIndex) {
              return { ...m, image: result };
            }
            return m;
          });

          const updatedTimeline = formData.timeline.map((t, idx) => {
            if (idx === photoIndex) {
              return { ...t, image: result };
            }
            return t;
          });

          setFormData({
            ...formData,
            photos: updatedPhotos,
            heroPhoto: photoIndex === 0 ? result : formData.heroPhoto,
            starPhoto: photoIndex === 0 ? result : formData.starPhoto,
            finalPhoto: photoIndex === 0 ? result : formData.finalPhoto,
            memories: updatedMemories,
            timeline: updatedTimeline
          });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    onSaveConfig(formData);
    setSavedAlert(true);
    setTimeout(() => {
      setSavedAlert(false);
      onClose();
    }, 1000);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-6"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative w-full max-w-2xl bg-[#090e1a] border border-amber-500/40 rounded-3xl shadow-[0_25px_60px_rgba(0,0,0,0.9)] overflow-hidden flex flex-col max-h-[90vh]"
        >
          {/* Modal Header */}
          <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-slate-950/60">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-400">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-cinzel text-lg font-bold text-slate-100">
                  Personalize Birthday Tribute
                </h3>
                <p className="text-xs text-slate-400">
                  Change photos, name, date, and messages instantly
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Tabs */}
          <div className="flex border-b border-slate-800 bg-slate-950/30 px-6 pt-3 gap-2">
            {[
              { id: 'details', label: 'Name & Date', icon: User },
              { id: 'photos', label: 'Photos / Upload', icon: ImageIcon },
              { id: 'message', label: 'Wishes & Letter', icon: Heart },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as 'details' | 'photos' | 'message')}
                  className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider rounded-t-xl transition-all border-b-2 ${
                    isActive
                      ? 'bg-slate-900 border-amber-400 text-amber-300'
                      : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Tab Content */}
          <div className="p-6 overflow-y-auto space-y-6 flex-1 text-left">
            {activeTab === 'details' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-slate-400 font-semibold mb-2">
                    Brother&apos;s Name / Nickname
                  </label>
                  <input
                    type="text"
                    value={formData.brotherName}
                    onChange={(e) => setFormData({ ...formData, brotherName: e.target.value })}
                    placeholder="e.g. Bhai, Rahul, Alex"
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 focus:border-amber-400 text-slate-100 text-sm focus:outline-none focus:ring-1 focus:ring-amber-400 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest text-slate-400 font-semibold mb-2">
                    Countdown Birthday Date
                  </label>
                  <input
                    type="date"
                    value={formData.birthdayDate.slice(0, 10)}
                    onChange={(e) => setFormData({ ...formData, birthdayDate: `${e.target.value}T00:00:00` })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 focus:border-amber-400 text-slate-100 text-sm focus:outline-none focus:ring-1 focus:ring-amber-400 transition-all"
                  />
                  <p className="text-[11px] text-slate-500 mt-1">
                    The live countdown will calculate remaining days, hours, and minutes until this date.
                  </p>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest text-slate-400 font-semibold mb-2">
                    Hero Subtitle
                  </label>
                  <input
                    type="text"
                    value={formData.subTitle}
                    onChange={(e) => setFormData({ ...formData, subTitle: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 focus:border-amber-400 text-slate-100 text-sm focus:outline-none focus:ring-1 focus:ring-amber-400 transition-all"
                  />
                </div>
              </div>
            )}

            {activeTab === 'photos' && (
              <div className="space-y-4">
                <p className="text-xs text-slate-400">
                  Upload or change photos for each memory slot. Uploaded photos are stored instantly in your browser session.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {formData.photos.map((photo, idx) => (
                    <div key={idx} className="p-3 rounded-2xl bg-slate-950 border border-slate-800 flex items-center gap-3">
                      <div className="w-16 h-16 rounded-xl overflow-hidden bg-slate-900 shrink-0 border border-slate-700">
                        <img
                          src={photo}
                          alt={`Slot ${idx + 1}`}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = `assets/brother-${idx + 1}.svg`;
                          }}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-slate-200 truncate">
                          Photo Slot {idx + 1} {idx === 0 && '(Hero & Star)'}
                        </p>
                        <label className="inline-flex items-center gap-1.5 px-3 py-1 mt-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 border border-amber-400/30 text-amber-300 text-xs font-medium cursor-pointer transition-all">
                          <Upload className="w-3 h-3" />
                          <span>Change Photo</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handlePhotoUpload(e, idx)}
                            className="hidden"
                          />
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'message' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-slate-400 font-semibold mb-2">
                    Letter Salutation
                  </label>
                  <input
                    type="text"
                    value={formData.mainMessage.salutation}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        mainMessage: { ...formData.mainMessage, salutation: e.target.value }
                      })
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-slate-100 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest text-slate-400 font-semibold mb-2">
                    Main Birthday Tribute Letter
                  </label>
                  <textarea
                    rows={4}
                    value={formData.mainMessage.paragraphs.join('\n\n')}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        mainMessage: {
                          ...formData.mainMessage,
                          paragraphs: e.target.value.split('\n\n').filter(Boolean)
                        }
                      })
                    }
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-slate-100 text-sm leading-relaxed"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest text-slate-400 font-semibold mb-2">
                    Surprise Gift Hidden Message
                  </label>
                  <input
                    type="text"
                    value={formData.giftMessage}
                    onChange={(e) => setFormData({ ...formData, giftMessage: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-slate-100 text-sm"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Modal Footer */}
          <div className="p-4 sm:p-6 border-t border-slate-800 flex items-center justify-between bg-slate-950/60">
            <button
              onClick={() => {
                onResetConfig();
                onClose();
              }}
              className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-rose-400 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset to Defaults</span>
            </button>

            <div className="flex items-center gap-3">
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-full border border-slate-700 text-slate-300 hover:bg-slate-800 text-xs font-semibold transition-all cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="flex items-center gap-2 px-6 py-2 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-cinzel font-bold text-xs uppercase tracking-wider shadow-lg hover:from-amber-400 hover:to-amber-500 transition-all cursor-pointer"
              >
                {savedAlert ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Saved!</span>
                  </>
                ) : (
                  <span>Apply Changes</span>
                )}
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
