import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Eye, Edit3, Sparkles } from 'lucide-react';
import PresentationView from './components/PresentationView';
import EditorView from './components/EditorView';
import { INITIAL_BIOGRAPHY_DATA, THEMES } from './data';
import { BiographyData, BiographyTheme } from './types';

export default function App() {
  // Load State from LocalStorage or Fallback
  const [biographyData, setBiographyData] = useState<BiographyData>(() => {
    const saved = localStorage.getItem('biography_data_v2');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed parsing biography data', e);
      }
    }
    return INITIAL_BIOGRAPHY_DATA;
  });

  const [activeThemeId, setActiveThemeId] = useState<BiographyTheme>(() => {
    const saved = localStorage.getItem('biography_theme_v2');
    return (saved as BiographyTheme) || 'bold_typography';
  });

  const [inboxMessages, setInboxMessages] = useState<Array<{ id: string; sender: string; email: string; message: string; timestamp: string }>>(() => {
    const saved = localStorage.getItem('biography_inbox_v2');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed parsing inbox messages', e);
      }
    }
    return [];
  });

  const [showEditor, setShowEditor] = useState<boolean>(true);

  // Theme Object
  const activeTheme = THEMES.find(t => t.id === activeThemeId) || THEMES[0];

  // Atomic Update Handlers (Avoids complex useEffect loops)
  const handleUpdateBiography = (updated: BiographyData) => {
    setBiographyData(updated);
    localStorage.setItem('biography_data_v2', JSON.stringify(updated));
  };

  const handleUpdateTheme = (themeId: BiographyTheme) => {
    setActiveThemeId(themeId);
    localStorage.setItem('biography_theme_v2', themeId);
  };

  const handleSendMessage = (sender: string, email: string, message: string) => {
    const timestamp = new Date().toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    }) + ' – ' + new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    });

    const newMessage = {
      id: Date.now().toString(),
      sender,
      email,
      message,
      timestamp
    };

    const updatedInbox = [newMessage, ...inboxMessages];
    setInboxMessages(updatedInbox);
    localStorage.setItem('biography_inbox_v2', JSON.stringify(updatedInbox));
  };

  const handleClearInbox = () => {
    setInboxMessages([]);
    localStorage.removeItem('biography_inbox_v2');
  };

  const handleResetToDefaults = () => {
    if (window.confirm('Are you sure you want to revert back to Dr. Evelyn Vance\'s story? This will replace your current edits.')) {
      setBiographyData(INITIAL_BIOGRAPHY_DATA);
      setActiveThemeId('editorial');
      setInboxMessages([]);
      localStorage.removeItem('biography_data_v2');
      localStorage.removeItem('biography_theme_v2');
      localStorage.removeItem('biography_inbox_v2');
    }
  };

  return (
    <div className="w-full h-screen overflow-hidden flex flex-col md:flex-row bg-slate-950">
      
      {/* Floating Toggle Controls (Preview Mode vs Editor Mode) */}
      <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2">
        <button
          onClick={() => setShowEditor(!showEditor)}
          className="flex items-center gap-2 px-4 py-3 bg-slate-900 text-white border border-slate-800 rounded-2xl shadow-2xl hover:bg-slate-800 hover:border-slate-700 active:scale-95 transition-all font-mono text-xs font-bold"
        >
          {showEditor ? (
            <>
              <Eye className="w-4 h-4 text-cyan-400" />
              <span>Full Website Preview</span>
            </>
          ) : (
            <>
              <Edit3 className="w-4 h-4 text-emerald-400" />
              <span>Open Admin Editor</span>
            </>
          )}
        </button>
      </div>

      {/* Main Preview Container */}
      <div className="flex-1 h-full overflow-y-auto bg-slate-950 transition-all duration-300">
        
        {/* Banner informing the user how to customize */}
        {showEditor && (
          <div className="bg-indigo-600/10 border-b border-indigo-500/20 text-indigo-200 px-4 py-2 flex items-center justify-between text-xs font-mono">
            <span className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-400 animate-pulse" />
              <span>Interactive Builder: Customize the biography details on the right panel instantly.</span>
            </span>
            <button 
              onClick={() => setShowEditor(false)}
              className="underline hover:text-white"
            >
              Hide Builder
            </button>
          </div>
        )}

        <PresentationView 
          data={biographyData} 
          activeTheme={activeTheme}
          onSendMessage={handleSendMessage}
        />
      </div>

      {/* Slide-out Customizer Pane */}
      <AnimatePresence initial={false}>
        {showEditor && (
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: '450px', opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 180 }}
            className="h-full shrink-0 hidden lg:block overflow-hidden"
          >
            <div className="w-[450px] h-full">
              <EditorView
                data={biographyData}
                onChangeData={handleUpdateBiography}
                activeThemeId={activeThemeId}
                onChangeTheme={handleUpdateTheme}
                inboxMessages={inboxMessages}
                onClearInbox={handleClearInbox}
                onResetToDefaults={handleResetToDefaults}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer Notification when screen is too narrow for side-by-side editing */}
      {showEditor && (
        <div className="lg:hidden fixed inset-x-0 bottom-20 mx-4 p-4 rounded-2xl bg-slate-900 border border-slate-800 text-slate-200 shadow-2xl z-40 space-y-3">
          <div className="flex justify-between items-start">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-400 font-mono">Admin Editor Active</h4>
              <p className="text-[11px] text-slate-400 mt-0.5">Please view on a desktop monitor for the side-by-side editing experience, or modify biography details below:</p>
            </div>
            <button 
              onClick={() => setShowEditor(false)}
              className="text-xs text-slate-500 hover:text-white underline font-mono"
            >
              Close
            </button>
          </div>
          <div className="max-h-72 overflow-y-auto rounded-xl bg-slate-950 p-2 border border-slate-800">
            <EditorView
              data={biographyData}
              onChangeData={handleUpdateBiography}
              activeThemeId={activeThemeId}
              onChangeTheme={handleUpdateTheme}
              inboxMessages={inboxMessages}
              onClearInbox={handleClearInbox}
              onResetToDefaults={handleResetToDefaults}
            />
          </div>
        </div>
      )}

    </div>
  );
}
