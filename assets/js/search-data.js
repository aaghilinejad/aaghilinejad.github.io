// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-papers",
          title: "Papers",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-patents",
          title: "Patents",
          description: "Inventions and technologies developed as a result of our research.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/patents/";
          },
        },{id: "nav-research",
          title: "Research",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-openings",
          title: "Openings",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/openings/";
          },
        },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-our-paper-aortic-stretch-and-recoil-create-wave-pumping-effect-the-second-heart-in-the-systemic-circulation-with-c-bilgi-h-geng-amp-amp-n-pahlevan-has-been-published-at-inteface",
          title: 'Our paper “Aortic stretch and recoil create wave-pumping effect: the second heart in...',
          description: "",
          section: "News",},{id: "news-our-paper-a-spectral-machine-learning-approach-to-derive-central-aortic-pressure-waveforms-from-a-brachial-cuff-with-a-tamborini-amp-amp-m-gharib-has-been-published-at-pnas",
          title: 'Our paper “A spectral machine learning approach to derive central aortic pressure waveforms...',
          description: "",
          section: "News",},{id: "news-our-paper-power-frequency-relationship-of-wave-dynamics-in-fluid-filled-compliant-tubes-with-f-amlani-amp-amp-m-gharib-has-been-published-at-physical-review-fluids",
          title: 'Our paper “Power-frequency relationship of wave dynamics in fluid-filled compliant tubes” (with F....',
          description: "",
          section: "News",},{id: "news-our-paper-decoding-vascular-age-from-brachial-waveform-morphology-via-machine-learning-and-model-based-data-augmentation-with-a-tamborini-amp-amp-m-gharib-has-been-published-at-machine-learning-health",
          title: 'Our paper “Decoding vascular age from brachial waveform morphology via machine learning and...',
          description: "",
          section: "News",},{id: "news-our-paper-machine-learning-reconstruction-of-left-ventricular-pressure-from-peripheral-waveforms-with-a-tamborini-r-matthews-amp-amp-m-gharib-has-been-published-at-jacc-advances",
          title: 'Our paper “Machine learning reconstruction of left ventricular pressure from peripheral waveforms” (with...',
          description: "",
          section: "News",},{id: "news-our-paper-pulseai-an-automated-machine-learning-based-augmentation-index-detector-for-arterial-stiffness-monitoring-from-cuff-based-measurements-with-a-tamborini-amp-amp-m-gharib-has-been-published-at-biomedical-signal-processing-and-control",
          title: 'Our paper “PulseAI: An automated machine learning-based augmentation index detector for arterial stiffness...',
          description: "",
          section: "News",},{id: "news-prof-aghilinejad-received-the-american-heart-association-aha-career-development-award-to-support-his-project-a-fluid-dynamics-approach-to-the-development-of-next-generation-left-ventricular-assist-devices-read-the-uc-merced-news-story",
          title: 'Prof. Aghilinejad received the American Heart Association (AHA) Career Development Award to support...',
          description: "",
          section: "News",},{id: "news-our-paper-spectral-inference-of-arterial-stiffness-from-a-single-distal-velocity-waveform-with-m-s-chahal-has-been-published-at-pnas-nexus",
          title: 'Our paper “Spectral inference of arterial stiffness from a single distal velocity waveform”...',
          description: "",
          section: "News",},{id: "news-our-paper-a-physics-informed-peripheral-hemodynamic-digital-twin-for-personalized-estimation-of-arterial-stiffness-with-a-tamborini-f-amlani-amp-amp-m-gharib-has-been-published-at-npj-digital-medicine",
          title: 'Our paper “A physics-informed peripheral hemodynamic digital twin for personalized estimation of arterial...',
          description: "",
          section: "News",},{id: "news-our-paper-pulsatile-flow-in-a-compliant-tube-with-a-nonlinear-wall-law-has-been-published-at-journal-of-fluid-mechanics",
          title: 'Our paper “Pulsatile flow in a compliant tube with a nonlinear wall law”...',
          description: "",
          section: "News",},{id: "projects-project-1",
          title: 'project 1',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-project-2",
          title: 'project 2',
          description: "a project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-project-3-with-very-long-name",
          title: 'project 3 with very long name',
          description: "a project that redirects to another website",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-project-4",
          title: 'project 4',
          description: "another without an image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{id: "projects-project-5",
          title: 'project 5',
          description: "a project with a background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project/";
            },},{id: "projects-project-6",
          title: 'project 6',
          description: "a project with no image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_project/";
            },},{id: "projects-project-7",
          title: 'project 7',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_project/";
            },},{id: "projects-project-8",
          title: 'project 8',
          description: "an other project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_project/";
            },},{id: "projects-project-9",
          title: 'project 9',
          description: "another project with an image 🎉",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_project/";
            },},];
