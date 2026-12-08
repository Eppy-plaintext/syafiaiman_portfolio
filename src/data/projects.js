import bounceAiGenerationImage from '../assets/projects/bounce/bounce-ai-generation.png';
import bounceHomeImage from '../assets/projects/bounce/bounce-home.png';
import bounceItineraryImage from '../assets/projects/bounce/bounce-itinerary.png';
import bouncePlannerImage from '../assets/projects/bounce/bounce-planner.png';
import cindysenseArchitectureImage from '../assets/projects/cindysense/cindysense-architecture.webp';
import cindysenseCoverImage from '../assets/projects/cindysense/cindysense-cover.png';
import cindysenseCoachingImage from '../assets/projects/cindysense/cindysense-coaching.webp';
import cindysenseLiveImage from '../assets/projects/cindysense/cindysense-live.webp';
import cindysensePerformanceImage from '../assets/projects/cindysense/cindysense-performance.webp';
import jetCleanVsNoisyImage from '../assets/projects/jet-engine/clean-vs-noisy-prediction.png';
import jetHealthIndexImage from '../assets/projects/jet-engine/health-index-prediction.png';
import jetSensorCorrelationImage from '../assets/projects/jet-engine/sensor-correlation-heatmap.png';
import jetSensorTrendsImage from '../assets/projects/jet-engine/normalized-sensor-trends.png';
import securityAutomationProcessingImage from '../assets/projects/security-incident-automation/automation-processing.png';
import securityAttackCorrelationImage from '../assets/projects/security-incident-automation/attack-correlation.png';
import securityKqlDetectionImage from '../assets/projects/security-incident-automation/kql-detection.png';
import securityServiceNowIncidentsImage from '../assets/projects/security-incident-automation/servicenow-incidents.png';
import actualVsPredictedImage from '../assets/projects/wildfire/actual-vs-predicted.png';
import confusionMatrixImage from '../assets/projects/wildfire/confusion-matrix.png';
import noWildfireSampleImage from '../assets/projects/wildfire/no-wildfire-sample.png';
import residualErrorImage from '../assets/projects/wildfire/residual-error.png';
import trainingValidationLossImage from '../assets/projects/wildfire/training-validation-loss.png';
import wildfireSampleImage from '../assets/projects/wildfire/wildfire-sample.png';

// Display projects in portfolio order.
export const projects = [
  {
    id: 'cindysense',
    cardTitle: 'CindySense',
    cardSubtitle: 'IoT workout monitoring & personal training',
    cardSummary:
      'Webcam rep tracking, a live React dashboard, and oneM2M workout data connected through FastAPI and TinyIoT.',
    cardImage: {
      src: cindysenseCoverImage,
      alt: 'CindySense cover with a pull-up bar, kettlebell, jump rope and the Cindy Sense title',
      width: 900,
      height: 675,
    },
    title: 'CindySense – IoT Workout Monitoring and Personal Training System',
    status: 'oneM2M IoT Hackathon',
    description:
      'CindySense is a webcam-based workout tracking system for the 20-minute Cindy workout: 5 pull-ups, 10 push-ups, and 15 squats per round. It uses OpenCV and MediaPipe to detect repetitions, with a FastAPI backend and dashboard for live workout monitoring. The system integrates with TinyIoT using oneM2M over HTTP, with resources for workout data, access controls, resource discovery, and subscription notifications. CindyPT uses workout summaries to support training plans and recommendations.',
    detailsActionLabel: 'View Project',
    technologies: ['Python', 'OpenCV', 'MediaPipe', 'FastAPI', 'React', 'TinyIoT', 'oneM2M', 'HTTP'],
    technologyLimit: 8,
    screenshot: cindysenseCoverImage,
    screenshotAlt: 'CindySense workout cover with a pull-up bar, kettlebell, and jump rope',
    screenshotFit: 'cover',
    githubUrl: 'https://github.com/Eppy-plaintext/CindySense',
    videoUrl: 'https://youtu.be/pHXQ2qBXmls?si=lAehGolIz6CqBbQP',
    externalLink: {
      href: 'https://www.hackster.io/Eppy-plaintext/cindysense-2026-onem2m-international-hackathon-693519',
      label: 'Read the Hackster project',
    },
    screenshots: [
      {
        src: cindysenseLiveImage,
        width: 2048,
        height: 1047,
        alt: 'Live workout dashboard showing the 20-minute countdown, the current round, and per-exercise rep counts',
        caption: 'Live workout timer and round tracker',
      },
      {
        src: cindysensePerformanceImage,
        width: 2048,
        height: 918,
        alt: 'Voice coach controls and detected rep pace for pull-ups, push-ups, and squats, with tracking-quality indicators',
        caption: 'Voice coaching and rep pace',
      },
      {
        src: cindysenseCoachingImage,
        width: 2048,
        height: 1146,
        alt: 'CindyPT goal editor, selected workout totals, and rule-based training and recovery recommendations',
        caption: 'CindyPT goals and recommendations',
      },
    ],
    details: {
      overview:
        'My three-person hackathon team built CindySense so athletes can focus on the workout while a webcam counts their reps. The goal is to complete as many rounds as possible in 20 minutes, with 5 pull-ups, 10 push-ups, and 15 squats in each round. The React dashboard shows live progress, and CindyPT helps plan future sessions using completed workouts.',
      architecture: {
        src: cindysenseArchitectureImage,
        width: 740,
        height: 379,
        alt: 'CindySense architecture showing local pose detection, oneM2M events in TinyIoT, FastAPI, and the React dashboard and CindyPT',
        caption: 'CindySense high-level system architecture',
      },
      backendSections: [
        {
          title: 'Live tracking and the FastAPI backend',
          description:
            'OpenCV captures webcam frames, and MediaPipe tracks pose landmarks locally. Exercise-specific rules count reps and send workout events to TinyIoT over HTTP using oneM2M. FastAPI handles subscription notifications and serves rep counts, completed rounds, and session timing to the React dashboard.',
        },
        {
          title: 'Workout history and CindyPT',
          description:
            'TinyIoT stores rep events, session summaries, goals, and training plans in oneM2M resources. Resource discovery locates workout containers, and access-control policies regulate who can read or write them. FastAPI retrieves completed sessions for workout history. CindyPT combines a saved summary with the user’s goal to generate rule-based training and recovery recommendations.',
        },
      ],
      prototypes:
        'The diagram also shows three hackathon prototypes: federated learning, multi-access edge computing (MEC), and AI agent workflows using the Model Context Protocol (MCP). The live workout and coaching flow runs independently of these extensions.',
    },
  },
  {
    id: 'security-incident-automation',
    cardSummary:
      'KQL detections become correlated, duplicate-protected ServiceNow incidents through a Python automation workflow.',
    cardImage: {
      src: securityKqlDetectionImage,
      alt: 'KQL failed-login detection query and results in Azure Data Explorer',
      width: 1222,
      height: 676,
    },
    title: 'Security Incident Automation',
    subtitle: 'Automated Detection, Correlation & Incident Response Workflow',
    description:
      'Security Incident Automation is a defensive cybersecurity project that automates security detection and incident-handling workflows using Azure Data Explorer, KQL, Python, and ServiceNow. It applies concepts related to my Computer and Information Security studies through practical security automation.',
    status: 'Cybersecurity Project',
    detailsActionLabel: 'View Project',
    technologies: [
      'Python',
      'KQL',
      'Azure Data Explorer',
      'ServiceNow',
      'REST API',
      'JSON',
      'Security Automation',
      'Event Correlation',
      'Incident Response',
    ],
    screenshot: '',
    screenshotPlaceholder: 'Security automation workflow',
    cover: {
      type: 'security-workflow',
      label: 'Cybersecurity / Security Automation',
      steps: [
        'Azure Data Explorer',
        'KQL Detection',
        'Python Automation',
        'Correlation',
        'ServiceNow',
      ],
    },
    screenshots: [
      {
        src: securityKqlDetectionImage,
        alt: 'KQL failed-login detection query and results in Azure Data Explorer',
        label: 'KQL Detection Rule in Azure Data Explorer',
      },
      {
        src: securityAutomationProcessingImage,
        alt: 'Python security incident automation processing detections and skipping duplicate events',
        label: 'Python Security Automation Execution',
      },
      {
        src: securityAttackCorrelationImage,
        alt: 'Terminal output showing a correlated cybersecurity attack chain',
        label: 'Correlated Attack Chain',
      },
      {
        src: securityServiceNowIncidentsImage,
        alt: 'ServiceNow incident list containing security incidents created by the automation workflow',
        label: 'Automatically Created ServiceNow Incidents',
      },
    ],
    githubUrl: 'https://github.com/Eppy-plaintext/security-incident-automation',
    liveDemoUrl: '',
    keyFeatures: [
      'Queries security-event data with KQL detection rules',
      'Processes and correlates detections through Python automation',
      'Protects against duplicate incident creation with local runtime state',
      'Creates ServiceNow incidents through REST API integration',
      'Connects Computer and Information Security coursework with defensive automation practice',
    ],
    details: {
      category: 'Cybersecurity \u2022 Security Automation \u2022 Defensive Security',
      labNotice:
        'Lab / portfolio implementation for demonstrating defensive security engineering concepts.',
      overview:
        'Security Incident Automation is a defensive cybersecurity project that automates security detection and incident-handling workflows using Azure Data Explorer, KQL, Python, and ServiceNow. Security events are queried using KQL detection rules, processed and correlated through Python, protected against duplicate incident creation, and converted into ServiceNow incidents through REST API integration.',
      problem:
        'Security teams often need to review repeated suspicious events, identify related activity, avoid duplicate incident records, and document qualified detections. This project practices those workflow pieces in a controlled lab setting suitable for an undergraduate portfolio project.',
      architecture: [
        'Azure Data Explorer',
        'KQL Detection',
        'Python Automation',
        'Duplicate Protection',
        'Attack Correlation',
        'ServiceNow Incidents',
      ],
      endToEnd: [
        'Security Event',
        'KQL detects suspicious behavior',
        'Python retrieves detection',
        'Detection checked for duplicates',
        'Related activity correlated',
        'Qualified detection prepared',
        'ServiceNow REST API',
        'Incident created',
      ],
      attackChain: [
        'Credential Attack',
        'Account Creation',
        'Privilege Escalation',
        'Service Installation',
        'Scheduled Task Creation',
        'Process Activity',
      ],
      images: {
        kqlDetection: {
          src: securityKqlDetectionImage,
          alt: 'KQL failed-login detection query and results in Azure Data Explorer',
          caption: 'KQL Detection Rule in Azure Data Explorer',
        },
        automationProcessing: {
          src: securityAutomationProcessingImage,
          alt: 'Python security incident automation processing detections and skipping duplicate events',
          caption: 'Python Security Automation Execution',
        },
        attackCorrelation: {
          src: securityAttackCorrelationImage,
          alt: 'Terminal output showing a correlated cybersecurity attack chain',
          caption: 'Correlated Attack Chain',
        },
        serviceNowIncidents: {
          src: securityServiceNowIncidentsImage,
          alt: 'ServiceNow incident list containing security incidents created by the automation workflow',
          caption: 'Automatically Created ServiceNow Incidents',
        },
      },
      sections: {
        kqlDetection:
          'The detection rule searches Windows failed-login events, summarizes repeated failures by username and source, and filters activity that reaches the configured threshold.',
        automationProcessing:
          'Python automation retrieves detection results, evaluates them, logs the processing run, and prepares eligible security events for incident handling.',
        duplicateProtection:
          'The automation keeps track of processed detections in local runtime state so repeated runs can skip previously handled events instead of creating duplicate ServiceNow incidents.',
        attackCorrelation:
          'The project correlates related activity into an attack-chain view so multiple security events can be understood as connected behavior instead of isolated alerts.',
        serviceNow:
          'Qualified detections are converted into ServiceNow incidents through REST API integration, including incident records for failed login activity, repeated account creation, privileged group modification, service installation, scheduled task creation, and suspicious process activity.',
      },
      automationSummary: [
        'Created incidents: 0',
        'Skipped duplicates: 6',
        'Failed: 0',
      ],
      kqlHighlights: [
        'Windows Event ID 4625 failed-login detection',
        'Summarizes failed attempts by username and source',
        'Filters repeated failures that meet the threshold',
      ],
      serviceNowIncidentTypes: [
        'Failed login activity',
        'Repeated account creation',
        'Privileged group modification',
        'Service installation',
        'Scheduled task creation',
        'Suspicious process activity',
      ],
      conceptCards: [
        {
          title: 'Detection Engineering',
          description: 'KQL rules identify suspicious security-event patterns.',
        },
        {
          title: 'Security Automation',
          description: 'Python automates detection retrieval, processing, and incident preparation.',
        },
        {
          title: 'Event Correlation',
          description: 'Related security events are grouped into a clearer attack-chain view.',
        },
        {
          title: 'Duplicate Protection',
          description: 'Runtime state helps prevent repeated incident creation for the same detection.',
        },
        {
          title: 'Incident Response Integration',
          description: 'ServiceNow REST API calls turn qualified detections into incident records.',
        },
        {
          title: 'Logging',
          description: 'Processing summaries make each automation run easier to review.',
        },
      ],
      techGroups: [
        { title: 'Detection', items: ['Azure Data Explorer', 'KQL'] },
        { title: 'Automation', items: ['Python', 'azure-kusto-data', 'azure-identity'] },
        { title: 'Incident Management', items: ['ServiceNow'] },
        { title: 'Integration', items: ['REST API', 'JSON', 'requests'] },
        { title: 'Identity & Scheduling', items: ['Microsoft Entra ID', 'Service principal authentication', 'Windows Task Scheduler'] },
      ],
      built: [
        'KQL detection rules for security-event patterns',
        'Python detection automation connected to Azure Data Explorer',
        'Duplicate detection protection for repeat automation runs',
        'Attack-correlation logic for related security activity',
        'ServiceNow REST API integration for incident creation',
        'Logging and automation run summaries',
      ],
      learned: [
        'Writing and testing KQL detections against security-event data',
        'Building Python automation for defensive security workflows',
        'Handling REST API integration with incident-management tooling',
        'Designing duplicate handling for repeatable automation runs',
        'Correlating security events into an end-to-end incident narrative',
      ],
    },
  },
  {
    id: 'bounce',
    cardSummary:
      'A full-stack trip planner with Gemini-generated itineraries, Google OAuth, PostgreSQL storage, and PDF export.',
    cardImage: {
      src: bounceHomeImage,
      alt: 'Bounce trip-planning homepage with a Tokyo street background and Plan Trip form',
      width: 1881,
      height: 852,
    },
    title: 'Bounce',
    subtitle: 'AI-Powered Travel Itinerary Generator',
    description:
      "Bounce is an AI-powered travel planning application that generates personalized day-by-day itineraries based on a user's destination, budget, number of travelers, trip duration, interests, and preferred travel style.",
    status: 'Full-Stack / AI Integration',
    priority: 'active',
    detailsActionLabel: 'View Project',
    technologies: [
      'Python',
      'PostgreSQL',
      'Gemini API',
      'Google OAuth',
      'HTML',
      'CSS',
      'JavaScript',
      'Render',
      'Neon',
    ],
    screenshot: bounceHomeImage,
    screenshotAlt: 'Bounce AI travel planner landing page',
    screenshotFit: 'contain',
    screenshotPlaceholder: 'Bounce landing page',
    screenshots: [
      {
        src: bounceHomeImage,
        alt: 'Bounce AI travel planner landing page',
        label: 'Bounce Landing Page',
      },
      {
        src: bouncePlannerImage,
        alt: 'Bounce trip configuration form with destination, budget, travelers, interests and travel style',
        label: 'Personalized Trip Configuration',
      },
      {
        src: bounceAiGenerationImage,
        alt: 'Bounce generating a travel itinerary using AI',
        label: 'AI-Powered Generation',
      },
      {
        src: bounceItineraryImage,
        alt: 'Bounce generated day-by-day travel itinerary with budget breakdown',
        label: 'AI-Generated Day-by-Day Itinerary',
      },
    ],
    githubUrl: 'https://github.com/Eppy-plaintext/Bounce',
    liveDemoUrl: '',
    keyFeatures: [
      'AI-generated travel itineraries',
      'Destination selection',
      'Budget-based itinerary generation',
      'Trip duration customization',
      'Number of travelers',
      'Multiple currency options',
      'Google authentication',
      'Saved trips',
      'Itinerary management',
      'PDF export',
      'Cloud deployment',
    ],
    details: {
      overview:
        'Bounce was built to simplify travel planning by allowing users to describe their trip requirements and receive a structured itinerary generated with AI. Users can configure their destination, budget, currency, number of travelers, trip duration, interests, and travel style before generating their itinerary. The project combines AI-generated recommendations with trip planning, budget allocation, authentication, saved trips, and itinerary management. I developed it as a student software project focused on practical web development and AI API integration.',
      flow: [
        'Choose Destination',
        'Configure Trip',
        'Select Interests & Budget Style',
        'Generate with AI',
        'Receive Personalized Itinerary',
        'Save / Edit / Export',
      ],
      sections: {
        landingPage:
          'The landing page provides quick access to the AI trip planner and allows users to begin planning by entering a destination.',
        tripConfiguration:
          'Users can customize their trip by providing travel preferences that are used to guide itinerary generation.',
        aiGeneration:
          "Bounce integrates the Gemini API to generate itinerary recommendations based on the user's trip configuration.",
        itinerary:
          'The generated itinerary can include day-by-day activities, activity times, estimated activity costs, a trip budget breakdown, and transportation information. The itinerary screen also includes Save, Rename, Edit, and Export PDF actions.',
      },
      images: {
        home: {
          src: bounceHomeImage,
          alt: 'Bounce AI travel planner landing page',
          caption: 'Bounce Landing Page',
        },
        planner: {
          src: bouncePlannerImage,
          alt: 'Bounce trip configuration form with destination, budget, travelers, interests and travel style',
          caption: 'Personalized Trip Configuration',
        },
        aiGeneration: {
          src: bounceAiGenerationImage,
          alt: 'Bounce generating a travel itinerary using AI',
          caption: 'AI-Powered Generation',
        },
        itinerary: {
          src: bounceItineraryImage,
          alt: 'Bounce generated day-by-day travel itinerary with budget breakdown',
          caption: 'AI-Generated Day-by-Day Itinerary',
        },
      },
      plannerOptions: [
        'Destination',
        'Total budget',
        'Currency',
        'Number of travelers',
        'Trip duration',
        'Trip name',
        'Interests',
        'Budget style',
        'Places the user wants to visit',
      ],
      itineraryHighlights: [
        'Day-by-day activities',
        'Activity times',
        'Estimated activity costs',
        'Trip budget breakdown',
        'Transportation information',
        'Save',
        'Rename',
        'Edit',
        'Export PDF',
      ],
      featureCards: [
        {
          title: 'AI-Generated Itineraries',
          description: 'Generate structured travel plans based on user preferences.',
        },
        {
          title: 'Budget-Aware Planning',
          description: "Use the user's overall budget when generating the itinerary and display budget allocation.",
        },
        {
          title: 'Multiple Currencies',
          description: 'Allow users to select different currencies when configuring trips.',
        },
        {
          title: 'Interest-Based Planning',
          description: 'Allow users to specify interests such as food, nature, shopping, culture, family, and nightlife.',
        },
        {
          title: 'Travel Style',
          description: 'Support different budget and travel styles when configuring the itinerary.',
        },
        {
          title: 'User Authentication',
          description: 'Support account authentication with Google OAuth.',
        },
        {
          title: 'Saved Trips',
          description: 'Allow authenticated users to save generated trips.',
        },
        {
          title: 'Itinerary Management',
          description: 'Support saving, renaming, and editing itineraries.',
        },
        {
          title: 'PDF Export',
          description: 'Allow itineraries to be exported as PDF.',
        },
      ],
      architecture: {
        primary: [
          'User',
          'Bounce Web Interface',
          'Python Application',
          'Itinerary Generation',
          'PostgreSQL Database',
          'Saved User / Trip Data',
        ],
        integrations: ['Gemini API', 'Google OAuth'],
      },
      techGroups: [
        { title: 'Frontend', items: ['HTML', 'CSS', 'JavaScript'] },
        { title: 'Backend', items: ['Python'] },
        { title: 'Database', items: ['PostgreSQL', 'Neon'] },
        { title: 'AI', items: ['Gemini API'] },
        { title: 'Authentication', items: ['Google OAuth'] },
        { title: 'Deployment', items: ['Render'] },
      ],
      workedOn: [
        'Integrating an AI API into a web application',
        'Handling user authentication',
        'Connecting a web application to PostgreSQL',
        'Designing user input flows',
        'Generating and displaying structured AI responses',
        'Managing saved trip information',
        'Deploying a web application',
      ],
    },
  },
  {
    id: 'wildfire-detection',
    cardTitle: 'Wildfire detection',
    cardSubtitle: 'CNN classification & burned-area prediction',
    cardSummary:
      'CNN wildfire image classification and burned-area regression, with confusion-matrix evaluation and prediction plots.',
    cardImage: {
      src: confusionMatrixImage,
      alt: 'Wildfire classification confusion matrix showing evaluation results',
      width: 718,
      height: 618,
    },
    title: 'Wildfire Detection & Burned Area Prediction',
    subtitle: 'Machine Learning • CNN • Python',
    description:
      'A machine learning project exploring wildfire detection through image classification and burned-area prediction. The project uses a convolutional neural network (CNN) to distinguish wildfire and non-wildfire images, alongside a regression-based approach for predicting burned area.',
    status: 'In Development',
    priority: 'active',
    detailsActionLabel: 'View Project',
    technologies: ['Python', 'Machine Learning', 'CNN'],
    screenshot: '',
    screenshotPlaceholder: 'Wildfire Detection cover',
    cover: {
      type: 'wildfire-comparison',
      title: 'Wildfire Detection',
      subtitle: 'CNN Image Classification',
      samples: [
        {
          src: wildfireSampleImage,
          alt: 'Wildfire image sample from the project dataset',
          label: 'Wildfire',
        },
        {
          src: noWildfireSampleImage,
          alt: 'No-wildfire image sample from the project dataset',
          label: 'No Wildfire',
        },
      ],
    },
    screenshots: [
      {
        src: wildfireSampleImage,
        alt: 'Wildfire image sample from the project dataset',
        label: 'Wildfire Sample',
      },
      {
        src: noWildfireSampleImage,
        alt: 'No-wildfire image sample from the project dataset',
        label: 'No Wildfire Sample',
      },
      {
        src: confusionMatrixImage,
        alt: 'CNN confusion matrix for wildfire classification evaluation',
        label: 'CNN Confusion Matrix',
      },
      {
        src: trainingValidationLossImage,
        alt: 'CNN training and validation loss graph',
        label: 'CNN Training vs Validation Loss',
      },
      {
        src: actualVsPredictedImage,
        alt: 'Actual vs predicted burned area regression plot',
        label: 'Actual vs Predicted Burned Area',
      },
      {
        src: residualErrorImage,
        alt: 'Residual error plot for burned area regression',
        label: 'Residual Error Plot',
      },
    ],
    githubUrl: 'https://github.com/Eppy-plaintext/wildfire---detection',
    liveDemoUrl: '',
    keyFeatures: [
      'Image-based wildfire classification using a CNN',
      'Evaluation with a displayed confusion matrix',
      'Training and validation loss visualization',
      'Separate burned-area regression analysis',
    ],
    details: {
      overview:
        'This project explores two machine learning tasks related to wildfire analysis: image-based wildfire classification using a convolutional neural network and regression-based prediction of burned area.',
      classificationIntro:
        'The classification component uses a CNN to distinguish wildfire images from no-wildfire images.',
      trainingSummary:
        "Training and validation loss decreased across the recorded epochs, providing a visual representation of the CNN's learning process.",
      burnedAreaOverview:
        "This plot compares the actual log burned-area values with the regression model's predicted values.",
      residualOverview:
        'The residual plot visualizes the differences between predicted and actual values, helping examine the distribution of prediction errors.',
      accuracy: {
        value: '96.2%',
        label: 'Evaluation Accuracy',
        note: 'Calculated from the displayed evaluation confusion matrix.',
        correctPredictions: 6063,
        totalPredictions: 6300,
      },
      cnnArchitecture: [
        { title: 'Input Image', detail: '' },
        { title: 'Conv2D', detail: '3 channels to 32 channels, 3x3 kernel' },
        { title: 'ReLU', detail: '' },
        { title: 'MaxPool2D', detail: '' },
        { title: 'Conv2D', detail: '32 channels to 64 channels, 3x3 kernel' },
        { title: 'ReLU', detail: '' },
        { title: 'MaxPool2D', detail: '' },
        { title: 'Flatten', detail: '' },
        { title: 'Fully Connected', detail: '128 neurons' },
        { title: 'ReLU', detail: '' },
        { title: 'Output', detail: '2 classes' },
        { title: 'Prediction', detail: 'Wildfire / No Wildfire' },
      ],
      images: {
        wildfireSample: {
          src: wildfireSampleImage,
          alt: 'Wildfire image sample from the project dataset',
          caption: 'Wildfire Sample',
        },
        noWildfireSample: {
          src: noWildfireSampleImage,
          alt: 'No-wildfire image sample from the project dataset',
          caption: 'No Wildfire Sample',
        },
        confusionMatrix: {
          src: confusionMatrixImage,
          alt: 'CNN confusion matrix for wildfire classification evaluation',
          caption: 'CNN Confusion Matrix',
        },
        trainingValidationLoss: {
          src: trainingValidationLossImage,
          alt: 'CNN training and validation loss graph',
          caption: 'CNN Training vs Validation Loss',
        },
        actualVsPredicted: {
          src: actualVsPredictedImage,
          alt: 'Actual vs predicted burned area regression plot',
          caption: 'Actual vs Predicted Burned Area',
        },
        residualError: {
          src: residualErrorImage,
          alt: 'Residual error plot for burned area regression',
          caption: 'Residual Error Plot',
        },
      },
    },
  },
  {
    id: 'jet-engine-health',
    cardTitle: 'Jet engine health',
    cardSubtitle: 'Sensor analysis & predictive monitoring',
    cardSummary:
      'A university group project analyzing sensor trends, modelling engine health, and comparing predictions with clean and noisy data.',
    cardImage: {
      src: jetHealthIndexImage,
      alt: 'Jet engine health index with polynomial prediction, alert threshold and alert zone',
      width: 992,
      height: 505,
    },
    title: 'Jet Engine Health Monitoring',
    subtitle: 'Sensor Analysis & Predictive Health Monitoring',
    description:
      'A university group project exploring jet engine health monitoring through sensor data analysis, health-index modelling, and predictive analysis. The project examines how engine sensor measurements change across operating cycles and how these measurements can be used to evaluate engine health.',
    status: 'Group Project',
    badge: 'Group Project',
    priority: 'supporting',
    detailsActionLabel: 'View Project',
    technologies: ['Data Analysis', 'Machine Learning', 'Sensor Analysis', 'Health Index Modelling'],
    screenshot: jetHealthIndexImage,
    screenshotAlt: 'Jet engine health index with polynomial prediction, alert threshold and alert zone',
    screenshotFit: 'contain',
    screenshotPlaceholder: 'Jet engine health index prediction graph',
    screenshots: [
      {
        src: jetHealthIndexImage,
        alt: 'Jet engine health index with polynomial prediction, alert threshold and alert zone',
        label: 'Health Index with Polynomial Prediction and Alert Threshold',
      },
      {
        src: jetSensorTrendsImage,
        alt: 'Normalized jet engine sensor measurements across operating cycles',
        label: 'Normalized Sensor Trends Over Time',
      },
      {
        src: jetSensorCorrelationImage,
        alt: 'Correlation heatmap showing relationships between jet engine sensor measurements',
        label: 'Correlation Heatmap of Engine Sensors',
      },
      {
        src: jetCleanVsNoisyImage,
        alt: 'Comparison of health index predictions using clean and noisy sensor data',
        label: 'Health Index Prediction on Clean vs Noisy Data',
      },
    ],
    githubUrl: 'https://github.com/Eppy-plaintext/Basic-design-group-4',
    liveDemoUrl: '',
    keyFeatures: [
      'Sensor trend analysis across operating cycles',
      'Sensor correlation heatmap',
      'Health-index modelling',
      'Predictive trend comparison',
      'Clean vs noisy data comparison',
    ],
    details: {
      overview:
        'The project analyzes jet engine sensor measurements collected across operating cycles to explore changes in engine condition. Sensor trends and correlations are examined before constructing and analyzing a health index that can be used to represent changes in engine health. This was completed as a university group project.',
      flow: [
        'Engine Sensor Data',
        'Data Preparation',
        'Sensor Trend Analysis',
        'Correlation Analysis',
        'Health Index',
        'Predictive Analysis',
        'Health / Alert Assessment',
      ],
      sections: {
        sensorTrends:
          'Selected sensor measurements are normalized to make their changing patterns easier to compare across engine operating cycles.',
        sensorCorrelation:
          'The correlation heatmap provides a visual overview of relationships between sensor measurements, helping identify variables that move together or in opposite directions.',
        healthIndex:
          "The health index provides a compact representation of engine condition across operating cycles. A fitted trend is compared with the calculated health index, while an alert threshold provides a reference for identifying lower health-index conditions.",
        noisyData:
          'This comparison explores how the prediction behaves when the sensor data contains additional noise, providing a way to examine the stability of the health-index trend under less ideal data conditions.',
      },
      images: {
        sensorTrends: {
          src: jetSensorTrendsImage,
          alt: 'Normalized jet engine sensor measurements across operating cycles',
          caption: 'Normalized Sensor Trends Over Time',
        },
        sensorCorrelation: {
          src: jetSensorCorrelationImage,
          alt: 'Correlation heatmap showing relationships between jet engine sensor measurements',
          caption: 'Correlation Heatmap of Engine Sensors',
        },
        healthIndex: {
          src: jetHealthIndexImage,
          alt: 'Jet engine health index with polynomial prediction, alert threshold and alert zone',
          caption: 'Health Index with Polynomial Prediction and Alert Threshold',
        },
        noisyPrediction: {
          src: jetCleanVsNoisyImage,
          alt: 'Comparison of health index predictions using clean and noisy sensor data',
          caption: 'Health Index Prediction on Clean vs Noisy Data',
        },
      },
      healthIndexHighlights: [
        'Actual Health Index',
        'Predicted / Polynomial Fit',
        'Alert Threshold',
        'Alert Zone',
      ],
      techGroups: [
        { title: 'Analysis', items: ['Data Analysis', 'Sensor Analysis', 'Health Index Modelling'] },
        { title: 'Methods', items: ['Machine Learning', 'Predictive Analysis'] },
        { title: 'Project Type', items: ['University Group Project'] },
      ],
      myContribution: '',
      learned: [
        'Working with multivariate sensor data',
        'Data preprocessing for analysis workflows',
        'Visualizing sensor behavior across operating cycles',
        'Correlation analysis',
        'Health-index analysis',
        'Predictive modelling',
        'Evaluating the effect of noisy data',
        'Working collaboratively on a technical group project',
      ],
    },
  },
];
