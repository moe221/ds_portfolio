import { useEffect, useId, useRef } from 'react';
import type { KeyboardEvent as ReactKeyboardEvent } from 'react';
import { X, ExternalLink, Github, Calendar, Users, Zap } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

// ============================================
// Type Definitions
// ============================================

export interface ProjectMedia {
  type: 'image' | 'gif' | 'video' | 'youtube';
  src: string;
  alt: string;
  caption?: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
  icon?: LucideIcon;
}

export interface ProjectSection {
  title: string;
  content: string | React.ReactNode;
  media?: ProjectMedia[];
}

export interface ProjectDetails {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  period?: string;
  client?: string;
  tags: string[];
  summary: string;
  metrics?: ProjectMetric[];
  sections: ProjectSection[];
  links?: {
    live?: string;
    github?: string;
    paper?: string;
  };
  techStack?: {
    category: string;
    items: string[];
  }[];
}

interface ProjectModalProps {
  project: ProjectDetails | null;
  isOpen: boolean;
  onClose: () => void;
}

// ============================================
// Modal Component
// ============================================

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), iframe, video[controls], [tabindex]:not([tabindex="-1"])';

const ProjectModal = ({ project, isOpen, onClose }: ProjectModalProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const isVisible = isOpen && project !== null;

  // showModal() makes the rest of the page inert and moves focus into the dialog. The cleanup
  // restores the page scroll and returns focus to the element that opened the dialog. The effect
  // depends only on visibility, so rerenders do not capture or restore focus again.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!isVisible || !dialog) return;

    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    if (!dialog.open) dialog.showModal();

    return () => {
      document.body.style.overflow = previousOverflow;
      if (dialog.open) dialog.close();
      opener?.focus();
    };
  }, [isVisible]);

  // Escape closes the native dialog and fires "close". The open check ignores the late "close"
  // event from the StrictMode effect rerun, which arrives after the dialog has opened again.
  const handleNativeClose = () => {
    if (!dialogRef.current?.open) onClose();
  };

  // Keep Tab and Shift+Tab inside the dialog. Without this, focus can move to the browser UI.
  const handleKeyDown = (event: ReactKeyboardEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (event.key !== 'Tab' || !dialog) return;

    const focusable = Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR));
    if (focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = document.activeElement;
    if (event.shiftKey && (active === first || active === dialog)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  };

  if (!isVisible) return null;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-modal="true"
      onClose={handleNativeClose}
      onKeyDown={handleKeyDown}
      className="fixed inset-0 m-0 h-full w-full max-h-none max-w-none overflow-hidden border-0 bg-transparent p-0 text-inherit backdrop:bg-transparent open:flex items-start justify-center"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      {/* Modal Container. A flex column capped at the dialog height: the header keeps its natural
          height and the content takes the rest and scrolls. The close button sits outside the
          scrolling area, so it stays reachable on every screen size. On short screens (landscape
          phones, max-height 500px) the whole panel scrolls, so the header does not take most of
          the height. */}
      <div className="relative flex w-full max-w-5xl max-h-[calc(100%-3rem)] my-6 mx-4 flex-col overflow-hidden rounded-2xl bg-white shadow-2xl animate-slide-up [@media(max-height:500px)]:my-3 [@media(max-height:500px)]:max-h-[calc(100%-1.5rem)]">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-6 right-8 md:right-12 z-20 p-2 rounded-lg bg-white hover:bg-neutral-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-700 transition-colors [@media(max-height:500px)]:top-3"
          aria-label="Close modal"
        >
          <X size={24} className="text-neutral-500" />
        </button>

        <div className="flex min-h-0 flex-1 flex-col [@media(max-height:500px)]:overflow-y-auto">
          {/* Header */}
          <div className="shrink-0 bg-white border-b border-neutral-200">
            <div className="px-8 md:px-12 py-6">
              {/* Right padding leaves room for the close button. */}
              <div className="pr-14">
                <span className="inline-block px-3 py-1 text-xs font-medium text-accent-700 bg-accent-100 rounded-full mb-2">
                  {project.category}
                </span>
                <h2 id={titleId} className="text-2xl md:text-3xl font-bold text-neutral-900">
                  {project.title}
                </h2>
                <p className="text-neutral-600 mt-1">{project.subtitle}</p>
              </div>
            </div>

            {/* Quick Info Bar */}
            <div className="flex flex-wrap items-center gap-4 px-8 md:px-12 pb-4 text-sm text-neutral-600">
              {project.period && (
                <span className="flex items-center gap-1.5">
                  <Calendar size={14} />
                  {project.period}
                </span>
              )}
              {project.client && (
                <span className="flex items-center gap-1.5">
                  <Users size={14} />
                  {project.client}
                </span>
              )}
            </div>
          </div>

          {/* Scrollable Content */}
          <div className="min-h-0 flex-1 overflow-y-auto px-8 md:px-12 py-8 [@media(max-height:500px)]:flex-none [@media(max-height:500px)]:overflow-visible">
            {/* Summary */}
            <div className="mb-8">
              <p className="text-lg text-neutral-700 leading-relaxed">
                {project.summary}
              </p>
            </div>

            {/* Metrics */}
            {project.metrics && project.metrics.length > 0 && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                {project.metrics.map((metric, index) => {
                  const Icon = metric.icon || Zap;
                  return (
                    <div
                      key={index}
                      className="p-4 bg-neutral-50 rounded-xl border border-neutral-100"
                    >
                      <Icon size={20} className="text-accent-600 mb-2" />
                      <p className="text-2xl font-bold text-neutral-900">{metric.value}</p>
                      <p className="text-sm text-neutral-600">{metric.label}</p>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Tech Stack */}
            {project.techStack && project.techStack.length > 0 && (
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-neutral-900 mb-4">Tech Stack</h3>
                <div className="space-y-3">
                  {project.techStack.map((stack, index) => (
                    <div key={index} className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-medium text-neutral-500 min-w-[100px]">
                        {stack.category}:
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {stack.items.map((item, itemIndex) => (
                          <span
                            key={itemIndex}
                            className="px-3 py-1 bg-accent-100 text-accent-700 text-sm rounded-lg"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Content Sections */}
            {project.sections.map((section, index) => (
              <div key={index} className="mb-8">
                <h3 className="text-xl font-semibold text-neutral-900 mb-4">
                  {section.title}
                </h3>

                {typeof section.content === 'string' ? (
                  <div
                    className="prose prose-neutral max-w-none text-neutral-700"
                    dangerouslySetInnerHTML={{ __html: section.content }}
                  />
                ) : (
                  <div className="text-neutral-700">{section.content}</div>
                )}

                {/* Section Media */}
                {section.media && section.media.length > 0 && (
                  <div className="mt-4 space-y-4">
                    {section.media.map((media, mediaIndex) => (
                      <figure key={mediaIndex} className="rounded-xl overflow-hidden border border-neutral-200">
                        {media.type === 'youtube' ? (
                          <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                            <iframe
                              src={media.src}
                              title={media.alt}
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              allowFullScreen
                              className="absolute top-0 left-0 w-full h-full"
                            />
                          </div>
                        ) : media.type === 'video' ? (
                          <video
                            src={media.src}
                            controls
                            className="w-full"
                            poster={media.alt}
                          />
                        ) : (
                          <img
                            src={media.src}
                            alt={media.alt}
                            className="w-full"
                          />
                        )}
                        {media.caption && (
                          <figcaption className="px-4 py-2 bg-neutral-50 text-sm text-neutral-600 text-center">
                            {media.caption}
                          </figcaption>
                        )}
                      </figure>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Tags */}
            <div className="mb-8">
              <h3 className="text-sm font-medium text-neutral-500 mb-3">Technologies & Methods</h3>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-3 py-1.5 bg-accent-100 text-accent-700 text-sm font-medium rounded-lg"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Links */}
            {project.links && (
              <div className="flex flex-wrap gap-3 pt-6 border-t border-neutral-200">
                {project.links.live && (
                  <a
                    href={project.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent-700 text-white font-medium rounded-lg hover:bg-accent-800 transition-colors"
                  >
                    <ExternalLink size={18} />
                    View Live
                  </a>
                )}
                {project.links.github && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent-700 text-white font-medium rounded-lg hover:bg-accent-800 transition-colors"
                  >
                    <Github size={18} />
                    View Code
                  </a>
                )}
                {project.links.paper && (
                  <a
                    href={project.links.paper}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent-700 text-white font-medium rounded-lg hover:bg-accent-800 transition-colors"
                  >
                    <ExternalLink size={18} />
                    Read Paper
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </dialog>
  );
};

export default ProjectModal;
