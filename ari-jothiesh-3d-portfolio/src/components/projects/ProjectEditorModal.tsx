import React, { useEffect, useState } from 'react';
import { Download, RotateCcw, Save, X } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../../data/projects';

interface ProjectEditorModalProps {
  isOpen: boolean;
  projects: ProjectItem[];
  onSaveLocal: (updated: ProjectItem[]) => void;
  onReset: () => void;
  onClose: () => void;
}

export const ProjectEditorModal: React.FC<ProjectEditorModalProps> = ({
  isOpen,
  projects,
  onSaveLocal,
  onReset,
  onClose,
}) => {
  const [jsonText, setJsonText] = useState('');
  const [status, setStatus] = useState('');

  useEffect(() => {
    if (isOpen) {
      setJsonText(JSON.stringify(projects, null, 2));
      setStatus('');
    }
  }, [isOpen, projects]);

  if (!isOpen) return null;

  const parseAndValidate = (): ProjectItem[] => {
    const parsed = JSON.parse(jsonText) as unknown;
    if (!Array.isArray(parsed) || parsed.length === 0 || parsed.length > 50) {
      throw new Error('Provide a non-empty JSON array of up to 50 project entries.');
    }
    const valid = parsed.every(
      (p) =>
        p &&
        typeof p === 'object' &&
        typeof (p as ProjectItem).id === 'string' &&
        typeof (p as ProjectItem).title === 'string' &&
        typeof (p as ProjectItem).description === 'string' &&
        Array.isArray((p as ProjectItem).technologies) &&
        Array.isArray((p as ProjectItem).features)
    );
    if (!valid) {
      throw new Error(
        'Each project must include string id, title, description, and array technologies & features.'
      );
    }
    return parsed as ProjectItem[];
  };

  const handleSave = () => {
    try {
      const validated = parseAndValidate();
      onSaveLocal(validated);
      setStatus('Saved in this browser (localStorage only). Export JSON to update deployed source files.');
    } catch (err) {
      setStatus(err instanceof Error ? err.message : 'Invalid JSON payload.');
    }
  };

  const handleExport = () => {
    try {
      const validated = parseAndValidate();
      const blob = new Blob([JSON.stringify(validated, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'ari-portfolio-projects.json';
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      setStatus('Exported ari-portfolio-projects.json.');
    } catch (err) {
      setStatus(err instanceof Error ? err.message : 'Invalid JSON payload.');
    }
  };

  const handleReset = () => {
    onReset();
    setJsonText(JSON.stringify(PROJECTS, null, 2));
    setStatus('Restored original repository project data.');
  };

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Local Project Content Editor"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="glass-panel w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl p-6 space-y-4"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-3">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--accent-primary)]">
              Editable Content Workflow
            </span>
            <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
              Edit Project Content (JSON)
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close editor"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
          Browser-local edits are persisted only in <code className="font-mono">localStorage</code>{' '}
          for previewing updates. To make permanent changes to the deployed portfolio, export the JSON
          and update <code className="font-mono">src/data/projects.ts</code>.
        </p>

        <textarea
          value={jsonText}
          onChange={(e) => setJsonText(e.target.value)}
          rows={14}
          spellCheck={false}
          aria-label="Project JSON data"
          className="w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4 font-mono text-xs text-[var(--text-primary)]"
        />

        {status && (
          <p role="status" className="text-xs font-mono text-[var(--accent-primary)]">
            {status}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-2.5 pt-2">
          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold text-white"
            style={{
              background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
            }}
          >
            <Save className="h-3.5 w-3.5" />
            <span>Save Locally</span>
          </button>
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export JSON</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-transparent px-4 py-2 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Defaults</span>
          </button>
        </div>
      </div>
    </div>
  );
};
