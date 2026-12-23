// Curated portfolio projects, ordered from flagship applications to technical work.
// To enable a Watch demo button, set demo to the project's actual unlisted YouTube URL.
// Only publish course implementation repositories when your instructor permits it.
export const projects = [
  // Flagship applications
  {
    id: "divi",
    title: "Divi",
    category: "Mobile & Full-Stack Engineering",
    role: "Independent full-stack mobile developer",
    color: "#ad9bff",
    icon: "D",
    description: "A social application built around distinct community identities, feeds, and progression.",
    details: "A React Native social media project with separate community feeds, profile types, engagement features, and a progression system.",
    tags: [
      "React Native",
      "Expo",
      "Node.js",
      "MongoDB"
    ],
    design: [
      "React Native client",
      "JWT-authenticated API",
      "MongoDB + Cloudinary",
      "Feeds, engagement and progression"
    ],
    highlights: [
      "Built mobile screens for feeds, posts, profiles, search, and notifications.",
      "Implemented backend authentication and social interaction features.",
      "Designed XP-based progression, titles, badges, and leaderboards."
    ],
    url: "",
    demo: ""
  },

  {
    id: "commuti",
    title: "Commuti",
    category: "Mobile & Full-Stack Engineering",
    role: "Founder & software developer",
    color: "#ad9bff",
    icon: "C",
    description: "A university-focused carpool platform connecting student drivers and riders.",
    details: "A mobile and web carpooling application designed around student-only ride matching, trip discovery, seat requests, and privacy-aware coordination.",
    tags: [
      "React Native",
      "TypeScript",
      "PostgreSQL",
      "PostGIS"
    ],
    design: [
      "Expo mobile app",
      "Express REST API",
      "Prisma and PostgreSQL/PostGIS",
      "Ride discovery and seat requests"
    ],
    highlights: [
      "Designed driver and rider flows, including interest and seat requests.",
      "Built full-stack functionality with Expo, Node.js, Express and Prisma.",
      "Explored route-based matching, real-time chat and university verification."
    ],
    url: "https://github.com/Untimely-Software/Commuti",
    demo: ""
  },

  {
    id: "retriever",
    title: "Retriever Essentials",
    category: "Full-Stack Engineering · Data Visualization",
    role: "Full-stack developer · UMBC stakeholder-sponsored team project",
    color: "#ad9bff",
    icon: "RE",
    description: "A basic-needs impact dashboard designed for the UMBC community.",
    details: "A team software engineering project for organizing, visualizing, and communicating basic-needs impact data.",
    tags: [
      "React",
      "Vite",
      "Express",
      "MongoDB"
    ],
    design: [
      "Dataset upload",
      "Express ingestion and organization access",
      "MongoDB records",
      "Customizable dashboard visualizations"
    ],
    highlights: [
      "Developed backend routes and role-based organization functionality.",
      "Contributed to dataset uploads, visualizations and dashboard experiences.",
      "Worked with university stakeholders and teammates on requirements, testing, documentation and integration."
    ],
    url: "",
    demo: "https://youtu.be/joftUyoyl8Q"
  },

  // Artificial intelligence
  {
    id: "ai",
    title: "AI Basketball Lineup & Substitution Optimizer",
    category: "Artificial Intelligence · Constraint Optimization",
    role: "Developer · UMBC AI project",
    color: "#6af4cf",
    icon: "✦",
    description: "A constraint-based basketball lineup optimizer that evaluates player combinations and substitution decisions.",
    details: "Modeled five-player lineup selection as a constraint satisfaction problem, using backtracking to search valid lineups and a heuristic to evaluate player contributions, offense, defense and fatigue. Built an interactive Tkinter interface to demonstrate the optimizer.",
    tags: [
      "Python",
      "python-constraint",
      "Tkinter",
      "CSP",
      "Heuristics"
    ],
    design: [
      "Player attributes and eligibility",
      "Constraint model and backtracking",
      "Lineup evaluation heuristic",
      "Lineup and substitution recommendations"
    ],
    highlights: [
      "Modeled player eligibility and five-player lineup constraints.",
      "Used constraint satisfaction and backtracking to explore valid combinations.",
      "Evaluated lineup and substitution choices using offensive, defensive and fatigue considerations."
    ],
    url: "",
    demo: ""
  },

  // Systems programming
  {
    id: "kernel",
    title: "Kernel-Space Messaging",
    category: "Systems Programming · Linux Kernel",
    role: "Developer · UMBC CMSC 421",
    color: "#78d4ff",
    icon: ">_",
    description: "A Linux kernel messaging system with custom system calls for managing mailboxes and messages.",
    details: "Implemented custom Linux system calls for mailbox and message management using linked lists and FIFO retrieval, with attention to user/kernel data transfer and memory safety.",
    tags: [
      "C",
      "Linux",
      "Operating Systems"
    ],
    design: [
      "User-space request",
      "Kernel system call",
      "Mailbox and FIFO message queue",
      "Safe response to user space"
    ],
    highlights: [
      "Implemented custom mailbox and message system calls using C.",
      "Used linked lists and FIFO retrieval for message management.",
      "Tested data transfer, error handling and memory management."
    ]
  },

  // Computer graphics
  {
    id: "ray-tracing",
    title: "C++ Software Rendering — Ray Tracing & Rasterization",
    category: "Computer Graphics · Rendering",
    role: "Developer · UMBC CMSC 435",
    color: "#78d4ff",
    icon: "◇",
    description: "A collection of CPU-based rendering implementations covering ray tracing, lighting, reflection, and triangle rasterization.",
    details: "Developed separate C++ software rendering implementations using ray tracing and rasterization. The ray tracer parses NFF scenes, evaluates camera rays, geometry intersections, material lighting, shadows and reflections; the rasterizer projects 3D triangles and uses barycentric interpolation and depth buffering to produce shaded pixels.",
    tags: [
      "C++",
      "Eigen",
      "Ray tracing",
      "Rasterization",
      "3D geometry",
      "Z-buffer"
    ],
    design: [
      "Scene geometry and camera",
      "Ray intersections or projected triangles",
      "Material lighting, shadows, or interpolated shading",
      "Pixel output and depth testing"
    ],
    highlights: [
      "Implemented scene parsing, camera rays, geometric intersections and PPM image output.",
      "Extended the ray tracer with material lighting, shadows and reflected-ray calculations.",
      "Built a separate rasterization pipeline with perspective and viewport transformations, barycentric interpolation and Z-buffer visibility."
    ],
    url: "",
    demo: ""
  },

  {
    id: "mesh-fairing",
    title: "Mesh Fairing",
    category: "Computer Graphics · Geometry Processing",
    role: "Developer · UMBC CMSC 435",
    color: "#78d4ff",
    icon: "◇",
    description: "A mesh-processing implementation with multiple smoothing methods and Loop subdivision.",
    details: "Implemented and tested six modes, including explicit and implicit Laplacian smoothing, cotangent weighting, volume preservation, biharmonic smoothing and Loop subdivision.",
    tags: [
      "C++",
      "Eigen",
      "Mesh Processing",
      "Numerical Methods"
    ],
    design: [
      "OBJ mesh",
      "Mesh adjacency and Laplacian operator",
      "Smoothing or subdivision",
      "Processed mesh"
    ],
    highlights: [
      "Implemented uniform Laplacian smoothing and implicit integration.",
      "Added cotangent weights, volume preservation and biharmonic smoothing.",
      "Implemented Loop subdivision and verified all six modes worked."
    ],
    url: "",
    demo: ""
  },

  {
    id: "fishtank",
    title: "Fishtank — Boids Simulation",
    category: "Computer Graphics · Spatial Simulation",
    role: "Developer · UMBC CMSC 435",
    color: "#78d4ff",
    icon: "◇",
    description: "A 3D flocking simulation with spatially optimized neighbor search.",
    details: "Implemented emergent group movement using separation, alignment and cohesion rules. Added a custom 3D KD-tree to accelerate spatial neighbor queries.",
    tags: [
      "C++17",
      "Boids",
      "KD-tree",
      "Simulation"
    ],
    design: [
      "Boid positions and velocities",
      "KD-tree neighbor search",
      "Flocking and boundary rules",
      "Updated simulation state"
    ],
    highlights: [
      "Implemented collision avoidance, velocity matching and flock centering.",
      "Built a custom 3D KD-tree for spatial neighbor queries.",
      "Validated the simulation against supplied reference cases."
    ],
    url: "",
    demo: ""
  },

  {
    id: "graphics",
    title: "Seam Carving",
    category: "Computer Graphics · Image Processing",
    role: "Developer · UMBC CMSC 435",
    color: "#78d4ff",
    icon: "◇",
    description: "Content-aware image resizing implemented in C++.",
    details: "A computer graphics project that removes or inserts low-energy image seams while aiming to preserve important visual content during resizing.",
    tags: [
      "C++",
      "Image Processing",
      "Dynamic Programming"
    ],
    design: [
      "Input image",
      "Pixel energy map",
      "Minimum-energy seam",
      "Resized output image"
    ],
    highlights: [
      "Implemented seam-carving logic for image resizing.",
      "Validated output against a reference image with ImageMagick.",
      "Worked with pixel energy and seam selection to reason about image quality."
    ],
    url: "",
    demo: ""
  },
];

// The 3D brain uses separate category nodes. A project may belong to multiple disciplines.
export const categories = [
  {
    id: "fullstack",
    title: "Full-Stack Engineering",
    label: "Full-Stack",
    description: "Applications that combine frontend interfaces, backend APIs and database systems.",
    color: "#ad9bff",
    position: [
      1.33,
      1.03,
      1.08
    ],
    projectIds: [
      "divi",
      "commuti",
      "retriever"
    ]
  },
  {
    id: "mobile",
    title: "Mobile Development",
    label: "Mobile",
    description: "Cross-platform mobile applications built around real user workflows.",
    color: "#ad9bff",
    position: [
      1.79,
      0.13,
      0.92
    ],
    projectIds: [
      "divi",
      "commuti"
    ]
  },
  {
    id: "web",
    title: "Web Development",
    label: "Web",
    description: "Responsive web applications, interactive websites and dashboards.",
    color: "#ad9bff",
    position: [
      1.1,
      -0.94,
      1.15
    ],
    projectIds: [
      "commuti",
      "retriever"
    ]
  },
  {
    id: "systems",
    title: "Systems Programming",
    label: "Systems",
    description: "Low-level programming, operating systems and kernel-level communication.",
    color: "#78d4ff",
    position: [
      -1.33,
      1.07,
      1.05
    ],
    projectIds: [
      "kernel"
    ]
  },
  {
    id: "graphics",
    title: "Computer Graphics",
    label: "Graphics",
    description: "Image processing, rendering, simulations and visual computing.",
    color: "#78d4ff",
    position: [
      -1.35,
      -0.83,
      1.14
    ],
    projectIds: [
      "ray-tracing",
      "mesh-fairing",
      "fishtank",
      "graphics"
    ]
  },
  {
    id: "ai",
    title: "Artificial Intelligence",
    label: "AI",
    description: "Search algorithms, heuristics, optimization and constraint satisfaction.",
    color: "#6af4cf",
    position: [
      -1.83,
      0.12,
      1.05
    ],
    projectIds: [
      "ai"
    ]
  }
];

// Public professional contact information.
export const profile = {
  email: "",
  linkedin: ""
};
