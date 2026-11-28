const aboutBlocks = [
  {
    title: 'Background',
    text: 'My background combines engineering and data science. I hold a bachelor’s degree in civil engineering from TU Berlin and a master’s in data science from the University of Colorado Boulder.\n\nMy interest in data science began during my bachelor’s thesis, where I developed a method to estimate wastewater retention time from temperature measurements. Since then, I’ve worked on construction invoice classification, energy data pipelines, and machine learning for mobile growth at Phiture. Across these roles, I’ve gained experience turning domain-specific problems into analyses and systems that teams can use.',
  },
  {
    title: 'Current work',
    text: 'At Phiture, I work on machine learning for mobile growth. My work on Catchbase includes reinforcement learning for Apple Ads bidding and the simulation environment used to train the models. I also design incrementality studies and analyze user retention. I use LLM workflows and agentic coding for research, implementation, and review.',
  },
  {
    title: 'What I’m looking for',
    text: 'I’m looking for a senior data science role where I can take responsibility for a problem from analysis through deployment and evaluation. I’m particularly interested in teams building products that use machine learning and experimentation.',
  },
];

const About = () => {
  return (
    <section id="about" className="relative section-spacing section-divider">
      <div style={{ paddingLeft: 'var(--layout-padding)', paddingRight: 'var(--layout-padding)' }}>
      {/* Section header - full width for consistent grid pattern */}
      <div className="relative text-center mb-12">
        <div className="decorative-pattern pattern-header"></div>
        <h2 className="relative z-10 text-4xl md:text-5xl font-bold text-neutral-900 mb-4">
          About Me
        </h2>
      </div>

      {/* Content - constrained width */}
      <div className="max-w-4xl mx-auto space-y-6">
        {aboutBlocks.map((block) => (
          <div key={block.title} className="bg-white border border-neutral-200 rounded-3xl p-8 shadow-sm">
            <h3 className="text-2xl font-bold text-neutral-900 mb-3">{block.title}</h3>
            <p className="text-base text-neutral-700 leading-relaxed whitespace-pre-line">{block.text}</p>
          </div>
        ))}
      </div>
      </div>
    </section>
  );
};

export default About;
