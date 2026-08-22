import { 
  Article, 
  HardwareProduct, 
  SoftwareProduct, 
  UnifiedProduct, 
  Project, 
  AutomationSolution, 
  SmartHomeRoom, 
  AgricultureTelemetryData, 
  LabsExperiment, 
  DocSection, 
  MemberProfile, 
  JobOpening, 
  PressRelease, 
  SupportFaq 
} from '../types';

export const AUTHORS = {
  arjun: {
    id: 'auth-01',
    name: 'Dr. Arjun Vane',
    role: 'Head of Systems Architecture',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    bio: 'Pioneering physical computing, spatial intelligence, and deterministic IoT micro-architectures.',
    handle: '@arjunvane'
  },
  elena: {
    id: 'auth-02',
    name: 'Elena Rostova',
    role: 'Lead Material & Industrial Designer',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80',
    bio: 'Sculpting tactile hardware interfaces and minimal liquid glass design languages.',
    handle: '@elenarostova'
  },
  kai: {
    id: 'auth-03',
    name: 'Kai Chen',
    role: 'Principal AI & Robotics Fellow',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    bio: 'Bridging edge compute, neural microcontrollers, and real-time environmental reasoning.',
    handle: '@kaichen'
  }
};

export const SEED_ARTICLES: Article[] = [
  {
    id: 'art-01',
    slug: 'the-next-interface-is-already-here',
    title: 'The Next Interface Is Already Here',
    subtitle: 'Why invisible computing and physical materiality represent the post-screen paradigm.',
    excerpt: 'We explore how tactile materials, ambient sensors, and spatial edge computing dissolve the boundary between user intent and physical execution.',
    coverImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=85',
    category: 'Technology',
    author: AUTHORS.arjun,
    publishedAt: 'October 14, 2026',
    readingTime: '6 min read',
    featured: true,
    tags: ['Interface', 'Spatial AI', 'Hardware', 'Minimalism'],
    pullQuote: 'The highest achievement of technology is not demanding your gaze, but silently anticipating your needs.',
    stats: [
      { label: 'Edge Latency', value: '< 2.4 ms' },
      { label: 'Idle Energy', value: '0.04 mW' },
      { label: 'Sensor Fidelity', value: '99.98%' }
    ],
    content: `
### 01. Beyond the Glass Rectangle
For two decades, modern digital interaction has been constrained by a single physical form: the rectangular slab of backlit glass. While screens provide immense density of information, they demand total visual captivity. At BINZEO, our fundamental thesis is that the computing substrate must expand back into our physical environment.

When a room senses ambient barometric shift, occupancy temperature gradients, and solar angle without requiring an app tap, the interface dissolves. Computing becomes environmental infrastructure.

### 02. Deterministic Edge Intelligence
Ambient systems cannot tolerate the round-trip latency and unpredictable failures of centralized cloud routing. If flipping a switch or triggering a crop valve requires an API round-trip across three oceans, human trust degrades instantly.

Our hardware architecture prioritizes local edge execution. With the BINZEO Core Engine, device clusters negotiate state via encrypted peer-to-peer mesh networks, achieving sub-3ms deterministic response times entirely offline.

### 03. Material Sincerity
Technology should age like precision horology and sculpted aluminum. By combining vapor-deposited titanium alloy chassis with custom liquid glass lenses, BINZEO hardware feels anchored in reality rather than disposable silicon trends.
    `
  },
  {
    id: 'art-02',
    slug: 'inside-the-binzeo-automation-layer',
    title: 'Inside the BINZEO Automation Layer',
    subtitle: 'From sub-millivolt analog sensor readings to coordinated physical orchestration.',
    excerpt: 'An engineering deep dive into the four-stage pipeline powering real-time industrial and home automation.',
    coverImage: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1600&q=85',
    category: 'Automation',
    author: AUTHORS.kai,
    publishedAt: 'November 02, 2026',
    readingTime: '8 min read',
    featured: true,
    tags: ['Automation', 'Logic Engine', 'IoT', 'Controllers'],
    pullQuote: 'Automation is not a script of rigid rules; it is a continuous conversation between reality and intention.',
    stats: [
      { label: 'Throughput', value: '45,000 evt/s' },
      { label: 'Bus Stability', value: '99.999%' },
      { label: 'Failover Window', value: '< 100 μs' }
    ],
    content: `
### The Quad-Phase Signal Pipeline
Traditional smart home hubs fail because they treat events as disparate webhooks. BINZEO implements a unified Four-Stage State Machine:

1. **INPUT STAGE**: Multi-spectral photonics, thermal arrays, and capacitive sensors sample raw phenomena at up to 10 kHz.
2. **PROCESS STAGE**: Onboard dual-core RISC-V DSP filters electrical noise, evaluates checksums, and synchronizes temporal clocks.
3. **INTELLIGENCE STAGE**: Edge neural weights infer contextual intent (e.g. distinguishing a sleeping pet from an active child).
4. **OUTPUT STAGE**: Solid-state zero-cross relays, opto-isolated PWM drivers, and high-frequency actuators execute smooth physical changes.
    `
  },
  {
    id: 'art-03',
    slug: 'the-future-of-connected-agriculture',
    title: 'The Future of Connected Agriculture',
    subtitle: 'How precision telemetry and soil intelligence are reshaping crop yield sustainability.',
    excerpt: 'Deploying solar-powered environmental nodes across arid farmland to conserve 42% irrigation water while boosting harvest index.',
    coverImage: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1600&q=85',
    category: 'Agriculture',
    author: AUTHORS.arjun,
    publishedAt: 'December 08, 2026',
    readingTime: '5 min read',
    featured: false,
    tags: ['Agriculture', 'Soil Sensor', 'IoT', 'Sustainability'],
    pullQuote: 'When soil speaks in real-time telemetry, every drop of water becomes a calculated gift.',
    stats: [
      { label: 'Water Conserved', value: '-42.3%' },
      { label: 'Yield Increase', value: '+28.6%' },
      { label: 'Field Coverage', value: '1,200 ha' }
    ],
    content: `
### Telemetry in Arid Ecosystems
Agriculture remains one of humanity's oldest frontiers, yet often the least instrumented. In partnership with regenerative agricultural farms, the BINZEO AG-800 Node was deployed across 1,200 hectares of diverse orchards and grain fields.

By pairing dielectric soil moisture permittivity sensors with local barometric micro-climate forecasting, the system dynamically adjusts drip valve pulses based on predicted transpiration curves rather than blunt calendar timers.
    `
  },
  {
    id: 'art-04',
    slug: 'when-hardware-becomes-intelligent',
    title: 'When Hardware Becomes Intelligent',
    subtitle: 'Embedding low-power neural networks directly onto micro-silicon boards.',
    excerpt: 'TinyML microcontrollers now possess enough inference capability to classify complex audio patterns, vibrations, and thermal signatures locally.',
    coverImage: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1600&q=85',
    category: 'Hardware',
    author: AUTHORS.elena,
    publishedAt: 'January 19, 2026',
    readingTime: '7 min read',
    featured: false,
    tags: ['TinyML', 'Hardware', 'Silicon', 'Edge Computing'],
    pullQuote: 'Silicon without intelligence is just refined sand; with local inference, it becomes perceptual.',
    content: `
Microcontrollers were once regarded as simple sequencers. Today, quantized INT8 neural networks operate on less than 256KB of SRAM, enabling BINZEO devices to identify equipment motor bearing anomalies before mechanical failure occurs.
    `
  }
];

export const SEED_HARDWARE: HardwareProduct[] = [
  {
    id: 'hw-01',
    slug: 'binzeo-smart-controller-pro-x1',
    name: 'BINZEO Smart Controller Pro X1',
    category: 'Controllers',
    tagline: 'The deterministic nerve center for advanced physical automation.',
    description: 'Engineered with dual-core 240MHz RISC-V processors, native CAN bus, isolated solid-state relays, and ultra-wide range 9-36V DC power inputs for industrial and high-end residential control.',
    heroImage: 'https://images.unsplash.com/photo-1555680202-c86f0e12f086?auto=format&fit=crop&w=1600&q=85',
    secondaryImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
    priceEstimate: '$249.00',
    status: 'Production',
    specs: {
      mcu: 'Dual-Core 32-bit RISC-V @ 240MHz + Neural Math Coprocessor',
      connectivity: ['Wi-Fi 6 (802.11ax)', 'Bluetooth 5.3 LE Mesh', 'Gigabit Ethernet', 'CAN 2.0B / RS485'],
      power: '9-36V DC Universal / 802.3at PoE+ (30W max)',
      operatingTemp: '-40°C to +85°C Industrial Grade',
      dimensions: '108 × 90 × 42 mm (Standard DIN-rail 6TE)',
      firmware: 'BINZEO deterministic Real-Time OS v3.2',
      gpio: '8x Opto-isolated Digital In, 4x 0-10V Analog In, 6x 16A SSR Out',
      certifications: ['CE', 'FCC Part 15', 'RoHS', 'UL94-V0 Fire Retardant']
    },
    features: [
      'Zero-crossing SSR switches eliminating electrical switching arc noise',
      'Dual-rail isolated power domains preventing ground loop interference',
      'Sub-millisecond local bus state propagation',
      'Tamper-resistant crypto element for P2P hardware attestation'
    ],
    hotspots: [
      {
        id: 'hs-1',
        x: 28,
        y: 35,
        title: 'Dual-Core RISC-V MCU',
        description: 'High-frequency deterministic processor handling 10,000 IO loops per second without OS jitter.',
        spec: '240MHz • 8MB PSRAM'
      },
      {
        id: 'hs-2',
        x: 68,
        y: 42,
        title: 'Opto-Isolated Digital Stage',
        description: '3.75kV galvanic isolation protects internal compute from external voltage spikes.',
        spec: '8-Channel • 3.75kV Isolation'
      },
      {
        id: 'hs-3',
        x: 48,
        y: 78,
        title: 'High-Capacity Solid State Relays',
        description: 'Zero-voltage turn-on relays rated for 100,000+ inductive cycles without contact wear.',
        spec: '6x 16A @ 250VAC'
      }
    ],
    downloads: [
      { name: 'Hardware Schematics & Pinout (PDF)', type: 'PDF', size: '2.4 MB', url: '#' },
      { name: '3D STEP CAD Model', type: 'STEP', size: '14.8 MB', url: '#' },
      { name: 'Factory Firmware v3.2.1 Binary', type: 'BIN', size: '1.8 MB', url: '#' }
    ],
    relatedSoftwareSlugs: ['binzeo-os-studio', 'binzeo-telemetry-suite'],
    relatedProjectSlugs: ['isyen-home', 'binzeo-smart-automation-grid'],
    documentationSlug: 'controllers-x1-quickstart'
  },
  {
    id: 'hw-02',
    slug: 'binzeo-environmental-sensor-e4',
    name: 'BINZEO Environmental Sensor Array E-4',
    category: 'Sensors',
    tagline: 'Multi-spectral spatial climate and air composition analysis.',
    description: 'Precision laboratory-grade sensor array measuring VOC, CO2 ppm, particulate matter (PM1.0, PM2.5, PM10), temperature, humidity, barometric pressure, and ambient lux in a single sculpted enclosure.',
    heroImage: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1600&q=85',
    secondaryImage: 'https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=1200&q=80',
    priceEstimate: '$129.00',
    status: 'Production',
    specs: {
      mcu: 'Ultra-Low-Power ARM Cortex-M33 @ 64MHz',
      connectivity: ['Thread / Matter', 'BLE 5.2 Mesh', 'I2C / SPI Exposed Pad'],
      power: 'CR2477 Coin Cell (4-Year Lifetime) or USB-C 5V',
      operatingTemp: '-20°C to +60°C',
      dimensions: '64 × 64 × 18 mm',
      firmware: 'BINZEO Sensor Core v2.1',
      gpio: 'I2C Grove & STEMMA QT compatible connector',
      certifications: ['CE', 'FCC', 'RoHS']
    },
    features: [
      'Laser optical particulate scattering for PM1.0/2.5/10',
      'NDIR true optical Carbon Dioxide absorption cell',
      'Self-calibrating baseline drift algorithm',
      'Acoustic resonance micro-airflow chamber'
    ],
    hotspots: [
      {
        id: 'hs-e1',
        x: 32,
        y: 40,
        title: 'NDIR Optical CO2 Chamber',
        description: 'Infrared spectrometer measuring real air absorption for lab-accurate greenhouse metrics.',
        spec: '400-5000 ppm (±30ppm)'
      },
      {
        id: 'hs-e2',
        x: 65,
        y: 60,
        title: 'Laser PM Scattering Module',
        description: 'Micro fan draws laminar airflow across 650nm laser to count microscopic aerosol particles.',
        spec: '0.3μm - 10μm Detection'
      }
    ],
    downloads: [
      { name: 'Datasheet & Calibration Specs', type: 'PDF', size: '1.2 MB', url: '#' },
      { name: 'Arduino / ESP32 Driver Library', type: 'ZIP', size: '420 KB', url: '#' }
    ],
    relatedSoftwareSlugs: ['binzeo-telemetry-suite'],
    relatedProjectSlugs: ['isyen-home', 'hiryenak-ecosystem'],
    documentationSlug: 'sensors-e4-integration'
  },
  {
    id: 'hw-03',
    slug: 'binzeo-agriculture-node-ag800',
    name: 'BINZEO Agriculture Node AG-800',
    category: 'Agriculture',
    tagline: 'Solar-harvesting field intelligence for crops and open terrain.',
    description: 'Ruggedized IP68 waterproof telemetry node with multi-depth soil moisture probes, solar harvesting circuit, and Long-Range LoRaWAN transceiver reaching up to 15km line of sight.',
    heroImage: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1600&q=85',
    secondaryImage: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=1200&q=80',
    priceEstimate: '$289.00',
    status: 'Production',
    specs: {
      mcu: 'Sub-GHz LoRaWAN + Bluetooth LE Microcontroller',
      connectivity: ['LoRaWAN EU868 / US915 / AS923', 'Satellite IoT optional', 'BLE 5.0'],
      power: 'Monocrystalline Solar Panel + 6800mAh LiFePO4 Battery (Indefinite Lifespan)',
      operatingTemp: '-30°C to +75°C UV-Resistant Polycarbonate IP68',
      dimensions: '140 × 85 × 55 mm (excluding antenna & 1m probe)',
      firmware: 'AgriMesh Field OS v4.0',
      gpio: '4x SDI-12 Sensor Bus, 2x Pulse Flow Meter In, 2x 12V Latching Solenoid Out',
      certifications: ['IP68 Weatherproof', 'CE', 'FCC', 'IK08 Impact']
    },
    features: [
      'Multi-depth volumetric soil moisture and electrical conductivity (EC)',
      'Direct pulse drive for standard 12V 2-wire latching irrigation valves',
      'Over-the-air firmware updates across LoRaWAN multicast',
      'Corrosion-proof 316 stainless steel probe pins'
    ],
    hotspots: [
      {
        id: 'hs-ag1',
        x: 40,
        y: 30,
        title: 'Integrated Monocrystalline Cell',
        description: 'Maintains full charge even under dense crop canopy shade (150 lux trickle charge).',
        spec: '2.5W Peak • MPPT Controller'
      },
      {
        id: 'hs-ag2',
        x: 55,
        y: 75,
        title: 'SDI-12 Multi-Depth Probe',
        description: 'Capacitive dielectric measurement across 10cm, 30cm, and 60cm root zones simultaneously.',
        spec: '0-100% VWC (±1.5%)'
      }
    ],
    downloads: [
      { name: 'Field Installation & Mounting Manual', type: 'PDF', size: '3.1 MB', url: '#' },
      { name: 'LoRaWAN Payload Decoder (JS/Go)', type: 'CODE', size: '12 KB', url: '#' }
    ],
    relatedSoftwareSlugs: ['binzeo-intelligence-engine'],
    relatedProjectSlugs: ['binzeo-agriculture-intelligence-delta'],
    documentationSlug: 'agriculture-ag800-deployment'
  }
];

export const SEED_SOFTWARE: SoftwareProduct[] = [
  {
    id: 'sw-01',
    slug: 'binzeo-os-studio',
    name: 'BINZEO OS Studio',
    category: 'Developer Tools',
    tagline: 'Visual physical automation IDE with hot-reload node graph logic.',
    description: 'A unified visual workstation for provisioning controllers, configuring telemetry data streams, simulating real-world sensor input, and compiling deterministic C++ / WebAssembly logic bundles.',
    heroImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1600&q=85',
    status: 'Stable v2.4',
    techStack: ['Rust', 'WebAssembly', 'TypeScript', 'React Flow', 'Tauri / Desktop'],
    keyFeatures: [
      { title: 'Zero-Latency Node Graph', description: 'Visually connect input pins, neural filters, PID loops, and output actuators in real-time.' },
      { title: 'Live Hardware Mirroring', description: 'Inspect GPIO voltages, memory allocations, and packet traces directly over USB or LAN.' },
      { title: 'Deterministic Compiler', description: 'Generates hardened C++ bytecode executed directly inside the MCU hardware loop.' }
    ],
    codeSnippet: `// Example BINZEO Automation Graph Rule
import { Controller, LogicNode, Actuator } from '@binzeo/core';

export const climateRule = new LogicNode({
  input: ['sensor.temp_ambient', 'sensor.lux_level'],
  eval: (temp, lux) => {
    if (temp.value > 26.5 && lux.value > 800) {
      return { action: 'ENGAGE_COOLING', speed: 'MAX', shutterPosition: 85 };
    }
    return { action: 'IDLE' };
  }
});`,
    compatibility: ['macOS (Apple Silicon & Intel)', 'Linux (x86_64 & ARM64)', 'Windows 11', 'Web IDE'],
    changelog: [
      { version: 'v2.4.0', date: 'Oct 2026', notes: ['Added CAN bus trace analyzer', 'WebAssembly execution engine', 'Matter 1.3 protocol validation'] },
      { version: 'v2.3.2', date: 'Aug 2026', notes: ['Fixed LoRaWAN payload simulator', 'Improved dark mode canvas rendering'] }
    ],
    downloads: [
      { platform: 'macOS (Universal)', version: '2.4.0', url: '#' },
      { platform: 'Linux (AppImage / DEB)', version: '2.4.0', url: '#' },
      { platform: 'CLI Package', version: '2.4.0', command: 'npm install -g @binzeo/cli', url: '#' }
    ],
    relatedHardwareSlugs: ['binzeo-smart-controller-pro-x1', 'binzeo-environmental-sensor-e4'],
    documentationSlug: 'os-studio-getting-started'
  },
  {
    id: 'sw-02',
    slug: 'binzeo-intelligence-engine',
    name: 'BINZEO Intelligence Engine',
    category: 'AI',
    tagline: 'Edge neural runtime orchestrating contextual spatial intelligence.',
    description: 'A micro-inference framework that processes continuous time-series sensor streams, predicts environmental shifts, and optimizes power consumption without cloud dependency.',
    heroImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1600&q=85',
    status: 'LTS',
    techStack: ['C++20', 'TinyML', 'ONNX Runtime', 'Python SDK', 'gRPC'],
    keyFeatures: [
      { title: 'Sub-Watt Inference', description: 'Quantized INT8 inference running on 32-bit RISC-V cores at under 20 milliwatts.' },
      { title: 'Anomaly Forecasting', description: 'Detects equipment bearing vibration wear 14 days before catastrophic failure.' },
      { title: 'Local Privacy Guarantee', description: 'Zero audio or raw biometric data leaves the local physical enclosure.' }
    ],
    codeSnippet: `from binzeo.ai import EdgeModel, TelemetryStream

model = EdgeModel.load("agriculture_transpiration_v4.onnx")
stream = TelemetryStream(source="can0:node_ag800")

@stream.on_frame
def process(data):
    prediction = model.infer(data.soil_moisture, data.solar_rad)
    if prediction.irrigation_urgency > 0.85:
        data.node.trigger_valve(duration_sec=300)`,
    compatibility: ['ESP32-S3', 'STM32H7', 'Raspberry Pi Compute Module 4', 'Linux Server'],
    changelog: [
      { version: 'v3.0.0', date: 'Nov 2026', notes: ['Dynamic tensor quantizer', 'Multi-sensor fusion pipeline'] }
    ],
    downloads: [
      { platform: 'Python SDK', version: '3.0.0', command: 'pip install binzeo-ai', url: '#' },
      { platform: 'C++ Header-Only Library', version: '3.0.0', url: '#' }
    ],
    relatedHardwareSlugs: ['binzeo-agriculture-node-ag800', 'binzeo-smart-controller-pro-x1'],
    documentationSlug: 'ai-edge-runtime-specs'
  }
];

export const SEED_PROJECTS: Project[] = [
  {
    id: 'proj-01',
    slug: 'isyen-home',
    title: 'ISYEN HOME',
    codename: 'PROJECT ISYEN',
    category: 'Smart Home',
    summary: 'A completely autonomous, zero-switch architectural residence powered by BINZEO deterministic micro-controllers and ambient sensory glass.',
    heroImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
    leadArchitect: 'Dr. Arjun Vane & Elena Rostova',
    completionDate: 'Q3 2026',
    metrics: [
      { label: 'Physical Switches Replaced', value: '142 units' },
      { label: 'Grid Power Saved', value: '38.4%' },
      { label: 'System Uptime', value: '99.998%' },
      { label: 'Average Response Delay', value: '1.8 ms' }
    ],
    technologies: ['BINZEO Controller Pro X1', 'Liquid Glass Touch Panels', 'Matter Mesh', 'Thermal Spatial Radar'],
    steps: [
      {
        stepNumber: '01',
        stepTitle: 'Problem',
        headline: 'The clutter of wall switches and disconnected smartphone apps.',
        description: 'Modern luxury homes are filled with hundreds of disparate wall controls, inconsistent touchpads, and clunky mobile apps that require deliberate hunting to dim a simple lamp.',
        details: ['140+ wall switch plates cluttering pristine architectural surfaces', '12 different manufacturer cloud apps with erratic latency', 'Total failure during internet service provider outages']
      },
      {
        stepNumber: '02',
        stepTitle: 'Idea',
        headline: 'Invisible, predictive spatial automation with tactile liquid glass fallback.',
        description: 'Eliminate standard gang boxes in favor of subtle millimetric thermal presence radar, continuous circadian lighting curves, and flush-mounted tactile liquid glass control ribbons.',
        details: ['Subtle radar sensors detect occupant intent without cameras', 'Natural light balance synchronized to planetary ephemeris algorithms']
      },
      {
        stepNumber: '03',
        stepTitle: 'Architecture',
        headline: 'Deterministic star-mesh topology with redundant DIN-rail controllers.',
        description: 'All 8 residential zones connect via shielded RS485 / CAN bus back to a central DIN enclosure hosting four BINZEO X1 controllers running fail-safe real-time logic.',
        details: ['No single point of failure', '100% operational during full external grid/internet blackouts']
      },
      {
        stepNumber: '04',
        stepTitle: 'Prototype',
        headline: 'Bench testing 120,000 continuous switching operations.',
        description: 'Tested SSR relays against heavy inductive motor loads (HVAC variable refrigerant flow dampers, motorized acoustic drapes, pool pumps) with zero thermal runaway.',
        details: ['Peak temperature stayed under 44°C inside sealed junction boxes', 'Acoustic switching noise measured at 0.0 dB (silent solid state)']
      },
      {
        stepNumber: '05',
        stepTitle: 'Technology',
        headline: 'Multi-modal sensor fusion and edge neural presence models.',
        description: 'Combining optical lux meters, barometric airflow monitors, and millimetric micro-radar to anticipate lighting and climate preferences before a room is entered.',
        details: ['24GHz FMCW radar tracking up to 3 occupants per room', 'Direct 0-10V analog dimming without high-frequency LED coil whine']
      },
      {
        stepNumber: '06',
        stepTitle: 'Result',
        headline: 'A living architectural space that naturally breathes with human life.',
        description: 'The residence maintains perfect 21.5°C thermal comfort and 55% relative humidity while reducing annual peak energy consumption by 38.4%.',
        details: ['Zero user complaints regarding app connectivity', 'Architectural surfaces left completely pristine and wall-switch free']
      },
      {
        stepNumber: '07',
        stepTitle: 'Future',
        headline: 'Scaling the ISYEN Blueprint to commercial and multi-unit developments.',
        description: 'Extending the architectural module into modular pre-fabricated luxury pods and eco-resorts worldwide.',
        details: ['Standardized pre-wired DIN panels for global builders', 'Open API integration for sustainable geothermal systems']
      }
    ]
  },
  {
    id: 'proj-02',
    slug: 'hiryenak-ecosystem',
    title: 'HIRYENAK Connected Grid',
    codename: 'HIRYENAK-ALPHA',
    category: 'IoT',
    summary: 'A resilient industrial microgrid orchestrating renewable battery storage, factory motor telemetry, and predictive load shedding.',
    heroImage: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=1600&q=85',
    leadArchitect: 'Kai Chen',
    completionDate: 'Q4 2026',
    metrics: [
      { label: 'Peak Load Shaved', value: '450 kW' },
      { label: 'Battery Cycle Life Extended', value: '+34%' },
      { label: 'CO2 Reduction / Yr', value: '180 tons' }
    ],
    technologies: ['CAN Bus 2.0B', 'BINZEO Edge AI Engine', 'High-Voltage Battery BMS', 'LoRaWAN'],
    steps: [
      {
        stepNumber: '01',
        stepTitle: 'Problem',
        headline: 'Industrial manufacturing facilities facing catastrophic peak demand electricity penalties.',
        description: 'Factory heavy machinery surges trigger severe tariff spikes from regional grid operators, costing hundreds of thousands in avoidable surcharges.',
        details: ['Heavy induction motor startup draws 6x nominal current', 'Manual generator switching too slow to prevent grid tariff penalties']
      },
      {
        stepNumber: '02',
        stepTitle: 'Idea',
        headline: 'Millisecond-scale battery buffer injection coordinated by predictive edge telemetry.',
        description: 'Deploy real-time current transformers that communicate with BINZEO controllers to inject stored solar battery power within 2ms of heavy motor activation.',
        details: ['Zero disruption to manufacturing line operations', 'Automatic energy arbitrage during off-peak night pricing']
      },
      {
        stepNumber: '03',
        stepTitle: 'Architecture',
        headline: 'High-speed deterministic CAN bus linking 24 micro-inverter banks.',
        description: 'Redundant controller nodes monitor line frequency and voltage harmonics with continuous 10kHz sampling.',
        details: ['Industrial IP67 cabinets', 'Galvanic optical isolation between high voltage DC and logic boards']
      },
      {
        stepNumber: '04',
        stepTitle: 'Prototype',
        headline: 'Hardware-in-the-loop stress testing under simulated grid brownouts.',
        description: 'Simulated 500kVA sudden load drops and inductive kickback without a single microsecond of processor reboot.',
        details: ['Seamless islanding mode switchover in under 8 milliseconds']
      },
      {
        stepNumber: '05',
        stepTitle: 'Technology',
        headline: 'Reinforcement learning algorithm for battery cell thermal longevity.',
        description: 'The BINZEO Edge Engine monitors each cell group temperature and internal resistance to balance discharge strain.',
        details: ['Extends multi-megawatt battery installation lifespan by 3+ years']
      },
      {
        stepNumber: '06',
        stepTitle: 'Result',
        headline: '180 tons of annual CO2 reduction and 450 kW peak load shaving.',
        description: 'The plant reduced grid reliance by 62% while operating continuously through three regional grid outages.',
        details: ['Full project payback achieved in under 14 months']
      },
      {
        stepNumber: '07',
        stepTitle: 'Future',
        headline: 'Interconnecting multiple factory microgrids into a federated virtual power plant.',
        description: 'Enabling autonomous energy trading between neighboring industrial zones using peer-to-peer signed cryptographic ledgers.',
        details: ['Direct integration with BINZEO Cloud Telemetry Suite']
      }
    ]
  }
];

export const SEED_AUTOMATION_SOLUTIONS: AutomationSolution[] = [
  {
    id: 'auto-01',
    slug: 'home-climate-circadian-flow',
    title: 'Adaptive Circadian Climate & Air Hygiene',
    domain: 'Home',
    summary: 'Synchronizes multi-zone HVAC dampers, fresh air heat-recovery ventilators, and continuous ambient light spectrum with zero manual intervention.',
    heroImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1600&q=85',
    nodes: [
      {
        id: 'node-in-1',
        stage: 'INPUT',
        title: 'E-4 Sensor Array',
        subtitle: 'VOC / CO2 / Temp',
        type: 'Optical & Chemical Sensor',
        status: 'ACTIVE',
        telemetry: 'CO2: 520ppm • Temp: 22.4°C • Lux: 410lx',
        description: 'Samples indoor atmospheric metrics every 250ms via I2C bus.'
      },
      {
        id: 'node-proc-1',
        stage: 'PROCESS',
        title: 'Controller Pro X1',
        subtitle: 'DSP Noise Filter',
        type: 'Dual-Core RISC-V',
        status: 'SYNCED',
        telemetry: 'Jitter: 0.12ms • CPU Load: 12% • Bus: OK',
        description: 'Filters ADC jitter, applies Kalman filter, and checks threshold safety bands.'
      },
      {
        id: 'node-intel-1',
        stage: 'INTELLIGENCE',
        title: 'BINZEO Edge AI',
        subtitle: 'Predictive Transpiration & Comfort',
        type: 'Quantized Neural Inference',
        status: 'ACTIVE',
        telemetry: 'Occupancy: 2 Pers • Target: 21.8°C • Air: 98/100',
        description: 'Predicts thermal load based on room solar orientation and occupancy radar.'
      },
      {
        id: 'node-out-1',
        stage: 'OUTPUT',
        title: 'Solid-State Actuator Stage',
        subtitle: 'HRV Fan & 0-10V LED Driver',
        type: 'Isolated Relays & PWM',
        status: 'ACTIVE',
        telemetry: 'HRV: 40% Speed • Circadian: 3800K • Relay 3: ON',
        description: 'Drives smooth brushless ventilator motor and warm circadian spectrum LEDs.'
      }
    ],
    logicRule: 'IF CO2 > 800ppm OR (Occupants > 0 AND ΔT > 1.5°C) THEN Engage HRV Stage 2 AND Modulate VRF 65%',
    latency: '1.4 ms',
    throughput: '2,400 evts/min'
  },
  {
    id: 'auto-02',
    slug: 'precision-agricultural-irrigation',
    title: 'Autonomous Precision Crop Hydration',
    domain: 'Agriculture',
    summary: 'Combines subterranean soil permittivity probes, satellite weather radar, and solar latching valves for 40%+ water conservation.',
    heroImage: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=1600&q=85',
    nodes: [
      {
        id: 'node-in-2',
        stage: 'INPUT',
        title: 'AG-800 Soil Array',
        subtitle: 'Multi-Depth VWC',
        type: 'Dielectric Permittivity',
        status: 'ACTIVE',
        telemetry: 'VWC 10cm: 22% • VWC 30cm: 31% • EC: 1.2 mS/cm',
        description: 'Measures moisture in plant root zones and salinity.'
      },
      {
        id: 'node-proc-2',
        stage: 'PROCESS',
        title: 'LoRaWAN Edge Gateway',
        subtitle: 'Packet Synchronizer',
        type: 'Sub-GHz Transceiver',
        status: 'SYNCED',
        telemetry: 'RSSI: -82 dBm • SNR: 9.8 dB • Packets: 100%',
        description: 'Collects encrypted sensor frames across 12 square kilometers.'
      },
      {
        id: 'node-intel-2',
        stage: 'INTELLIGENCE',
        title: 'Crop AI Transpiration Matrix',
        subtitle: 'Vapor Deficit Optimization',
        type: 'Environmental Model',
        status: 'ACTIVE',
        telemetry: 'Rain Forecast: 10% • VPD: 1.4 kPa • Irrigation: NEEDED',
        description: 'Calculates exact millimeter water volume required before sun reaches zenith.'
      },
      {
        id: 'node-out-2',
        stage: 'OUTPUT',
        title: '12V Latching Solenoid Pulse',
        subtitle: 'Drip Line Zone 4',
        type: 'High-Current Pulse Driver',
        status: 'ACTIVE',
        telemetry: 'Valve: OPEN • Flow: 42.5 L/min • Pressure: 2.1 bar',
        description: 'Pulses energy-efficient magnetic latching valve for calibrated 25-minute soak.'
      }
    ],
    logicRule: 'IF Root_VWC_30cm < 24% AND Solar_Irradiance > 600 W/m² AND Rain_Probability_4h < 20% THEN Pulse_Valve_Zone4(1500s)',
    latency: '340 ms (LoRa)',
    throughput: '300 evts/hr'
  }
];

export const SEED_SMART_HOME_ROOMS: SmartHomeRoom[] = [
  {
    id: 'room-living',
    name: 'Living Pavilion',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    ambientScene: 'Cinematic Evening (3200K, 45% Brightness)',
    energyConsumptionWatts: 84,
    devices: [
      { id: 'dev-1', name: 'Circadian Linear Pendant', type: 'Lighting', state: true, value: 45, unit: '%' },
      { id: 'dev-2', name: 'Acoustic Motorized Shading', type: 'Climate', state: true, value: 80, unit: '% Closed' },
      { id: 'dev-3', name: 'Concealed VRF Climate Air', type: 'Climate', state: true, value: 21.5, unit: '°C' },
      { id: 'dev-4', name: 'Spatial Acoustic Soundbar', type: 'Media', state: false, value: 'Standby' }
    ]
  },
  {
    id: 'room-master',
    name: 'Master Sanctuary',
    image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80',
    ambientScene: 'Deep Rest (1800K Amber Glow, 10% Night Mode)',
    energyConsumptionWatts: 32,
    devices: [
      { id: 'dev-5', name: 'Indirect Cove Illumination', type: 'Lighting', state: true, value: 12, unit: '%' },
      { id: 'dev-6', name: 'Micro-Climate Bedding Zone', type: 'Climate', state: true, value: 19.8, unit: '°C' },
      { id: 'dev-7', name: 'Air Hygiene Purifier E-4', type: 'Fan', state: true, value: 'Silent Mode (18 dB)' }
    ]
  },
  {
    id: 'room-kitchen',
    name: 'Culinary Studio',
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80',
    ambientScene: 'Precision Prep (5000K High CRI 98)',
    energyConsumptionWatts: 140,
    devices: [
      { id: 'dev-8', name: 'Under-Cabinet Task Ribbon', type: 'Lighting', state: true, value: 95, unit: '%' },
      { id: 'dev-9', name: 'Induction Hood Exhaust', type: 'Fan', state: false, value: 'Auto Sensor' },
      { id: 'dev-10', name: 'Smart Water Filtration Monitor', type: 'Energy', state: true, value: 'Purity 99.8%' }
    ]
  }
];

export const SEED_AGRI_DATA: AgricultureTelemetryData = {
  fieldId: 'FIELD-DELTA-07',
  fieldName: 'Orchard Valley Sector B',
  cropType: 'Organic Valencia Citrus & Olive',
  soilMoisturePct: 34.2,
  soilNitrogenPpm: 48,
  temperatureCelsius: 24.8,
  ambientHumidityPct: 56.4,
  solarIrradianceWm2: 840,
  irrigationStatus: 'STANDBY',
  aiRecommendation: 'Soil hydration optimal at 30cm root depth. Defer drip pulse until 18:30 UTC to prevent evaporative water loss.',
  lastUpdated: '12 seconds ago'
};

export const SEED_LABS_EXPERIMENTS: LabsExperiment[] = [
  {
    id: 'lab-01',
    code: 'EXP-001',
    title: 'Ambient Fluidic Glass Displays',
    subtitle: 'Microfluidic optical interfaces embedded inside architectural glass partitions.',
    status: 'EXPERIMENTAL',
    leadResearcher: 'Elena Rostova',
    summary: 'Investigating electro-wetting microfluidics to dynamically tint, diffuse, and project high-contrast monochromatic vectors directly onto architectural window glazing without active backlight panels.',
    theoreticalBasis: 'Variable optical index modulation via 12V electrostatic surface tension alternation.',
    image: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&w=1200&q=80',
    milestones: [
      { title: 'Sub-millimeter micro-channel etching', done: true, date: 'May 2026' },
      { title: 'Electro-wetting 60Hz frame modulation', done: true, date: 'Aug 2026' },
      { title: 'Outdoor UV degradation 2,000hr accelerated testing', done: false, date: 'Q4 2026' }
    ]
  },
  {
    id: 'lab-02',
    code: 'EXP-002',
    title: 'Zero-Power Ambient RF Energy Harvesting',
    subtitle: 'Powering environmental micro-sensors entirely from ambient radio frequency waves.',
    status: 'ALPHA RESEARCH',
    leadResearcher: 'Dr. Arjun Vane',
    summary: 'Developing metamaterial rectenna arrays capable of gathering microwatts of stray Wi-Fi, 5G, and broadcast RF energy to run perpetual low-power sensor beacons with zero chemical batteries.',
    theoreticalBasis: 'High-efficiency Schottky diode rectifiers paired with high-Q planar resonator antennas.',
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=80',
    milestones: [
      { title: '-22 dBm sensitivity rectenna proof-of-concept', done: true, date: 'June 2026' },
      { title: 'Sub-100nW wake-up timer integration', done: false, date: 'Q4 2026' }
    ]
  },
  {
    id: 'lab-03',
    code: 'EXP-003',
    title: 'Neural Mesh Spatial Orchestration',
    subtitle: 'Decentralized consensus algorithms for swarm robotics in agricultural pollination.',
    status: 'EXPLORATORY',
    leadResearcher: 'Kai Chen',
    summary: 'Autonomous micro-drones communicating via ultrasonic p2p distance beacons to execute synchronized micro-pollination across dense indoor vertical farms.',
    theoreticalBasis: 'Bio-inspired flocking dynamics combined with low-bandwidth cryptographic state channels.',
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=80',
    milestones: [
      { title: '10-agent collision-free spatial mesh simulation', done: true, date: 'July 2026' },
      { title: 'Physical flight testing in greenhouse prototype', done: false, date: 'Nov 2026' }
    ]
  }
];

export const SEED_DOCS: DocSection[] = [
  {
    id: 'doc-01',
    slug: 'getting-started-overview',
    title: 'BINZEO Architecture Overview',
    category: 'Getting Started',
    description: 'Learn the core design philosophy, hardware buses, and software layers that unite BINZEO.',
    content: `
# Welcome to the BINZEO Developer Universe

BINZEO provides a deterministic physical-computing stack consisting of four foundational layers:

1. **Hardware Layer (Silicon & Sensors)**: Solid-state controllers, precision analog/optical sensors, and DIN-rail power equipment.
2. **Connectivity Layer (Mesh & Buses)**: Ultra-resilient local protocols including CAN 2.0B, RS485, Thread/Matter, and Sub-GHz LoRaWAN.
3. **Intelligence Layer (Edge ML Runtime)**: Quantized neural runtimes operating in <256KB RAM directly on microcontroller silicon.
4. **Cloud & Studio Layer (DevOps & Telemetry)**: Real-time telemetry, visual node graph IDE, and over-the-air firmware orchestration.
    `,
    codeExamples: [
      {
        lang: 'bash',
        title: 'Install BINZEO CLI',
        code: `# Install the global ecosystem toolchain
npm install -g @binzeo/cli

# Authenticate and discover local DIN controllers
binzeo scan --interface=lan0`
      }
    ]
  },
  {
    id: 'doc-02',
    slug: 'hardware-api-controllers',
    title: 'Controller Pro X1 C++ / Rust API',
    category: 'Hardware API',
    description: 'Direct register programming and deterministic event loops for the X1 Controller.',
    content: `
### Writing Deterministic Control Loops

The BINZEO X1 controller runs our real-time microkernel. Rather than using unbounded delays or blocking threads, handlers subscribe to synchronized high-precision timer ticks.
    `,
    codeExamples: [
      {
        lang: 'cpp',
        title: 'C++ GPIO Interrupt Driver',
        code: `#include <binzeo/x1_core.hpp>
#include <binzeo/sensors/e4.hpp>

using namespace binzeo;

void app_main() {
    auto controller = X1::initialize();
    auto sensor = E4Sensor::attach(I2C_PORT_0);

    controller.on_tick_ms(50, [&]() {
        auto metrics = sensor.read();
        if (metrics.temperature_c > 28.0f) {
            controller.relay(1).set_state(RelayState::CLOSED);
        }
    });

    controller.run_forever();
}`
      }
    ]
  },
  {
    id: 'doc-03',
    slug: 'software-sdk-telemetry',
    title: 'TypeScript Telemetry SDK',
    category: 'Software SDK',
    description: 'Subscribe to real-time device telemetry streams over WebSockets or gRPC.',
    content: `
### Real-Time Streaming Telemetry

Connect your web dashboard or enterprise server to BINZEO nodes with sub-5ms latency.
    `,
    codeExamples: [
      {
        lang: 'typescript',
        title: 'Subscribe to Live Telemetry',
        code: `import { BinzeoClient } from '@binzeo/sdk';

const client = new BinzeoClient({
  endpoint: 'wss://node.local:8443',
  token: process.env.BINZEO_LOCAL_KEY
});

client.telemetry.subscribe('field.delta07.*', (frame) => {
  console.log(\`Received sensor: \${frame.sensorId} = \${frame.value}\`);
});`
      }
    ]
  }
];

export const SEED_MEMBERS: MemberProfile[] = [
  {
    id: 'mem-01',
    username: 'marcus_k',
    name: 'Marcus Kjellberg',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
    role: 'CORE ARCHITECT',
    bio: 'Building off-grid micro-hydro automation controllers and solar harvesting firmware.',
    location: 'Stockholm, Sweden',
    joinedDate: 'March 2024',
    badges: ['Silicon Contributor', 'Firmware Pioneer', 'Top Innovator 2026'],
    skills: ['Embedded Rust', 'PCB Layout', 'LoRaWAN', 'Hydraulics'],
    projectsCount: 14,
    contributions: 482,
    verified: true,
    socials: { github: 'https://github.com', twitter: 'https://twitter.com' }
  },
  {
    id: 'mem-02',
    username: 'sora_t',
    name: 'Sora Takahashi',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    role: 'CREATOR',
    bio: 'Designing architectural liquid glass enclosures and minimalist kinetic lighting fixtures.',
    location: 'Kyoto, Japan',
    joinedDate: 'July 2024',
    badges: ['Industrial Craft', 'Design Excellence'],
    skills: ['CNC Milling', 'Optical Glass', 'Spatial UX', 'Rhino 3D'],
    projectsCount: 8,
    contributions: 219,
    verified: true,
    socials: { website: 'https://binzeo.com' }
  },
  {
    id: 'mem-03',
    username: 'amara_o',
    name: 'Amara Okafor',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
    role: 'DEVELOPER',
    bio: 'Agricultural intelligence lead. Transforming dry-season cassava yields with AG-800 telemetry nodes.',
    location: 'Enugu, Nigeria',
    joinedDate: 'January 2025',
    badges: ['AgriTech Fellow', 'Community Speaker'],
    skills: ['Python', 'Agronomy', 'Soil Chemistry', 'LoRa Mesh'],
    projectsCount: 11,
    contributions: 312,
    verified: true,
    socials: { github: 'https://github.com' }
  }
];

export const SEED_JOBS: JobOpening[] = [
  {
    id: 'job-01',
    slug: 'principal-hardware-engineer',
    title: 'Principal Hardware & Silicon Architect',
    department: 'Hardware Engineering',
    location: 'Zurich / Remote Global',
    type: 'Full-time',
    summary: 'Lead the board-level schematic, PCB layout, high-frequency signal integrity, and thermal modeling for next-generation BINZEO controllers.',
    responsibilities: [
      'Design multi-layer high-density interconnect (HDI) PCBs for industrial DIN-rail controllers',
      'Optimize solid-state switching topologies for zero EMI and high inductive surge tolerance',
      'Oversee international CE/FCC/UL laboratory compliance certification testing'
    ],
    requirements: [
      '8+ years of high-reliability embedded hardware design experience',
      'Expertise in KiCad/Altium Designer, SPICE simulation, and thermal modeling',
      'Deep passion for minimal, uncompromising physical craftsmanship'
    ]
  },
  {
    id: 'job-02',
    slug: 'lead-tinyml-systems-researcher',
    title: 'Lead TinyML & Edge Systems Researcher',
    department: 'AI Systems',
    location: 'Tokyo / Remote Global',
    type: 'Full-time',
    summary: 'Design ultra-quantized neural network architectures that operate in sub-100KB memory footprints on RISC-V and ARM microcontrollers.',
    responsibilities: [
      'Develop custom neural operators for time-series acoustic and vibrational sensor anomaly detection',
      'Benchmark inference latency and milliwatt power draw on bare-metal silicon',
      'Publish research contributions in premier edge computing conferences'
    ],
    requirements: [
      'Ph.D. or Master’s in Computer Science, Electrical Engineering, or related field',
      'Demonstrated experience with PyTorch, ONNX, C++20, and fixed-point math',
      'Portfolio of deployed edge intelligence models'
    ]
  }
];

export const SEED_PRESS: PressRelease[] = [
  {
    id: 'press-01',
    slug: 'binzeo-unveils-global-ecosystem-architecture',
    title: 'BINZEO Unveils the Unified Global Technology Universe',
    date: 'October 12, 2026',
    location: 'San Francisco & Zurich',
    summary: 'BINZEO formally announces the launch of its integrated software, hardware, edge intelligence, and automation ecosystem built on the philosophy: BUILD WITH BINZEO.',
    body: `BINZEO today unveiled its comprehensive technology platform designed to bridge physical computing, ambient hardware design, and edge artificial intelligence. 

Spanning industrial controllers, precision environmental sensors, agricultural telemetry grids, and the visual BINZEO OS Studio IDE, the platform eliminates traditional barriers between hardware engineering and software development.

"Technology has spent twenty years trapped behind glass rectangles," said Dr. Arjun Vane. "BINZEO marks the transition into physically unified, ambient intelligence that respects human attention while providing unshakeable reliability."`,
    mediaKitUrl: '#'
  }
];

export const SEED_FAQS: SupportFaq[] = [
  {
    id: 'faq-01',
    category: 'Hardware',
    question: 'Does the BINZEO X1 Controller require continuous internet connectivity to operate?',
    answer: 'No. All BINZEO controllers execute automation logic, PID loops, and sensor evaluations 100% locally on bare-metal silicon. Even if your internet connection or cloud router fails entirely, your lights, motors, security, and climate routines continue with sub-millisecond fidelity.'
  },
  {
    id: 'faq-02',
    category: 'Connectivity',
    question: 'What protocols does the BINZEO ecosystem use for wireless mesh communication?',
    answer: 'BINZEO supports Thread / Matter 1.3 over 802.15.4 for indoor low-power mesh, Bluetooth 5.3 LE for localized commissioning, and Long-Range Sub-GHz LoRaWAN (up to 15km line of sight) for agricultural and campus-wide telemetry.'
  },
  {
    id: 'faq-03',
    category: 'Software',
    question: 'Can I write custom C++, Rust, or Python algorithms for BINZEO devices?',
    answer: 'Yes! BINZEO is an open developer ecosystem. You can use our official C++ header-only libraries, embedded Rust crates, or compile WebAssembly modules to run directly inside the controller runtime.'
  }
];
