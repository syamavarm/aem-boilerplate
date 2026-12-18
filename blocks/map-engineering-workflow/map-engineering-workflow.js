const PREVIEW_RESULT = {
  arguments: {
    project_goal: 'Chiplet-based AI accelerator with HBM memory',
    industry: 'AI infrastructure',
    development_stage: 'Architecture exploration through signoff',
    engineering_challenges: 'Power, thermal behavior and die-to-die integration risk',
  },
  records: [
    {
      id: 'map-engineering-workflow-1',
      name: 'Fusion Compiler',
      description: 'Fusion Compiler features a unique RTL-to-GDSII architecture that enables customers to reimagine what is possible from their designs and take the fast path to achieving maximum differentiation. It delivers superior levels of power, performance and area out-of-the-box, along with industry-best turnaround time.',
      features: [
        'Maximize PPA',
        'Single Shell',
        'Golden Signoff',
      ],
      price: null,
      image_url: 'https://images.synopsys.com/is/image/synopsys/Fusion-Compiler-Adaptive-Hyperconvergent-Flow-infographic-v6?qlt=82&ts=1747075699486&$responsive$&fit=constrain&dpr=off&wid=400',
      source_url: 'https://www.synopsys.com/implementation-and-signoff/physical-implementation/fusion-compiler.html',
      solution_area: 'EDA',
      capability: 'Synthesis & Implementation',
    },
    {
      id: 'map-engineering-workflow-2',
      name: 'Custom Compiler',
      description: 'Synopsys Custom Compiler™, enabled with Synopsys Multiphysics Fusion™ capabilities, is a modern design environment for full-custom analog, custom digital, RF, and mixed-signal IC design.',
      features: [],
      price: null,
      image_url: null,
      source_url: 'https://www.synopsys.com/implementation-and-signoff/custom-design-platform/custom-compiler.html',
      solution_area: 'EDA',
      capability: 'Analog & Custom IC Design',
    },
    {
      id: 'map-engineering-workflow-3',
      name: '3DIC Compiler',
      description: 'The Synopsys 3DIC Compiler platform enables efficient multi-die/advanced package co-design and optimization for 2.5D and 3D multi-die designs. In a single environment, the platform enables analysis-driven feasibility exploration, partitioning, prototyping, and floorplanning for comprehensive full-stack designs.',
      features: [
        'Seamless, in-design, signoff-quality multiphysics solvers for thermal, power integrity, signal integrity, and stress analysis, enabled by Synopsys Multiphysics Fusion capabilities',
        'Automated high-speed die-to-die routing for UCIe and HBM improves efficiency, signal integrity, and scalability.',
        'Support for a wide range of advanced packaging technologies, including interposer-based designs, silicon interposer, organic interposer, LSI bridge, fanout, and system-on-wafer, provides flexibility.',
        'Support for major foundries including TSMC, Samsung, Intel Foundry, GlobalFoundries, Rapidus, and UMC.',
        'Integration with silicon-proven Synopsys IP streamlines implementation and IP integration.',
        'Combination of 3DIC Compiler, Synopsys TestMAX and Silicon Lifecycle Management solutions enables test, repair, & analytics functions.',
      ],
      price: null,
      image_url: 'https://images.synopsys.com/is/image/synopsys/3dic-compiler-fig1-1?qlt=82&ts=1759774074176&$responsive$&fit=constrain&dpr=off&wid=400',
      source_url: 'https://www.synopsys.com/implementation-and-signoff/3dic-design.html',
      solution_area: 'EDA',
      capability: 'Multi-die Design',
    },
    {
      id: 'map-engineering-workflow-4',
      name: 'PrimeTime',
      description: "The PrimeTime® Suite, enabled with Synopsys Multiphysics Fusion™ capabilities, delivers fast, memory-efficient scalar, distributed, and multicore computing, along with distributed multi-scenario analysis for advanced SoC and multi-die designs. As the industry's trusted golden signoff solution, PrimeTime provides comprehensive timing, signal integrity, power, and variation-aware analysis while incorporating real-world physics effects directly into timing signoff.",
      features: [
        'Fast & Memory-Efficient',
        'Golden Signoff Solution',
        'Scalable & Distributed Analysis',
      ],
      price: null,
      image_url: null,
      source_url: 'https://www.synopsys.com/implementation-and-signoff/signoff/primetime.html',
      solution_area: 'EDA',
      capability: 'Design Signoff',
    },
    {
      id: 'map-engineering-workflow-5',
      name: 'VCS',
      description: 'The Synopsys VCS® functional verification solution is the primary verification solution used by a majority of the world’s top semiconductor companies. VCS provides the industry’s highest performance simulation and constraint solver engines.',
      features: [
        'Industry-Leading Performance & Capacity',
        'Advanced Simulation Technologies',
        'Planning, Coverage & Execution Management Native Integration',
      ],
      price: null,
      image_url: 'https://images.synopsys.com/is/image/synopsys/vcs-diagram?qlt=82&ts=1795120532238&$responsive$&fit=constrain&dpr=off&wid=400',
      source_url: 'https://www.synopsys.com/verification/simulation/vcs.html',
      solution_area: 'EDA',
      capability: 'Logic Simulation',
    },
    {
      id: 'map-engineering-workflow-6',
      name: 'TestMAX',
      description: 'The Synopsys TestMAX™ family of products offers innovative, next-level test and diagnosis capabilities for all digital, memory and analog portions of a semiconductor device. Unlock new levels of test bandwidth and efficiency with the TestMAX family by leveraging high-speed interfaces common on many designs, including unique capabilities for automotive test and functional safety.',
      features: [],
      price: null,
      image_url: 'https://images.synopsys.com/is/image/synopsys/testmax-family-diagram-web-new?qlt=100&wid=730&ts=1761262433523&fit=constrain&dpr=off',
      source_url: 'https://www.synopsys.com/implementation-and-signoff/test-automation.html',
      solution_area: 'EDA',
      capability: 'IC Test',
    },
    {
      id: 'map-engineering-workflow-7',
      name: 'IC Validator',
      description: 'Synopsys IC Validator™ physical verification high-performance signoff solution improves productivity for customers at all process nodes, from mature to advanced. Synopsys IC Validator offers the industry’s best distributed processing scalability to over 4,000 CPU cores.',
      features: [
        'Improved Accuracy',
        'Increased Productivity',
        'Interoperability',
      ],
      price: null,
      image_url: null,
      source_url: 'https://www.synopsys.com/implementation-and-signoff/physical-verification.html',
      solution_area: 'EDA',
      capability: 'Physical Verification',
    },
    {
      id: 'map-engineering-workflow-8',
      name: 'RedHawk-SC',
      description: 'Synopsys RedHawk-SC™, power integrity signoff solution, delivers comprehensive voltage drop and electromigration analysis for full-chip and multi-die designs. Enhanced with SigmaAV™, a next-generation voltage analysis technology, RedHawk-SC transforms traditional voltage drop signoff into a root-cause-driven, application-aware workflow to uncover voltage drop scenarios often missed by conventional approaches.',
      features: [
        'Certified Signoff Accuracy',
        'Fast Full-Chip Analysis',
        'Comprehensive Coverage',
        'Multiphysics Fusion',
      ],
      price: null,
      image_url: 'https://images.synopsys.com/is/image/synopsys/rhsc-power-integrity?qlt=82&ts=1764090019224&$responsive$&fit=constrain&dpr=off&wid=400',
      source_url: 'https://www.synopsys.com/implementation-and-signoff/signoff/redhawk-sc.html',
      solution_area: 'EDA',
      capability: 'Digital Power Integrity Signoff',
    },
    {
      id: 'map-engineering-workflow-9',
      name: 'Platform Architect',
      description: 'Synopsys Platform Architect™ is a SystemC™ standards-based performance and power analysis tool for early SoC architecture exploration and design. Using transaction-level simulation , it reduces design time by predicting and optimizing architecture KPIs. ​',
      features: [
        'Partitioning & Optimization',
        'Efficient Exploration',
        'Efficient Collaboration',
        'Power Optimization',
      ],
      price: null,
      image_url: 'https://images.synopsys.com/is/image/synopsys/platform-architect-schedule-savings-1?qlt=82&ts=1790874809704&$responsive$&fit=constrain&dpr=off&wid=400',
      source_url: 'https://www.synopsys.com/verification/virtual-prototyping/platform-architect.html',
      solution_area: 'System',
      capability: 'SoC Architecture Exploration',
    },
    {
      id: 'map-engineering-workflow-10',
      name: 'ZeBu',
      description: 'Synopsys software-defined ZeBu® emulation systems deliver the performance needed to make verification teams and software developers working on the most advanced chips successful. ZeBu emulation systems are modular, allowing users to deploy the capacity needed in a scalable and easily extensible fashion.',
      features: [
        'ZeBu Server 5',
        'ZeBu-200',
        'ZeBu EP',
      ],
      price: null,
      image_url: 'https://images.synopsys.com/is/image/synopsys/zebu-200-12f-right-sq?qlt=82&ts=1772676170751&$responsive$&fit=constrain&dpr=off&wid=400',
      source_url: 'https://www.synopsys.com/verification/emulation-prototyping/emulation.html',
      solution_area: 'System',
      capability: 'IC Emulation',
    },
    {
      id: 'map-engineering-workflow-11',
      name: 'HAPS',
      description: 'Synopsys software-defined HAPS® prototyping systems accelerate software development, hardware verification, and system validation for everything from IP blocks to complete SoCs.',
      features: [
        'HAPS-200',
        'HAPS-100',
      ],
      price: null,
      image_url: 'https://images.synopsys.com/is/image/synopsys/prototyping-hero-verification?qlt=82&ts=1762539578798&$responsive$&fit=constrain&dpr=off&wid=400',
      source_url: 'https://www.synopsys.com/verification/emulation-prototyping/prototyping.html',
      solution_area: 'System',
      capability: 'IC Prototyping',
    },
    {
      id: 'map-engineering-workflow-12',
      name: 'Virtualizer',
      description: 'Synopsys Virtualizer™ is a tool suite that enables the creation of virtual prototypes of target hardware allowing developers to develop, test, and debug unmodified software binaries. The output of Virtualizer is a Synopsys Virtualizer Development Kit (VDK).',
      features: [
        'Comprehensive Library',
        'Architecture Support',
        'Native Execution',
        'Multi-Core Support',
        'I/O Connectivity',
        'Cloud Scalability',
        'DevOps Integration',
        'Automated Regression',
      ],
      price: null,
      image_url: null,
      source_url: 'https://www.synopsys.com/verification/virtual-prototyping/virtualizer.html',
      solution_area: 'System',
      capability: 'Virtual Prototyping',
    },
    {
      id: 'map-engineering-workflow-13',
      name: 'Synplify',
      description: 'Synplify® FPGA synthesis software is the industry standard for producing high-performance and cost-effective FPGA designs. Synplify software supports the latest VHDL and Verilog language constructs including SystemVerilog and VHDL-2008/2019.',
      features: [
        'Industry Leader in FPGA Synthesis',
        'Multi-vendor Support',
        'Safety & Reliability',
        'Best in Synthesis Strategies',
      ],
      price: null,
      image_url: 'https://images.synopsys.com/is/image/synopsys/fpga-platform-wp-fig5?qlt=82&ts=1711643897219&$responsive$&fit=constrain&dpr=off&wid=400',
      source_url: 'https://www.synopsys.com/implementation-and-signoff/fpga-based-design/synplify.html',
      solution_area: 'System',
      capability: 'Complete FPGA Flow',
    },
    {
      id: 'map-engineering-workflow-14',
      name: 'Multiphysics',
      description: 'As semiconductor designs push into advanced nodes, higher power densities, and complex multi-die designs, traditional single domain design approaches are no longer sufficient. Multiphysics Fusion™ integrates silicon design automation with high fidelity multiphysics analysis—spanning electrical, thermal, electromagnetic, and mechanical effects—to help engineering teams design with confidence at leading-edge complexity.',
      features: [
        'Accurate Timing Under Real Operating Conditions',
        'Signoff-accurate Multiphysics Closure with PPA-optimized Convergence',
        'Unified Analysis for 2D, 2.5D, and 3DIC Packaging',
        'Multiphysics Accurate Analysis for RF and Analog and Mixed Signal Innovation',
      ],
      price: null,
      image_url: 'https://images.synopsys.com/is/image/synopsys/multi-view-ir-drop-heat-map-in-3dic-compiler-1?qlt=82&ts=1781195678670&$responsive$&fit=constrain&dpr=off&wid=400',
      source_url: 'https://www.synopsys.com/solutions/multiphysics-fusion.html',
      solution_area: 'System',
      capability: '3DIC Package Analysis',
    },
    {
      id: 'map-engineering-workflow-15',
      name: 'HFSS',
      description: 'Ansys HFSS is industry‑trusted full‑wave 3D electromagnetic software used to validate and sign off complex electronic designs. Engineers rely on HFSS to analyze antennas, RF and microwave components, IC packages, PCBs, and full systems—leveraging connected, multiphysics workflows that enable system‑aware design from silicon through final system verification.',
      features: [
        'Antenna & RF Analysis',
        'Chip-package-system Analysis',
        'Signal Integrity (SI)',
        'Power Integrity (PI)',
        'EMI / EMC Analysis',
        'Fully Coupled EM',
        'Adaptive EM Meshing',
        'Multiphysics AEDT Platform',
        'Streamlined Setup & Analysis',
        'HPC & Cloud Scaling',
        'Python Automation APIs',
      ],
      price: null,
      image_url: 'https://images.ansys.com/is/image/ansys/product-electronics-hfss-dronepackage',
      source_url: 'https://ansys.synopsys.com/products/electronics/ansys-hfss',
      solution_area: 'System',
      capability: 'EM Analysis',
    },
    {
      id: 'map-engineering-workflow-16',
      name: 'Icepak',
      description: 'Ansys Icepak integrates high‑fidelity computational fluid dynamics (CFD) and finite element analysis (FEA) solvers to deliver accurate thermal prediction from chip to systems, reducing risk and ensuring reliable performance in high‑density, AI‑driven electronics and data centers.',
      features: [
        'HPC and GPU Enabled',
        'Customization and Automation',
        'Liquid Cooling',
        'Varying Flow and Power ROM',
        'MCAD-ECAD Support',
        'Dynamic Thermal Management',
        'Network Modeling',
        'Parametrics and Optimization',
        'Electrothermal & Thermal-Mechanical',
        'DC Joule Heating Analysis',
        'Solar Radiation',
        'Extensive Libraries for Thermal',
      ],
      price: null,
      image_url: 'https://images.ansys.com/is/image/ansys/2020-12-icepak-capability-1',
      source_url: 'https://ansys.synopsys.com/products/electronics/ansys-icepak',
      solution_area: 'System',
      capability: 'Thermal Analysis',
    },
    {
      id: 'map-engineering-workflow-17',
      name: 'Interface IP',
      description: 'Synopsys provides the industry’s broadest portfolio of complete, silicon-proven IP solutions, with leading power, performance, area, and security, for the most widely used interfaces such as PCI Express®, CXL, UALink, USB, Ethernet, DDR, HBM, Die-to-Die, CCIX, MIPI, and HDMI.',
      features: [],
      price: null,
      image_url: null,
      source_url: 'https://www.synopsys.com/designware-ip/interface-ip.html',
      solution_area: 'IP',
      capability: 'PCIe, DDR, MIPI, USB...',
    },
    {
      id: 'map-engineering-workflow-18',
      name: 'Foundation IP',
      description: 'Backed by the broadest foundry coverage, accelerated availability at new nodes, best-in-class power, performance, and area (PPA), and expert support, Synopsys Foundation IP ensures reliable integration and enables early silicon validation — helping teams avoid re-spins and accelerate yield ramp. Optimized for power-efficient, low-voltage operation and manufacturability, it enables efficient scaling across nodes for HPC/data center, edge AI, automotive, and a broad range of applications.',
      features: [
        'Faster, More Predictable Tape-Out',
        'First-Pass Silicon Success',
        'Confident Scaling, Lower TCO',
      ],
      price: null,
      image_url: null,
      source_url: 'https://www.synopsys.com/designware-ip/memories-logic-libraries.html',
      solution_area: 'IP',
      capability: 'Logic, Memory, IO...',
    },
    {
      id: 'map-engineering-workflow-19',
      name: 'Security IP',
      description: 'Synopsys offers a comprehensive portfolio of highly integrated and certified security IP solutions designed to address evolving cyber threats, time and cost constraints, and regulatory compliance.',
      features: [
        'Hardware Security Modules with Root of Trust',
        'Physical Unclonable Function (PUF)',
        'Cryptography IP / PQC',
        'Security Protocol Accelerators',
        'Interface Security Modules',
      ],
      price: null,
      image_url: null,
      source_url: 'https://www.synopsys.com/designware-ip/security-ip.html',
      solution_area: 'IP',
      capability: 'RoT, Crypto/PQC, PUF, I/F Sec., SPAcc',
    },
    {
      id: 'map-engineering-workflow-20',
      name: 'SoC Infrastructure IP',
      description: 'Synopsys provides the essential SoC infrastructure IP for design and verification. The Synopsys Library includes datapath IP, and AMBA On-Chip Bus fabric and microcontrollers for standard bus interfaces.',
      features: [
        'Synopsys Library',
        'Datapath/Building Block',
        'AMBA',
        'Microcontrollers',
        'Verification IP',
        'Foundation Cores',
      ],
      price: null,
      image_url: null,
      source_url: 'https://www.synopsys.com/designware-ip/soc-infrastructure-ip.html',
      solution_area: 'IP',
      capability: 'AMBA, Foundation, VIP...',
    },
    {
      id: 'map-engineering-workflow-21',
      name: 'SLM IP',
      description: 'The Synopsys SLM PVT IP portfolio includes process detector, voltage monitor, glitch detector, power on reset/brown out reset, temperature sensor, distributed temperature sensor, catastrophic temperature sensor and thermal diode.',
      features: [
        'Real-time, highly granular thermal mapping across the die',
        'IR drop analysis',
        'Continuous energy and power optimization (DVFS, AVS support)',
        'Process spread measurement during test phase',
        'Per-chip optimization for power and speed performance',
        'Age monitoring of silicon during device lifecycle',
        'Predictive reliability for extended SoC lifetime',
      ],
      price: null,
      image_url: 'https://images.synopsys.com/is/image/synopsys/r-pvt-monitor-ip-fig1?qlt=82&ts=1759260922605&$responsive$&fit=constrain&dpr=off&wid=400',
      source_url: 'https://www.synopsys.com/solutions/silicon-lifecycle-management/environmental-monitors/slm-pvt-monitor-ip.html',
      solution_area: 'IP',
      capability: 'In-Chip Monitor IP',
    },
    {
      id: 'map-engineering-workflow-22',
      name: 'Verification IP',
      description: "Synopsys® Verification IP (VIP) provides verification engineers access to the industry's latest protocols, interfaces and memories required to verify their SoC designs. Deployed across thousands of projects, Synopsys VIP supports Arm® AMBA®, CCIX, Ethernet, MIPI®, PCIe®, USB, DRAM and FLASH memory, automotive, display, storage, and other BUS/interface protocols.",
      features: [
        '100% Native SystemVerilog/UVM',
        'Built-In Verification Plans & Coverage',
        'Source Code Test Suites',
        'Support Latest Protocol Specs',
      ],
      price: null,
      image_url: null,
      source_url: 'https://www.synopsys.com/verification/verification-ip.html',
      solution_area: 'IP',
      capability: 'AMBA, Ethernet, MIPI...',
    },
    {
      id: 'map-engineering-workflow-23',
      name: 'SMS IP',
      description: 'Synopsys SMS IP is a comprehensive, integrated test, repair and diagnostics solution that supports repairable or non-repairable embedded memories across any foundry or process node.',
      features: [
        'Faster Validation',
        'Advanced Diagnostics',
        'Seamless Integration',
        'IoT Ready',
        'Error Protection',
        'Automotive Safety',
      ],
      price: null,
      image_url: 'https://images.synopsys.com/is/image/synopsys/slm-sms-ip-fig1?qlt=82&ts=1756244074038&$responsive$&fit=constrain&dpr=off&wid=400',
      source_url: 'https://www.synopsys.com/implementation-and-signoff/test-automation/synopsys-ip-sms.html',
      solution_area: 'IP',
      capability: 'STAR Memory System IP',
    },
  ],
};

const SVG_NS = 'http://www.w3.org/2000/svg';
const ICON_PATHS = {
  prev: 'M10 3.5 5.5 8l4.5 4.5',
  next: 'M6 3.5 10.5 8 6 12.5',
  external: 'M6 3.5H3.75A1.25 1.25 0 0 0 2.5 4.75v7.5c0 .69.56 1.25 1.25 1.25h7.5c.69 0 1.25-.56 1.25-1.25V10M9 2.5h4.5V7M13.25 2.75 7.5 8.5',
};

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function icon(name, strokeWidth) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('class', 'icon');
  svg.setAttribute('viewBox', '0 0 16 16');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  const path = document.createElementNS(SVG_NS, 'path');
  path.setAttribute('d', ICON_PATHS[name]);
  path.setAttribute('fill', 'none');
  path.setAttribute('stroke', 'currentColor');
  path.setAttribute('stroke-width', strokeWidth);
  path.setAttribute('stroke-linecap', 'round');
  path.setAttribute('stroke-linejoin', 'round');
  svg.append(path);
  return svg;
}

function toText(value) {
  if (value === undefined || value === null) return '';
  if (typeof value === 'string') return value.trim();
  if (typeof value === 'number' || typeof value === 'boolean') return String(value);
  return '';
}

function safeUrl(value, schemes) {
  const raw = toText(value);
  if (!raw) return '';
  try {
    const url = new URL(raw);
    return schemes.includes(url.protocol) ? url.href : '';
  } catch (e) {
    return '';
  }
}

function joinAreas(areas) {
  if (areas.length <= 1) return areas.join('');
  return `${areas.slice(0, -1).join(', ')} and ${areas[areas.length - 1]}`;
}

function buildHeader(uid, summary) {
  const header = el('header', 'map-header');
  const title = el('h2', 'map-title', 'Synopsys portfolio map');
  title.id = `${uid}-title`;
  header.append(title);
  if (summary) header.append(el('p', 'map-summary', summary));
  return header;
}

function buildMedia(record, name, area) {
  const media = el('div', 'media');
  const src = safeUrl(record.image_url, ['https:']);
  const fallback = () => el('span', 'media-empty', 'No image published');
  if (src) {
    const img = document.createElement('img');
    img.alt = name;
    img.decoding = 'async';
    img.width = 400;
    img.height = 225;
    img.addEventListener('error', () => {
      img.replaceWith(fallback());
    }, { once: true });
    img.src = src;
    media.append(img);
  } else {
    media.append(fallback());
  }
  if (area) media.append(el('span', 'badge area-badge', area));
  return media;
}

function buildCard(record, index, total, uid, bridge) {
  const name = toText(record.name);
  const capability = toText(record.capability);
  const description = toText(record.description);
  const area = toText(record.solution_area);
  const features = Array.isArray(record.features)
    ? record.features.map(toText).filter(Boolean)
    : [];

  const card = el('li', 'card');
  card.id = `${uid}-card-${index}`;
  card.dataset.area = area;
  card.setAttribute('aria-roledescription', 'slide');
  card.setAttribute('aria-label', name ? `${index + 1} of ${total}: ${name}` : `${index + 1} of ${total}`);

  card.append(buildMedia(record, name, area));

  const heading = el('div', 'card-heading');
  const title = el('h3', 'item-name', name);
  const cap = el('p', 'item-capability', capability);
  if (!name) title.hidden = true;
  if (!capability) cap.hidden = true;
  heading.append(title, cap);
  card.append(heading);

  const body = el('div', 'item-body');
  body.tabIndex = 0;
  body.setAttribute('role', 'region');
  body.setAttribute('aria-label', name ? `About ${name}` : 'About this product');
  if (description) body.append(el('p', 'item-description', description));
  if (features.length) {
    body.append(el('h4', 'feature-head', 'Features'));
    const list = el('ul', 'feature-list');
    list.setAttribute('role', 'list');
    features.forEach((feature) => list.append(el('li', '', feature)));
    body.append(list);
  }
  card.append(body);

  const href = safeUrl(record.source_url, ['https:']);
  if (href) {
    const link = el('a', 'item-link', 'Product page');
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.append(icon('external', '1.5'));
    link.append(el('span', 'visually-hidden', name ? ` for ${name} (opens in a new tab)` : ' (opens in a new tab)'));
    link.addEventListener('click', (event) => {
      if (bridge?.isConnected) {
        event.preventDefault();
        bridge.openLink(href);
      }
    });
    card.append(link);
  }
  return card;
}

function buildNavButton(direction, trackId) {
  const button = el('button', 'nav-button');
  button.type = 'button';
  button.setAttribute('aria-controls', trackId);
  button.setAttribute('aria-label', direction === 'prev' ? 'Previous products' : 'Next products');
  button.append(icon(direction, '1.75'));
  return button;
}

function buildActions(args, bridge) {
  const actions = el('div', 'map-actions');
  const status = el('p', 'map-status');
  status.setAttribute('role', 'status');
  status.hidden = true;
  const goal = toText(args.project_goal);
  const journeys = [
    {
      label: 'Contact Synopsys sales',
      kind: 'button-primary',
      prompt: goal
        ? `Contact Synopsys sales about my project: ${goal}`
        : 'Contact Synopsys sales',
    },
    {
      label: 'Search products',
      kind: 'button-secondary',
      prompt: 'Search Synopsys products',
    },
  ];
  journeys.forEach((journey) => {
    const button = el('button', `button ${journey.kind}`, journey.label);
    button.type = 'button';
    button.addEventListener('click', async () => {
      if (!bridge?.isConnected) return;
      status.hidden = true;
      try {
        const result = await bridge.sendMessage(journey.prompt);
        if (result?.isError === true) throw new Error('not delivered');
      } catch (e) {
        status.textContent = 'That message could not be sent. Try again in the chat.';
        status.hidden = false;
      }
    });
    actions.append(button);
  });
  return [actions, status];
}

function render(block, result, bridge) {
  const { uid } = block.dataset;
  const root = el('section', 'portfolio-map');
  root.setAttribute('aria-labelledby', `${uid}-title`);

  if (!result || typeof result !== 'object' || !Array.isArray(result.records)) {
    root.append(buildHeader(uid, ''));
    root.append(el('p', 'map-empty', 'The portfolio could not be loaded. Ask again in the chat.'));
    block.replaceChildren(root);
    return;
  }

  const records = result.records.filter((r) => r && typeof r === 'object');
  const args = result.arguments && typeof result.arguments === 'object' ? result.arguments : {};

  if (!records.length) {
    root.append(buildHeader(uid, ''));
    root.append(el('p', 'map-empty', 'No Synopsys products matched. Try describing the project goal or stage differently in the chat.'));
    block.replaceChildren(root);
    return;
  }

  const areas = [];
  const firstIndex = new Map();
  const counts = new Map();
  records.forEach((record, index) => {
    const area = toText(record.solution_area);
    if (!area) return;
    if (!counts.has(area)) {
      areas.push(area);
      firstIndex.set(area, index);
      counts.set(area, 0);
    }
    counts.set(area, counts.get(area) + 1);
  });

  const total = records.length;
  const noun = total === 1 ? 'product' : 'products';
  const across = areas.length ? ` across ${joinAreas(areas)},` : '';
  root.append(buildHeader(uid, `${total} ${noun}${across} from public portfolio information. Not a guarantee of technical fit.`));

  const trackId = `${uid}-track`;
  const toolbar = el('div', 'map-toolbar');
  const pills = [];
  if (areas.length) {
    const nav = el('nav');
    nav.setAttribute('aria-label', 'Jump to solution area');
    const list = el('ul', 'area-index');
    list.setAttribute('role', 'list');
    areas.forEach((area) => {
      const item = el('li');
      const pill = el('a', 'area-pill');
      pill.href = `#${uid}-card-${firstIndex.get(area)}`;
      pill.dataset.area = area;
      pill.append(el('span', 'area-name', area), el('span', 'area-count', String(counts.get(area))));
      item.append(pill);
      list.append(item);
      pills.push(pill);
    });
    nav.append(list);
    toolbar.append(nav);
  }
  const navWrap = el('div', 'carousel-nav');
  const prev = buildNavButton('prev', trackId);
  const next = buildNavButton('next', trackId);
  navWrap.append(prev, next);
  toolbar.append(navWrap);
  root.append(toolbar);

  const carousel = el('section', 'carousel');
  carousel.setAttribute('aria-roledescription', 'carousel');
  carousel.setAttribute('aria-label', 'Synopsys products');
  const track = el('ul', 'track');
  track.id = trackId;
  track.setAttribute('role', 'list');
  track.tabIndex = 0;
  track.setAttribute('aria-label', 'Products, scroll horizontally');
  const cards = records.map((record, index) => buildCard(record, index, total, uid, bridge));
  track.append(...cards);
  carousel.append(track);
  root.append(carousel);

  const [actions, status] = buildActions(args, bridge);
  root.append(actions, status);
  block.replaceChildren(root);

  const scrollToCard = (card) => {
    const offset = card.offsetLeft - track.firstElementChild.offsetLeft;
    track.scrollTo({ left: offset });
  };

  const currentIndex = () => {
    const start = track.scrollLeft;
    let best = 0;
    cards.forEach((card, index) => {
      const offset = card.offsetLeft - cards[0].offsetLeft;
      if (offset <= start + 4) best = index;
    });
    return best;
  };

  const update = () => {
    const max = track.scrollWidth - track.clientWidth;
    prev.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft >= max - 2;
    const area = cards[currentIndex()]?.dataset.area;
    pills.forEach((pill) => {
      if (pill.dataset.area === area) pill.setAttribute('aria-current', 'true');
      else pill.removeAttribute('aria-current');
    });
  };

  const step = (direction) => {
    const target = Math.min(Math.max(currentIndex() + direction, 0), cards.length - 1);
    scrollToCard(cards[target]);
  };
  prev.addEventListener('click', () => step(-1));
  next.addEventListener('click', () => step(1));

  pills.forEach((pill) => {
    pill.addEventListener('click', (event) => {
      event.preventDefault();
      const card = cards[firstIndex.get(pill.dataset.area)];
      if (card) scrollToCard(card);
    });
  });

  let frame = 0;
  track.addEventListener('scroll', () => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      update();
    });
  }, { passive: true });
  if (typeof ResizeObserver === 'function') new ResizeObserver(update).observe(track);
  update();
}

function applyTheme(block, context) {
  const theme = context?.theme;
  if (theme === 'light' || theme === 'dark') block.dataset.theme = theme;
}

export default async function decorate(block, bridge) {
  if (!block.dataset.uid) {
    block.dataset.uid = `mew-${Math.random().toString(36).slice(2, 10)}`;
  }
  let result = PREVIEW_RESULT;
  const live = bridge?.isConnected && bridge.hostContext?.preview !== true;

  if (bridge?.isConnected) {
    applyTheme(block, bridge.hostContext);
    bridge.onContextChange((context) => applyTheme(block, context ?? bridge.hostContext));
  }

  if (live) {
    try {
      const toolResult = await bridge.toolResult;
      result = toolResult?.structuredContent ?? null;
    } catch (e) {
      result = null;
    }
  }

  render(block, result, bridge);

  if (bridge?.isConnected) bridge.autoResize(block);
}
