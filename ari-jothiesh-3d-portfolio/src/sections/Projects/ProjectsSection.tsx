import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Edit3, Filter } from 'lucide-react';
import { DoorCategoryKey, PROJECT_DOORS, ProjectItem } from '../../data/projects';
import { ProjectDoors } from '../../components/projects/ProjectDoors';
import { ProjectCard3D } from '../../components/projects/ProjectCard3D';
import { ProjectIndexPreview } from '../../components/projects/ProjectIndexPreview';
import { useTheme } from '../../hooks/useTheme';

interface ProjectsSectionProps {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
  onOpenEditor: () => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  projects,
  onSelectProject,
  onOpenEditor,
}) => {
  const { reducedMotion } = useTheme();
  const [selectedCategory, setSelectedCategory] = useState<'All' | DoorCategoryKey>('All');

  const filtered = useMemo(
    () =>
      selectedCategory === 'All'
        ? projects
        : projects.filter((p) => p.categories.includes(selectedCategory)),
    [projects, selectedCategory]
  );

  return (
    <section id="projects" className="relative z-10 py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-12">
        {/* Heading */}
        <motion.div
          initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-primary)]">
              04 · Featured Recruiter Showcase
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[var(--text-primary)]">
              Featured Projects
            </h2>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-[var(--text-secondary)]">
              Open a dimensional discipline door or filter directly to inspect floating 3D project
              screens, verified GitHub repositories, and interactive case studies.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenEditor}
            className="inline-flex items-center gap-2 self-start lg:self-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2 text-xs font-semibold text-[var(--text-secondary)] transition hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]"
          >
            <Edit3 className="h-3.5 w-3.5 text-[var(--accent-metallic)]" />
            <span>Edit Local Project Content</span>
          </button>
        </motion.div>

        {/* Interactive 4 Project Doors */}
        <ProjectDoors
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        {/* Accessible Standard Filter Bar */}
        <div
          id="featured-project-grid"
          className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-4 scroll-mt-24"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)] mr-1">
              <Filter className="h-3.5 w-3.5" />
              <span>Filter:</span>
            </span>
            {(['All', ...PROJECT_DOORS.map((d) => d.key)] as const).map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'text-white shadow-sm'
                      : 'border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                  style={
                    active
                      ? { background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))' }
                      : undefined
                  }
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <span className="font-mono text-xs text-[var(--text-secondary)]">
            Showing <strong className="text-[var(--accent-primary)]">{filtered.length}</strong>{' '}
            {filtered.length === 1 ? 'project' : 'projects'}
          </span>
        </div>

        {/* 3D Floating Screen Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filtered.map((project) => (
            <ProjectCard3D
              key={project.id}
              project={project}
              onSelect={onSelectProject}
            />
          ))}
        </div>

        {/* Cursor-Following Project Image Preview List */}
        <ProjectIndexPreview projects={projects} onSelectProject={onSelectProject} />
      </div>
    </section>
  );
};
