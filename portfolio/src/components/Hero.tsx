import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-20 md:pt-0"
    >
      <div className="relative z-10 w-full" style={{ paddingLeft: 'var(--layout-padding)', paddingRight: 'var(--layout-padding)' }}>
        <div className="decorative-pattern pattern-hero"></div>
        <div className="grid md:grid-cols-4 gap-8 items-center">
          <div className="md:col-span-1 flex flex-col gap-6">
            <div className="relative z-10 w-full aspect-square rounded-2xl overflow-hidden border border-neutral-200 shadow-lg bg-white">
              <img
                src="/me_square.jpg"
                alt="Mohamed Abuhalala"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex items-center justify-center gap-6">
              <a
                href="https://linkedin.com/in/mohamed-abuhalala"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-600 hover:text-accent-700 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={24} />
              </a>
              <a
                href="https://github.com/moe221"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-600 hover:text-accent-700 transition-colors"
                aria-label="GitHub"
              >
                <Github size={24} />
              </a>
              <a
                href="mailto:myf.abuhalala@gmail.com"
                className="text-neutral-600 hover:text-accent-700 transition-colors"
                aria-label="Email"
              >
                <Mail size={24} />
              </a>
            </div>
          </div>

          <div className="md:col-span-3 text-center md:text-left space-y-6">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-neutral-900 tracking-tight">
              Mohamed Abuhalala
            </h1>

            <div className="flex items-center justify-center md:justify-start gap-3 flex-wrap">
              <p className="text-2xl md:text-3xl text-neutral-600 font-medium">
                Data Scientist
              </p>
              <span className="relative z-10 inline-flex items-center gap-2 px-4 py-1.5 bg-white border border-neutral-200 rounded-full text-sm font-medium text-neutral-700 shadow-sm">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                Open to senior data science roles
              </span>
            </div>

            <p className="text-base md:text-lg text-neutral-600 max-w-2xl">
              I’m Moe, a data scientist based in Berlin. I build machine learning systems and design experiments for mobile growth. At Phiture, my work includes Apple Ads bidding, marketing incrementality, and user retention analysis.
            </p>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-4">
              <a
                href="#projects"
                className="relative z-10 group inline-flex items-center gap-2 px-6 py-3 bg-accent-700 text-white font-medium rounded-lg hover:bg-accent-800 transition-all"
              >
                View selected work
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="/CV-Moe-Abuhalala-DataScientist.pdf"
                download
                className="relative z-10 inline-flex items-center gap-2 px-6 py-3 bg-white text-accent-700 font-medium rounded-lg border border-accent-700 hover:bg-accent-50 transition-all"
              >
                <Download size={18} />
                Download CV
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
