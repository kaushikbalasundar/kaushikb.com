/* ==========================================================================
   kaushikb.com — Structured Content & Portfolio Data
   Edit this file to add talks, projects, papers, or AIC milestones.
   ========================================================================== */

export const PROFILE = {
  name: "Kaushik Balasundar",
  email: "kaushik5498@gmail.com",
  location: "San Francisco Bay Area, CA",
  github: "https://github.com/kaushikbalasundar",
  linkedin: "https://www.linkedin.com/in/kaushik-balasundar/",
  twitter: "https://twitter.com/kaushik_5498",
  aicRepo: "https://github.com/intrinsic-dev/aic",
  aicEvent: "https://www.intrinsic.ai/events/ai-for-industry-challenge",
  shortBio:
    "Kaushik Balasundar is a Robotics Software Engineer at Intrinsic (Google), where he is a core contributor to the open-source AI for Industry Challenge—building MuJoCo admittance control stacks, Gazebo sim-to-sim parity pipelines, and Flowstate digital twins for contact-rich industrial manipulation. Previously, he led robotics and controls engineering across Noah Medical, Smith+Nephew, and Everyday Robots (Google X), and holds an M.S. in Robotic Systems Development from Carnegie Mellon University.",
  fullBio:
    "Kaushik Balasundar is a Robotics Software Engineer at Intrinsic (Google), working on physical AI, physics simulation, compliant robot control, and developer tools for industrial automation. He is a core contributor to the AI for Industry Challenge (5,000+ developers, 160 teams across 115 countries), where he built the MuJoCo admittance control stack, automated SDF-to-MJCF sim-to-sim parity with Gazebo, contributed upstream fixes to gz-physics, and created ROS 2 Flowstate skill workflows for real-world cable insertion. Previously, Kaushik redesigned continuum surgical robot teleoperation at Noah Medical (cutting surgeon workload by 30% on NASA TLX), served as tech lead for a 6-engineer robotic hip replacement autonomy stack at Smith+Nephew (co-inventing a US patent-pending bone-implant impingement algorithm), and scaled dynamic torque modeling across a 70+ robot fleet at Everyday Robots (Google X). He earned his M.S. in Robotic Systems Development from Carnegie Mellon University and has mentored 10,000+ students through ROS and robotics workshops."
};

export const AIC_PINS = [
  {
    id: "gripper",
    x: 34,
    y: 34,
    title: "Robotiq Hand-E + Recessed Wrist Cameras",
    detail: "3× Basler wrist cameras with custom recessed flange geometry and calibrated optical frames (PR #602, #621)."
  },
  {
    id: "ft",
    x: 37,
    y: 16,
    title: "Axia80-M20 6-Axis Force/Torque Sensor",
    detail: "500 Hz admittance feedback loop with exposed tool-frame transform across both AIC and intrinsic-ai/sdk-ros (PR #603, #621)."
  },
  {
    id: "cable",
    x: 47,
    y: 66,
    title: "Deformable SC / SFP Fiber-Optic Cable",
    detail: "Contact-rich cable insertion simulated across Gazebo & MuJoCo with restored plug-port contact dynamics (PR #471, #489)."
  },
  {
    id: "taskboard",
    x: 61,
    y: 80,
    title: "Phase 1 & Phase 2 Modular Taskboard",
    detail: "Parametric URDF/Xacro & MJCF digital twin supporting up to 5 SC ports per DIN rail and live taskboard state queries (PR #517, #528, #611, #622)."
  },
  {
    id: "arm",
    x: 72,
    y: 25,
    title: "UR5e + 500 Hz Compliant Controller",
    detail: "Unified ROS 2 & Zenoh interface letting participant physical AI policies deploy cleanly from simulation onto the physical Intrinsic HQ workcell."
  }
];

export const AIC_PIPELINE = [
  {
    id: "mujoco-admittance",
    num: "01",
    name: "MuJoCo Admittance Stack",
    title: "500 Hz MuJoCo Admittance Control & Contact Physics",
    desc: "Integrated the aic_controller admittance stack directly into MuJoCo so teams training RL, ACT, or VLA policies experience realistic force-regulated contact compliance during fiber-optic connector insertion.",
    prs: [
      { label: "PR #372 · MuJoCo / aic_controller integration", url: "https://github.com/intrinsic-dev/aic/pull/372" },
      { label: "PR #489 · Restore SC plug-port collisions in MuJoCo", url: "https://github.com/intrinsic-dev/aic/pull/489" },
      { label: "PR #499 · MuJoCo troubleshooting & docs", url: "https://github.com/intrinsic-dev/aic/pull/499" }
    ],
    codeHeader: "aic_controller // mujoco admittance loop",
    code: [
      "# Launch AIC workcell with MuJoCo admittance stack",
      "$ pixi run ros2 launch aic_bringup aic_mujoco.launch.py \\",
      "    controller:=admittance_500hz \\",
      "    ft_sensor_frame:=axia80_tool0",
      "# Compliant force-velocity law: M·ẍ + B·ẋ + K·Δx = F_ext"
    ]
  },
  {
    id: "sim2sim",
    num: "02",
    name: "SDF → MJCF Sim-to-Sim",
    title: "Automated Gazebo SDF → MuJoCo MJCF Parity Pipeline",
    desc: "Built an automated conversion pipeline from Gazebo SDF scenes into MuJoCo MJCF models and tuned actuator, damping, and cable contact parameters so policies trained in MuJoCo transfer reliably into the Gazebo evaluator.",
    prs: [
      { label: "PR #393 · Automate MJCF pipeline from Gazebo SDF", url: "https://github.com/intrinsic-dev/aic/pull/393" },
      { label: "PR #419 · Match robot & env behavior (MuJoCo ↔ GZ)", url: "https://github.com/intrinsic-dev/aic/pull/419" },
      { label: "PR #471 · Convert sc_cable_reversed geometry", url: "https://github.com/intrinsic-dev/aic/pull/471" },
      { label: "PR #623 · Regenerate MJCF for Phase 2 wrist & taskboard", url: "https://github.com/intrinsic-dev/aic/pull/623" }
    ],
    codeHeader: "sim_parity // automated sdf -> mjcf sync",
    code: [
      "# Regenerate MuJoCo scene directly from canonical Gazebo SDF",
      "$ pixi run --frozen sdf2mjcf \\",
      "    --input aic_description/worlds/phase2_taskboard.sdf \\",
      "    --output aic_mujoco/scenes/phase2_workcell.xml",
      "# Verifies joint frames, cable segments & SC port contacts"
    ]
  },
  {
    id: "gz-physics",
    num: "03",
    name: "Upstream Gazebo Physics",
    title: "Upstream gz-physics Collision Mesh Fixes",
    desc: "Diagnosed and fixed nested model collision mesh removal bugs upstream in Gazebo Physics (gz-physics), stabilizing dynamic taskboard respawning across thousands of automated evaluation trials.",
    prs: [
      { label: "PR #484 · Point gz-physics to nested collision fix", url: "https://github.com/intrinsic-dev/aic/pull/484" },
      { label: "gz-physics fork · upstream contribution", url: "https://github.com/kaushikbalasundar/gz-physics" },
      { label: "PR #606 · Deterministic pixi --frozen builds", url: "https://github.com/intrinsic-dev/aic/pull/606" }
    ],
    codeHeader: "gz-physics // deterministic evaluation engine",
    code: [
      "# Deterministic build & evaluation across 160 submitted teams",
      "$ pixi install --frozen",
      "$ ros2 run aic_engine evaluator --trials phase1_suite.yaml",
      "# Scoring: Validity · Task Success · Precision · Safety · Cycle Time"
    ]
  },
  {
    id: "flowstate-skills",
    num: "04",
    name: "Flowstate & ROS 2 Skills",
    title: "Intrinsic Flowstate Digital Twins & Sideloaded Policy Skills",
    desc: "Created the Flowstate skills and ROS 2 lifecycle orchestration layer that lets external participant AI policies run safely inside real industrial workflows—with taskboard state tracking, goal cancellation, and FT transforms.",
    prs: [
      { label: "PR #441 · Skill to invoke sideloaded participant policy", url: "https://github.com/intrinsic-dev/aic/pull/441" },
      { label: "PR #506 · Modify SDF for Flowstate compatibility", url: "https://github.com/intrinsic-dev/aic/pull/506" },
      { label: "PR #517 · Taskboard state tracking service & query skill", url: "https://github.com/intrinsic-dev/aic/pull/517" },
      { label: "PR #563 · Lifecycle node transition skill", url: "https://github.com/intrinsic-dev/aic/pull/563" },
      { label: "sdk-ros #138 · Expose FT sensor tool transform", url: "https://github.com/intrinsic-ai/sdk-ros/pull/138" }
    ],
    codeHeader: "flowstate // ros 2 lifecycle skill execution",
    code: [
      "# Orchestrate participant policy via Flowstate skill graph",
      "$ ros2 lifecycle set /aic_participant_policy activate",
      "$ ros2 action send_goal /insert_cable aic_msgs/InsertCable \\",
      "    '{target_port: \"sc_rail_0_port_2\", max_force_n: 25.0}'"
    ]
  },
  {
    id: "digital-twins",
    num: "05",
    name: "Phase 1 & 2 Hardware Twins",
    title: "Hardware-Faithful Phase 1 & Phase 2 Workcell Assets",
    desc: "Authored parametric Xacro/URDF taskboards supporting up to 5 SC ports per rail, recessed camera mount flanges, flipped Axia80 FT sensor mounts, and updated enclosure geometry to match the physical Intrinsic HQ finalists cell.",
    prs: [
      { label: "PR #528 · Support 5 SC ports in task_board.urdf.xacro", url: "https://github.com/intrinsic-dev/aic/pull/528" },
      { label: "PR #582 · Multiple SC ports per rail (Phase 1)", url: "https://github.com/intrinsic-dev/aic/pull/582" },
      { label: "PR #611 · Phase 2 taskboard, cable & enclosure assets", url: "https://github.com/intrinsic-dev/aic/pull/611" },
      { label: "PR #621 · Recessed camera flange & Axia80 orientation", url: "https://github.com/intrinsic-dev/aic/pull/621" },
      { label: "PR #622 · Phase 2 digital twin updates", url: "https://github.com/intrinsic-dev/aic/pull/622" }
    ],
    codeHeader: "aic_description // hardware-faithful urdf",
    code: [
      "# Spawn randomized Phase 2 taskboard configuration",
      "$ xacro aic_description/urdf/task_board.urdf.xacro \\",
      "    sc_ports_per_rail:=5 enclosure:=phase2 \\",
      "    axia80_flipped:=true > /tmp/taskboard.urdf"
    ]
  }
];

export const CAPABILITIES = [
  {
    index: "01",
    color: "",
    title: "Manipulation & Force Control",
    desc: "Admittance & impedance control, continuum instrument kinematics, real-time buckling detection, and dynamic torque identification.",
    tags: ["Admittance 500Hz", "Inverse Kinematics", "Force/Torque", "Continuum Arms"]
  },
  {
    index: "02",
    color: "teal",
    title: "Simulation & Digital Twins",
    desc: "Hardware-faithful digital twins and automated sim-to-sim parity across MuJoCo, Gazebo, PyBullet, and Intrinsic Flowstate.",
    tags: ["MuJoCo MJCF", "Gazebo / gz-physics", "PyBullet", "Flowstate"]
  },
  {
    index: "03",
    color: "cobalt",
    title: "3D Vision, SLAM & Physical AI",
    desc: "Dynamic visual SLAM, implicit RGB-D surface reconstruction, SE(3)-equivariant grasping, and CT-to-robot surgical registration.",
    tags: ["ORB-SLAM3", "NeuS 3D", "Deep RL", "CT / ICP Registration"]
  },
  {
    index: "04",
    color: "amber",
    title: "Production Robotics Systems",
    desc: "Safety-critical C++ surgical autonomy stacks, ROS 2 + Zenoh middleware, fleet health monitoring, and reproducible Pixi tooling.",
    tags: ["C++ / Python / Rust", "ROS 2 & Zenoh", "State Machines", "Fleet Ops"]
  }
];

export const CAREER = [
  {
    id: "intrinsic",
    org: "Intrinsic (Google)",
    role: "Robotics Software Engineer",
    period: "Feb 2026 – Present",
    location: "Mountain View, CA",
    impacts: ["Core Contributor · AIC (5,000+ Devs)", "28 Merged PRs", "MuJoCo ↔ Gazebo Parity"],
    bullets: [
      "Core contributor to the AI for Industry Challenge (5,000+ developers, 160 teams, 115 countries, $180K prize pool), building the open-source simulation and evaluation toolkit for real-world industrial cable manipulation.",
      "Built the 500 Hz MuJoCo admittance control stack and automated SDF-to-MJCF sim-to-sim parity with Gazebo, enabling reliable policy training and transfer across simulators.",
      "Created robotic workcell digital twins and ROS 2 skill workflows in Intrinsic Flowstate to execute external AI policies on industrial hardware, and contributed upstream collision fixes to Gazebo Physics (gz-physics).",
      "Contributed to material and robot orchestration algorithms for coordinated fleets of workcells and AMRs."
    ],
    skills: ["MuJoCo", "Gazebo", "ROS 2", "Zenoh", "Intrinsic Flowstate", "C++", "Python", "Pixi"]
  },
  {
    id: "noah",
    org: "Noah Medical",
    role: "Senior Robotics & Controls Engineer",
    period: "Jan 2025 – Feb 2026",
    location: "San Carlos, CA",
    impacts: ["-30% Surgeon Workload (NASA TLX)", "7-DoF KUKA Surgical Workspace", "Real-Time Buckling Detection"],
    bullets: [
      "Redesigned teleoperation control laws and kinematics for continuum surgical instruments, reducing surgeon cognitive & physical workload by 30% on NASA TLX clinical evaluations.",
      "Built kinematics and PyBullet simulation tooling for a 7-DoF KUKA surgical manipulator to expand its safe operative workspace and admittance control envelope.",
      "Implemented real-time instrument buckling detection and resolved critical clinical field issues to strengthen surgical safety and reliability."
    ],
    skills: ["Continuum Mechanics", "Teleoperation", "Admittance Control", "KUKA 7-DoF", "PyBullet", "C++"]
  },
  {
    id: "smith-nephew",
    org: "Smith+Nephew Robotics",
    role: "Software Engineer (Robotics Applications) · Tech Lead",
    period: "Jul 2023 – Jan 2025",
    location: "Pittsburgh, PA",
    impacts: ["Tech Lead (6 Engineers)", "US Patent Pending", "Robotic Hip Replacement Stack"],
    bullets: [
      "Served as tech lead for a 6-engineer robotics applications team shipping a C++ autonomy stack for a robotic total hip replacement surgical system.",
      "Architected a core surgical subsystem from the ground up, spanning system architecture, fault-tolerant state machine, CT registration workflow, and surgeon-facing UI.",
      "Co-invented a real-time bone-implant impingement visualization algorithm (US Patent pending) to elevate intraoperative precision."
    ],
    skills: ["C++", "Surgical Robotics", "State Machines", "CT Registration", "Systems Architecture"]
  },
  {
    id: "everyday-robots",
    org: "X, the moonshot factory (Everyday Robots)",
    role: "Robotics & Controls Intern",
    period: "May 2022 – Aug 2022",
    location: "Mountain View, CA",
    impacts: ["70+ Robot Fleet", "-33% Calibration Time", "+42% Model Accuracy"],
    bullets: [
      "Built a dynamic torque identification model scaled across a 70+ mobile manipulator fleet at Everyday Robots, unlocking end-to-end learning experiments with research scientists.",
      "Cut robot calibration time by 33% and improved torque model accuracy by 42% through automated excitation trajectory optimization.",
      "Shipped a Python motion primitives API for vision-action policy deployment alongside a C++ fleet health monitor to catch actuator drift early."
    ],
    skills: ["System Identification", "Trajectory Optimization", "C++", "Python", "Fleet Telemetry"]
  },
  {
    id: "cmu",
    org: "Carnegie Mellon University",
    role: "M.S. in Robotic Systems Development (MRSD)",
    period: "Aug 2021 – May 2023",
    location: "Pittsburgh, PA",
    impacts: ["GPA 4.09 / 4.33", "ARTHuR Surgical Capstone", "6 Graduate Research Projects"],
    bullets: [
      "Led perception, optical tracking registration, and dual-loop force-position controls for ARTHuR—an autonomous robotic acetabular reaming system achieving <3 mm position & <1.5° orientation error.",
      "Completed graduate research projects across Dynamic Visual SLAM (16-833), Implicit Neural 3D Surface Reconstruction (16-825), Multi-Agent Path Finding (16-891), Coverage Planning (16-782), Deep RL Manipulation (16-662), and SE(3) Grasping (16-824)."
    ],
    skills: ["SLAM", "3D Vision", "Motion Planning", "Deep RL", "Force Control", "ROS"]
  },
  {
    id: "dfl",
    org: "Dubai Future Labs (Dubai Future Foundation)",
    role: "Robotics Research & Autonomy Intern",
    period: "Feb 2021 – Jan 2022",
    location: "Dubai, UAE",
    impacts: ["IEEE Access Manuscript", "5-Drone Crazyflie Swarm", "Warehouse Autonomy"],
    bullets: [
      "Co-authored continuous Kinematic-Model-Free (KMF) velocity control and gravity compensation for 2-DoF manipulators with Imperial College London & Dubai Future Labs.",
      "Deployed a 5-drone Bitcraze Crazyflie swarm with Optitrack VRPN localization and crazyswarm ROS collision-free formation control.",
      "Architected a full 2D ROS navigation stack in Gazebo and real hardware for an indoor warehouse robot, plus real-time YOLOv3 + UKF human-following on Jetson Xavier."
    ],
    skills: ["Model-Free Control", "Crazyflie Swarms", "ROS Navigation", "YOLOv3", "Jetson Xavier"]
  },
  {
    id: "iisc",
    org: "Indian Institute of Science (IISc)",
    role: "Robotics Research Intern (OCRTOC · RIL · Stochlab)",
    period: "Sep 2019 – Jun 2021",
    location: "Bengaluru, India",
    impacts: ["Top 10% IROS OCRTOC", "IEEE Manuscript", "Stoch Quadruped SDK"],
    bullets: [
      "Built a fault-tolerant 7-DoF table organization pipeline (synthetic-trained segmentation, HAF grasping, TRRT/IKFast, MoveIt) placing Top 10% at the IROS 2020 OCRTOC benchmark and transferring UR-5 sim to Yaskawa MotoMini hardware.",
      "Developed CNN + classical CV spur-gear defect inspection in CoppeliaSim and conducted HRI studies at IISc Open Day (Robotics Innovations Lab).",
      "Built C and Python servo control libraries for KONDO actuators on the Stoch quadruped robot at the Robert Bosch Centre for Cyber-Physical Systems."
    ],
    skills: ["Sim-to-Real", "MoveIt / IKFast", "Computer Vision", "Quadruped Control", "C / Python"]
  },
  {
    id: "li2",
    org: "Li2 Innovations & Cisco ThingQbator",
    role: "Robotics Engineer & Lead Workshop Instructor",
    period: "Sep 2016 – Oct 2019",
    location: "Bengaluru, India",
    impacts: ["10,000+ Students Trained", "ThingQbator MOOCs", "BRAMHA-3 3D Printer"],
    bullets: [
      "Designed hands-on robotics, embedded systems, and computer vision curricula and taught 10,000+ high school and university students across India—converted into national MOOCs for Cisco ThingQbator (NASSCOM Foundation).",
      "Upgraded the BRAMHA-3 industrial 3D printer with IR-sensor auto-bed leveling to improve reliability."
    ],
    skills: ["STEM Education", "Technical Speaking", "Embedded C++", "3D Printing", "Arduino / RPi"]
  }
];

export const PROJECTS = [
  {
    id: "arthur",
    featured: true,
    title: "ARTHuR: Autonomous Reaming for Total Hip Replacement",
    venue: "CMU MRSD Capstone",
    year: "2022",
    metric: "<3 mm · <1.5° Error",
    categories: ["surgical", "control", "papers"],
    hasPdf: true,
    pdfUrl: "assets/papers/arthur-mrsd-final-report.pdf",
    pdfLabel: "MRSD Final Report (48p PDF)",
    image: "assets/images/papers/arthur.webp",
    extraImages: ["assets/images/papers/arthur_scene.webp", "assets/images/papers/arthur_arch.webp"],
    containThumb: false,
    summary:
      "Autonomous robotic acetabular reaming system using a Kinova Gen-3 arm, Atracsys optical tracker, custom reamer end-effector, ICP/RANSAC CT registration, and dual-loop force-position control with live pelvis motion compensation.",
    authors: "Kaushik Balasundar, Parker Hill, Anthony Kyu, Sundaram Seivur, Gunjan Sethi",
    role: "Lead Perception & Sensing Engineer · Controls Engineer",
    highlights: [
      "Over 50% of manual Total Hip Arthroplasty (THA) procedures fall outside surgical safe zones; ARTHuR executes patient-specific plans within <3 mm position error and <1.5° orientation error.",
      "Implemented ICP-based pelvis point cloud registration refined with RANSAC to transform preoperative CT plans into the robot base frame, dynamically compensating for natural pelvis motion during reaming.",
      "Featured in Surgical Robotics Technology and backed by a comprehensive 48-page MRSD Final Engineering Report."
    ],
    links: [
      { label: "Team Website", url: "https://mrsdprojects.ri.cmu.edu/2022teamc/" },
      { label: "Press Article", url: "https://www.surgicalroboticstechnology.com/articles/revolutionizing-total-hip-arthroplasty-with-automation/" },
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
    metric: "-47.1% Trans. RMSE",
    categories: ["course", "vision", "papers"],
    hasPdf: true,
    pdfUrl: "assets/papers/dynaorb-slam3-16833.pdf",
    pdfLabel: "Course Report PDF",
    image: "assets/images/papers/dynaorb.webp",
    extraImages: ["assets/images/papers/dynaorb_kitti.webp"],
    containThumb: false,
    summary:
      "Extended ORB-SLAM3 with Mask R-CNN segmentation, optical flow, and multi-view geometric keypoint consistency checks to reject moving obstacles—cutting absolute translation RMSE by 47.1% on TUM RGB-D and adding OAK-D stereo support.",
    authors: "Kaushik Balasundar, Mohith Sakthivel, Shivani Sivakumar",
    role: "CMU 16-833 Robot Localization & Mapping · Final Course Project",
    highlights: [
      "Combines deep instance masks (Mask R-CNN), dense optical flow, and epipolar/multi-view geometry to mask dynamic keypoints before ORB tracking and loop closure.",
      "Achieved 47.1% reduction in absolute translation RMSE on dynamic TUM RGB-D benchmarks and validated static-scene mapping on KITTI.",
      "Integrated and open-sourced OAK-D stereo camera compatibility for real-time visual SLAM deployment."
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
    metric: "+17.84% PSNR · +4.35% SSIM",
    categories: ["course", "vision", "papers"],
    hasPdf: true,
    pdfUrl: "assets/papers/implicit-rgbd-neus-16825.pdf",
    pdfLabel: "Course Report PDF",
    image: "assets/images/papers/neus.webp",
    extraImages: ["assets/images/papers/neus_arch.webp"],
    containThumb: true,
    summary:
      "Enhanced NeuS implicit neural SDF reconstruction with RGB-D depth supervision and an adaptive surface-normal consistency loss—eliminating geometric drift in large textureless indoor regions.",
    authors: "Kaushik Balasundar, Surajkumar Bhosale, Aditya Gaddipati, Shivani Sivakumar",
    role: "CMU 16-825 Learning for 3D Vision · Final Course Project",
    highlights: [
      "Vanilla RGB-only NeuS suffers from under-constrained geometry on flat, textureless walls and tables.",
      "Introduced neural surface normal priors with an adaptive consistency gate that enforces smoothness on planar regions without washing out fine geometric details.",
      "Delivered +17.84% PSNR and +4.35% SSIM improvements over baseline NeuS across ablation studies."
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
    metric: "Optimal & Bounded-Suboptimal",
    categories: ["course", "planning", "papers"],
    hasPdf: true,
    pdfUrl: "assets/papers/temporal-mg-tapf-16891.pdf",
    pdfLabel: "Course Report PDF",
    image: "assets/images/papers/mapf.webp",
    extraImages: ["assets/images/papers/mapf_grid.webp"],
    containThumb: true,
    summary:
      "Extended Conflict-Based Search (CBS) and Multi-Label A* for Multi-Goal Task Assignment & Path Finding (MG-TAPF) to support per-goal arrival time windows and dwell durations in warehouse fleets.",
    authors: "Kaushik Balasundar, Narendar Sriram",
    role: "CMU 16-891 Multi-Agent Path Finding · Final Course Project",
    highlights: [
      "Formulated temporal MG-TAPF where each warehouse goal carries an earliest start window, latest finish deadline, and required service duration.",
      "Modified CBS-TA and Multi-Label A* to solve collision-free multi-agent assignments both optimally and with bounded-suboptimal focal search.",
      "Benchmarked runtime and makespan scaling across congested multi-agent warehouse grids."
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
    title: "Decomposition-Free Coverage Planning in ROS for Ackermann Robots",
    venue: "CMU 16-782 Final Project",
    year: "2022",
    metric: "-10.17% Coverage Cost",
    categories: ["course", "planning", "papers"],
    hasPdf: true,
    pdfUrl: "assets/papers/ackermann-coverage-planning-16782.pdf",
    pdfLabel: "Course Report PDF",
    image: "assets/images/papers/ackermann_plan.webp",
    extraImages: [],
    containThumb: true,
    summary:
      "Online decomposition-free Coverage Path Planning in ROS combining frontier search with a Backtracking Spiral Algorithm (BSA) using Ackermann steering motion primitives on non-convex maps.",
    authors: "Kaushik Balasundar, Nick Carcione, Parker Hill, Anthony Kyu, Shivani Sivakumar",
    role: "CMU 16-782 Planning & Decision-Making in Robotics · Final Course Project",
    highlights: [
      "Unified frontier exploration and Backtracking Spiral Algorithm (BSA) coverage into a single online search over kinematically feasible Ackermann lattice primitives.",
      "Reduced total coverage path cost by 10.17% and achieved 100% coverage 4.76% faster than a greedy frontier baseline on structured benchmark maps.",
      "Built custom ROS global/local planner infrastructure with real-time coverage grid tracking."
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
    metric: "73% Grasp · 65% Push-Grasp",
    categories: ["course", "control", "papers"],
    hasPdf: true,
    pdfUrl: "assets/papers/pushing-grasping-drl-16662.pdf",
    pdfLabel: "Course Report PDF",
    image: "assets/images/papers/pushgrasp.webp",
    extraImages: [],
    containThumb: true,
    summary:
      "Jointly trained dual DenseNet-121 FCNs in a self-supervised Q-learning framework with curriculum scaffolding on a Franka Panda arm to declutter tightly packed workspaces.",
    authors: "Parker Hill, Kaushik Balasundar, Anthony Kyu, Nanditha Umasankar",
    role: "CMU 16-662 Robot Autonomy · Final Course Project",
    highlights: [
      "Coupled pushing and grasping pixel-wise Q-value maps from overhead RGB-D heightmaps across 16 discretized grasp orientations.",
      "Engineered a training scaffolding pipeline for rapid fine-tuning on Franka Panda kinematics and collision envelopes.",
      "Achieved 73% direct grasp success and 65% synergistic push-then-grasp clearance in cluttered scenes."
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
    metric: "72.34% Novel-Pose Grasp",
    categories: ["course", "control", "vision", "papers"],
    hasPdf: true,
    pdfUrl: "assets/papers/pose-aware-grasping-16824.pdf",
    pdfLabel: "VLR Paper PDF",
    image: "assets/images/papers/vlr_grasp.webp",
    extraImages: [],
    containThumb: false,
    summary:
      "Neural Descriptor Field (NDF)-based SE(3) equivariant grasping framework conditioned on target placement poses—enabling demonstration-free pick-and-place on Franka Panda in PyBullet.",
    authors: "Sai Shruthi Balaji, Kaushik Balasundar, Nanditha Umasankar, Sundaram Seivur",
    role: "CMU 16-824 Visual Learning & Recognition · Course Project",
    highlights: [
      "Conditions grasp selection directly on downstream target placement pose and robot kinematic reachability rather than solving perception and grasping in isolation.",
      "Uses SE(3)-equivariant Neural Descriptor Fields to generalize across arbitrary initial and goal object poses without new demonstrations.",
      "Achieved 72.34% grasp success on Franka Panda in PyBullet simulation."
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
    metric: "Model-Free Continuous Control",
    categories: ["control", "papers"],
    hasPdf: true,
    pdfUrl: "assets/papers/kmf-velocity-control-ieee-access.pdf",
    pdfLabel: "IEEE Manuscript PDF",
    image: "assets/images/papers/kmf.webp",
    extraImages: [],
    containThumb: true,
    summary:
      "Continuous velocity-level Kinematic-Model-Free (KMF) manipulation controller with online local Jacobian learning and gravity compensation—requiring zero prior kinematic or dynamic robot models.",
    authors: "Ahmad AlAttar, Kaushik Balasundar, Tarek Taha, Petar Kormushev",
    role: "Co-Author · Dubai Future Labs & Imperial College London",
    highlights: [
      "Overcomes the slow step-wise actuation of earlier discrete encoderless controllers by introducing continuous velocity-level exploratory/exploitative control.",
      "Learns local kinematic and gravity-compensation mappings online, adapting automatically to structural or payload changes.",
      "Validated in both simulation and physical 2-DoF manipulator experiments at Dubai Future Labs."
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
    metric: "Sim-to-Real · Top 10%",
    categories: ["control", "vision", "papers"],
    hasPdf: true,
    pdfUrl: "assets/papers/ocrtoc-unseen-object-segmentation.pdf",
    pdfLabel: "IEEE Paper PDF",
    image: "assets/images/projects/ocrtoc_scene.webp",
    extraImages: ["assets/images/projects/ocrtoc_diagram.webp", "assets/images/projects/haf_grasping.webp"],
    containThumb: false,
    summary:
      "Lightweight, failure-tolerant table organization pipeline combining synthetic-trained object detection, Height Accumulated Features (HAF) grasping, and TRRT/IKFast planning—transferring from UR-5 sim to real Yaskawa MotoMini hardware.",
    authors: "Gaurav Sethia, Siddharth Ghodasara, Kaushik Balasundar, Jishnu Keshavan",
    role: "Controls & Motion Planning Lead · IISc Bengaluru",
    highlights: [
      "Placed in the Top 10% of submissions at the IROS 2020 Open Cloud Robotics Table Organization Challenge (OCRTOC).",
      "Demonstrated two-level sim-to-real transfer: detectors trained purely on synthetic simulation data and platform-agnostic motion control transferring from UR-5 sim to physical 6-DoF Yaskawa MotoMini.",
      "Closed-loop recovery handles missed grasps, occupied target slots, and cluttered object stacking."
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
    id: "medbot",
    title: "MedBot: COVID-19 Hospital Delivery & UV-Sanitation Robot",
    venue: "KIMS Hospital Deployment",
    year: "2020",
    metric: "Deployed in COVID Ward",
    categories: ["surgical"],
    hasPdf: false,
    image: "assets/images/projects/medbot.webp",
    extraImages: [],
    youtubeId: "uehhXmLoQQg",
    summary:
      "WiFi-controlled and line-following telepresence, food-delivery, and UV-sanitation robot designed, fabricated, and deployed for frontline healthcare staff at KIMS Hospital's COVID-19 ward.",
    authors: "Kaushik Balasundar, Aby Joe, Akash Nambiar",
    role: "System Design, Embedded Electronics & Integration Lead",
    highlights: [
      "Designed full mechanical chassis in Fusion 360 (laser-cut MDF), custom Eagle PCB, Arduino Mega controller, BTS 7960 motor drivers, and IR + ultrasonic obstacle safety.",
      "Delivered contactless food/medicine transport and UV-C ward sanitization to reduce clinician exposure.",
      "Rapidly moved from concept to live hospital validation in 8 weeks."
    ],
    links: []
  },
  {
    id: "hyan",
    title: "HyAN: Hydraulically Actuated Autonomous Nurse",
    venue: "B.E. Capstone · SIH Finalist",
    year: "2020",
    metric: "175 kg · Top 0.6% / 250k+",
    categories: ["surgical"],
    hasPdf: false,
    image: "assets/images/projects/hyan.webp",
    extraImages: [],
    youtubeId: "6cujtICVub4",
    summary:
      "Hydraulically actuated patient-lifting humanoid rated for 175 kg payloads with an Inception-v3 safe-pose vision classifier (97% accuracy) and voice command interface—Smart India Hackathon Grand Finalist.",
    authors: "Kaushik Balasundar, Aby Joe, Akash Nambiar & Team",
    role: "Undergraduate Capstone Lead · Controls & Mechanical Design",
    highlights: [
      "Selected in the Top 0.6% out of 250,000+ participants at the Smart India Hackathon 2019 Hardware Edition and Top 2% at IIT Bombay e-Yantra Ideas Competition.",
      "Trained an Inception-v3 classifier achieving 97% accuracy in verifying safe vs. unsafe patient lifting postures.",
      "Integrated hydraulic actuation, Tkinter operator GUI, and offline Snowboy hot-word voice control."
    ],
    links: [
      { label: "GitHub Repo", url: "https://github.com/kaushikbalasundar/HYAAN" }
    ]
  },
  {
    id: "iisc-stoch-gear",
    title: "Stoch Quadruped Servo SDK & AI Gear Defect Inspection",
    venue: "IISc Stochlab & RIL",
    year: "2020",
    metric: "Quadruped + ResNet-50 CV",
    categories: ["control", "vision"],
    hasPdf: false,
    image: "assets/images/projects/stoch.webp",
    extraImages: [],
    youtubeId: "5Yx5mOaqTpA",
    summary:
      "Built C/Python KONDO servo control libraries for IISc's Stoch quadruped robot and developed an automated ResNet-50 + classical CV spur-gear sorting pipeline in CoppeliaSim.",
    authors: "Kaushik Balasundar · IISc Bengaluru",
    role: "Robotics Research Intern",
    highlights: [
      "Authored low-level C and Python communication drivers for KONDO actuators on the Stoch quadruped platform at RBCCPS, IISc.",
      "Built an automated industrial vision inspection cell combining ResNet-50 classification with classical contour inspection in CoppeliaSim & MATLAB.",
      "Conducted live HRI usability experiments with visitors at IISc Open Day."
    ],
    links: [
      { label: "CPDM DoBot Repo", url: "https://github.com/kaushikbalasundar/CPDM_DoBot" }
    ]
  },
  {
    id: "crazyswarm-eyantra",
    title: "Crazyflie 5-Drone Swarm & e-Yantra Robotics Competitions",
    venue: "Dubai Future Labs · IIT Bombay",
    year: "2019–2022",
    metric: "4th / 30,000+ · 5-Drone Swarm",
    categories: ["planning", "control"],
    hasPdf: false,
    image: "assets/images/projects/ocrtoc_diagram.webp",
    extraImages: [],
    containThumb: true,
    summary:
      "Multi-agent aerial & aquatic hardware builds: 5-drone Crazyflie Optitrack ROS swarm at Dubai Future Labs, 4th-place e-Yantra Biomimetic Robotic Fish (Top 1%), and Hungry Bird PID/LQR + OMPL drone planner.",
    authors: "Kaushik Balasundar & Collaborators",
    role: "Swarm & Controls Engineer",
    highlights: [
      "Integrated Bitcraze Crazyflie 2.1 fleet with crazyswarm ROS and Optitrack VRPN localization for collision-free 5-drone formation trajectories.",
      "Won 4th place nationally (Top 1% of 30,000+ participants) at IIT Bombay e-Yantra 2020 building a carangiform biomimetic robotic fish with custom PCB & RF control.",
      "Built PID, LQR, and RRT-Connect (OMPL) trajectory control for Pluto-X drones in e-Yantra Hungry Bird."
    ],
    links: [
      { label: "Crazyswarm Docs", url: "https://github.com/dfl-rlab/crazyswarm" },
      { label: "Hungry Bird Repo", url: "https://github.com/kaushikbalasundar/Hungry_Bird" }
    ]
  }
];

export const TALK_TOPICS = [
  {
    id: "aic-sim2sim",
    title: "Sim-to-Sim Parity at Scale: Inside the AI for Industry Challenge",
    meta: "30–45 min Tech Talk / Keynote · ROSCon, ICRA/IROS Workshops, Physical AI Meetups",
    audience: "Robotics engineers, simulation architects, and physical AI researchers",
    abstract:
      "A behind-the-scenes engineering breakdown of building the AI for Industry Challenge toolkit for 5,000+ developers and 160 teams. Covers how we bridged MuJoCo admittance control and Gazebo evaluation via automated SDF-to-MJCF pipelines, fixed upstream gz-physics bugs, and deployed external AI policies onto physical UR5e workcells using Intrinsic Flowstate and ROS 2.",
    takeaways: [
      "Why sim-to-sim parity (MuJoCo ↔ Gazebo) is a force multiplier for contact-rich policy training.",
      "Designing hardware-faithful digital twins and 500 Hz admittance loops for deformable cable insertion.",
      "Lessons from evaluating 160 global teams deterministically across Pixi, ROS 2, and Zenoh."
    ]
  },
  {
    id: "compliant-control",
    title: "Compliant Control in the Wild: From Surgical ORs to Factory Floors",
    meta: "30–40 min Tech Talk / Podcast · Robotics Conferences & Engineering Podcasts",
    audience: "Controls engineers, surgical robotics teams, and manipulation builders",
    abstract:
      "Contact-rich manipulation fails when robots stay rigid. Drawing on real deployments across continuum surgical robots (Noah Medical), autonomous hip replacement reaming (Smith+Nephew & CMU ARTHuR), 70+ mobile manipulators (Everyday Robots), and industrial cable assembly (Intrinsic), this talk distills practical patterns for admittance control, safety envelopes, and torque modeling.",
    takeaways: [
      "Translating surgeon ergonomics (NASA TLX -30%) and safety bounds into real-time control laws.",
      "Catching failure modes early: instrument buckling detection and fleet actuator drift monitors.",
      "Where classical force/impedance controllers meet learned physical AI policies."
    ]
  },
  {
    id: "open-source-benchmarks",
    title: "Building Developer-First Robotics Toolkits & Benchmarks",
    meta: "30 min Talk / Panel · Open-Source & Developer Tooling Events",
    audience: "Open-source maintainers, platform engineers, and competition organizers",
    abstract:
      "What separates a robotics benchmark nobody can install from an open-source toolkit adopted by thousands? A practical guide to packaging ROS 2 skills, reproducible Pixi environments, clear sensor/action contracts, and realistic scoring harnesses.",
    takeaways: [
      "Eliminating 'works on my machine' in ROS 2 with frozen Pixi environments and containerized evaluators.",
      "Designing clean ROS 2 lifecycle & skill interfaces for sideloaded neural policies.",
      "Community triage, PR velocity, and documentation patterns that scale across 115 countries."
    ]
  },
  {
    id: "community-mentorship",
    title: "From Zero to Deployed Robot: Building Inclusive Robotics Communities",
    meta: "Workshop / University Seminar / Podcast · Students & Early-Career Engineers",
    audience: "University robotics clubs, students, and community organizers",
    abstract:
      "Having trained 10,000+ students across India and co-founded the Alphabot Robotics Community, Kaushik shares an honest roadmap for transitioning from mechanical engineering to physical AI software—through hands-on ROS workshops, open-source contributions, and high-signal capstone projects.",
    takeaways: [
      "How to scope hardware/software robotics projects that stand out to top labs and companies.",
      "Running high-engagement hands-on ROS 2 & simulation workshops.",
      "Navigating robotics grad school (CMU MRSD) and industry roles across startups and big tech."
    ]
  }
];

export const PRESS_FEATURES = [
  {
    outlet: "Kinova Robotics",
    kind: "Official Case Study",
    year: "2022",
    project: "ARTHuR · CMU MRSD",
    title: "Revolutionizing Total Hip Arthroplasty with Automation",
    summary:
      "Kinova spotlighted Kaushik Balasundar (Perception & Sensing Lead) and CMU's Team 'The Hipsters' building ARTHuR with the Kinova Gen3 arm and Smith+Nephew to automate acetabular reaming.",
    url: "https://www.kinovarobotics.com/resource/revolutionizing-total-hip-arthroplasty-with-automation"
  },
  {
    outlet: "Surgical Robotics Technology",
    kind: "Industry Press Feature",
    year: "2022",
    project: "ARTHuR · Medical Robotics",
    title: "Revolutionizing Total Hip Arthroplasty with Automation",
    summary:
      "Coverage of ARTHuR as the first academic autonomous acetabular reaming system combining Kinova Gen3 manipulation, Atracsys optical tracking, and patient-specific CT registration.",
    url: "https://www.surgicalroboticstechnology.com/articles/revolutionizing-total-hip-arthroplasty-with-automation/"
  },
  {
    outlet: "Intrinsic (Google)",
    kind: "Official Engineering Blog",
    year: "2026",
    project: "AI for Industry Challenge",
    title: "Robotics is hard — it's much easier when 5,000 developers get involved",
    summary:
      "Highlights the global AI for Industry Challenge (5,000 developers, 160 teams, 115 countries) powered by the open-source MuJoCo/Gazebo simulation and Flowstate toolkit Kaushik core-contributed to.",
    url: "https://www.intrinsic.ai/blog/posts/ai-for-industry-challenge"
  },
  {
    outlet: "Open Robotics Discourse",
    kind: "Global Community Hub",
    year: "2026",
    project: "AIC · ROS 2 & Gazebo",
    title: "AI for Industry Challenge — Official Competition Forum & Toolkit",
    summary:
      "Co-hosted by Intrinsic and Open Robotics for thousands of ROS 2 and simulation developers training contact-rich industrial cable insertion policies.",
    url: "https://discourse.openrobotics.org/c/competitions/ai-for-industry-challenge/129"
  },
  {
    outlet: "BMSIT&M Bengaluru",
    kind: "Institutional Feature",
    year: "2020",
    project: "HyAN & e-Yantra Fish",
    title: "Department of Mechanical Engineering — Robotics Innovation Showcase",
    summary:
      "Features Kaushik's leadership on the Smart India Hackathon Hardware Finalist humanoid nurse (HyAN) and e-Yantra national-finalist Biomimetic Robotic Fish.",
    url: "https://bmsit.ac.in/img/dep/activities/mech/robotics%20club.pdf"
  }
];

export const MEDIA_TALKS = [
  {
    venue: "Intrinsic · Official Feature",
    title: "The AI for Industry Challenge: Solving Intractable Manufacturing Problems",
    desc: "Official showcase of the global cable-manipulation physical AI competition and physical workcell built by the Intrinsic team.",
    youtubeId: "-2MTZ1DpZmI"
  },
  {
    venue: "Ready to Work Podcast · Guest",
    title: "How to Excel in College by Forming a Community",
    desc: "Invited podcast interview with Brij Sethi on building peer robotics communities, shipping real hardware projects, and breaking into robotics research.",
    youtubeId: "9qZechJNyfc"
  },
  {
    venue: "Cisco ThingQbator · MOOC Instructor",
    title: "ROS Part 1 — Architecture & Communication Tools",
    desc: "Published national MOOC lecture created via Li2 Innovations & NASSCOM Foundation's Cisco ThingQbator program, reaching thousands of student roboticists.",
    youtubeId: "OQx2QaNU5bI"
  },
  {
    venue: "CMU MRSD 2022 · Capstone Feature",
    title: "ARTHuR (Team C — Hipster): Autonomous Hip Replacement Reaming",
    desc: "Carnegie Mellon Robotics Institute demonstration of autonomous surgical acetabular reaming with live pelvis tracking and force-position control.",
    youtubeId: "LRdVuEbDkSQ"
  },
  {
    venue: "BMSIT Media · Hardware Showcase",
    title: "Hydraulically Actuated Autonomous Nurse (HyAN) — SIH Finalist",
    desc: "Official institutional video feature highlighting HyAN's 175 kg hydraulic patient-lifting architecture for Smart India Hackathon Hardware Edition.",
    youtubeId: "pqWX-DJ06Ls"
  },
  {
    venue: "Alphabot Robotics Community · Co-Founder",
    title: "Fireside Chat Ep. 03 — Landing Robotics Internships & ROS Workshops",
    desc: "Live mentorship session hosted for the Alphabot Discord community (alongside multi-day ROS charity workshops).",
    youtubeId: "Zj4Uz19dGfw"
  }
];

export const HONORS = [
  { year: "2026", title: "Core Contributor · AIC", org: "Intrinsic (Google) · 5,000+ Devs, 115 Countries" },
  { year: "2024", title: "US Patent Pending", org: "Real-Time Bone-Implant Impingement Algorithm · Smith+Nephew" },
  { year: "2023", title: "CMU MRSD · 4.09 / 4.33 GPA", org: "Robotics Institute, Carnegie Mellon University" },
  { year: "2021", title: "OpenCV AI Competition Finalist", org: "Phase 1 Finalist · Global Computer Vision Challenge" },
  { year: "2020", title: "Top 10% · IROS OCRTOC", org: "Open Cloud Robotics Table Organization Challenge" },
  { year: "2020", title: "4th Place · e-Yantra (Top 1%)", org: "IIT Bombay · 30,000+ Participants (Robotic Fish)" },
  { year: "2019", title: "Smart India Hackathon Finalist", org: "Top 0.6% of 250,000+ · Hardware Edition (HyAN)" },
  { year: "2019", title: "1st Place Best Paper · IEEE UVCE", org: "Single-Propeller Multi-Terrain Spherical Drone" }
];

export const FIELD_NOTES = [
  {
    tag: "Generative Models",
    title: "Variational Autoencoders (VAEs) — ELBO & Latent Geometry",
    date: "Field Note · 01",
    summary:
      "Intuitive derivation of variational inference, the Evidence Lower Bound (ELBO), KL divergence regularization, and the reparameterization trick for training probabilistic latent representations."
  },
  {
    tag: "Deep Learning",
    title: "A Gentle Introduction to Generative Adversarial Networks",
    date: "Field Note · 02",
    summary:
      "Notes from CMU's Deep Learning coursework (Prof. Deepak Pathak) unpacking minimax adversarial games, mode collapse diagnostics, and discriminator-generator training stability."
  },
  {
    tag: "Control & RL",
    title: "Foundations of Reinforcement Learning for Robotics",
    date: "Field Note · 03",
    summary:
      "MDPs, Bellman optimality, value vs. policy gradients, and practical challenges bridging sample-hungry RL algorithms to contact-rich robotic manipulators."
  },
  {
    tag: "Autonomy",
    title: "Modular Deep-Learning Navigation Stack for Autonomous Driving",
    date: "Field Note · 04",
    summary:
      "Technical breakdown of IROS workshop architecture combining learned perception, drivable-space segmentation, and interpretable planning/control modules."
  },
  {
    tag: "6-DoF Vision",
    title: "Indirect Object-to-Robot Pose Estimation from Monocular RGB",
    date: "Field Note · 05",
    summary:
      "Comparative technical notes on NVIDIA DOPE and PVN3D keypoint Hough voting pipelines for 6-DoF object pose estimation in robotic pick-and-place cells."
  }
];
