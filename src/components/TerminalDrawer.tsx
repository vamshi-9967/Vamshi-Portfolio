import React, { useState, useEffect, useRef } from 'react';
import { 
  Terminal as TerminalIcon, 
  X, 
  CornerDownLeft, 
  Sparkles, 
  Maximize2, 
  Minimize2,
  Trash2,
  ExternalLink
} from 'lucide-react';
import { personalInfo, projectsData, experienceData, educationData, skillCategories } from '../data/portfolio';

interface OutputLine {
  id: string;
  type: 'command' | 'output' | 'error' | 'system';
  text: string | React.ReactNode;
}

interface TerminalDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenRecruiterMode: () => void;
}

export const TerminalDrawer: React.FC<TerminalDrawerProps> = ({ isOpen, onClose, onOpenRecruiterMode }) => {
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [isExpanded, setIsExpanded] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const initialWelcome = (
    <div className="space-y-1">
      <p className="text-emerald-400 font-bold">
        Vamshi Devtools Interactive Shell v2.4.0 [x86_64-portfolio]
      </p>
      <p className="text-slate-400 text-xs">
        Type <span className="text-[#06B6D4] font-bold">help</span> to view available commands or press <span className="text-[#3B82F6] font-bold">Esc</span> to close drawer.
      </p>
    </div>
  );

  const [outputs, setOutputs] = useState<OutputLine[]>([
    { id: '1', type: 'system', text: initialWelcome }
  ]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    }
  }, [isOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [outputs]);

  // Global hotkey '~' (tilde / backquote) to toggle terminal drawer
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      const activeEl = document.activeElement;
      const isInput = activeEl?.tagName === 'INPUT' || activeEl?.tagName === 'TEXTAREA' || (activeEl as HTMLElement)?.isContentEditable;
      
      if (e.key === '`' || e.key === '~') {
        if (!isInput) {
          e.preventDefault();
          if (isOpen) onClose();
        }
      } else if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [isOpen, onClose]);

  const handleCommand = (rawCmd: string) => {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;

    // Save to history
    setHistory(prev => [...prev, trimmed]);
    setHistoryIndex(-1);

    const cmdLine: OutputLine = {
      id: Math.random().toString(),
      type: 'command',
      text: `$ ${trimmed}`
    };

    const parts = trimmed.split(' ');
    const command = parts[0].toLowerCase();
    const args = parts.slice(1);

    let resContent: React.ReactNode = null;
    let resType: 'output' | 'error' | 'system' = 'output';

    switch (command) {
      case 'help':
        resContent = (
          <div className="space-y-1 text-xs">
            <p className="text-slate-300 font-bold mb-1">Supported Shell Commands:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 font-mono">
              <div><span className="text-[#06B6D4] font-bold">about</span> - Brief professional overview</div>
              <div><span className="text-[#06B6D4] font-bold">skills</span> - Verified technical competencies</div>
              <div><span className="text-[#06B6D4] font-bold">projects</span> - Production projects list</div>
              <div><span className="text-[#06B6D4] font-bold">projects --filter=category</span> - Filter projects</div>
              <div><span className="text-[#06B6D4] font-bold">experience</span> - Internships & industrial training</div>
              <div><span className="text-[#06B6D4] font-bold">education</span> - Academic background & scores</div>
              <div><span className="text-[#06B6D4] font-bold">contact</span> - Verified communication links</div>
              <div><span className="text-[#06B6D4] font-bold">resume</span> - Download official single-page CV</div>
              <div><span className="text-[#06B6D4] font-bold">recruiter</span> - Launch 60-Sec Executive Mode</div>
              <div><span className="text-[#06B6D4] font-bold">clear</span> - Clear terminal session output</div>
              <div><span className="text-[#06B6D4] font-bold">sudo hire</span> - Direct hiring response</div>
            </div>
          </div>
        );
        break;

      case 'about':
        resContent = (
          <div className="space-y-1 text-xs text-slate-300">
            <p className="font-bold text-[#F8FAFC]">{personalInfo.fullName} • {personalInfo.title}</p>
            <p>{personalInfo.shortBio}</p>
            <p className="text-slate-400">Location: {personalInfo.location} | B.Tech CGPA: 8.94</p>
          </div>
        );
        break;

      case 'skills':
        resContent = (
          <div className="space-y-2 text-xs">
            {skillCategories.map((cat, idx) => (
              <div key={idx}>
                <span className="text-blue-400 font-bold font-mono">{cat.title}: </span>
                <span className="text-slate-300 font-mono">
                  {cat.skills.map(s => s.name).join(', ')}
                </span>
              </div>
            ))}
          </div>
        );
        break;

      case 'projects':
        const filterArg = args.find(a => a.startsWith('--filter='));
        let filtered = projectsData;
        if (filterArg) {
          const cat = filterArg.replace('--filter=', '').toLowerCase();
          filtered = projectsData.filter(p => p.category.toLowerCase().includes(cat));
        }

        resContent = (
          <div className="space-y-2 text-xs">
            {filtered.length === 0 ? (
              <p className="text-amber-400">No projects found matching filter criteria.</p>
            ) : (
              filtered.map((p, i) => (
                <div key={i} className="p-2 rounded bg-black/30 border border-white/5 space-y-0.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#F8FAFC]">{p.title}</span>
                    <span className="text-[10px] text-[#06B6D4] font-mono">[{p.category}]</span>
                  </div>
                  <p className="text-slate-400">{p.description}</p>
                  <p className="text-[10px] text-slate-500 font-mono">Tech: {p.tags.join(', ')}</p>
                  <div className="flex gap-3 text-[11px] pt-1">
                    {p.github && (
                      <a href={p.github} target="_blank" rel="noreferrer" className="text-blue-400 hover:underline">
                        GitHub →
                      </a>
                    )}
                    {p.video && (
                      <a href={p.video} target="_blank" rel="noreferrer" className="text-red-400 hover:underline">
                        Video Demo →
                      </a>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        );
        break;

      case 'experience':
        resContent = (
          <div className="space-y-2 text-xs">
            {experienceData.map((e, idx) => (
              <div key={idx} className="p-2 rounded bg-black/30 border border-white/5 space-y-0.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#F8FAFC]">{e.role} @ {e.company}</span>
                  <span className="text-[10px] text-slate-400 font-mono">{e.period}</span>
                </div>
                <p className="text-slate-400 text-[11px]">{e.description[0]}</p>
                {e.certificateUrl && (
                  <a href={e.certificateUrl} target="_blank" rel="noreferrer" className="text-emerald-400 text-[10px] font-mono hover:underline inline-block pt-1">
                    ✓ Verified Certificate on Drive →
                  </a>
                )}
              </div>
            ))}
          </div>
        );
        break;

      case 'education':
        resContent = (
          <div className="space-y-1.5 text-xs">
            {educationData.map((ed, idx) => (
              <div key={idx}>
                <span className="font-bold text-blue-400 font-mono">[{ed.grade}]</span>{' '}
                <span className="text-[#F8FAFC] font-semibold">{ed.degree}</span> -{' '}
                <span className="text-slate-400">{ed.institution} ({ed.period})</span>
              </div>
            ))}
          </div>
        );
        break;

      case 'contact':
        resContent = (
          <div className="space-y-1 text-xs font-mono">
            <div>Email: <a href={`mailto:${personalInfo.email}`} className="text-[#06B6D4] hover:underline">{personalInfo.email}</a></div>
            <div>GitHub: <a href={personalInfo.github} target="_blank" rel="noreferrer" className="text-[#06B6D4] hover:underline">{personalInfo.github}</a></div>
            <div>LinkedIn: <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="text-[#06B6D4] hover:underline">{personalInfo.linkedin}</a></div>
            <div>Phone: <span className="text-slate-300">{personalInfo.phone}</span></div>
          </div>
        );
        break;

      case 'resume':
        const a = document.createElement('a');
        a.href = personalInfo.resumePath;
        a.download = 'Vamshi_Chandra_Resume.pdf';
        a.target = '_blank';
        a.click();
        resContent = (
          <p className="text-emerald-400 text-xs">
            Initiated download for official resume: <span className="font-mono text-white">Vamshi_Chandra_Resume.pdf</span>
          </p>
        );
        break;

      case 'recruiter':
        onOpenRecruiterMode();
        resContent = (
          <p className="text-[#3B82F6] text-xs">
            Switching viewport to Recruiter 60-Second Mode...
          </p>
        );
        break;

      case 'clear':
        setOutputs([]);
        setInputVal('');
        return;

      case 'sudo':
        if (args[0] === 'hire') {
          resContent = (
            <div className="p-3 rounded-lg bg-emerald-950/60 border border-emerald-500/40 text-xs space-y-1">
              <p className="text-emerald-400 font-bold">
                [AUTHORIZATION GRANTED] Thank you for your interest!
              </p>
              <p className="text-slate-200">
                I am actively interviewing for Full-Stack Developer, Software Engineer, and AI/ML associate roles.
              </p>
              <p className="text-[#06B6D4] font-mono">
                Direct Contact: {personalInfo.email} • {personalInfo.phone}
              </p>
            </div>
          );
        } else {
          resContent = <p className="text-amber-400 text-xs">Usage: sudo hire</p>;
        }
        break;

      default:
        resType = 'error';
        resContent = (
          <p className="text-rose-400 text-xs font-mono">
            zsh: command not found: {command}. Type <span className="text-[#06B6D4] font-bold">help</span> to view valid commands.
          </p>
        );
        break;
    }

    setOutputs(prev => [
      ...prev,
      cmdLine,
      { id: Math.random().toString(), type: resType, text: resContent }
    ]);
    setInputVal('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleCommand(inputVal);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length > 0) {
        const nextIdx = historyIndex + 1 < history.length ? historyIndex + 1 : historyIndex;
        setHistoryIndex(nextIdx);
        setInputVal(history[history.length - 1 - nextIdx] || '');
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInputVal(history[history.length - 1 - nextIdx] || '');
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInputVal('');
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div 
      className={`fixed bottom-0 right-0 z-50 transition-all duration-300 ${
        isExpanded 
          ? 'w-full h-full sm:h-[80vh] sm:w-[850px] sm:bottom-4 sm:right-4' 
          : 'w-full h-96 sm:w-[620px] sm:bottom-4 sm:right-4'
      }`}
    >
      <div className="w-full h-full rounded-none sm:rounded-2xl dark:bg-[#0B0F17]/95 bg-slate-900/95 backdrop-blur-xl dark:border-[rgba(255,255,255,0.12)] border-slate-700 border shadow-2xl flex flex-col overflow-hidden text-slate-100 font-mono">
        
        {/* Terminal Header Bar */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-black/50 border-b border-white/10 select-none">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 mr-2">
              <button 
                onClick={onClose} 
                className="w-3 h-3 rounded-full bg-rose-500/80 hover:bg-rose-500 cursor-pointer"
                title="Close Terminal"
              />
              <button 
                onClick={() => setIsExpanded(prev => !prev)} 
                className="w-3 h-3 rounded-full bg-amber-500/80 hover:bg-amber-500 cursor-pointer"
                title="Toggle Maximize"
              />
              <button 
                onClick={() => setOutputs([])} 
                className="w-3 h-3 rounded-full bg-emerald-500/80 hover:bg-emerald-500 cursor-pointer"
                title="Clear Output"
              />
            </div>
            <TerminalIcon className="w-3.5 h-3.5 text-[#06B6D4]" />
            <span className="text-xs font-bold text-slate-300">
              vamshi@devtools: ~ (bash simulation)
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsExpanded(prev => !prev)}
              className="p-1 rounded text-slate-400 hover:text-white cursor-pointer"
              title={isExpanded ? 'Minimize' : 'Maximize'}
            >
              {isExpanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            </button>
            <button
              onClick={() => setOutputs([])}
              className="p-1 rounded text-slate-400 hover:text-white cursor-pointer"
              title="Clear Terminal (clear)"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={onClose}
              className="p-1 rounded text-slate-400 hover:text-white cursor-pointer"
              title="Close Drawer (Esc)"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Terminal Output Scroll Area */}
        <div 
          ref={scrollRef}
          className="flex-1 p-4 overflow-y-auto space-y-2 text-xs leading-relaxed"
          onClick={() => inputRef.current?.focus()}
        >
          {outputs.map((out) => (
            <div key={out.id} className="space-y-1">
              {out.type === 'command' ? (
                <div className="flex items-center gap-1.5 text-emerald-400 font-semibold font-mono">
                  <span>➜</span>
                  <span className="text-blue-400">~</span>
                  <span>{out.text}</span>
                </div>
              ) : (
                <div className="pl-4">
                  {out.text}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Command Input Prompt */}
        <div className="px-4 py-3 bg-black/40 border-t border-white/10 flex items-center gap-2">
          <span className="text-emerald-400 font-bold font-mono">➜</span>
          <span className="text-blue-400 font-mono font-bold">~</span>
          <span className="text-slate-400 font-mono">$</span>
          <input
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type 'help' for commands..."
            className="flex-1 bg-transparent text-xs text-slate-100 placeholder-slate-600 focus:outline-none font-mono"
            autoFocus
            aria-label="Terminal Command Input"
          />
          <button
            onClick={() => handleCommand(inputVal)}
            className="p-1 text-slate-500 hover:text-[#06B6D4] transition-colors cursor-pointer"
            title="Execute Command"
          >
            <CornerDownLeft className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </div>
  );
};
