import { ProjectDetails } from '../components/ProjectModal';
import { TrendingUp, Clock, Target, MapPin, Building, Thermometer, Database, Film, Percent, GraduationCap, Zap, Layers, Briefcase, FileText } from 'lucide-react';

/**
 * Detailed project data for modal views.
 * Each project has an `id` that matches the project title for lookup.
 */
export const projectDetails: Record<string, ProjectDetails> = {
  'catchbase': {
    id: 'catchbase',
    title: 'Catchbase',
    subtitle: 'Reinforcement learning for Apple Ads bidding',
    category: 'Reinforcement Learning',
    period: '2022 - Present',
    client: 'Phiture',
    tags: [
      'Reinforcement Learning',
      'PPO',
      'Simulation',
      'Python',
      'Stable Baselines3',
      'OpenAI Gym',
      'Google Cloud Platform',
      'MLflow',
      'FastAPI',
      'Docker',
    ],
    summary: `Catchbase automates bidding for Apple Ads campaigns. At Phiture, I worked on its reinforcement learning bidding system and the simulation environment used to train it. This case study covers the simulation, reward design, and deployment to live campaigns.`,
    techStack: [
      {
        category: 'Reinforcement Learning',
        items: ['PPO', 'Stable Baselines3', 'OpenAI Gym', 'Custom Simulation'],
      },
      {
        category: 'Backend',
        items: ['Python', 'FastAPI', 'SQLAlchemy', 'Celery'],
      },
      {
        category: 'Infrastructure',
        items: ['GCP', 'Cloud Run', 'BigQuery', 'Cloud Scheduler'],
      },
      {
        category: 'MLOps',
        items: ['MLflow', 'Docker', 'GitHub Actions'],
      },
    ],
    sections: [
      {
        title: 'The Problem',
        content: `
          <p>Apple Ads bidding is a sequential decision problem under uncertainty. Bids change across many keywords every day. Each keyword has its own competition, and there is no label for the correct bid.</p>
          <p class="mt-4">Reinforcement learning fits this setting. The agent learns a bidding policy from the results of its own decisions.</p>
        `,
      },
      {
        title: 'My Contribution',
        content: `
          <p>I worked on two parts of Catchbase: the reinforcement learning bidding system and the simulation environment used to train it. Most of my time went into the simulation and the reward design.</p>
        `,
      },
      {
        title: 'Building the Simulation',
        content: `
          <p>Training directly on live campaigns would be slow, and exploration would spend client budget. So the agent is trained in a simulation first. The simulation is Gym-compatible and models Apple Ads auction dynamics: bidding mechanics, keyword-level metrics, budget constraints, and competitor behavior.</p>
          <p class="mt-4">The simulation had to be realistic enough for the trained policies to work on live campaigns. It also had to run fast enough for many training episodes. Curriculum learning moves the agent from simple scenarios to more complex ones.</p>
        `,
        media: [
          {
            type: 'gif',
            src: '/projects/catchbase/simulation-example-one-keyword.gif',
            alt: 'Simulation running for a single keyword',
            caption: 'Simulation environment during a training episode',
          },
        ],
      },
      {
        title: 'State & Reward Design',
        content: `
          <p>The observation space went through many iterations. More features give the agent more information, but they also slow learning. The final design includes keyword performance signals, historical trends, and campaign-level context. The inputs are normalized to avoid unstable training.</p>
          <p class="mt-4">The reward function balances volume (installs) against efficiency (CPI). It also has to let the agent explore new strategies without wasting budget, and keep it from getting stuck in local optima. Small changes in reward shaping caused large changes in the agent's behavior, so the reward design took many experiments.</p>
        `,
      },
      {
        title: 'Evaluation and Deployment',
        content: `
          <p>During training, each run is tracked by the reward per episode. After training in simulation, the system moved to live client campaigns, where it has run since 2024.</p>
          <p class="mt-4">In a subscription app trial, seven managed campaigns recorded 13% more subscription-creation events within seven days of install at 17% lower cost per event. This compares fully mature cohorts from 3 August–2 September 2026 with 3 July–2 August 2026 using a before-and-after design.</p>
          <p class="mt-4">I presented this work at the 2024 ASO Conference.</p>
        `,
        media: [
          {
            type: 'image',
            src: '/projects/catchbase/training_curves.png',
            alt: 'Training curves',
            caption: 'Training run showing reward improvement over episodes',
          },
          {
            type: 'image',
            src: '/projects/catchbase/aso-conference-2024-presentation.jpg',
            alt: 'Presenting Catchbase at ASO Conference 2024',
            caption: 'Presenting Catchbase at the 2024 ASO Conference',
          },
        ],
      },
      {
        title: 'Limitations',
        content: `
          <p>The quality of the trained policy depends on how closely the simulation matches live auctions. Where the two differ, the agent can behave differently on live campaigns. Simulation reward alone does not establish business impact on live campaigns.</p>
        `,
      },
    ],
    links: {
      live: 'https://catchbase.ai/',
    },
  },
  
  'taqarib': {
    id: 'taqarib',
    title: 'Storm Daniel Damage Assessment',
    subtitle: 'USAID Disaster Risk Analysis for Eastern Libya',
    category: 'Data Analysis',
    period: 'July - September 2024',
    client: 'USAID',
    tags: [
      'Geospatial Analysis',
      'Python',
      'Google Earth Engine',
      'BigQuery',
      'Satellite Data',
      'Climate Analysis',
      'Disaster Response',
      'GIS',
      'Data Visualization',
    ],
    summary: `I worked with my sister, a political scientist, on an assessment of the damage caused by Storm Daniel in eastern Libya. I handled the geospatial and climate analysis. She led the policy research and stakeholder interviews.`,
    metrics: [
      {
        label: 'Municipalities Analyzed',
        value: '5',
        icon: MapPin,
      },
      {
        label: 'Buildings Assessed',
        value: '3,900+',
        icon: Building,
      },
      {
        label: 'Project Duration',
        value: '3 months',
        icon: Clock,
      },
      {
        label: 'Years of Climate Data',
        value: '23',
        icon: Thermometer,
      },
    ],
    techStack: [
      {
        category: 'Geospatial',
        items: ['GeoPandas', 'Shapely', 'Folium', 'Google Earth Engine'],
      },
      {
        category: 'Data',
        items: ['Python', 'Pandas', 'NumPy', 'BigQuery'],
      },
      {
        category: 'Visualization',
        items: ['Plotly', 'Matplotlib', 'Seaborn'],
      },
      {
        category: 'Sources',
        items: ['NASA MODIS', 'Copernicus EMS', 'CHIRPS', 'OpenStreetMap'],
      },
    ],
    sections: [
      {
        title: 'Background',
        content: `
          <p>I am from Libya. Storm Daniel struck eastern Libya in September 2023. In the city of Derna, two dams collapsed and the flood killed thousands of people.</p>
          <p class="mt-4">About a year later, we ran a retrospective analysis for USAID's disaster preparedness initiative. The aim was to document the damage, assess gaps in disaster readiness, and support policy recommendations for future disasters.</p>
        `,
      },
      {
        title: 'My Contribution',
        content: `
          <p>I handled the <strong>data analysis and geospatial mapping</strong>, using satellite imagery and municipal data. My sister led the <strong>policy research, field interviews, and coordination</strong> with local stakeholders, and wrote the final report.</p>
        `,
      },
      {
        title: 'Infrastructure Damage Assessment',
        content: `
          <p>I combined <strong>Copernicus Emergency Management Service</strong> satellite data with OpenStreetMap infrastructure layers to assess road damage in each municipality:</p>
          <div class="mt-4 overflow-x-auto">
            <table class="min-w-full border border-neutral-200 rounded-lg overflow-hidden">
              <thead class="bg-neutral-100">
                <tr>
                  <th class="px-4 py-3 text-left text-sm font-semibold text-neutral-900">Municipality</th>
                  <th class="px-4 py-3 text-left text-sm font-semibold text-neutral-900">Roads Affected</th>
                  <th class="px-4 py-3 text-left text-sm font-semibold text-neutral-900">Damage %</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-neutral-200">
                <tr>
                  <td class="px-4 py-3 text-sm font-medium text-neutral-900">Susah</td>
                  <td class="px-4 py-3 text-sm text-neutral-600">387 of 394</td>
                  <td class="px-4 py-3 text-sm text-red-600 font-semibold">98.2%</td>
                </tr>
                <tr>
                  <td class="px-4 py-3 text-sm font-medium text-neutral-900">Albayda</td>
                  <td class="px-4 py-3 text-sm text-neutral-600">1,671 of 3,587</td>
                  <td class="px-4 py-3 text-sm text-orange-600 font-semibold">46.6%</td>
                </tr>
                <tr>
                  <td class="px-4 py-3 text-sm font-medium text-neutral-900">Derna</td>
                  <td class="px-4 py-3 text-sm text-neutral-600">437 of 1,703</td>
                  <td class="px-4 py-3 text-sm text-amber-600 font-semibold">25.6%</td>
                </tr>
                <tr>
                  <td class="px-4 py-3 text-sm font-medium text-neutral-900">Shahaat</td>
                  <td class="px-4 py-3 text-sm text-neutral-600">52 of 756</td>
                  <td class="px-4 py-3 text-sm text-neutral-600">6.8%</td>
                </tr>
              </tbody>
            </table>
          </div>
        `,
        media: [
          {
            type: 'image',
            src: '/projects/taqarib/flood-path-Susah.png',
            alt: 'Flood path overlay in Susah showing 98% of roads affected',
            caption: 'Susah flood analysis: Purple overlay shows flood extent, with 98.2% of roads directly in the flood path',
          },
        ],
      },
      {
        title: 'Building Damage Classification',
        content: `
          <p>I classified building damage in Derna at the <strong>Mahallah (neighborhood) level</strong>, categorizing structures as <strong>Damaged</strong> or <strong>Destroyed</strong> based on satellite assessment data from Copernicus EMS.</p>
          <p class="mt-4">The Al-Jubailah and Al-Bilad neighborhoods had the most damage, with over <strong>2,100 buildings</strong> affected in these two areas.</p>
        `,
        media: [
          {
            type: 'image',
            src: '/projects/taqarib/damaged_vs_destroyed_derna.png',
            alt: 'Bar chart showing building damage by neighborhood in Derna',
            caption: 'Building damage distribution across Derna neighborhoods: Al-Jubailah and Al-Bilad were most severely impacted',
          },
        ],
      },
      {
        title: 'Climate Change Analysis',
        content: `
          <p>I analyzed <strong>23 years of climate data</strong> (2000-2023) using NASA MODIS and CHIRPS datasets to understand the environmental context of the disaster:</p>
          <ul class="list-disc pl-6 mt-4 space-y-2">
            <li><strong>Precipitation increased 17-22%</strong> across all affected municipalities compared to the baseline period</li>
            <li><strong>Winter temperatures rose 0.2-0.6°C</strong>, while summers showed slight cooling</li>
            <li>Average summer temperatures fell slightly, but <strong>the number of extreme heat days increased</strong></li>
            <li><strong>Vegetation health (NDVI) improved 10%</strong>, likely due to increased rainfall</li>
          </ul>
          <p class="mt-4">This context informed the policy recommendations on infrastructure that can handle more variable precipitation.</p>
        `,
      },
      {
        title: 'Interactive Dashboards',
        content: `
          <p>I built interactive dashboards for USAID and local stakeholders. They show population distribution, infrastructure conditions, and damage assessments at several administrative levels.</p>
        `,
        media: [
          {
            type: 'image',
            src: '/projects/taqarib/Dashboard-1.png',
            alt: 'Population overview dashboard with demographic charts and map',
            caption: 'Population Overview: Interactive dashboard showing 6.59M population across 22 districts, 100 municipalities, and 646 Mahallahs',
          },
          {
            type: 'image',
            src: '/projects/taqarib/Dashboard-2.png',
            alt: 'Critical infrastructure dashboard showing road conditions',
            caption: 'Infrastructure Analysis: 253.7K roads and streets mapped with surface type and condition data',
          },
        ],
      },
      {
        title: 'Data Limitations',
        content: `
          <p>The available data for Libya has gaps, and these limit the precision of the results:</p>
          <ul class="list-disc pl-6 mt-4 space-y-2">
            <li><strong>No recent census:</strong> Libya's last official census was in 2006. I combined OCHA estimates with historical data to estimate population.</li>
            <li><strong>Inconsistent boundaries:</strong> No standardized administrative boundaries exist at the Mahallah level. I used field data from USAID agents to build the mappings.</li>
            <li><strong>Fragmented infrastructure data:</strong> I relied on OpenStreetMap contributions and checked them against satellite imagery where possible.</li>
          </ul>
        `,
      },
      {
        title: 'Recommendations',
        content: `
          <p>The analysis supported these policy recommendations in the final USAID report:</p>
          <ol class="list-decimal pl-6 mt-4 space-y-2">
            <li><strong>Standardize administrative boundaries</strong> through a central authority to enable better coordination</li>
            <li><strong>Invest in remote sensing</strong> to overcome ground-based data collection challenges</li>
            <li><strong>Strengthen local data collection</strong> through training and standardized tools</li>
            <li><strong>Promote open data initiatives</strong> to improve transparency and accessibility</li>
          </ol>
        `,
      },
    ],
    links: {
      // github: 'https://github.com/moe221/Taqarib-Project', // Add when ready
    },
  },

  'berlin-apartment-predictor': {
    id: 'berlin-apartment-predictor',
    title: 'Berlin Apartment Rental Price Predictor',
    subtitle: 'Rental price prediction for Berlin',
    category: 'Regression',
    period: '2020',
    tags: [
      'Python',
      'Random Forest',
      'scikit-learn',
      'Streamlit',
      'Feature Engineering',
      'GridSearchCV',
      'Regression',
      'Real Estate',
      'Data Visualization',
    ],
    summary: `A rental price prediction tool for the Berlin market. I used 300,000+ listings scraped from Immobilienscout24 (2018-2020) to train a Random Forest regressor. The final model explains 87% of the variance in rental prices (R² = 0.87) with a mean absolute error of €167. The project covers data cleaning, feature engineering, model comparison, and a Streamlit app.`,
    metrics: [
      {
        label: 'R² Score',
        value: '0.87',
        icon: TrendingUp,
      },
      {
        label: 'Mean Absolute Error',
        value: '€167',
        icon: Target,
      },
      {
        label: 'Training Data',
        value: '300K+ listings',
        icon: Database,
      },
      {
        label: 'Districts Covered',
        value: '24',
        icon: MapPin,
      },
    ],
    techStack: [
      {
        category: 'Machine Learning',
        items: ['Random Forest', 'Linear Regression', 'Lasso', 'GridSearchCV'],
      },
      {
        category: 'Data Processing',
        items: ['Python', 'Pandas', 'NumPy', 'scikit-learn'],
      },
      {
        category: 'Visualization',
        items: ['Matplotlib', 'Seaborn'],
      },
      {
        category: 'Deployment',
        items: ['Streamlit'],
      },
    ],
    sections: [
      {
        title: 'Project Overview',
        content: `
          <p>Rents in Berlin vary a lot by district, apartment type, and amenities. I built a tool that predicts the rent of an apartment from its features.</p>
        `,
        media: [
          {
            type: 'image',
            src: '/projects/apartment-predictor/Berlin-map1.png',
            alt: 'Berlin Districts Map',
            caption: 'Geographic distribution of rental listings across Berlin districts',
          },
        ],
      },
      {
        title: 'Data Cleaning',
        content: `
          <p>The raw data needed several cleaning steps:</p>
          <ul class="list-disc pl-6 mt-4 space-y-2">
            <li><strong>Filtered to Berlin:</strong> The original dataset covered all of Germany. I kept only Berlin listings.</li>
            <li><strong>Removed duplicates:</strong> Apartments get re-listed constantly. I deduplicated based on address and features.</li>
            <li><strong>Handled missing values:</strong> Dropped rows missing critical fields, imputed others where it made sense.</li>
            <li><strong>Parsed text fields:</strong> Pulled out structured info (like required documents) from free-text descriptions.</li>
            <li><strong>Engineered features:</strong> Created building age from construction year, one-hot encoded districts (24) and apartment types (9).</li>
          </ul>
        `,
      },
      {
        title: 'Exploratory Data Analysis',
        content: `
          <p>Main patterns from the EDA:</p>
          <div class="mt-4 overflow-x-auto">
            <table class="min-w-full border border-neutral-200 rounded-lg overflow-hidden">
              <thead class="bg-neutral-100">
                <tr>
                  <th class="px-4 py-3 text-left text-sm font-semibold text-neutral-900">Feature</th>
                  <th class="px-4 py-3 text-left text-sm font-semibold text-neutral-900">Correlation with Price</th>
                  <th class="px-4 py-3 text-left text-sm font-semibold text-neutral-900">Key Finding</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-neutral-200">
                <tr>
                  <td class="px-4 py-3 text-sm font-medium text-neutral-900">Living Space (m²)</td>
                  <td class="px-4 py-3 text-sm text-green-600 font-semibold">+0.82</td>
                  <td class="px-4 py-3 text-sm text-neutral-600">Strongest predictor</td>
                </tr>
                <tr>
                  <td class="px-4 py-3 text-sm font-medium text-neutral-900">Location (District)</td>
                  <td class="px-4 py-3 text-sm text-green-600 font-semibold">High variance</td>
                  <td class="px-4 py-3 text-sm text-neutral-600">Mitte and Charlottenburg are the most expensive districts</td>
                </tr>
                <tr>
                  <td class="px-4 py-3 text-sm font-medium text-neutral-900">Balcony</td>
                  <td class="px-4 py-3 text-sm text-blue-600 font-semibold">+€50-80</td>
                  <td class="px-4 py-3 text-sm text-neutral-600">Adds measurable value</td>
                </tr>
                <tr>
                  <td class="px-4 py-3 text-sm font-medium text-neutral-900">Lift (Elevator)</td>
                  <td class="px-4 py-3 text-sm text-blue-600 font-semibold">+€40-60</td>
                  <td class="px-4 py-3 text-sm text-neutral-600">Especially in older buildings</td>
                </tr>
                <tr>
                  <td class="px-4 py-3 text-sm font-medium text-neutral-900">Building Age</td>
                  <td class="px-4 py-3 text-sm text-orange-600 font-semibold">-0.15</td>
                  <td class="px-4 py-3 text-sm text-neutral-600">Newer buildings slightly more expensive</td>
                </tr>
              </tbody>
            </table>
          </div>
        `,
        media: [
          {
            type: 'image',
            src: '/projects/apartment-predictor/heatmap.png',
            alt: 'Feature Correlation Heatmap',
            caption: 'Correlation matrix showing feature relationships',
          },
          {
            type: 'image',
            src: '/projects/apartment-predictor/boxplot-price-by-district.png',
            alt: 'Price Distribution by District',
            caption: 'Rental prices vary significantly across Berlin districts',
          },
        ],
      },
      {
        title: 'Model Comparison',
        content: `
          <p>I tested three models:</p>
          <div class="mt-4 overflow-x-auto">
            <table class="min-w-full border border-neutral-200 rounded-lg overflow-hidden">
              <thead class="bg-neutral-100">
                <tr>
                  <th class="px-4 py-3 text-left text-sm font-semibold text-neutral-900">Model</th>
                  <th class="px-4 py-3 text-left text-sm font-semibold text-neutral-900">R² Score</th>
                  <th class="px-4 py-3 text-left text-sm font-semibold text-neutral-900">MAE (€)</th>
                  <th class="px-4 py-3 text-left text-sm font-semibold text-neutral-900">RMSE (€)</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-neutral-200">
                <tr>
                  <td class="px-4 py-3 text-sm text-neutral-700">Linear Regression</td>
                  <td class="px-4 py-3 text-sm text-neutral-600">0.85</td>
                  <td class="px-4 py-3 text-sm text-neutral-600">195</td>
                  <td class="px-4 py-3 text-sm text-neutral-600">278</td>
                </tr>
                <tr>
                  <td class="px-4 py-3 text-sm text-neutral-700">Lasso Regression</td>
                  <td class="px-4 py-3 text-sm text-neutral-600">0.85</td>
                  <td class="px-4 py-3 text-sm text-neutral-600">195</td>
                  <td class="px-4 py-3 text-sm text-neutral-600">278</td>
                </tr>
                <tr class="bg-green-50">
                  <td class="px-4 py-3 text-sm font-semibold text-neutral-900">Random Forest ✓</td>
                  <td class="px-4 py-3 text-sm font-semibold text-green-600">0.87</td>
                  <td class="px-4 py-3 text-sm font-semibold text-green-600">167</td>
                  <td class="px-4 py-3 text-sm font-semibold text-green-600">259</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p class="mt-4">Tuned with GridSearchCV: 300 trees, max_features='sqrt'.</p>
        `,
      },
      {
        title: 'Feature Selection with VIF',
        content: `
          <p>Before modeling, I checked for multicollinearity using VIF (Variance Inflation Factor):</p>
          <ul class="list-disc pl-6 mt-4 space-y-2">
            <li><strong>Dropped noRooms:</strong> High VIF with livingSpace, since the two are strongly correlated.</li>
            <li><strong>Dropped utilitiesPrice, geo_plz:</strong> Redundant or potentially leaky.</li>
            <li><strong>Kept district dummies:</strong> Used Mitte as reference category.</li>
          </ul>
          <p class="mt-4">From EDA: livingSpace was the strongest predictor, district location matters a lot, and amenities (balcony, kitchen, lift) add measurable value.</p>
        `,
        media: [
          {
            type: 'image',
            src: '/projects/apartment-predictor/boxplot-price-by-rooms.png',
            alt: 'Price Distribution by Number of Rooms',
            caption: 'Larger apartments (more rooms) command higher rents',
          },
        ],
      },
      {
        title: 'Streamlit App',
        content: `
          <p>I built a Streamlit app so people can use the model without code:</p>
          <ul class="list-disc pl-6 mt-4 space-y-2">
            <li>Select district, size, rooms, building age, amenities</li>
            <li>Get the predicted rent</li>
            <li>See price per m² for comparison</li>
          </ul>
          <p class="mt-4">The app loads the pickled model and scaler, runs the input through the same preprocessing pipeline, and returns a predicted rent.</p>
        `,
        media: [
          {
            type: 'image',
            src: '/projects/apartment-predictor/UI-screenshot.png',
            alt: 'Streamlit App Interface',
            caption: 'Interactive web application for real-time rental price predictions',
          },
        ],
      },
      {
        title: 'Notes',
        content: `
          <ol class="list-decimal pl-6 mt-4 space-y-2">
            <li><strong>Model choice had a small effect:</strong> Random Forest reached R² 0.87, against 0.85 for both linear models.</li>
            <li><strong>Local knowledge helped:</strong> Knowing Berlin's market helped me choose features and check whether results made sense.</li>
            <li><strong>Usable output:</strong> The Streamlit app lets people get an estimate without running a notebook.</li>
          </ol>
        `,
      },
    ],
    links: {
      github: 'https://github.com/moe221/Apartment_price_ML',
    },
  },

  'hollywood-frame-by-frame': {
    id: 'hollywood-frame-by-frame',
    title: 'Hollywood Frame by Frame',
    subtitle: 'Estimating gender and race representation in film frames with deep learning',
    category: 'Deep Learning',
    period: '2021',
    tags: [
      'Deep Learning',
      'Computer Vision',
      'TensorFlow',
      'MTCNN',
      'DeepFace',
      'Python',
      'GCP',
      'Streamlit',
      'Web Scraping',
    ],
    summary: `A team project from the Le Wagon data science bootcamp in 2021. The pipeline collects frames from 200+ Hollywood films, detects faces with MTCNN, and assigns each face a gender label and a race label with DeepFace models fine-tuned on FairFace. The labels are model estimates based on appearance. They do not record how the people on screen identify.`,
    metrics: [
      {
        label: 'Movies Analyzed',
        value: '200+',
        icon: Film,
      },
      {
        label: 'FairFace Images',
        value: '~200K',
        icon: Database,
      },
    ],
    techStack: [
      {
        category: 'Deep Learning',
        items: ['TensorFlow 2.5', 'DeepFace', 'MTCNN', 'facenet-pytorch'],
      },
      {
        category: 'Data Collection',
        items: ['Selenium', 'BeautifulSoup', 'Requests'],
      },
      {
        category: 'Cloud Infrastructure',
        items: ['GCP Storage', 'BigQuery'],
      },
      {
        category: 'Frontend',
        items: ['Streamlit'],
      },
    ],
    sections: [
      {
        title: 'The Problem',
        content: `
          <p>Discussions about representation in Hollywood often rely on anecdotes or manual analysis of a few films. The project asked how often faces labeled as men or women, and faces with different race labels, appear in sampled frames across many films.</p>
          <p class="mt-4">I proposed the project and led the team during the Le Wagon Data Science bootcamp (2021). I designed the pipeline, implemented the face detection, and trained the classification models.</p>
        `,
      },
      {
        title: 'Demo Video',
        content: `
          <p>Watch our team's presentation of the project, including a live demo of the dashboard:</p>
        `,
        media: [
          {
            type: 'youtube',
            src: 'https://www.youtube.com/embed/2BMjhQ_svYs',
            alt: 'Hollywood Frame by Frame Demo',
            caption: 'Project demo presented at Le Wagon Berlin Demo Day (2021)',
          },
        ],
      },
      {
        title: 'Pipeline Architecture',
        content: `
          <p>The system processes movies through four stages:</p>
          <ol class="list-decimal pl-6 mt-4 space-y-2">
            <li><strong>Frame Extraction:</strong> A multi-threaded scraper extracts frames at configurable intervals from movie-screencaps.com. Each movie yields 500-2000 frames depending on runtime.</li>
            <li><strong>Face Detection:</strong> MTCNN detects faces with a 97% confidence threshold. Each face is cropped to 224x224 pixels and stored in GCP.</li>
            <li><strong>Classification:</strong> DeepFace models assign each face a predicted gender label (Man/Woman) and one of six race labels. The models were fine-tuned on the FairFace dataset.</li>
            <li><strong>Statistics:</strong> Per-movie statistics are computed from the labels: gender label shares, race label shares, frame-by-frame timelines, and counts of frames where all detected faces have the same gender label.</li>
          </ol>
        `,
      },
      {
        title: 'Face Detection',
        content: `
          <p>MTCNN (Multi-task Cascaded Convolutional Networks) handles movie frames where faces appear at different angles, sizes, and lighting conditions. Implementation choices:</p>
          <ul class="list-disc pl-6 mt-4 space-y-2">
            <li><strong>High confidence threshold (97%):</strong> Reduces false positives from background objects or partial faces</li>
            <li><strong>Minimum face size of 30px:</strong> Filters out crowd scenes where individual classification would be unreliable</li>
            <li><strong>Batch processing:</strong> Frames are processed in parallel using ThreadPoolExecutor for 4x speedup</li>
          </ul>
        `,
      },
      {
        title: 'Model Fine-Tuning',
        content: `
          <p>The base DeepFace model was fine-tuned on the <a href="https://github.com/joojs/fairface" class="text-blue-600 hover:underline" target="_blank">FairFace dataset</a>, which contains ~200,000 face images with balanced representation across:</p>
          <ul class="list-disc pl-6 mt-4 space-y-1">
            <li><strong>Gender:</strong> Man, Woman</li>
            <li><strong>Race:</strong> Asian, Black, Indian, Latino/Hispanic, Middle Eastern, White</li>
          </ul>
          <p class="mt-4">Balanced training data reduces the risk that the model performs worse on groups that are underrepresented in other face datasets.</p>
        `,
      },
      {
        title: 'Results',
        content: `
          <p>Share of sampled frames from 200+ films, grouped by the gender labels of the faces detected in each frame:</p>
          <div class="mt-4 overflow-x-auto">
            <table class="min-w-full border border-neutral-200 rounded-lg overflow-hidden">
              <thead class="bg-neutral-100">
                <tr>
                  <th class="px-4 py-3 text-left text-sm font-semibold text-neutral-900">Frame group</th>
                  <th class="px-4 py-3 text-left text-sm font-semibold text-neutral-900">Share of frames</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-neutral-200">
                <tr>
                  <td class="px-4 py-3 text-sm text-neutral-700">All faces labeled as men</td>
                  <td class="px-4 py-3 text-sm text-neutral-600">61.7%</td>
                </tr>
                <tr>
                  <td class="px-4 py-3 text-sm text-neutral-700">All faces labeled as women</td>
                  <td class="px-4 py-3 text-sm text-neutral-600">10.1%</td>
                </tr>
                <tr>
                  <td class="px-4 py-3 text-sm text-neutral-700">Both labels present</td>
                  <td class="px-4 py-3 text-sm text-neutral-600">28.2%</td>
                </tr>
              </tbody>
            </table>
          </div>
        `,
        media: [
          {
            type: 'image',
            src: '/projects/diversity-cinema/dashboard.png',
            alt: 'Dashboard showing predicted gender labels',
            caption: 'Streamlit dashboard showing predicted gender labels across a film',
          },
        ],
      },
      {
        title: 'Limitations',
        content: `
          <ul class="list-disc pl-6 mt-4 space-y-2">
            <li>The gender and race labels are model predictions from face appearance. They can be wrong, and they do not show how actors identify.</li>
            <li>The counts come from sampled frames. They are not a measure of screen time.</li>
            <li>Faces smaller than 30 pixels are skipped, so small faces in crowd scenes are not counted.</li>
          </ul>
        `,
      },
      {
        title: 'Notes',
        content: `
          <ol class="list-decimal pl-6 mt-4 space-y-2">
            <li><strong>Confidence threshold:</strong> Setting MTCNN to 97% removed most false positives without losing too many faces.</li>
            <li><strong>Balanced training data:</strong> FairFace's balanced dataset was used to reduce classification bias across groups.</li>
            <li><strong>Web scraping:</strong> Rate limiting, rotating user agents, and error handling took as much work as the modeling.</li>
            <li><strong>Team lead:</strong> I coordinated code, data pipelines, and deployment across the team.</li>
          </ol>
        `,
      },
    ],
    links: {
      github: 'https://github.com/moe221/diversity_in_cinema',
    },
  },

  'temperature-based-retention-time': {
    id: 'temperature-based-retention-time',
    title: 'Temperature-based Retention Time',
    subtitle: 'Bachelor’s thesis: estimating wastewater retention time from temperature data',
    category: 'Time Series',
    period: '2019 - 2020',
    client: 'TU Berlin',
    tags: [
      'Time Series Analysis',
      'Signal Processing',
      'Python',
      'Regression',
      'Civil Engineering',
      'Wastewater Management',
      'Sensor Data',
      'Algorithm Development',
    ],
    summary: `My bachelor’s thesis at TU Berlin, graded 1.0 on the German scale. I developed a method to estimate wastewater retention time in pressure pipes from temperature measurements. On the two datasets studied, it reached an R² of 0.97 on pilot plant data and 0.75 on field data, with RMSPE of 11% and 14%.`,
    metrics: [
      {
        label: 'Thesis Grade (German scale)',
        value: '1.0',
        icon: GraduationCap,
      },
      {
        label: 'R² Score (Lab)',
        value: '0.97',
        icon: TrendingUp,
      },
      {
        label: 'R² Score (Field)',
        value: '0.75',
        icon: Target,
      },
      {
        label: 'RMSPE',
        value: '11-14%',
        icon: Percent,
      },
    ],
    techStack: [
      {
        category: 'Analysis',
        items: ['Pandas', 'NumPy', 'SciPy', 'Statsmodels'],
      },
      {
        category: 'Visualization',
        items: ['Matplotlib', 'Seaborn', 'Plotly'],
      },
      {
        category: 'Machine Learning',
        items: ['scikit-learn', 'Linear Regression', 't-test'],
      },
      {
        category: 'Domain',
        items: ['Civil Engineering', 'Wastewater Systems', 'Sensor Data'],
      },
    ],
    sections: [
      {
        title: 'The Problem',
        content: `
          <p>Wastewater in pressure pipes can sit for hours before being pumped to treatment facilities. Long retention times cause hydrogen sulfide (H₂S) to form, leading to:</p>
          <ul class="list-disc pl-6 mt-2 space-y-1">
            <li><strong>Corrosion:</strong> H₂S attacks concrete and metal infrastructure</li>
            <li><strong>Odor problems:</strong> The "rotten egg" smell near pump stations</li>
            <li><strong>Health hazards:</strong> H₂S is toxic at high concentrations</li>
          </ul>
          <p class="mt-4">Knowing retention times helps engineers decide where to dose chemicals or upgrade infrastructure. The usual way to measure retention time needs flow meters at every pump station.</p>
          <p class="mt-4"><strong>My thesis proposed an alternative:</strong> use temperature sensors (which are already installed for H₂S monitoring) to infer when pumping events occur, and calculate retention time from those events.</p>
        `,
      },
      {
        title: 'The Approach',
        content: `
          <p>The idea: when a pump activates, it pushes a slug of wastewater through the pipe. This slug has a different temperature than the stagnant water in the pipe, creating a detectable temperature change at the outlet sensor.</p>
          <p class="mt-4">My algorithm:</p>
          <ol class="list-decimal pl-6 mt-2 space-y-2">
            <li><strong>Smooth the signal:</strong> Apply exponential weighted moving average (EWM) to reduce noise</li>
            <li><strong>Detect extrema:</strong> Find local peaks and minima using <code>scipy.signal.argrelextrema()</code></li>
            <li><strong>Map to pump events:</strong> Each temperature change corresponds to a pump activation</li>
            <li><strong>Calculate retention time:</strong> Track how many pump cycles a water parcel needs to traverse the pipe</li>
          </ol>
        `,
        media: [
          {
            type: 'image',
            src: '/projects/retention-time/peaks-detection.png',
            alt: 'Peak detection algorithm visualization',
            caption: 'Temperature signal with detected peaks and minima highlighted',
          },
        ],
      },
      {
        title: 'Validation',
        content: `
          <p>I validated the method on two datasets:</p>
          <ul class="list-disc pl-6 mt-4 space-y-2">
            <li><strong>Dataset A (Pilot Plant):</strong> Controlled lab experiment at TU Berlin with known pump schedules</li>
            <li><strong>Dataset B (Ueckermünde):</strong> Real-world field data from an operational pressure pipe system in Germany</li>
          </ul>
          <p class="mt-4">I compared temperature-based retention times against flow-meter-based "ground truth" using:</p>
          <ul class="list-disc pl-6 mt-2 space-y-1">
            <li>Probability analysis of detection accuracy</li>
            <li>Two-sample t-tests for statistical significance</li>
            <li>Linear regression (R²) for correlation</li>
            <li>Root Mean Squared Percentage Error (RMSPE)</li>
          </ul>
        `,
      },
      {
        title: 'Results',
        content: `
          <div class="overflow-x-auto">
            <table class="min-w-full border border-neutral-200 rounded-lg overflow-hidden">
              <thead class="bg-neutral-100">
                <tr>
                  <th class="px-4 py-3 text-left text-sm font-semibold text-neutral-900">Metric</th>
                  <th class="px-4 py-3 text-left text-sm font-semibold text-neutral-900">Pilot Plant</th>
                  <th class="px-4 py-3 text-left text-sm font-semibold text-neutral-900">Field Data</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-neutral-200">
                <tr>
                  <td class="px-4 py-3 text-sm text-neutral-700">R² Score</td>
                  <td class="px-4 py-3 text-sm font-semibold text-green-600">0.97</td>
                  <td class="px-4 py-3 text-sm font-semibold text-blue-600">0.75</td>
                </tr>
                <tr>
                  <td class="px-4 py-3 text-sm text-neutral-700">RMSPE</td>
                  <td class="px-4 py-3 text-sm font-semibold text-green-600">11%</td>
                  <td class="px-4 py-3 text-sm font-semibold text-blue-600">14%</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p class="mt-4">The method fit the pilot plant data closely. It was less accurate on the field data, where weather and variable pump schedules add noise.</p>
        `,
        media: [
          {
            type: 'image',
            src: '/projects/retention-time/results-pilot.png',
            alt: 'Pilot plant results comparison',
            caption: 'Temperature-based vs. flow-based retention times (Pilot Plant, R² = 0.97)',
          },
          {
            type: 'image',
            src: '/projects/retention-time/results-field.png',
            alt: 'Field data results comparison',
            caption: 'Temperature-based vs. flow-based retention times (Field Data, R² = 0.75)',
          },
        ],
      },
      {
        title: 'Scope and Limitations',
        content: `
          <p>The results come from two datasets: one pilot plant and one field system in Ueckermünde. On these datasets, temperature sensors gave usable retention time estimates where flow meter data served as the reference. Other pipe systems would need their own validation.</p>
          <p class="mt-4">This project started my interest in data science. It led me to the Le Wagon bootcamp and later to a career in machine learning.</p>
        `,
      },
    ],
    links: {
      github: 'https://github.com/moe221/Temperature-based_RT_project',
    },
  },

  'building-power-demand-prediction': {
    id: 'building-power-demand-prediction',
    title: 'Building Power Demand Prediction',
    subtitle: 'SARIMA Time Series Forecasting for Smart Buildings',
    category: 'Time Series',
    period: '2021',
    tags: [
      'Time Series',
      'SARIMA',
      'Python',
      'Hierarchical Clustering',
      'Energy Analytics',
      'Statsmodels',
      'Feature Engineering',
    ],
    summary: `A SARIMA-based forecasting model to predict daily power demand of a 7-story academic office building in Thailand. By incorporating external regressors for weekends and national holidays, the model improved from 26% to 12% RMSPE (R² from 0.52 to 0.82). The project also includes hierarchical clustering of building floors and energy cost analysis across countries.`,
    metrics: [
      {
        label: 'RMSPE Improvement',
        value: '26% → 12%',
        icon: TrendingUp,
      },
      {
        label: 'R² Score',
        value: '0.82',
        icon: Target,
      },
      {
        label: 'Building Floors',
        value: '7',
        icon: Layers,
      },
      {
        label: 'Data Source',
        value: 'Smart Meters',
        icon: Zap,
      },
    ],
    techStack: [
      {
        category: 'Time Series',
        items: ['SARIMA', 'Statsmodels', 'ACF/PACF Analysis'],
      },
      {
        category: 'Data Processing',
        items: ['Pandas', 'NumPy', 'SciPy'],
      },
      {
        category: 'Clustering',
        items: ['Hierarchical Agglomerative', 'Dendrogram', 'scikit-learn'],
      },
      {
        category: 'Visualization',
        items: ['Matplotlib', 'Seaborn', 'Plotly'],
      },
    ],
    sections: [
      {
        title: 'The Problem',
        content: `
          <p>Office buildings account for up to <strong>45% of primary energy consumption</strong> in some countries, and their cooling demands are expected to increase due to climate change. Predicting power demand helps with:</p>
          <ul class="list-disc pl-6 mt-2 space-y-1">
            <li>Identifying peak demand times</li>
            <li>Optimizing energy purchasing strategies</li>
            <li>Planning infrastructure upgrades</li>
            <li>Reducing operational costs</li>
          </ul>
          <p class="mt-4">This project uses smart meter data from a 7-story academic building at Chulalongkorn University in Thailand to build a predictive model for daily power demand.</p>
        `,
      },
      {
        title: 'Exploratory Data Analysis',
        content: `
          <p>The raw data came from smart meters measuring power consumption across different appliances and floors. Key findings from the EDA:</p>
          <ul class="list-disc pl-6 mt-2 space-y-1">
            <li><strong>Clear daily patterns:</strong> Power demand peaks during working hours and drops significantly on weekends</li>
            <li><strong>Seasonal variation:</strong> Higher demand during hot months due to air conditioning</li>
            <li><strong>Floor differences:</strong> Some floors consume significantly more power than others</li>
          </ul>
        `,
        media: [
          {
            type: 'image',
            src: '/projects/power-demand/power-per-minute.png',
            alt: 'Power demand per minute',
            caption: 'Daily power consumption patterns showing clear working hours peaks',
          },
        ],
      },
      {
        title: 'Hierarchical Clustering',
        content: `
          <p>To understand similarities between floors, I applied <strong>hierarchical agglomerative clustering</strong> to the hourly power consumption data. The dendrogram shows these groupings:</p>
          <ul class="list-disc pl-6 mt-2 space-y-1">
            <li>Floors with similar usage patterns (offices, labs, common areas)</li>
            <li>Outlier floors with unique consumption profiles</li>
          </ul>
          <p class="mt-4">The clusters help identify floors that might benefit from targeted energy-saving measures.</p>
        `,
        media: [
          {
            type: 'image',
            src: '/projects/power-demand/dendrogram.png',
            alt: 'Hierarchical clustering dendrogram',
            caption: 'Dendrogram showing floor clustering based on power consumption patterns',
          },
          {
            type: 'image',
            src: '/projects/power-demand/floor-comparison.png',
            alt: 'Floor power comparison',
            caption: 'Power consumption comparison across building floors',
          },
        ],
      },
      {
        title: 'SARIMA Model',
        content: `
          <p>I chose <strong>SARIMA (Seasonal ARIMA)</strong> because the data showed clear daily and weekly seasonality. The first model used only the time series data:</p>
          <ul class="list-disc pl-6 mt-2 space-y-1">
            <li>RMSPE: 26%</li>
            <li>R²: 0.52</li>
          </ul>
          <p class="mt-4">The model struggled with weekends and holidays, where power demand drops significantly. Adding <strong>external regressors</strong> for weekends and Thai national holidays improved both metrics:</p>
          <div class="mt-4 overflow-x-auto">
            <table class="min-w-full border border-neutral-200 rounded-lg overflow-hidden">
              <thead class="bg-neutral-100">
                <tr>
                  <th class="px-4 py-3 text-left text-sm font-semibold text-neutral-900">Model</th>
                  <th class="px-4 py-3 text-left text-sm font-semibold text-neutral-900">RMSPE</th>
                  <th class="px-4 py-3 text-left text-sm font-semibold text-neutral-900">R²</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-neutral-200">
                <tr>
                  <td class="px-4 py-3 text-sm text-neutral-700">SARIMA (baseline)</td>
                  <td class="px-4 py-3 text-sm text-red-600">26%</td>
                  <td class="px-4 py-3 text-sm text-red-600">0.52</td>
                </tr>
                <tr>
                  <td class="px-4 py-3 text-sm text-neutral-700">SARIMA + External Regressors</td>
                  <td class="px-4 py-3 text-sm font-semibold text-green-600">12%</td>
                  <td class="px-4 py-3 text-sm font-semibold text-green-600">0.82</td>
                </tr>
              </tbody>
            </table>
          </div>
        `,
        media: [
          {
            type: 'image',
            src: '/projects/power-demand/sarima-results.png',
            alt: 'SARIMA model results',
            caption: 'Predicted vs. actual daily power demand with the improved SARIMA model',
          },
        ],
      },
      {
        title: 'Energy Cost Analysis',
        content: `
          <p>I also calculated the annual electricity cost of the building's consumption at 2021 electricity prices in four countries:</p>
          <ul class="list-disc pl-6 mt-2 space-y-1">
            <li><strong>Thailand:</strong> ~$18,400/year</li>
            <li><strong>USA:</strong> ~$16,300/year (lowest)</li>
            <li><strong>Germany:</strong> ~$34,100/year</li>
            <li><strong>UK:</strong> ~$34,700/year (highest)</li>
          </ul>
          <p class="mt-4">The same consumption costs about twice as much in Germany or the UK as in the USA or Thailand.</p>
        `,
        media: [
          {
            type: 'image',
            src: '/projects/power-demand/energy-cost.png',
            alt: 'Energy cost by country',
            caption: 'Annual electricity cost comparison across countries',
          },
        ],
      },
      {
        title: 'Summary',
        content: `
          <ul class="list-disc pl-6 space-y-2">
            <li><strong>External regressors:</strong> Weekend and holiday regressors lowered RMSPE from 26% to 12% and raised R² from 0.52 to 0.82</li>
            <li><strong>Clustering:</strong> Hierarchical clustering grouped floors with similar hourly consumption profiles</li>
            <li><strong>Cost:</strong> Annual cost for the same consumption ranged from about $16,300 (USA) to $34,700 (UK)</li>
          </ul>
        `,
      },
    ],
    links: {
      github: 'https://github.com/moe221/SARIMA_Power_Demand_Prediction',
    },
  },

  'nlp-contractor-classification': {
    id: 'nlp-contractor-classification',
    title: 'NLP Contractor Classification',
    subtitle: 'Automating Construction Invoice Classification with Machine Learning',
    category: 'NLP & Classification',
    period: '2021',
    tags: [
      'NLP',
      'Classification',
      'Python',
      'Bag-of-Words',
      'Random Forest',
      'Naive Bayes',
      'Construction',
      'Text Processing',
    ],
    summary: `A personal project based on my civil engineering work. As a construction manager, I created a dataset of 550 construction invoices. This project classifies each invoice by contractor type from its work description. Logistic Regression had the best reported accuracy, at 90%.`,
    metrics: [
      {
        label: 'Best Accuracy',
        value: '90%',
        icon: Target,
      },
      {
        label: 'Invoices',
        value: '550',
        icon: FileText,
      },
      {
        label: 'Contractor Types',
        value: '8+',
        icon: Briefcase,
      },
      {
        label: 'Models Tested',
        value: '4',
        icon: Layers,
      },
    ],
    techStack: [
      {
        category: 'NLP',
        items: ['Bag-of-Words', 'TF-IDF', 'Tokenization', 'Text Cleaning'],
      },
      {
        category: 'Machine Learning',
        items: ['Logistic Regression', 'Random Forest', 'K-NN', 'Naive Bayes'],
      },
      {
        category: 'Data Processing',
        items: ['Pandas', 'NumPy', 'scikit-learn'],
      },
      {
        category: 'Visualization',
        items: ['Plotly', 'Matplotlib', 'Seaborn'],
      },
    ],
    sections: [
      {
        title: 'Background',
        content: `
          <p>Before I became a data scientist, I worked as a <strong>construction manager</strong> in Berlin. One of my responsibilities was tracking extra work orders. Whenever something unexpected happened on site, a contractor submitted an invoice describing the work.</p>
          <p class="mt-4">I sorted these invoices by contractor type by hand: electricians, plumbers, HVAC specialists, painters, and others. The descriptions were written in different styles and often abbreviated.</p>
          <p class="mt-4">When I started learning NLP, I used the dataset I had created in that job to build a classifier. It reads a work description and predicts which type of contractor did the work.</p>
        `,
      },
      {
        title: 'The Dataset',
        content: `
          <p>The dataset contains <strong>550 construction invoices</strong> with the following information:</p>
          <ul class="list-disc pl-6 mt-2 space-y-1">
            <li><strong>work_description:</strong> Free-text description of the work performed</li>
            <li><strong>contractor_type:</strong> The category of contractor (electrician, plumber, etc.)</li>
            <li><strong>total_cost:</strong> Invoice amount in euros</li>
            <li><strong>building:</strong> Which building the work was performed in</li>
            <li><strong>total_manhours:</strong> Labor hours for the work</li>
          </ul>
          <p class="mt-4">The work descriptions contain abbreviations, technical jargon, and inconsistent formatting. For example:</p>
          <ul class="list-disc pl-6 mt-2 space-y-1 italic text-neutral-600">
            <li>"Install 3x outlets in conf room B2"</li>
            <li>"Repair leak under sink, replace p-trap"</li>
            <li>"HVAC maintenance, filter replacement"</li>
          </ul>
        `,
        media: [
          {
            type: 'image',
            src: '/projects/contractor-nlp/piechart.png',
            alt: 'Contractor type distribution',
            caption: 'Distribution of contractor types in the dataset',
          },
        ],
      },
      {
        title: 'NLP Pipeline',
        content: `
          <p>To convert text descriptions into features for machine learning, I built a preprocessing pipeline:</p>
          <ol class="list-decimal pl-6 mt-2 space-y-2">
            <li><strong>Text Cleaning:</strong> Remove punctuation, convert to lowercase, strip extra whitespace</li>
            <li><strong>Tokenization:</strong> Split each description into individual words</li>
            <li><strong>Stop Word Removal:</strong> Filter out common words ("the", "and", "in") that don't help classification</li>
            <li><strong>Vectorization:</strong> Convert tokens to numerical features using scikit-learn's Bag-of-Words model</li>
          </ol>
          <p class="mt-4">The Bag-of-Words approach counts word occurrences in each description, creating a sparse matrix where each column represents a word and each row represents an invoice.</p>
        `,
      },
      {
        title: 'Model Comparison',
        content: `
          <p>I tested four different classifiers on the vectorized text data:</p>
          <div class="mt-4 overflow-x-auto">
            <table class="min-w-full border border-neutral-200 rounded-lg overflow-hidden">
              <thead class="bg-neutral-100">
                <tr>
                  <th class="px-4 py-3 text-left text-sm font-semibold text-neutral-900">Classifier</th>
                  <th class="px-4 py-3 text-left text-sm font-semibold text-neutral-900">Accuracy</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-neutral-200">
                <tr>
                  <td class="px-4 py-3 text-sm text-neutral-700">Logistic Regression</td>
                  <td class="px-4 py-3 text-sm font-semibold text-green-600">90%</td>
                </tr>
                <tr>
                  <td class="px-4 py-3 text-sm text-neutral-700">Naive Bayes</td>
                  <td class="px-4 py-3 text-sm font-semibold text-green-600">89%</td>
                </tr>
                <tr>
                  <td class="px-4 py-3 text-sm text-neutral-700">Random Forest</td>
                  <td class="px-4 py-3 text-sm text-blue-600">88%</td>
                </tr>
                <tr>
                  <td class="px-4 py-3 text-sm text-neutral-700">K-Nearest Neighbors</td>
                  <td class="px-4 py-3 text-sm text-neutral-600">75%</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p class="mt-4">Logistic Regression (90%) and Naive Bayes (89%) performed best. Both are common choices for text classification with sparse, high-dimensional bag-of-words features.</p>
        `,
        media: [
          {
            type: 'image',
            src: '/projects/contractor-nlp/barplot.png',
            alt: 'Cost by contractor type',
            caption: 'Total costs broken down by contractor type',
          },
        ],
      },
      {
        title: 'Insights from EDA',
        content: `
          <p>The exploratory analysis also showed these patterns:</p>
          <ul class="list-disc pl-6 mt-2 space-y-1">
            <li><strong>Seasonal patterns:</strong> Certain contractor types had spikes in specific months</li>
            <li><strong>Cost distribution:</strong> Electricians and HVAC contractors had the highest average invoice values</li>
            <li><strong>Building hotspots:</strong> Some buildings consistently needed more maintenance than others</li>
          </ul>
          <p class="mt-4">These insights could help construction managers plan budgets and anticipate maintenance needs.</p>
        `,
        media: [
          {
            type: 'image',
            src: '/projects/contractor-nlp/invoices.png',
            alt: 'Invoices by month and contractor',
            caption: 'Invoice distribution over time by contractor type',
          },
        ],
      },
      {
        title: 'Notes',
        content: `
          <ul class="list-disc pl-6 space-y-2">
            <li><strong>Domain knowledge:</strong> Knowing construction terminology helped me clean and preprocess the data</li>
            <li><strong>Simple models:</strong> Bag-of-Words with Logistic Regression had the highest accuracy of the four classifiers</li>
            <li><strong>Data cleaning:</strong> The invoices had inconsistencies and needed significant cleaning before modeling</li>
          </ul>
        `,
      },
    ],
    links: {
      github: 'https://github.com/moe221/NLP_Contractor_Classification',
    },
  },

  '2-player-chess-game': {
    id: '2-player-chess-game',
    title: '2-Player Chess Game',
    subtitle: 'A Coding Exercise in OOP and Game Logic',
    category: 'Software Engineering',
    period: '2020',
    tags: [
      'Python',
      'Object-Oriented Programming',
      'Tkinter',
      'Turtle Graphics',
      'Game Development',
      'GUI',
    ],
    summary: `A two-player chess game I built in Python to practice object-oriented design. It covers movement for the six piece types, turn management, captures, and win detection.`,
    techStack: [
      {
        category: 'Language',
        items: ['Python 3.8'],
      },
      {
        category: 'GUI',
        items: ['Tkinter', 'Turtle Graphics'],
      },
      {
        category: 'Concepts',
        items: ['OOP', 'Inheritance', 'Event Handling', 'Game Loop'],
      },
    ],
    sections: [
      {
        title: 'Demo',
        content: `
          <p>Here's the game in action:</p>
        `,
        media: [
          {
            type: 'gif',
            src: '/projects/chess/chess_gif.gif',
            alt: 'Chess game demo',
            caption: 'Click to select a piece, click again to move it',
          },
        ],
      },
      {
        title: 'Why I Built This',
        content: `
          <p>I like playing chess, and I wanted a project that would test my understanding of <strong>object-oriented programming</strong>. A chess game requires modeling different piece types with their own behavior, managing game state, and handling user interaction.</p>
          <p class="mt-4">The goal was to practice coding fundamentals.</p>
        `,
      },
      {
        title: 'Class Architecture',
        content: `
          <p>The game is built around an inheritance hierarchy:</p>
          <div class="mt-6 p-4 bg-neutral-50 rounded-lg border border-neutral-200">
            <div class="flex flex-col items-center gap-4">
              <!-- Turtle (Python) -->
              <div class="px-4 py-2 bg-gray-200 rounded border border-gray-400 text-sm font-mono text-gray-700">
                Turtle <span class="text-gray-500">(Python)</span>
              </div>
              <div class="w-px h-4 bg-gray-400"></div>
              <!-- Chesspiece -->
              <div class="px-4 py-3 bg-blue-100 rounded-lg border-2 border-blue-400 text-center">
                <div class="font-bold text-blue-800">Chesspiece</div>
                <div class="text-xs text-blue-600 mt-1">position, selected, move(), check_space()</div>
                <div class="text-xs text-blue-600">clear_way_vertical/horizontal/diagonal()</div>
              </div>
              <div class="w-px h-4 bg-blue-400"></div>
              <!-- Piece Types -->
              <div class="flex flex-wrap justify-center gap-2">
                <div class="px-3 py-2 bg-green-100 rounded border border-green-400 text-sm font-medium text-green-800">King</div>
                <div class="px-3 py-2 bg-green-100 rounded border border-green-400 text-sm font-medium text-green-800">Queen</div>
                <div class="px-3 py-2 bg-green-100 rounded border border-green-400 text-sm font-medium text-green-800">Rook</div>
                <div class="px-3 py-2 bg-green-100 rounded border border-green-400 text-sm font-medium text-green-800">Bishop</div>
                <div class="px-3 py-2 bg-green-100 rounded border border-green-400 text-sm font-medium text-green-800">Knight</div>
                <div class="px-3 py-2 bg-green-100 rounded border border-green-400 text-sm font-medium text-green-800">Pawn</div>
              </div>
              <div class="text-xs text-gray-500 italic">Each overrides move() with its own rules</div>
            </div>
            <!-- Other classes -->
            <div class="mt-6 pt-4 border-t border-neutral-300 flex flex-wrap justify-center gap-4">
              <div class="px-4 py-3 bg-amber-100 rounded-lg border border-amber-400 text-center">
                <div class="font-bold text-amber-800">Gameboard</div>
                <div class="text-xs text-amber-600 mt-1">draw_board(), setup_board()</div>
                <div class="text-xs text-amber-600">pieces_list, graveyard</div>
              </div>
              <div class="px-4 py-3 bg-purple-100 rounded-lg border border-purple-400 text-center">
                <div class="font-bold text-purple-800">Player</div>
                <div class="text-xs text-purple-600 mt-1">color, player_pieces</div>
                <div class="text-xs text-purple-600">player_turn</div>
              </div>
            </div>
          </div>
        `,
      },
      {
        title: 'Movement Logic',
        content: `
          <p>Each piece class overrides the <code>move()</code> method with its own validation logic:</p>
          <div class="mt-4 overflow-x-auto">
            <table class="min-w-full border border-neutral-200 rounded-lg overflow-hidden">
              <thead class="bg-neutral-100">
                <tr>
                  <th class="px-4 py-3 text-left text-sm font-semibold text-neutral-900">Piece</th>
                  <th class="px-4 py-3 text-left text-sm font-semibold text-neutral-900">Movement Rule</th>
                  <th class="px-4 py-3 text-left text-sm font-semibold text-neutral-900">Path Check</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-neutral-200">
                <tr>
                  <td class="px-4 py-3 text-sm font-medium text-neutral-900">Rook</td>
                  <td class="px-4 py-3 text-sm text-neutral-600">Horizontal or vertical</td>
                  <td class="px-4 py-3 text-sm text-neutral-600">clear_way_vertical/horizontal()</td>
                </tr>
                <tr>
                  <td class="px-4 py-3 text-sm font-medium text-neutral-900">Bishop</td>
                  <td class="px-4 py-3 text-sm text-neutral-600">Diagonal only</td>
                  <td class="px-4 py-3 text-sm text-neutral-600">clear_way_diagonal()</td>
                </tr>
                <tr>
                  <td class="px-4 py-3 text-sm font-medium text-neutral-900">Queen</td>
                  <td class="px-4 py-3 text-sm text-neutral-600">Rook + Bishop combined</td>
                  <td class="px-4 py-3 text-sm text-neutral-600">All three methods</td>
                </tr>
                <tr>
                  <td class="px-4 py-3 text-sm font-medium text-neutral-900">Knight</td>
                  <td class="px-4 py-3 text-sm text-neutral-600">L-shape (2+1 squares)</td>
                  <td class="px-4 py-3 text-sm text-neutral-600">None (can jump)</td>
                </tr>
                <tr>
                  <td class="px-4 py-3 text-sm font-medium text-neutral-900">King</td>
                  <td class="px-4 py-3 text-sm text-neutral-600">One square any direction</td>
                  <td class="px-4 py-3 text-sm text-neutral-600">None</td>
                </tr>
                <tr>
                  <td class="px-4 py-3 text-sm font-medium text-neutral-900">Pawn</td>
                  <td class="px-4 py-3 text-sm text-neutral-600">Forward, diagonal capture</td>
                  <td class="px-4 py-3 text-sm text-neutral-600">clear_way_vertical()</td>
                </tr>
              </tbody>
            </table>
          </div>
        `,
      },
      {
        title: 'What I Learned',
        content: `
          <ul class="list-disc pl-6 space-y-2">
            <li><strong>Inheritance:</strong> I defined common behavior once and specialized it for each piece type</li>
            <li><strong>Event-driven programming:</strong> Handling mouse clicks and updating the UI taught me about event loops and callbacks</li>
            <li><strong>Debugging:</strong> Edge cases in chess took a large share of the development time</li>
          </ul>
        `,
      },
    ],
    links: {
      github: 'https://github.com/moe221/Chess_game',
    },
  },

  'incrementality-measurement-causal-impact': {
    id: 'incrementality-measurement-causal-impact',
    title: 'Incrementality Measurement with Causal Impact',
    subtitle: 'Estimating the effect of branded Apple Ads with Bayesian time-series models',
    category: 'Causal Inference',
    period: '2024',
    tags: [
      'Causal Inference',
      'Bayesian Statistics',
      'Python',
      'Time Series',
      'Marketing Analytics',
      'A/B Testing',
      'Workshop',
    ],
    summary: `I used Bayesian time-series models to estimate the effect of branded Apple Ads on installs. I also led a team workshop on experiment design and interpreting the results.`,
    metrics: [
      {
        label: 'Model',
        value: 'BSTS',
        icon: TrendingUp,
      },
      {
        label: 'Control Variables',
        value: '70+',
        icon: Layers,
      },
    ],
    techStack: [
      {
        category: 'Core Method',
        items: ['Bayesian Structural Time Series', 'Causal Impact (Google)'],
      },
      {
        category: 'Languages',
        items: ['Python', 'R (underlying model)'],
      },
      {
        category: 'Data Sources',
        items: ['AppTweak API', 'Internal Analytics'],
      },
      {
        category: 'Visualization',
        items: ['Plotly', 'Jupyter'],
      },
    ],
    sections: [
      {
        title: 'The Problem',
        content: `
          <p>Clients asked the same question: <strong>"Do our branded Apple Ads drive new installs, or do they capture people who would have found the app anyway?"</strong></p>
          <p class="mt-4">A holdout test on branded keywords is not always possible. In those cases, the effect has to be estimated from time-series data with causal inference.</p>
        `,
      },
      {
        title: 'My Contribution',
        content: `
          <p>I built the analysis framework in Python around Google's Causal Impact model. I also developed and led the team workshop described below.</p>
        `,
      },
      {
        title: 'The Approach: Causal Impact',
        content: `
          <p><strong>Causal Impact</strong> uses a Bayesian structural time-series model to answer: "What would have happened if we hadn't intervened?"</p>
          <p class="mt-4">The method works by:</p>
          <ol class="list-decimal pl-6 mt-2 space-y-1">
            <li><strong>Building a control series:</strong> Find metrics that correlate with your target but aren't affected by your intervention (e.g., competitor downloads)</li>
            <li><strong>Training on the pre-period:</strong> Learn the relationship between controls and target before the intervention</li>
            <li><strong>Predicting the counterfactual:</strong> Use the learned relationship to predict what would have happened post-intervention</li>
            <li><strong>Measuring the gap:</strong> The difference between observed and predicted values is the estimated effect, if the assumptions below hold</li>
          </ol>
        `,
        media: [
          {
            type: 'image',
            src: '/projects/causal-impact/workshop-counterfactual.png',
            alt: 'Counterfactual Workshop Slide',
            caption: 'Workshop slide: estimating the counterfactual from time series when an experiment is not possible',
          },
        ],
      },
      {
        title: 'Reading the Results',
        content: `
          <p>The output shows observed and predicted values with 95% credible intervals. The model produces three views:</p>
          <ul class="list-disc pl-6 mt-2 space-y-1">
            <li><strong>Observed vs. Counterfactual:</strong> If observed values stay above the predicted values after the intervention, the model estimates a positive effect</li>
            <li><strong>Pointwise Effect:</strong> The daily difference with credible intervals. If the interval excludes zero, the data support a nonzero effect on that day</li>
            <li><strong>Cumulative Effect:</strong> The total estimated effect over the post-intervention period</li>
          </ul>
        `,
        media: [
          {
            type: 'image',
            src: '/projects/causal-impact/results.png',
            alt: 'Causal Impact Results',
            caption: 'Three-panel view showing observed vs. counterfactual with 95% credible intervals',
          },
        ],
      },
      {
        title: 'When to Use It',
        content: `
          <div class="grid md:grid-cols-2 gap-4">
            <div class="p-4 bg-green-50 rounded-lg border border-green-200">
              <h4 class="font-semibold text-green-800 mb-2">Good Use Cases</h4>
              <ul class="list-disc pl-4 text-sm text-green-700 space-y-1">
                <li>Brand keyword cannibalization tests</li>
                <li>ASO updates without proper A/B tools</li>
                <li>TV/offline campaign measurement</li>
                <li>Store featuring impact</li>
              </ul>
            </div>
            <div class="p-4 bg-red-50 rounded-lg border border-red-200">
              <h4 class="font-semibold text-red-800 mb-2">Poor Use Cases</h4>
              <ul class="list-disc pl-4 text-sm text-red-700 space-y-1">
                <li>When a holdout test on branded keywords is possible</li>
                <li>Industry-wide events affect controls</li>
                <li>Very short intervention periods</li>
                <li>No good control series available</li>
              </ul>
            </div>
          </div>
          <p class="mt-4"><strong>Key assumptions:</strong> The controls are not affected by the intervention, and the pre-period relationship between controls and target holds in the post-period.</p>
        `,
      },
      {
        title: 'Limitations',
        content: `
          <p>The estimate is only as reliable as the assumptions above. If a control series is affected by the campaign, or an industry-wide event changes the relationship, the estimated effect is biased. Very short post-periods also weaken the estimate. A holdout test on branded keywords gives stronger evidence where it is possible.</p>
        `,
      },
      {
        title: 'Team Workshop',
        content: `
          <p>I developed and led a <strong>team-wide workshop</strong> on experiment design, hypothesis testing, and p-value interpretation.</p>
        `,
        media: [
          {
            type: 'image',
            src: '/projects/causal-impact/workshop-p-value.png',
            alt: 'P-Value Workshop Slide',
            caption: 'Workshop slide: Understanding p-values through resampling',
          },
        ],
      },
    ],
    links: {},
  },
  'keyword-mining-apple-ads': {
    id: 'keyword-mining-apple-ads',
    title: 'Keyword Mining for Apple Ads',
    subtitle: 'Mining Apple Ads keywords from search data and scoring their relevancy with sentence embeddings and app context',
    category: 'NLP',
    period: '2026',
    client: 'Phiture',
    tags: [
      'NLP',
      'Sentence Embeddings',
      'spaCy',
      'Sentence Transformers',
      'LLMs',
      'Clustering',
      'Python',
      'BigQuery',
    ],
    summary: `I built an NLP pipeline in Catchbase that turns Google Trends queries into Apple Ads keywords. A relevancy model based on sentence embeddings and LLM-generated app context decides which keywords to keep. Search terms in the top fifth by relevancy score converted 1.8× better than those in the bottom fifth.`,
    metrics: [
      {
        label: 'Higher tap-to-install rate, top vs bottom fifth',
        value: '1.8×',
        icon: TrendingUp,
      },
      {
        label: 'Keyword records mined',
        value: '661k',
        icon: Database,
      },
      {
        label: 'Installs attributed to mined keywords',
        value: '470k',
        icon: Target,
      },
      {
        label: 'Apps / markets',
        value: '42 / 79',
        icon: MapPin,
      },
    ],
    techStack: [
      {
        category: 'NLP',
        items: ['spaCy', 'Sentence Transformers', 'all-mpnet-base-v2'],
      },
      {
        category: 'Modeling',
        items: ['scikit-learn', 'OpenAI API'],
      },
      {
        category: 'Data',
        items: ['Google Trends', 'BigQuery', 'Apple Ads API'],
      },
      {
        category: 'Languages',
        items: ['Python'],
      },
    ],
    sections: [
      {
        title: 'The Problem',
        content: `
          <p>Apple Ads advertisers need a steady supply of new keywords. Each keyword has to describe what the app does and match what people type into App Store search. Finding keywords by hand is slow, and the work does not scale to dozens of apps in many markets.</p>
          <p class="mt-4">Google Trends is a large public source of search demand. Its queries are written for a web search engine, so they are long, often phrased as questions, and many of them are about a different subject that shares a few words with the app.</p>
          <p class="mt-4">The system therefore has to decide, for every candidate, whether the keyword is relevant to this specific app. Relevancy has three parts: the keyword has to be on the app's <strong>topic</strong>, it has to belong to the app's <strong>domain</strong>, and the person searching has to have the <strong>intent</strong> to use an app like this one. Semantic similarity to the app description measures the first part well and the other two parts poorly.</p>
        `,
      },
      {
        title: 'My Contribution',
        content: `
          <p>I designed and built the keyword mining pipeline in Catchbase: candidate generation, the NLP processing, the embedding-based relevancy model and the LLM checks. I also built the automations that add the selected keywords to live Apple Ads campaigns.</p>
        `,
      },
      {
        title: 'Pipeline Overview',
        content: `
          <p>The pipeline starts from the app's store listing. An LLM reads the name, description and genres and writes 30 seed keywords, together with two lists of context terms: one describes the app's purpose and one lists unrelated domains. The seeds go to Google Trends, which returns related search queries. The NLP step turns these queries into keyword candidates, and the embedding model scores each candidate against the app. An LLM then reviews the candidates above the score threshold. Keywords that pass every check become seeds for the next round, for up to eight rounds.</p>
        `,
        media: [
          {
            type: 'image',
            src: '/projects/keyword-mining/pipeline.png',
            alt: 'Keyword mining pipeline',
            caption: 'Steps 5 and 6 decide relevancy.',
          },
        ],
      },
      {
        title: 'From Web Queries to App Store Keywords',
        content: `
          <p>A web query is often a full question, while App Store searches are short phrases of one to four words. The NLP step uses spaCy to turn one into the other in four stages.</p>
          <ol class="list-decimal pl-6 mt-4 space-y-2">
            <li><strong>Cleaning.</strong> Regular expressions remove platform words ("app", "ios", "download", "free") and years. spaCy's part-of-speech tags then remove the opening words of a question, such as "how to" or "where can i", up to the first content word.</li>
            <li><strong>Noun phrases and lemmas.</strong> Noun chunks from the dependency parse keep multi-word concepts such as "world food programme" together. Nouns and verbs are also added as lemmas, so "refugees" also produces "refugee".</li>
            <li><strong>N-grams.</strong> The step adds every single word and every two-word sequence after stop words and very short words are removed. The cleaned query itself is kept when it has at most four words.</li>
            <li><strong>Length filter.</strong> Candidates of one or two words become short-tail keywords, and candidates of three or four words become long-tail keywords. Longer candidates are dropped.</li>
          </ol>
          <div class="mt-4 overflow-x-auto">
            <table class="min-w-full border border-neutral-200 rounded-lg overflow-hidden">
              <thead class="bg-neutral-100">
                <tr>
                  <th class="px-4 py-3 text-left text-sm font-semibold text-neutral-900">Google query</th>
                  <th class="px-4 py-3 text-left text-sm font-semibold text-neutral-900">After cleaning</th>
                  <th class="px-4 py-3 text-left text-sm font-semibold text-neutral-900">Keyword candidates</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-neutral-200">
                <tr>
                  <td class="px-4 py-3 text-sm text-neutral-700">how to donate food to people in need</td>
                  <td class="px-4 py-3 text-sm text-neutral-700">donate food to people in need</td>
                  <td class="px-4 py-3 text-sm text-neutral-700">donate, donate food, food, food people, need, people, people need</td>
                </tr>
                <tr>
                  <td class="px-4 py-3 text-sm text-neutral-700">where can i donate money for refugees 2025</td>
                  <td class="px-4 py-3 text-sm text-neutral-700">donate money for refugees</td>
                  <td class="px-4 py-3 text-sm text-neutral-700">donate, donate money, donate money for refugees, money, money refugees, refugee, refugees</td>
                </tr>
                <tr>
                  <td class="px-4 py-3 text-sm text-neutral-700">what is the world food programme</td>
                  <td class="px-4 py-3 text-sm text-neutral-700">world food programme</td>
                  <td class="px-4 py-3 text-sm text-neutral-700">food, food programme, programme, world, world food, world food programme</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p class="mt-2 text-sm text-neutral-600">Output of the production processor for example queries.</p>
          <p class="mt-4">This step favors recall. The three queries above produced 20 candidates, and some of them carry no meaning on their own, such as "food people" or "money refugees". The relevancy checks later in the pipeline filter this noise.</p>
        `,
      },
      {
        title: 'Sentence Embeddings',
        content: `
          <p>Every text in the pipeline is mapped into one vector space with the <code>all-mpnet-base-v2</code> sentence-transformer model. The model produces 768-dimensional vectors and was trained with a contrastive objective on more than one billion sentence pairs, so texts with similar meaning end up close together even when they share no words. All vectors are L2-normalized, so the dot product of two vectors equals their cosine similarity, and a whole batch of keywords is scored with one matrix multiplication.</p>
          <p class="mt-4">The pipeline uses this space in three places. It scores keyword candidates against the app, it picks the Google Trends categories closest to the app, and it ranks competitor apps by the similarity of their store descriptions. For a charity app, the closest of the 1,133 Trends categories were "Poverty &amp; Hunger" and "Charity &amp; Philanthropy".</p>
          <p class="mt-4">The map below shows the space for 5,000 keywords mined for a charity app. Most keywords form clear topics around the app, such as donations, charity organizations, food aid, famine and volunteering. Two groups sit outside the app's domain: phones and devices ("iphone 16", "sim card") and news and general terms ("al jazeera news", "nobel peace prize 2025").</p>
        `,
        media: [
          {
            type: 'image',
            src: '/projects/keyword-mining/embedding_map.png',
            alt: 'Embedding map of a charity app\'s keywords',
            caption: 'A t-SNE projection of 5,000 keywords, colored by the relevancy score from the next section. Topic labels come from k-means clusters on the full vectors, named after reading their keywords.',
          },
        ],
      },
      {
        title: 'Adding App Context',
        content: `
          <p>A store description also covers features, payments and the company, and all of that text affects the description vector. Many search queries also share words with the app's topic while they come from another domain. To add context, an LLM writes two lists of about 30 terms for each app. For a charity app, the purpose list included "charity", "donation", "hunger relief" and "food aid". The negative list included "restaurant", "food delivery", "news", "social media" and "shopping". Each list is embedded as one text, which gives a purpose vector and a negative vector next to the description vector.</p>
          <p class="mt-4">The score combines the three cosine similarities:</p>
          <pre class="mt-4 p-4 bg-neutral-100 rounded-lg text-sm overflow-x-auto"><code>score = cos(keyword, description)
      + 0.4 × cos(keyword, purpose)
      − 0.6 × cos(keyword, negative)</code></pre>
          <p class="mt-4">The score is min-max scaled to 0–100 within each batch, and keywords below 60 are dropped. The penalty has a higher weight than the boost to favor precision, because irrelevant keywords spend budget.</p>
          <figure class="mt-4 rounded-xl overflow-hidden border border-neutral-200">
            <img src="/projects/keyword-mining/context_rerank.png" alt="Relevancy scores of example keywords with and without context" class="w-full" />
            <figcaption class="px-4 py-2 bg-neutral-50 text-sm text-neutral-600 text-center">Example keywords for a charity app. The score is each keyword's rank among 9,873 keywords for the app, scaled to 0–100.</figcaption>
          </figure>
          <p class="mt-4">The context moved keywords in the expected direction. With description similarity alone, "starbucks", "social media" and "technology news" scored between 66 and 74 for the charity app. They lie close to the negative vector, and context lowered their scores to between 4 and 22. Keywords that converted in campaigns lie close to the purpose vector and moved up: "uae zakat fund" rose from 40 to 68.</p>
          <p class="mt-4">Context does not capture intent. "food bank news" and "global hunger index 2025" scored 100 with both methods. They match the topic and the domain, and their wording suggests a search for information without a plan to donate. Sentence embeddings measure what a phrase is about and carry little signal about why someone searches it. For this reason, an LLM reviews every keyword above the threshold. It reads the app description and judges, in batches of 20, whether each keyword is worth bidding on for this app.</p>
          <p class="mt-4">For other languages, a multilingual model first drops weak candidates in the original language, so fewer keywords need translation before the English score.</p>
        `,
      },
      {
        title: 'Evaluation',
        content: `
          <p>I tested the score in two ways.</p>
          <p class="mt-4"><strong>Keyword clusters.</strong> I grouped the 5,000 charity-app keywords into 10 clusters with k-means on the full vectors. I then compared each cluster's average score with the flags from a later review in Catchbase, where 14% of the keywords were marked as irrelevant. In the "Phones and devices" cluster, which has an average score of 5, the review flagged 73% of keywords. In the "Food aid and food banks" cluster, which has an average score of 80, it flagged 2%.</p>
          <figure class="mt-4 rounded-xl overflow-hidden border border-neutral-200">
            <img src="/projects/keyword-mining/cluster_flag_rate.png" alt="Share of flagged keywords by cluster" class="w-full" />
            <figcaption class="px-4 py-2 bg-neutral-50 text-sm text-neutral-600 text-center">Each circle is one k-means cluster, and its size shows the number of keywords.</figcaption>
          </figure>
          <p class="mt-6"><strong>Conversion.</strong> I scored 2,047 search terms that users typed and that triggered ads for 9 apps. Apple's search matching produced these terms, so the relevancy model had no part in selecting them. I split each app's terms into five equal groups by score. Terms in the highest group converted from tap to install at <strong>82%</strong>, compared with <strong>45%</strong> in the lowest group. That is 1.8× higher, and 8 of the 9 apps showed the same direction. With the context terms, this ratio between the highest and lowest group rose from 1.67× to 1.83×. The Spearman correlation between score and conversion rate also improved in 7 of the 9 apps.</p>
        `,
        media: [
          {
            type: 'image',
            src: '/projects/keyword-mining/conversion_by_score.png',
            alt: 'Tap-to-install rate by relevancy score group',
            caption: 'Search terms from English-speaking markets over 12 months, each with at least 5 taps and with brand terms removed. Together they have 575k taps and 412k installs.',
          },
        ],
      },
      {
        title: 'Impact',
        content: `
          <p>The pipeline has mined 661k keyword records for 42 apps in 79 markets. Automations added 43k of these keywords to live Apple Ads campaigns. About 470k installs were attributed to those keywords, which is 61% of all installs in those campaigns.</p>
        `,
      },
      {
        title: 'Limitations',
        content: `
          <ul class="list-disc pl-6 space-y-2">
            <li>Tap-to-install rate also depends on bids, ad position and the store listing, so the evaluation shows an association. The install figure counts installs attributed to mined keywords. Measuring incremental installs would need a holdout test.</li>
            <li>Min-max scaling makes each score relative to its batch, so the same keyword can get a different score in another batch.</li>
            <li>The multilingual pre-filter and the English model agree only moderately, with a Spearman correlation of 0.29 to 0.60 across 6 apps. The pre-filter therefore drops some keywords that the English model would keep.</li>
          </ul>
        `,
      },
    ],
    links: {},
  },
};

/**
 * Helper function to get project details by title (case-insensitive, partial match)
 */
export function getProjectDetails(title: string): ProjectDetails | null {
  // Direct ID lookup
  const normalizedId = title.toLowerCase().replace(/[^a-z0-9]/g, '');
  if (projectDetails[normalizedId]) {
    return projectDetails[normalizedId];
  }
  
  // Search by title
  const found = Object.values(projectDetails).find(
    p => p.title.toLowerCase().includes(title.toLowerCase()) ||
         title.toLowerCase().includes(p.title.toLowerCase())
  );
  
  return found || null;
}

