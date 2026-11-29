import { useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import {
  ArrowRight,
  Github,
  ChevronRight,
  Brain,
  Eye,
  MessageSquare,
  TrendingUp,
  Activity,
  BarChart,
  Zap,
  LineChart,
  LucideIcon,
} from 'lucide-react';
import ProjectModal, { ProjectDetails } from './ProjectModal';
import { projectDetails } from '../data/projectDetails';

interface ProjectCard {
  /** Key in projectDetails. Leave empty when there is no case study yet. */
  detailsId?: string;
  title: string;
  description: string;
  tags: string[];
  thumbnail?: string;
  github?: string;
  /** Short status label, for example "In development". */
  status?: string;
}

interface Category {
  name: string;
  icon: LucideIcon;
  /** Wide image shown on the collapsed tile. */
  thumbnail: string;
  projects: ProjectCard[];
}

const categories: Category[] = [
  {
    name: 'Reinforcement Learning',
    icon: Brain,
    thumbnail: '/projects/catchbase/training_curves.png',
    projects: [
      {
        detailsId: 'catchbase',
        title: 'Catchbase',
        description:
          'Worked on reinforcement learning for Apple Ads bidding at Phiture, including the simulation used to train the models. A before-and-after comparison across seven campaigns for a subscription app showed 13% more subscription events and 17% lower cost per event.',
        tags: ['Reinforcement learning', 'Simulation', 'Python', 'GCP'],
        thumbnail: '/projects/catchbase/training_curves.png',
      },
    ],
  },
  {
    name: 'Data Analysis',
    icon: BarChart,
    thumbnail: '/projects/taqarib/damaged_vs_destroyed_derna.png',
    projects: [
      {
        detailsId: 'taqarib',
        title: 'Storm Daniel Damage Assessment',
        description:
          'Analyzed satellite, geospatial, and climate data to assess damage from Storm Daniel in eastern Libya. The analysis supported a USAID disaster preparedness project.',
        tags: ['Geospatial analysis', 'Satellite data', 'Python'],
        thumbnail: '/projects/taqarib/damaged_vs_destroyed_derna.png',
      },
    ],
  },
  {
    name: 'Causal Inference',
    icon: Activity,
    thumbnail: '/projects/causal-impact/results.png',
    projects: [
      {
        detailsId: 'incrementality-measurement-causal-impact',
        title: 'Incrementality Measurement with Causal Impact',
        description:
          'Built a Python workflow using Bayesian time-series models to estimate how branded Apple Ads affect installs. Also led a team workshop on experiment design and interpreting the results.',
        tags: ['Causal inference', 'Bayesian time series', 'Python'],
        thumbnail: '/projects/causal-impact/results.png',
      },
    ],
  },
  {
    name: 'Deep Learning',
    icon: Eye,
    thumbnail: '/projects/diversity-cinema/dashboard.png',
    projects: [
      {
        detailsId: 'hollywood-frame-by-frame',
        title: 'Hollywood Frame by Frame',
        description:
          'A team project exploring on-screen representation in more than 200 Hollywood films. Used face detection and deep learning to estimate gender and race labels from film frames and visualize the results in a dashboard.',
        tags: ['Computer vision', 'TensorFlow', 'MTCNN', 'DeepFace'],
        thumbnail: '/projects/diversity-cinema/dashboard.png',
        github: 'https://github.com/moe221/diversity_in_cinema',
      },
    ],
  },
  {
    name: 'NLP & Classification',
    icon: MessageSquare,
    thumbnail: '/projects/contractor-nlp/piechart.png',
    projects: [
      {
        detailsId: 'nlp-contractor-classification',
        title: 'NLP Contractor Classification',
        description:
          'Built a text-classification model using 550 invoices from my construction management work. It predicts contractor type from work descriptions, with logistic regression achieving 90% accuracy.',
        tags: ['NLP', 'Classification', 'Bag-of-Words'],
        thumbnail: '/projects/contractor-nlp/piechart.png',
        github: 'https://github.com/moe221/NLP_Contractor_Classification',
      },
      {
        detailsId: 'keyword-mining-apple-ads',
        title: 'Keyword Mining for Apple Ads',
        description:
          'Built an NLP pipeline that turns Google Trends queries into Apple Ads keywords and scores their relevancy with sentence embeddings and LLM-generated context. Search terms in the top fifth by relevancy score converted 1.8× better than those in the bottom fifth.',
        tags: ['Python', 'NLP', 'spaCy', 'Sentence Transformers', 'Embeddings', 'LLMs'],
        thumbnail: '/projects/keyword-mining/embedding_map.png',
      },
    ],
  },
  {
    name: 'Time Series',
    icon: LineChart,
    thumbnail: '/projects/retention-time/results-pilot.png',
    projects: [
      {
        detailsId: 'temperature-based-retention-time',
        title: 'Temperature-based Retention Time',
        description:
          'Developed a method to estimate how long wastewater remains in pressure pipes using temperature measurements. Validated it on pilot-plant and field data for my bachelor’s thesis at TU Berlin, graded 1.0.',
        tags: ['Time series', 'Signal processing', 'Python'],
        thumbnail: '/projects/retention-time/results-pilot.png',
        github: 'https://github.com/moe221/Temperature-based_RT_project',
      },
      {
        detailsId: 'building-power-demand-prediction',
        title: 'Building Power Demand Prediction',
        description:
          'Built a time-series model to forecast daily electricity demand in a seven-story office building. Adding weekend and holiday effects reduced forecast error (RMSPE) from 26% to 12%.',
        tags: ['SARIMA', 'Time series', 'Clustering'],
        thumbnail: '/projects/power-demand/sarima-results.png',
        github: 'https://github.com/moe221/SARIMA_Power_Demand_Prediction',
      },
    ],
  },
  {
    name: 'Regression',
    icon: TrendingUp,
    thumbnail: '/projects/apartment-predictor/UI-screenshot.png',
    projects: [
      {
        detailsId: 'berlin-apartment-predictor',
        title: 'Berlin Apartment Rental Price Predictor',
        description:
          'Built a model to estimate Berlin apartment rents, with an R² of 0.87. Developed a Streamlit app that lets users enter property details and get a rent estimate.',
        tags: ['Random Forest', 'Feature engineering', 'Streamlit'],
        thumbnail: '/projects/apartment-predictor/UI-screenshot.png',
        github: 'https://github.com/moe221/Apartment_price_ML',
      },
    ],
  },
  {
    name: 'Software Engineering',
    icon: Zap,
    thumbnail: '/projects/chess/screenshot.png',
    projects: [
      {
        detailsId: '2-player-chess-game',
        title: '2-Player Chess Game',
        description: 'Built a two-player chess game in Python to practice object-oriented programming. Implemented piece movement, turn management, captures, and win detection.',
        tags: ['Python', 'OOP', 'Tkinter'],
        thumbnail: '/projects/chess/screenshot.png',
        github: 'https://github.com/moe221/Chess_game',
      },
    ],
  },
];

// Spread categories across 3 columns for the masonry layout, keeping reading order by row.
const COLUMN_COUNT = 3;
const columns: Category[][] = Array.from({ length: COLUMN_COUNT }, (_, columnIndex) =>
  categories.filter((_, index) => index % COLUMN_COUNT === columnIndex),
);

const panelId = (categoryName: string) =>
  `projects-panel-${categoryName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

interface ProjectEntryProps {
  project: ProjectCard;
  onOpen: (details: ProjectDetails) => void;
}

const ProjectEntry = ({ project, onOpen }: ProjectEntryProps) => {
  const details = project.detailsId ? projectDetails[project.detailsId] : undefined;

  return (
    <article className="flex gap-4">
      {project.thumbnail && (
        <div className="w-20 h-20 flex-shrink-0 rounded-lg bg-neutral-100 border border-neutral-200 overflow-hidden">
          <img src={project.thumbnail} alt="" loading="lazy" className="w-full h-full object-cover object-top" />
        </div>
      )}

      <div className="flex flex-col flex-1 min-w-0">
        <div className="flex items-start gap-2 mb-1">
          <h4 className="font-semibold text-neutral-900 flex-1">{project.title}</h4>
          {project.status && (
            <span className="px-2 py-0.5 text-xs font-medium bg-amber-100 text-amber-700 rounded flex-shrink-0">
              {project.status}
            </span>
          )}
        </div>

        <p className="text-sm text-neutral-600 leading-relaxed mb-3">{project.description}</p>

        <div className="flex flex-wrap gap-1.5 mb-3">
          {project.tags.map((tag) => (
            <span key={tag} className="px-2 py-0.5 bg-neutral-100 text-neutral-600 text-xs rounded">
              {tag}
            </span>
          ))}
        </div>

        {(details || project.github) && (
          <div className="flex flex-wrap items-center gap-4">
            {details && (
              <button
                type="button"
                onClick={() => onOpen(details)}
                aria-label={`Read case study: ${project.title}`}
                className="group inline-flex items-center gap-1.5 px-3 py-1.5 bg-accent-700 text-white text-sm font-medium rounded-lg hover:bg-accent-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-700 focus-visible:ring-offset-2 transition-colors"
              >
                Read case study
                <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
              </button>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Code for ${project.title} on GitHub`}
                className="inline-flex items-center gap-1.5 text-sm text-neutral-600 hover:text-accent-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-700 rounded transition-colors"
              >
                <Github size={16} />
                Code
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
};

interface CategoryTileProps {
  category: Category;
  isActive: boolean;
  onHoverChange: (isHovered: boolean) => void;
  onToggle: () => void;
  onOpen: (details: ProjectDetails) => void;
}

const CategoryTile = ({ category, isActive, onHoverChange, onToggle, onOpen }: CategoryTileProps) => {
  const Icon = category.icon;
  const count = category.projects.length;
  const id = panelId(category.name);

  // Only a mouse expands on hover. Touch and pen taps go through the click toggle, so a tap
  // does not open the tile on pointer enter and then close it again on click.
  const handlePointerEnter = (event: ReactPointerEvent) => {
    if (event.pointerType === 'mouse') onHoverChange(true);
  };
  const handlePointerLeave = (event: ReactPointerEvent) => {
    if (event.pointerType === 'mouse') onHoverChange(false);
  };

  return (
    <div
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      className={`bg-white rounded-xl border-2 transition-all duration-300 ${
        isActive ? 'border-accent-700 shadow-lg' : 'border-neutral-200 hover:border-neutral-300 hover:shadow-md'
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isActive}
        aria-controls={id}
        className="w-full p-6 text-left rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-700 focus-visible:ring-offset-2"
      >
        <span className="flex items-center justify-between mb-4">
          <span
            className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
              isActive ? 'bg-accent-700' : 'bg-neutral-100'
            }`}
          >
            <Icon size={24} className={`transition-colors ${isActive ? 'text-white' : 'text-neutral-900'}`} />
          </span>
          <ChevronRight
            size={20}
            className={`transition-all ${isActive ? 'rotate-90 text-accent-700' : 'text-neutral-400'}`}
          />
        </span>

        <span className="block text-xl font-semibold text-neutral-900 mb-1">{category.name}</span>
        <span className="block text-sm text-neutral-600 mb-4">
          {count} {count === 1 ? 'project' : 'projects'}
        </span>

        <span className="block h-36 rounded-lg bg-neutral-100 border border-neutral-200 overflow-hidden">
          <img src={category.thumbnail} alt="" loading="lazy" className="w-full h-full object-cover object-top" />
        </span>
      </button>

      {/* Grid rows animate from 0fr to 1fr, so the panel grows to its content height without a
          fixed max-height. `invisible` keeps collapsed links and buttons out of the tab order. */}
      <div
        id={id}
        className={`grid transition-[grid-template-rows,opacity,visibility] duration-300 ${
          isActive ? 'grid-rows-[1fr] opacity-100 visible' : 'grid-rows-[0fr] opacity-0 invisible'
        }`}
      >
        <div className="overflow-hidden">
          <div className="mx-6 mb-6 pt-4 border-t border-neutral-200 space-y-6">
            {category.projects.map((project) => (
              <ProjectEntry key={project.title} project={project} onOpen={onOpen} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectDetails | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpen = (details: ProjectDetails) => {
    setSelectedProject(details);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    // Delay clearing project to allow exit animation
    setTimeout(() => setSelectedProject(null), 200);
  };

  const handleHoverChange = (categoryName: string, isHovered: boolean) => {
    // The open modal covers the page, so the pointer "leaves" the tile. Keep the tile open so
    // focus can return to its case study button when the modal closes.
    if (isModalOpen) return;
    if (isHovered) {
      setActiveCategory(categoryName);
    } else {
      setActiveCategory((current) => (current === categoryName ? null : current));
    }
  };

  const handleToggle = (categoryName: string) => {
    setActiveCategory((current) => (current === categoryName ? null : categoryName));
  };

  return (
    <>
      <section id="projects" className="relative section-spacing section-divider">
        <div style={{ paddingLeft: 'var(--layout-padding)', paddingRight: 'var(--layout-padding)' }}>
          <div className="relative text-center mb-12">
            <div className="decorative-pattern pattern-header"></div>
            <h2 className="relative z-10 text-4xl md:text-5xl font-bold text-neutral-900 mb-4">
              Projects
            </h2>
            <p className="relative z-10 text-lg text-neutral-600 max-w-2xl mx-auto">
              Machine learning systems, experiment design, and applied analysis.
            </p>
          </div>

          <div className="projects-masonry-grid">
            {columns.map((columnCategories, columnIndex) => (
              <div key={columnIndex} className="projects-column">
                {columnCategories.map((category) => (
                  <CategoryTile
                    key={category.name}
                    category={category}
                    isActive={activeCategory === category.name}
                    onHoverChange={(isHovered) => handleHoverChange(category.name, isHovered)}
                    onToggle={() => handleToggle(category.name)}
                    onOpen={handleOpen}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Detail Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </>
  );
};

export default Projects;
