import React, { useState } from 'react';
import { 
  Paintbrush, 
  User, 
  Calendar, 
  Award, 
  Trash2, 
  Plus, 
  Copy, 
  RotateCcw, 
  Inbox, 
  Eye, 
  Check, 
  HelpCircle,
  Code,
  FileText
} from 'lucide-react';
import { BiographyData, BiographyTheme, ThemeColors, TimelineItem, SkillItem } from '../types';
import { THEMES } from '../data';

interface EditorViewProps {
  data: BiographyData;
  onChangeData: (updated: BiographyData) => void;
  activeThemeId: BiographyTheme;
  onChangeTheme: (themeId: BiographyTheme) => void;
  inboxMessages: Array<{ id: string; sender: string; email: string; message: string; timestamp: string }>;
  onClearInbox: () => void;
  onResetToDefaults: () => void;
}

export default function EditorView({
  data,
  onChangeData,
  activeThemeId,
  onChangeTheme,
  inboxMessages,
  onClearInbox,
  onResetToDefaults
}: EditorViewProps) {
  const [activeTab, setActiveTab] = useState<'theme' | 'identity' | 'timeline' | 'skills' | 'inbox' | 'json'>('theme');
  const [copySuccess, setCopySuccess] = useState(false);

  // New Timeline Item Form State
  const [newTimeline, setNewTimeline] = useState<Omit<TimelineItem, 'id'>>({
    year: '',
    title: '',
    subtitle: '',
    description: '',
    category: 'career'
  });

  // New Skill Form State
  const [newSkill, setNewSkill] = useState<Omit<SkillItem, 'id'>>({
    name: '',
    proficiency: 80,
    category: 'Core Competency'
  });

  const handleUpdateField = (key: keyof BiographyData, value: any) => {
    onChangeData({
      ...data,
      [key]: value
    });
  };

  const handleAddTimeline = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTimeline.year || !newTimeline.title) return;

    const newItem: TimelineItem = {
      ...newTimeline,
      id: Date.now().toString()
    };

    onChangeData({
      ...data,
      timeline: [newItem, ...data.timeline]
    });

    // Reset Form
    setNewTimeline({
      year: '',
      title: '',
      subtitle: '',
      description: '',
      category: 'career'
    });
  };

  const handleDeleteTimeline = (id: string) => {
    onChangeData({
      ...data,
      timeline: data.timeline.filter(item => item.id !== id)
    });
  };

  const handleAddSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkill.name) return;

    const newItem: SkillItem = {
      ...newSkill,
      id: Date.now().toString()
    };

    onChangeData({
      ...data,
      skills: [...data.skills, newItem]
    });

    setNewSkill({
      name: '',
      proficiency: 80,
      category: 'Core Competency'
    });
  };

  const handleDeleteSkill = (id: string) => {
    onChangeData({
      ...data,
      skills: data.skills.filter(item => item.id !== id)
    });
  };

  const handleCopyJSON = () => {
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  return (
    <div className="w-full h-full flex flex-col bg-slate-900 border-l border-slate-800 text-slate-100 font-sans" id="bio-editor">
      
      {/* Editor Branding Header */}
      <div className="p-4 border-b border-slate-800 bg-slate-950 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center font-bold font-mono text-white text-base">
            B
          </div>
          <div>
            <h3 className="text-sm font-bold tracking-wide text-white uppercase">Biography Console</h3>
            <p className="text-[10px] text-slate-400 font-mono">Live Sync Engine Active</p>
          </div>
        </div>
        <button 
          onClick={onResetToDefaults}
          title="Reset back to default placeholder story"
          className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 hover:text-white transition-all text-slate-400 flex items-center gap-1 text-xs"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      {/* Editor Sidebar Tabs */}
      <div className="flex bg-slate-950 p-1 border-b border-slate-800 overflow-x-auto scrollbar-none">
        {[
          { id: 'theme', label: 'Theme', icon: Paintbrush },
          { id: 'identity', label: 'Identity', icon: User },
          { id: 'timeline', label: 'Timeline', icon: Calendar },
          { id: 'skills', label: 'Skills', icon: Award },
          { id: 'inbox', label: `Inbox (${inboxMessages.length})`, icon: Inbox },
          { id: 'json', label: 'JSON', icon: Code }
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-all shrink-0 ${
                active 
                  ? 'bg-indigo-600 text-white' 
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Panel Body Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-5">
        
        {/* TAB 1: THEME & AVATAR CONFIGURATION */}
        {activeTab === 'theme' && (
          <div className="space-y-6">
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider">Aesthetic Theme Presets</h4>
              <p className="text-xs text-slate-400">
                Choose a hand-crafted visual theme to instantly swap fonts, spacing, color palettes, and container structures.
              </p>
              <div className="grid grid-cols-2 gap-2">
                {THEMES.map((theme) => {
                  const active = theme.id === activeThemeId;
                  return (
                    <button
                      key={theme.id}
                      onClick={() => onChangeTheme(theme.id)}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        active 
                          ? 'border-indigo-500 bg-indigo-950/40 shadow-md ring-1 ring-indigo-500' 
                          : 'border-slate-800 bg-slate-950 hover:border-slate-700'
                      }`}
                    >
                      <div className="text-xs font-bold text-white mb-1.5">{theme.name}</div>
                      <div className="flex gap-1">
                        <span className="w-3 h-3 rounded-full bg-current block" style={{ color: theme.id === 'editorial' ? '#FAF8F5' : theme.id === 'cosmic' ? '#0F172A' : theme.id === 'nordic' ? '#F8FAFC' : '#000000' }} />
                        <span className="w-3 h-3 rounded-full bg-current block" style={{ color: theme.id === 'editorial' ? '#1C1917' : theme.id === 'cosmic' ? '#F8FAFC' : theme.id === 'nordic' ? '#0F172A' : '#00FF66' }} />
                        <span className="w-3 h-3 rounded-full bg-current block" style={{ color: theme.id === 'editorial' ? '#854D0E' : theme.id === 'cosmic' ? '#06B6D4' : theme.id === 'nordic' ? '#2563EB' : '#10B981' }} />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-slate-800 pt-5 space-y-3">
              <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider">Profile Portrait</h4>
              <p className="text-xs text-slate-400">
                Provide a portrait URL or fallback to predefined options. You can use your custom generated photo, paste any CDN link, or select standard placeholders.
              </p>
              
              <div className="space-y-3">
                <input 
                  type="text" 
                  value={data.avatarUrl}
                  onChange={(e) => handleUpdateField('avatarUrl', e.target.value)}
                  placeholder="Paste custom portrait image URL here..."
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 focus:outline-none focus:border-indigo-500 text-xs text-slate-300 font-mono"
                />

                <div className="flex gap-2 items-center">
                  <button 
                    onClick={() => handleUpdateField('avatarUrl', '/src/assets/images/default_portrait_1784157278968.jpg')}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 transition-colors"
                  >
                    Use Generated Studio Headshot
                  </button>
                  <button 
                    onClick={() => handleUpdateField('avatarUrl', 'https://picsum.photos/seed/cyber/400/400')}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 transition-colors"
                  >
                    Abstract Picsum Art
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: IDENTITY & STORY */}
        {activeTab === 'identity' && (
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider">Identity Information</h4>
            
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 font-mono">Full Name</label>
                <input 
                  type="text" 
                  value={data.name}
                  onChange={(e) => handleUpdateField('name', e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 focus:outline-none focus:border-indigo-500 text-xs text-slate-200"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 font-mono">Pronouns</label>
                <input 
                  type="text" 
                  value={data.pronouns}
                  onChange={(e) => handleUpdateField('pronouns', e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 focus:outline-none focus:border-indigo-500 text-xs text-slate-200"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] text-slate-400 font-mono">Professional Designation / Role</label>
              <input 
                type="text" 
                value={data.role}
                onChange={(e) => handleUpdateField('role', e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 focus:outline-none focus:border-indigo-500 text-xs text-slate-200"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 font-mono">Company / Institution</label>
                <input 
                  type="text" 
                  value={data.company}
                  onChange={(e) => handleUpdateField('company', e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 focus:outline-none focus:border-indigo-500 text-xs text-slate-200"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 font-mono">Location</label>
                <input 
                  type="text" 
                  value={data.location}
                  onChange={(e) => handleUpdateField('location', e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 focus:outline-none focus:border-indigo-500 text-xs text-slate-200"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] text-slate-400 font-mono">Mission Statement / Tagline</label>
              <textarea 
                value={data.tagline}
                onChange={(e) => handleUpdateField('tagline', e.target.value)}
                rows={2}
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 focus:outline-none focus:border-indigo-500 text-xs text-slate-200 resize-none"
              />
            </div>

            <div className="border-t border-slate-800 pt-4 space-y-4">
              <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider">The Biography Narrative</h4>
              
              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 font-mono">Short Synopsis (Intro)</label>
                <textarea 
                  value={data.shortBio}
                  onChange={(e) => handleUpdateField('shortBio', e.target.value)}
                  rows={2}
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 focus:outline-none focus:border-indigo-500 text-xs text-slate-200 resize-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 font-mono">Detailed/Extended Bio</label>
                <textarea 
                  value={data.extendedBio}
                  onChange={(e) => handleUpdateField('extendedBio', e.target.value)}
                  rows={5}
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 focus:outline-none focus:border-indigo-500 text-xs text-slate-200"
                />
              </div>
            </div>

            <div className="border-t border-slate-800 pt-4 space-y-3">
              <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider">Signature Quote</h4>
              
              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 font-mono">Quote Text</label>
                <textarea 
                  value={data.quoteText}
                  onChange={(e) => handleUpdateField('quoteText', e.target.value)}
                  rows={2}
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 focus:outline-none focus:border-indigo-500 text-xs text-slate-200 resize-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 font-mono">Quote Attribution</label>
                <input 
                  type="text" 
                  value={data.quoteAuthor}
                  onChange={(e) => handleUpdateField('quoteAuthor', e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 focus:outline-none focus:border-indigo-500 text-xs text-slate-200"
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: TIMELINE MILESTONES */}
        {activeTab === 'timeline' && (
          <div className="space-y-5">
            <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider">Chronicle Milestones</h4>
            
            {/* Add milestone form */}
            <form onSubmit={handleAddTimeline} className="p-3.5 bg-slate-950 border border-slate-800 rounded-xl space-y-3">
              <div className="text-xs font-bold text-white flex items-center gap-1.5">
                <Plus className="w-4 h-4 text-emerald-500" /> Add New Milestone
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 font-mono">Year / Period</label>
                  <input 
                    type="text" 
                    placeholder="e.g. 2024 - Present"
                    value={newTimeline.year}
                    onChange={(e) => setNewTimeline({ ...newTimeline, year: e.target.value })}
                    className="w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 font-mono">Category</label>
                  <select 
                    value={newTimeline.category}
                    onChange={(e) => setNewTimeline({ ...newTimeline, category: e.target.value as any })}
                    className="w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-white"
                  >
                    <option value="career">Career / Work</option>
                    <option value="education">Education</option>
                    <option value="milestone">Honor / Assembly</option>
                    <option value="creative">Creative / Music</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 font-mono">Title</label>
                <input 
                  type="text" 
                  placeholder="e.g. Senior Research Fellow"
                  value={newTimeline.title}
                  onChange={(e) => setNewTimeline({ ...newTimeline, title: e.target.value })}
                  className="w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 font-mono">Subtitle / Institution (Optional)</label>
                <input 
                  type="text" 
                  placeholder="e.g. Cambridge Tech Lab"
                  value={newTimeline.subtitle}
                  onChange={(e) => setNewTimeline({ ...newTimeline, subtitle: e.target.value })}
                  className="w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 font-mono">Description</label>
                <textarea 
                  placeholder="Brief narrative of the milestone..."
                  value={newTimeline.description}
                  onChange={(e) => setNewTimeline({ ...newTimeline, description: e.target.value })}
                  rows={2}
                  className="w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-white resize-none"
                />
              </div>

              <button 
                type="submit"
                disabled={!newTimeline.year || !newTimeline.title}
                className="w-full py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 disabled:hover:bg-emerald-600 text-xs font-semibold text-white transition-colors"
              >
                Insert Event Node
              </button>
            </form>

            {/* List of current milestones */}
            <div className="space-y-2 pt-2 border-t border-slate-800">
              <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Active Milestones List</h5>
              <div className="space-y-2">
                {data.timeline.map((item) => (
                  <div key={item.id} className="flex justify-between items-start gap-4 p-3 bg-slate-950 border border-slate-800 rounded-xl">
                    <div className="space-y-1">
                      <div className="flex gap-2 items-center">
                        <span className="text-[10px] font-mono text-indigo-400 px-1.5 py-0.5 rounded bg-slate-900 uppercase">
                          {item.year}
                        </span>
                        <span className="text-[9px] uppercase tracking-wider font-mono opacity-60">
                          {item.category}
                        </span>
                      </div>
                      <h4 className="text-xs font-bold text-white">{item.title}</h4>
                      {item.subtitle && <p className="text-[10px] opacity-75">{item.subtitle}</p>}
                    </div>
                    <button
                      onClick={() => handleDeleteTimeline(item.id)}
                      className="p-1.5 hover:bg-rose-950 hover:text-rose-400 rounded-lg text-slate-500 transition-colors"
                      title="Delete event node"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: SKILLS */}
        {activeTab === 'skills' && (
          <div className="space-y-5">
            <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider">Domain Expertise</h4>

            {/* Add skill form */}
            <form onSubmit={handleAddSkill} className="p-3.5 bg-slate-950 border border-slate-800 rounded-xl space-y-3">
              <div className="text-xs font-bold text-white flex items-center gap-1.5">
                <Plus className="w-4 h-4 text-emerald-500" /> Add New Domain Skill
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 font-mono">Skill Name</label>
                <input 
                  type="text" 
                  placeholder="e.g. Distributed Telemetry Systems"
                  value={newSkill.name}
                  onChange={(e) => setNewSkill({ ...newSkill, name: e.target.value })}
                  className="w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 font-mono">Sub-category</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Engineering"
                    value={newSkill.category}
                    onChange={(e) => setNewSkill({ ...newSkill, category: e.target.value })}
                    className="w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-white"
                  />
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between items-baseline">
                    <label className="text-[10px] text-slate-400 font-mono">Proficiency</label>
                    <span className="text-[10px] text-indigo-400 font-mono font-bold">{newSkill.proficiency}%</span>
                  </div>
                  <input 
                    type="range" 
                    min={1} 
                    max={100}
                    value={newSkill.proficiency}
                    onChange={(e) => setNewSkill({ ...newSkill, proficiency: parseInt(e.target.value) })}
                    className="w-full accent-indigo-500"
                  />
                </div>
              </div>

              <button 
                type="submit"
                disabled={!newSkill.name}
                className="w-full py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 disabled:hover:bg-emerald-600 text-xs font-semibold text-white transition-colors"
              >
                Insert Expertise Gauge
              </button>
            </form>

            {/* List of current skills */}
            <div className="space-y-2 pt-2 border-t border-slate-800">
              <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Active Competencies</h5>
              <div className="space-y-2">
                {data.skills.map((skill) => (
                  <div key={skill.id} className="flex justify-between items-center p-3 bg-slate-950 border border-slate-800 rounded-xl">
                    <div className="flex-1 min-w-0 pr-4">
                      <div className="flex justify-between text-xs text-white font-medium mb-1">
                        <span className="truncate">{skill.name}</span>
                        <span className="font-mono text-[10px] text-slate-400">{skill.proficiency}%</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="h-1 flex-1 bg-slate-800 rounded-full overflow-hidden">
                          <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${skill.proficiency}%` }} />
                        </div>
                        <span className="text-[8px] font-mono uppercase text-slate-500 shrink-0">{skill.category}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDeleteSkill(skill.id)}
                      className="p-1.5 hover:bg-rose-950 hover:text-rose-400 rounded-lg text-slate-500 transition-colors"
                      title="Remove skill"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: SIMULATED INBOX */}
        {activeTab === 'inbox' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider">Simulated Inbox</h4>
              {inboxMessages.length > 0 && (
                <button
                  onClick={onClearInbox}
                  className="text-[10px] text-rose-400 font-mono hover:underline flex items-center gap-1"
                >
                  Clear Inbox
                </button>
              )}
            </div>

            <p className="text-xs text-slate-400">
              Messages typed into the contact form on the left are captured in real-time in this inbox buffer.
            </p>

            <div className="space-y-3">
              {inboxMessages.map((msg) => (
                <div key={msg.id} className="p-3.5 bg-slate-950 border border-slate-800 rounded-xl space-y-2 relative group">
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <h4 className="text-xs font-bold text-white">{msg.sender}</h4>
                      <p className="text-[10px] font-mono text-indigo-400">{msg.email}</p>
                    </div>
                    <span className="text-[9px] font-mono opacity-40">{msg.timestamp}</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed bg-slate-900 p-2.5 rounded-lg border border-slate-800 whitespace-pre-wrap">
                    {msg.message}
                  </p>
                </div>
              ))}

              {inboxMessages.length === 0 && (
                <div className="py-12 flex flex-col items-center justify-center text-center text-slate-500 space-y-3 border border-dashed border-slate-800 rounded-xl">
                  <Inbox className="w-10 h-10 opacity-30" />
                  <div>
                    <h5 className="text-xs font-semibold text-slate-400">Inbox Buffer Empty</h5>
                    <p className="text-[10px] max-w-xs mt-1">
                      Type and submit a mock inquiry on the contact form in the biography page to test the stream.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 6: BACKUP & EXPORT JSON */}
        {activeTab === 'json' && (
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider">Sovereign Schema Output</h4>
            <p className="text-xs text-slate-400">
              Copy your entire biography profile dataset as a standard JSON schema. You can save this to store your biography permanently!
            </p>

            <div className="relative">
              <pre className="p-4 bg-slate-950 border border-slate-800 rounded-xl text-[10px] font-mono text-indigo-400 overflow-x-auto max-h-96">
                {JSON.stringify(data, null, 2)}
              </pre>

              <button
                onClick={handleCopyJSON}
                className="absolute top-2 right-2 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium flex items-center gap-1.5 shadow-md active:scale-95 transition-all"
              >
                {copySuccess ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copySuccess ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
