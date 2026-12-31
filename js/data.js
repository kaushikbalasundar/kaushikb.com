/* ==========================================================================
   kaushikb.com | Structured Content & Portfolio Data
   ========================================================================== */

export const PROFILE = {
  name: "Kaushik Balasundar",
  email: "kaushik5498@gmail.com",
  location: "San Francisco Bay Area",
  github: "https://github.com/kaushikbalasundar",
  linkedin: "https://www.linkedin.com/in/kaushik-balasundar/",
  twitter: "https://twitter.com/kaushik_5498",
  shortBio:
    "Kaushik Balasundar is a robotics systems architect focused on building systems that scale for safety-critical and physical AI applications. After earning his M.S. in Robotic Systems Development from Carnegie Mellon University and working on fleet-scale modeling at Google X (Everyday Robots), he built surgical robotics software at Smith+Nephew and Noah Medical, and now works on physical AI and simulation at Google (Intrinsic).",
  fullBio:
    "Kaushik Balasundar is a robotics systems architect working at the intersection of safety-critical systems, control, simulation, and physical AI. Earlier in his career, he conducted robotics research at IISc Bengaluru and Dubai Future Labs, earned his M.S. in Robotic Systems Development at Carnegie Mellon University, and scaled dynamic torque modeling across a mobile manipulator fleet at Google X (Everyday Robots). He then focused on safety-critical surgical robotics at Smith+Nephew (leading a surgical autonomy team and co-inventing a US patent-pending bone-implant impingement visualization algorithm) and Noah Medical. Today at Google (Intrinsic), he builds industrial robotics software, digital twins, and simulation workflows, and was a core contributor to the global AI for Industry Challenge. He also co-founded the Alphabot Robotics Community, hosting founder conversations and workshops for aspiring roboticists."
};

export const AFFILIATIONS = [
  { name: "IISc Bengaluru", period: "2019-21", logo: "assets/images/logos/iisc.png", url: "https://iisc.ac.in/" },
  { name: "Dubai Future Labs", period: "2021-22", logo: "assets/images/logos/dubai_future.png", url: "https://www.dubaifuture.ae/dubai-future-labs/" },
  { name: "Carnegie Mellon University", period: "2021-23", logo: "assets/images/logos/cmu.png", url: "https://www.ri.cmu.edu/" },
  { name: "Google X (Everyday Robots)", period: "2022", logo: "assets/images/logos/google_x.png", url: "https://x.company/" },
  { name: "Smith+Nephew Robotics", period: "2023-25", logo: "assets/images/logos/smith_nephew.png", url: "https://www.smith-nephew.com/" },
  { name: "Noah Medical", period: "2025-26", logo: "assets/images/logos/noah_medical.png", url: "https://www.noahmed.com/" },
  { name: "Google (Intrinsic)", period: "2026-Present", logo: "assets/images/logos/google_g.png", url: "https://www.intrinsic.ai/" }
];

/* Functional Interactive Systems Architecture Explorer */
export const ARCHITECTURE_STAGES = [
  {
    id: "requirements",
    num: "01",
    name: "Requirements & Safety",
    heading: "Start from hazards, clinical workflows, and operational constraints.",
    desc: "Scaling real-world robotics begins long before writing a control loop, starting with clear system requirements, fault boundaries, and human-in-the-loop safety envelopes that hold up under real uncertainty.",
    principles: [
      "Derive measurable safety margins and failure recovery criteria from clinical or factory workflows.",
      "Design transparent human-robot interaction so operators retain trust and low cognitive load.",
      "Treat hardware limits, calibration drift, and sensing noise as first-class architectural inputs."
    ],
    mappings: [
      {
        tag: "surgical",
        domain: "Medical Capstone · CMU ARTHuR · 2021-22",
        title: "Sub-3 mm Autonomous Surgical Accuracy",
        text: "Translated orthopedic safe-zone criteria into verifiable sensing, CT registration, and force-position tolerances."
      },
      {
        tag: "surgical",
        domain: "Surgical Robotics · Smith+Nephew & Noah Medical · 2023-26",
        title: "Clinical Safety Envelopes & Surgeon Ergonomics",
        text: "Defined subsystem requirements, intraoperative visualization (US patent pending), and ergonomic surgical teleoperation workflows."
      },
      {
        tag: "aic",
        domain: "Industrial Physical AI · Google (Intrinsic) · 2026",
        title: "Reproducible Evaluation & Safety Scoring",
        text: "Shaped physical safety boundaries and deterministic scoring contracts for the global AI for Industry Challenge."
      }
    ]
  },
  {
    id: "architecture",
    num: "02",
    name: "Systems & Control",
    heading: "Architect deterministic software around compliant physical interaction.",
    desc: "Control systems are one piece of a larger whole: state machines, kinematic planning, force/admittance regulation, and clean middleware interfaces working reliably together.",
    principles: [
      "Pair deterministic C++ state machines with compliant force/admittance controllers for contact-rich tasks.",
      "Build modular ROS 2 and skill interfaces so perception, planning, and learned policies compose cleanly.",
      "Keep kinematics, workspace envelopes, and fault handling verifiable across hardware revisions."
    ],
    mappings: [
      {
        tag: "surgical",
        domain: "Surgical Autonomy · Smith+Nephew · 2023-25",
        title: "C++ Surgical Autonomy Stack",
        text: "Led a 6-engineer team architecting a core hip replacement surgical subsystem spanning state machines, CT registration, and surgeon UI."
      },
      {
        tag: "surgical",
        domain: "Continuum & Multi-DoF Arms · Noah Medical · 2025-26",
        title: "Teleoperation & Workspace Kinematics",
        text: "Redesigned continuum instrument teleoperation and expanded safe admittance envelopes for a 7-DoF surgical arm."
      },
      {
        tag: "aic",
        domain: "Physical AI · Google (Intrinsic) · 2026",
        title: "Compliant Admittance Control",
        text: "Built compliant admittance control stacks for contact-rich, deformable industrial cable assembly."
      }
    ]
  },
  {
    id: "simulation",
    num: "03",
    name: "Simulation & Verification",
    heading: "Validate physics, failure modes, and policies before touching hardware.",
    desc: "High-fidelity digital twins and cross-simulator verification shrink iteration cycles while surfacing edge cases that are too costly or unsafe to discover on physical hardware.",
    principles: [
      "Align physics, contact geometry, and sensor frames across simulators to avoid brittle sim-to-real gaps.",
      "Automate asset pipelines and deterministic builds so teams iterate on identical environments.",
      "Use simulation to stress-test workspace boundaries, perception robustness, and recovery behaviors."
    ],
    mappings: [
      {
        tag: "fleets",
        domain: "Graduate Research · CMU · 2021-23",
        title: "Perception, SLAM & Multi-Agent Verification",
        text: "Validated dynamic visual SLAM, neural 3D reconstruction, temporal MAPF, and Ackermann coverage across standard benchmarks."
      },
      {
        tag: "surgical",
        domain: "Surgical Workspace · Noah Medical · 2025-26",
        title: "7-DoF Surgical Simulation Tooling",
        text: "Developed PyBullet kinematic simulation environments to validate safe operating envelopes prior to clinical evaluation."
      },
      {
        tag: "aic",
        domain: "Industrial Physical AI · Google (Intrinsic) · 2026",
        title: "MuJoCo ↔ Gazebo Parity & Flowstate Twins",
        text: "Built automated digital twin workflows aligning MuJoCo and Gazebo physics for contact-rich cable manipulation policies."
      }
    ]
  },
  {
    id: "deployment",
    num: "04",
    name: "Field & Fleet Scale",
    heading: "Close the loop across real operating rooms, factories, and fleets.",
    desc: "A robotics architecture only proves itself when it scales beyond a single lab bench, maintaining accuracy, health diagnostics, and repeatability across real users and fleets.",
    principles: [
      "Automate calibration and fleet health monitoring to catch hardware drift before performance degrades.",
      "Bridge simulation workflows smoothly onto physical workcells with minimal operator friction.",
      "Share open-source tooling and lessons with the wider robotics community."
    ],
    mappings: [
      {
        tag: "fleets",
        domain: "Fleet Scale · Google X (Everyday Robots) · 2022",
        title: "Fleet-Wide Dynamic Torque Modeling",
        text: "Scaled dynamic torque modeling and automated calibration across a large mobile manipulator fleet to improve accuracy and cut calibration overhead."
      },
      {
        tag: "surgical",
        domain: "Clinical Robotics · Smith+Nephew & Noah Medical · 2023-26",
        title: "Production Surgical Operating Rooms",
        text: "Shipped production surgical software and supported clinical reliability across orthopedic and continuum surgical systems."
      },
      {
        tag: "aic",
        domain: "Real-World Challenge · Google (Intrinsic) · 2026",
        title: "External AI Policies on Physical Workcells",
        text: "Enabled finalist teams worldwide to deploy policies developed in simulation directly onto physical industrial hardware."
      }
    ]
  }
];

/* Balanced Core Pillars: Chronological Progression with Safety-Critical Highlight */
export const CORE_PILLARS = [
  {
    kicker: "Control & Scale · 2019-22",
    highlight: false,
    title: "Control Systems & Multi-Robot Autonomy",
    copy: "Building practical control and autonomy layers that scale cleanly across real hardware, from model-free control, visual SLAM, and multi-agent planning across IISc and Dubai Future Labs to dynamic torque identification and fleet health monitoring across mobile manipulators at Google X (Everyday Robots).",
    image: "assets/images/papers/dynaorb.webp",
    imageCaption: "DynaORB-SLAM3 dynamic scene segmentation and keypoint filtering on TUM RGB-D.",
    meta: "IISc · DFL · Google X (Everyday Robots)",
    linkLabel: "Explore papers & projects →",
    linkAction: "papers"
  },
  {
    kicker: "Primary Focus · 2021-26",
    highlight: true,
    title: "Safety-Critical Surgical Robotics",
    copy: "Designing and shipping robotics software where clinical safety and reliability come first. Across Carnegie Mellon's ARTHuR capstone, Smith+Nephew, and Noah Medical, I have architected surgical autonomy subsystems, deterministic state machines, intraoperative registration workflows, ergonomic continuum teleoperation, and a US patent-pending impingement visualization algorithm.",
    image: "assets/images/papers/arthur_scene.webp",
    imageCaption: "ARTHuR: Autonomous acetabular reaming surgical robotics architecture (CMU MRSD).",
    meta: "CMU · Smith+Nephew · Noah Medical",
    linkLabel: "View surgical projects →",
    linkAction: "surgical"
  },
  {
    kicker: "Physical AI & Simulation · 2026",
    highlight: false,
    title: "AI for Industry Challenge",
    copy: "At Google (Intrinsic), I work on industrial physical AI, physics simulation, and developer workflows, including serving as a core contributor to the global AI for Industry Challenge. My focus spans MuJoCo and Gazebo simulation parity, compliant cable manipulation, and Flowstate digital twins.",
    image: "assets/images/aic/aic_banner.webp",
    imageCaption: "AI for Industry Challenge physical workcell for contact-rich fiber-optic cable assembly.",
    meta: "Google (Intrinsic) · Open Robotics",
    linkLabel: "AIC Toolkit ↗",
    externalUrl: "https://github.com/intrinsic-dev/aic"
  }
];

/* Complete Projects & Exported Overleaf Papers */
export const PROJECTS = [
  {
    id: "magicreach",
    title: "MagicReach: 3D Robotic Workspace Analysis & Mount Optimizer",
    venue: "Open Source · Pixi + ROS 2",
    year: "2026",
    categories: ["control", "surgical"],
    hasPdf: false,
    image: "assets/images/projects/magicreach_demo.gif",
    extraImages: [
      "assets/images/projects/magicreach_studio.png",
      "assets/images/projects/magicreach_report.png"
    ],
    summary:
      "Interactive 3D CAD workbench, Pixi + ROS 2 package, and agent-ready kinematic engine for evaluating useful robot workspaces—supporting 12 industrial, medical (KUKA LBR Med 7/14), and hobbyist/embodied-AI arms plus custom .URDF/.ZIP uploads.",
    authors: "Kaushik Balasundar",
    role: "Creator & Systems Architect",
    highlights: [
      "Maps useful 3D workspaces under real task constraints: target volume coverage, approach-angle cones, AABB obstacle clearance, static gravity/payload torque limits, and Yoshikawa manipulability ellipsoids.",
      "Translates plain-English task descriptions into CAD constraints with clarifying questions, then auto-optimizes base placement, mounting archetypes (tabletop, pedestal, ceiling, wall, tilted, angled TCP), and cross-arm benchmarks.",
      "Ships as a unified Pixi + ROS 2 workspace (magicreach_ros) with RViz2 MarkerArrays, live /magicreach/target_pose IK, headless CLI, AGENTS.md playbook, and 67 unit & integration tests."
    ],
    links: [
      { label: "GitHub Repo", url: "https://github.com/kaushikbalasundar/magicreach" },
      { label: "Documentation", url: "https://github.com/kaushikbalasundar/magicreach/blob/main/docs/README.md" },
      { label: "Tutorials", url: "https://github.com/kaushikbalasundar/magicreach/blob/main/docs/tutorials/README.md" }
    ]
  },
  {
    id: "arthur",
    title: "ARTHuR: Autonomous Reaming for Total Hip Replacement",
    venue: "CMU MRSD Capstone",
    year: "2022",
    categories: ["surgical", "control", "papers"],
    hasPdf: true,
    pdfUrl: "assets/papers/arthur-mrsd-final-report.pdf",
    pdfLabel: "Final Report PDF",
    image: "assets/images/papers/arthur.webp",
    extraImages: ["assets/images/papers/arthur_scene.webp", "assets/images/papers/arthur_arch.webp"],
    youtubeId: "LRdVuEbDkSQ",
    summary:
      "Autonomous orthopedic reaming platform combining optical tracking, CT-to-robot registration, and dual-loop force-position control with live pelvis motion compensation (<3 mm position, <1.5° orientation error).",
    authors: "Kaushik Balasundar, Parker Hill, Anthony Kyu, Sundaram Seivur, Gunjan Sethi",
    role: "Perception, Sensing & Controls",
    highlights: [
      "Architected perception, optical tracking registration (ICP + RANSAC), and compliant reaming control to keep acetabular reaming within surgical safe zones.",
      "Demonstrated consistent reaming accuracy under <3 mm position error and <1.5° orientation error with dynamic pelvis tracking.",
      "Featured by Kinova Robotics and Surgical Robotics Technology."
    ],
    links: [
      { label: "Kinova Case Study", url: "https://www.kinovarobotics.com/resource/revolutionizing-total-hip-arthroplasty-with-automation" },
      { label: "Team Site", url: "https://mrsdprojects.ri.cmu.edu/2022teamc/" },
      { label: "Control Repo", url: "https://github.com/hipsdontlie/arthur_control" }
    ],
    bibtex: `@techreport{balasundar2022arthur,
  title={Autonomous Reaming for Total Hip Replacement (ARTHuR)},
  author={Balasundar, Kaushik and Hill, Parker and Kyu, Anthony and Seivur, Sundaram and Sethi, Gunjan},
  institution={Carnegie Mellon University, Robotics Institute (MRSD Team C)},
  year={2022}
}`
  },
  {
    id: "dynaorb-slam3",
    title: "DynaORB-SLAM3: Robust Visual SLAM in Dynamic Environments",
    venue: "CMU 16-833 Final Project",
    year: "2023",
    categories: ["course", "vision", "papers"],
    hasPdf: true,
    pdfUrl: "assets/papers/dynaorb-slam3-16833.pdf",
    pdfLabel: "Paper PDF",
    image: "assets/images/papers/dynaorb.webp",
    extraImages: ["assets/images/papers/dynaorb_kitti.webp"],
    summary:
      "Extended ORB-SLAM3 with Mask R-CNN segmentation, optical flow, and multi-view geometry filtering to reject dynamic obstacles, cutting absolute translation RMSE by 47.1% on TUM RGB-D with OAK-D stereo support.",
    authors: "Kaushik Balasundar, Mohith Sakthivel, Shivani Sivakumar",
    role: "CMU 16-833 Robot Localization & Mapping",
    highlights: [
      "Fused instance segmentation, dense optical flow, and multi-view keypoint consistency to prevent moving objects from corrupting visual odometry and loop closure.",
      "Reduced absolute translation RMSE by 47.1% on TUM RGB-D dynamic sequences and validated static mapping on KITTI.",
      "Integrated real-time OAK-D stereo camera compatibility."
    ],
    links: [],
    bibtex: `@misc{balasundar2023dynaorbslam3,
  title={DynaORB-SLAM3: Robust Visual SLAM in Dynamic Environments},
  author={Balasundar, Kaushik and Sakthivel, Mohith and Sivakumar, Shivani},
  howpublished={CMU 16-833 Robot Localization and Mapping Final Report},
  year={2023}
}`
  },
  {
    id: "implicit-rgbd-neus",
    title: "Normal & Depth Priors for Implicit RGB-D Surface Reconstruction",
    venue: "CMU 16-825 Final Project",
    year: "2023",
    categories: ["course", "vision", "papers"],
    hasPdf: true,
    pdfUrl: "assets/papers/implicit-rgbd-neus-16825.pdf",
    pdfLabel: "Paper PDF",
    image: "assets/images/papers/neus.webp",
    extraImages: ["assets/images/papers/neus_arch.webp"],
    containThumb: true,
    summary:
      "Augmented NeuS neural surface reconstruction with RGB-D depth supervision and an adaptive normal-consistency loss to reconstruct textureless indoor surfaces (+17.84% PSNR, +4.35% SSIM).",
    authors: "Kaushik Balasundar, Surajkumar Bhosale, Aditya Gaddipati, Shivani Sivakumar",
    role: "CMU 16-825 Learning for 3D Vision",
    highlights: [
      "Addressed geometric ambiguity in textureless regions by combining learned surface normal priors with depth constraints.",
      "Introduced an adaptive normal-consistency check to preserve fine geometric detail alongside smooth planar surfaces.",
      "Improved PSNR by 17.84% and SSIM by 4.35% over vanilla NeuS."
    ],
    links: [],
    bibtex: `@misc{balasundar2023neus,
  title={Normal and Depth Priors for Implicit RGB-D Surface Reconstruction},
  author={Balasundar, Kaushik and Bhosale, Surajkumar and Gaddipati, Aditya and Sivakumar, Shivani},
  howpublished={CMU 16-825 Learning for 3D Vision Final Report},
  year={2023}
}`
  },
  {
    id: "temporal-mg-tapf",
    title: "Multi-Goal Task Assignment & Path Finding with Temporal Constraints",
    venue: "CMU 16-891 Final Project",
    year: "2023",
    categories: ["course", "vision", "papers"],
    hasPdf: true,
    pdfUrl: "assets/papers/temporal-mg-tapf-16891.pdf",
    pdfLabel: "Paper PDF",
    image: "assets/images/papers/mapf.webp",
    extraImages: ["assets/images/papers/mapf_grid.webp"],
    containThumb: true,
    summary:
      "Extended Conflict-Based Search (CBS) and Multi-Label A* for Multi-Goal Task Assignment and Path Finding (MG-TAPF) to handle goal time windows and dwell durations in warehouse robot fleets.",
    authors: "Kaushik Balasundar, Narendar Sriram",
    role: "CMU 16-891 Multi-Agent Path Finding",
    highlights: [
      "Formulated optimal and bounded-suboptimal solvers for multi-robot goals with explicit arrival windows and service durations.",
      "Benchmarked solution quality and runtime scaling against baseline multi-agent planners across congested warehouse layouts."
    ],
    links: [],
    bibtex: `@misc{balasundar2023mgtapf,
  title={Multi-goal Task Assignment and Path Finding with Temporal Constraints},
  author={Balasundar, Kaushik and Sriram, Narendar},
  howpublished={CMU 16-891 Multi-Agent Path Finding Final Report},
  year={2023}
}`
  },
  {
    id: "ackermann-coverage",
    title: "Decomposition-Free Coverage Planning for Ackermann Robots in ROS",
    venue: "CMU 16-782 Final Project",
    year: "2022",
    categories: ["course", "vision", "papers"],
    hasPdf: true,
    pdfUrl: "assets/papers/ackermann-coverage-planning-16782.pdf",
    pdfLabel: "Paper PDF",
    image: "assets/images/papers/ackermann_plan.webp",
    extraImages: [],
    containThumb: true,
    summary:
      "Online decomposition-free coverage path planning in ROS combining frontier search and Backtracking Spiral Algorithm (BSA) with Ackermann motion primitives (-10.17% path cost on benchmark maps).",
    authors: "Kaushik Balasundar, Nick Carcione, Parker Hill, Anthony Kyu, Shivani Sivakumar",
    role: "CMU 16-782 Planning & Decision-Making in Robotics",
    highlights: [
      "Unified frontier exploration and spiral coverage into a single kinematically feasible lattice search for non-convex spaces.",
      "Reduced coverage cost by 10.17% and time to full coverage by 4.76% compared to a greedy frontier baseline."
    ],
    links: [],
    bibtex: `@misc{balasundar2022ackermann,
  title={Implementing Decomposition Free Coverage Planning in ROS with an Ackermann Steering Robot},
  author={Balasundar, Kaushik and Carcione, Nick and Hill, Parker and Kyu, Anthony and Sivakumar, Shivani},
  howpublished={CMU 16-782 Planning and Decision-Making in Robotics Final Report},
  year={2022}
}`
  },
  {
    id: "pushing-grasping-drl",
    title: "Synergistic Pushing & Grasping with Self-Supervised Deep RL",
    venue: "CMU 16-662 Final Project",
    year: "2022",
    categories: ["course", "control", "papers"],
    hasPdf: true,
    pdfUrl: "assets/papers/pushing-grasping-drl-16662.pdf",
    pdfLabel: "Paper PDF",
    image: "assets/images/papers/pushgrasp.webp",
    extraImages: [],
    containThumb: true,
    summary:
      "Jointly trained dual DenseNet-121 Q-learning networks with curriculum scaffolding on a Franka Panda arm to declutter tightly packed workspaces (73% grasp, 65% push-then-grasp).",
    authors: "Parker Hill, Kaushik Balasundar, Anthony Kyu, Nanditha Umasankar",
    role: "CMU 16-662 Robot Autonomy",
    highlights: [
      "Coupled pushing and grasping pixel-wise Q-value predictions from RGB-D heightmaps across 16 grasp orientations.",
      "Built a training scaffolding pipeline for Franka Panda fine-tuning in simulation."
    ],
    links: [],
    bibtex: `@misc{hill2022pushing,
  title={Training the Franka Arm to Utilize Pushing and Grasping to Clean a Cluttered Workspace},
  author={Hill, Parker and Balasundar, Kaushik and Kyu, Anthony and Umasankar, Nanditha},
  howpublished={CMU 16-662 Robot Autonomy Final Report},
  year={2022}
}`
  },
  {
    id: "pose-aware-grasping",
    title: "Target Pose-Aware SE(3) Equivariant Deep Grasping (NDF)",
    venue: "CMU 16-824 VLR Project",
    year: "2022",
    categories: ["course", "control", "vision", "papers"],
    hasPdf: true,
    pdfUrl: "assets/papers/pose-aware-grasping-16824.pdf",
    pdfLabel: "Paper PDF",
    image: "assets/images/papers/vlr_grasp.webp",
    extraImages: [],
    summary:
      "Neural Descriptor Field (NDF)-based SE(3) equivariant grasping conditioned on target placement poses, enabling demonstration-free pick-and-place in PyBullet (72.34% grasp success).",
    authors: "Sai Shruthi Balaji, Kaushik Balasundar, Nanditha Umasankar, Sundaram Seivur",
    role: "CMU 16-824 Visual Learning & Recognition",
    highlights: [
      "Couples grasp selection with downstream target placement pose and robot kinematic reachability.",
      "Generalizes across arbitrary initial and target poses on Franka Panda without new demonstrations."
    ],
    links: [
      { label: "Project Site", url: "https://sites.google.com/andrew.cmu.edu/fpagraspnet/home" }
    ],
    bibtex: `@misc{balaji2022poseaware,
  title={Pose-Aware End-to-End Deep Grasping Framework},
  author={Balaji, Sai Shruthi and Balasundar, Kaushik and Umasankar, Nanditha and Seivur, Sundaram},
  howpublished={CMU 16-824 Visual Learning and Recognition Project},
  year={2022}
}`
  },
  {
    id: "kmf-velocity-control",
    title: "Kinematic-Model-Free Velocity Control & Gravity Compensation",
    venue: "IEEE Access Manuscript",
    year: "2022",
    categories: ["control", "papers"],
    hasPdf: true,
    pdfUrl: "assets/papers/kmf-velocity-control-ieee-access.pdf",
    pdfLabel: "Paper PDF",
    image: "assets/images/papers/kmf.webp",
    extraImages: [],
    containThumb: true,
    summary:
      "Continuous velocity-level model-free robot manipulation with online Jacobian learning and gravity compensation, validated in simulation and hardware at Dubai Future Labs.",
    authors: "Ahmad AlAttar, Kaushik Balasundar, Tarek Taha, Petar Kormushev",
    role: "Dubai Future Labs & Imperial College London",
    highlights: [
      "Replaces slow discrete actuation steps with smooth continuous velocity-level exploration and exploitation.",
      "Adapts automatically to kinematic or payload changes without requiring prior robot models."
    ],
    links: [],
    bibtex: `@article{alattar2022kmf,
  title={Kinematic-Model-Free Velocity Control for Robot Manipulation and Gravity Compensation},
  author={AlAttar, Ahmad and Balasundar, Kaushik and Taha, Tarek and Kormushev, Petar},
  journal={IEEE Access (Manuscript)},
  year={2022}
}`
  },
  {
    id: "ocrtoc-segmentation",
    title: "Unseen Object Instance Segmentation for Targeted Pick & Place",
    venue: "IROS 2020 OCRTOC · Top 10%",
    year: "2021",
    categories: ["control", "vision", "papers"],
    hasPdf: true,
    pdfUrl: "assets/papers/ocrtoc-unseen-object-segmentation.pdf",
    pdfLabel: "Paper PDF",
    image: "assets/images/projects/ocrtoc_scene.webp",
    extraImages: ["assets/images/projects/ocrtoc_diagram.webp", "assets/images/projects/haf_grasping.webp"],
    summary:
      "Fault-tolerant table organization pipeline combining synthetic-trained segmentation, HAF grasping, and TRRT/IKFast planning, transferring from UR-5 simulation to real Yaskawa MotoMini hardware.",
    authors: "Gaurav Sethia, Siddharth Ghodasara, Kaushik Balasundar, Jishnu Keshavan",
    role: "IISc Bengaluru",
    highlights: [
      "Placed Top 10% at the IROS 2020 Open Cloud Robotics Table Organization Challenge.",
      "Demonstrated sim-to-real transfer across both perception (synthetic data) and manipulator platforms."
    ],
    links: [],
    bibtex: `@inproceedings{sethia2021unseen,
  title={Unseen Object Instance Segmentation for Targeted Pick and Place},
  author={Sethia, Gaurav and Ghodasara, Siddharth and Balasundar, Kaushik and Keshavan, Jishnu},
  booktitle={Indian Institute of Science / IROS OCRTOC Benchmark},
  year={2021}
}`
  },
  {
    id: "hyan",
    title: "HyAN: Hydraulically Actuated Autonomous Nurse",
    venue: "Undergraduate Capstone · SIH Finalist",
    year: "2020",
    categories: ["surgical"],
    hasPdf: false,
    image: "assets/images/projects/hyan.webp",
    extraImages: [],
    youtubeId: "JxeCGW-0VvY",
    summary:
      "Hydraulically actuated patient-lifting humanoid rated for 175 kg with safe-posture computer vision (97% accuracy) and voice control. Smart India Hackathon Hardware Finalist (Top 0.6%).",
    authors: "Kaushik Balasundar, Aby Joe, Akash Nambiar & Team",
    role: "Systems, Controls & Mechanical Design",
    highlights: [
      "Built to safely turn and lift unconscious or bedridden patients with fail-safe hydraulic holding under power loss.",
      "Selected among the Top 0.6% of 250,000+ participants at the Smart India Hackathon Hardware Edition."
    ],
    links: [
      { label: "GitHub Repo", url: "https://github.com/kaushikbalasundar/HYAAN" }
    ]
  },
  {
    id: "robotic-fish",
    title: "Biomimetic Robotic Fish (e-Yantra Polling Fish)",
    venue: "e-Yantra IIT Bombay · 4th / 30,000+",
    year: "2020",
    categories: ["control"],
    hasPdf: false,
    image: "https://img.youtube.com/vi/gu2gvptP4io/hqdefault.jpg",
    extraImages: [],
    youtubeId: "gu2gvptP4io",
    summary:
      "Waterproof carangiform biomimetic robotic fish built from scratch, including custom mechanical actuation, waterproofed hull, custom PCBs, RF controller, and servo caudal fin control loop.",
    authors: "Kaushik Balasundar, Aby Joe",
    role: "Mechanical, PCB & Control Systems",
    highlights: [
      "Placed 4th nationally (Top 1% of 30,000+ participants) at IIT Bombay's e-Yantra Robotics Competition 2020.",
      "Designed full caudal-fin propulsion mechanism, custom onboard & controller PCBs, and smooth swimming gait control."
    ],
    links: []
  },
  {
    id: "medbot",
    title: "MedBot: COVID-19 Hospital Delivery & UV-Sanitation Robot",
    venue: "KIMS Hospital Deployment",
    year: "2020",
    categories: ["surgical"],
    hasPdf: false,
    image: "assets/images/projects/medbot.webp",
    extraImages: [],
    youtubeId: "-BWMuGPiNTI",
    summary:
      "Telepresence, contactless food-delivery, and UV-sanitation robot designed, built, and deployed in 8 weeks for frontline clinicians at KIMS Hospital's COVID-19 isolation ward.",
    authors: "Kaushik Balasundar, Aby Joe, Akash Nambiar",
    role: "System Design, Electronics & Integration",
    highlights: [
      "Combined WiFi teleoperation, line following, ultrasonic obstacle detection, and contactless delivery confirmation.",
      "Fabricated with custom Eagle PCB, Fusion 360 laser-cut enclosure, and validated with hospital physicians."
    ],
    links: []
  },
  {
    id: "stoch-crazyswarm",
    title: "Crazyflie 5-Drone Swarm & Stoch Quadruped Drivers",
    venue: "Dubai Future Labs · IISc Stochlab",
    year: "2019–2022",
    categories: ["control"],
    hasPdf: false,
    image: "assets/images/projects/stoch.webp",
    extraImages: [],
    summary:
      "Multi-platform robotics integration spanning a 5-drone Optitrack Crazyflie ROS formation swarm, indoor warehouse navigation, and low-level C/Python servo libraries for IISc's Stoch quadruped.",
    authors: "Kaushik Balasundar & Collaborators",
    role: "Robotics Software & Controls",
    highlights: [
      "Integrated 5 Bitcraze Crazyflie drones with crazyswarm ROS and Optitrack localization for collision-free formation flight.",
      "Authored C and Python actuator communication libraries for the Stoch quadruped at IISc RBCCPS."
    ],
    links: [
      { label: "Crazyswarm Docs", url: "https://github.com/dfl-rlab/crazyswarm" },
      { label: "Hungry Bird Repo", url: "https://github.com/kaushikbalasundar/Hungry_Bird" }
    ]
  }
];

/* Subtle, High-Value Talk Topics (Safety-Critical Surgical Robotics First!) */
export const TALK_TOPICS = [
  {
    id: "safety-critical-surgical",
    title: "Architecting Safety-Critical Surgical Robotics",
    meta: "Technical Talk / Keynote · Robotics Conferences & MedTech Forums",
    audience: "Robotics architects, surgical robotics teams, and safety engineers",
    abstract:
      "Drawing from engineering robotic hip replacement autonomy at Smith+Nephew, continuum surgical systems at Noah Medical, and CMU's ARTHuR platform, this talk explores how to translate clinical hazards into verifiable system requirements, deterministic state machines, safe workspace envelopes, and low-workload surgeon interfaces.",
    takeaways: [
      "Designing system requirements and fault boundaries when failure is clinically unacceptable.",
      "Balancing autonomous precision with human-in-the-loop ergonomics and surgeon trust.",
      "Verification practices that bridge academic surgical prototypes to production clinical platforms."
    ]
  },
  {
    id: "sim-to-real-physical-ai",
    title: "Bridging Simulation and Hardware for Industrial Physical AI",
    meta: "Technical Talk / Workshop · ROSCon, Simulation & Physical AI Events",
    audience: "Physical AI researchers, simulation engineers, and ROS 2 builders",
    abstract:
      "Lessons from building simulation workflows, digital twins, and compliant manipulation stacks for the global AI for Industry Challenge, focusing on cross-simulator parity (MuJoCo and Gazebo), reproducible evaluation, and running external learned policies safely on real industrial workcells.",
    takeaways: [
      "Why sim-to-sim parity accelerates contact-rich manipulation policy development.",
      "Structuring ROS 2 skills and digital twins for repeatable real-world deployment.",
      "Practical trade-offs between classical compliant control and end-to-end learned policies."
    ]
  },
  {
    id: "control-at-scale",
    title: "From Single Prototypes to Reliable Robot Fleets",
    meta: "Technical Talk / Podcast · Systems & Controls Audiences",
    audience: "Controls engineers, robotics founders, and platform teams",
    abstract:
      "Scaling a robot beyond a lab demo exposes calibration drift, hardware variance, and edge-case contact dynamics. Covers dynamic system identification across a mobile manipulator fleet, compliant force control, and building observability into physical systems.",
    takeaways: [
      "Automated trajectory optimization for faster, more accurate fleet-wide calibration.",
      "Monitoring hardware health and drift before reliability degrades in the field.",
      "Designing clean abstractions between low-level controls and high-level autonomy."
    ]
  },
  {
    id: "robotics-communities",
    title: "Growing Open Robotics Communities & Careers",
    meta: "Fireside Chat / University Seminar / Podcast",
    audience: "Students, early-career engineers, and community organizers",
    abstract:
      "Reflections from co-founding the Alphabot Robotics Community, hosting conversations with robotics founders, and navigating mechanical engineering, CMU MRSD, startups, surgical robotics, and big-tech physical AI.",
    takeaways: [
      "Scoping high-signal hardware/software projects that teach real systems engineering.",
      "Lessons learned from interviewing robotics founders and researchers.",
      "Transitioning between academia, early-stage startups, and scaled engineering teams."
    ]
  }
];

/* Verified Press & Featured Articles */
export const PRESS_FEATURES = [
  {
    outlet: "Kinova Robotics",
    kind: "Case Study",
    year: "2022",
    title: "Revolutionizing Total Hip Arthroplasty with Automation",
    summary:
      "Spotlights Kaushik Balasundar and CMU's Team 'The Hipsters' building the ARTHuR autonomous hip-reaming robot with Kinova Gen3 and Smith+Nephew.",
    url: "https://www.kinovarobotics.com/resource/revolutionizing-total-hip-arthroplasty-with-automation"
  },
  {
    outlet: "Surgical Robotics Technology",
    kind: "Press Feature",
    year: "2022",
    title: "Revolutionizing Total Hip Arthroplasty with Automation",
    summary:
      "Profiles CMU's ARTHuR as the first academic autonomous acetabular reaming system using optical tracking and patient-specific CT registration.",
    url: "https://www.surgicalroboticstechnology.com/articles/revolutionizing-total-hip-arthroplasty-with-automation/"
  },
  {
    outlet: "Google (Intrinsic)",
    kind: "Official Blog",
    year: "2026",
    title: "Robotics is hard, and it's much easier when 5,000 developers get involved",
    summary:
      "Highlights the global AI for Industry Challenge and the open-source simulation and Flowstate toolkit.",
    url: "https://www.intrinsic.ai/blog/posts/ai-for-industry-challenge"
  },
  {
    outlet: "Open Robotics Discourse",
    kind: "Community Spotlight",
    year: "2026",
    title: "AI for Industry Challenge: Official Competition Hub",
    summary:
      "Co-hosted by Intrinsic and Open Robotics for thousands of ROS 2 and simulation developers tackling dexterous cable assembly.",
    url: "https://discourse.openrobotics.org/c/competitions/ai-for-industry-challenge/129"
  },
  {
    outlet: "BMSIT&M Bengaluru",
    kind: "Institutional Feature",
    year: "2020",
    title: "Mechanical Engineering Robotics Innovation Showcase",
    summary:
      "Highlights Kaushik's leadership on the Smart India Hackathon Hardware Finalist humanoid nurse (HyAN) and e-Yantra Robotic Fish.",
    url: "https://bmsit.ac.in/img/dep/activities/mech/robotics%20club.pdf"
  }
];

/* Hosted Talks (Verified from @MrApplefreaker) + Guest Podcasts & Features */
export const MEDIA_VIDEOS = [
  // Hosted by Kaushik on Alphabot (@MrApplefreaker)
  {
    group: "hosted",
    tag: "Hosted · Meet the Founders Ep. 03",
    title: "How We Began ANSCER Robotics (with Ebin Sunny & Raghu V.)",
    desc: "Hosted conversation with ANSCER Robotics co-founders on modular AMR architecture, scaling hardware startups, and robotics software stacks.",
    youtubeId: "I85afaVLVWM"
  },
  {
    group: "hosted",
    tag: "Hosted · Fireside Chat Ep. 04",
    title: "How to Start a Robotics Company? (with Pranshu Tople, RigBetel Labs)",
    desc: "Hosted fireside chat with RigBetel Labs co-founder Pranshu Tople covering student competitions, building early products, and launching a robotics startup.",
    youtubeId: "yOxmU3B71Cs"
  },
  {
    group: "hosted",
    tag: "Presented · Fireside Chat Ep. 03",
    title: "Navigating Robotics Internships Across Research Labs & Industry",
    desc: "Talk presented for the Alphabot community sharing practical strategies for reaching out to research labs and building a strong robotics portfolio.",
    youtubeId: "Zj4Uz19dGfw"
  },
  {
    group: "hosted",
    tag: "Hosted · Fireside Chat Ep. 01",
    title: "Landing International Research Internships (with Sai Siddartha Maram)",
    desc: "Hosted session exploring cold outreach, research lab fit, and funding for undergraduate robotics research internships.",
    youtubeId: "hI_ChqToP9w"
  },
  {
    group: "hosted",
    tag: "Co-Hosted · Fireside Chat Ep. 02",
    title: "Academic vs. Industry Robotics Internships (with Vishwas N.S.)",
    desc: "Co-hosted Q&A comparing research lab experience (IISc, e-Yantra) with industry robotics engineering roles.",
    youtubeId: "263xZzY_MHU"
  },
  // Featured & Guest Appearances
  {
    group: "featured",
    tag: "Podcast Guest · Ready to Work",
    title: "How to Excel in College by Forming a Community",
    desc: "Invited conversation with Brij Sethi on building peer robotics communities, shipping real hardware projects, and career growth.",
    youtubeId: "9qZechJNyfc"
  },
  {
    group: "featured",
    tag: "Official Feature · Intrinsic",
    title: "The AI for Industry Challenge: Solving Intractable Manufacturing Problems",
    desc: "Official showcase of the global cable-manipulation physical AI competition and physical workcell.",
    youtubeId: "-2MTZ1DpZmI"
  },
  {
    group: "featured",
    tag: "MOOC Lecture · Cisco ThingQbator",
    title: "ROS Part 1: Architecture & Communication Tools",
    desc: "Published ROS instructional lecture created for NASSCOM Foundation's Cisco ThingQbator platform.",
    youtubeId: "OQx2QaNU5bI"
  },
  {
    group: "featured",
    tag: "Capstone Feature · CMU MRSD",
    title: "ARTHuR (Team C, Hipster): Autonomous Hip Replacement Reaming",
    desc: "Carnegie Mellon Robotics Institute showcase of autonomous surgical reaming with live pelvis tracking.",
    youtubeId: "LRdVuEbDkSQ"
  },
  {
    group: "featured",
    tag: "Hardware Feature · BMSIT Media",
    title: "Hydraulically Actuated Autonomous Nurse (HyAN), SIH Finalist",
    desc: "Institutional feature highlighting HyAN's hydraulic patient-lifting architecture for Smart India Hackathon.",
    youtubeId: "pqWX-DJ06Ls"
  }
];
