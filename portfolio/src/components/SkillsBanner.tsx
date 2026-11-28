import {
  Activity,
  Cloud,
  Code2,
  Container,
  Database,
  LineChart,
  MessageSquare,
  Sparkles,
  Target,
  TestTube,
  TrendingUp,
  Users,
  Workflow,
  Zap,
} from 'lucide-react';

const skills = [
  { name: 'Python', icon: Code2, color: 'text-blue-500' },
  { name: 'SQL', icon: Database, color: 'text-blue-600' },
  { name: 'Reinforcement learning', icon: Target, color: 'text-orange-500' },
  { name: 'Causal inference', icon: TrendingUp, color: 'text-teal-500' },
  { name: 'A/B testing', icon: TestTube, color: 'text-pink-500' },
  { name: 'Time series', icon: LineChart, color: 'text-amber-500' },
  { name: 'Retention analysis', icon: Users, color: 'text-rose-500' },
  { name: 'Google Cloud Platform', icon: Cloud, color: 'text-sky-500' },
  { name: 'Docker', icon: Container, color: 'text-blue-400' },
  { name: 'MLflow', icon: Activity, color: 'text-green-600' },
  { name: 'FastAPI', icon: Zap, color: 'text-teal-600' },
  { name: 'LLM workflows', icon: Workflow, color: 'text-violet-500' },
  { name: 'Agentic coding', icon: Sparkles, color: 'text-amber-500' },
  { name: 'Prompt engineering', icon: MessageSquare, color: 'text-indigo-500' },
];

const SkillsBanner = () => {
  return (
    <section className="relative section-spacing-half section-divider">
      <div style={{ paddingLeft: 'var(--layout-padding)', paddingRight: 'var(--layout-padding)' }}>
        <div className="relative text-center mb-8">
          <div className="decorative-pattern pattern-header" style={{ top: 'calc(-1 * var(--section-spacing-half))' }}></div>
          <h2 className="relative z-10 text-2xl sm:text-3xl md:text-4xl font-bold text-neutral-900">
            Methods and tools I use
          </h2>
        </div>

        <ul className="relative z-10 flex flex-wrap justify-center gap-2 md:gap-3 max-w-4xl mx-auto">
          {skills.map((skill) => {
            const Icon = skill.icon;
            return (
              <li
                key={skill.name}
                className="flex items-center gap-1.5 md:gap-2 px-3 md:px-4 py-1.5 md:py-2 bg-white border border-neutral-200 rounded-lg text-neutral-700 text-xs md:text-sm font-medium whitespace-nowrap shadow-sm"
              >
                <Icon className={`w-3.5 h-3.5 md:w-4 md:h-4 ${skill.color} flex-shrink-0`} />
                {skill.name}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default SkillsBanner;
