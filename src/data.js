// Portfolio content is kept separate from the Three.js visualization.
export const projects = [
    // ==========================================
    // OPERATING SYSTEMS PROJECTS
    // ==========================================

    {
        id: 'kernel',
        title: 'Kernel-Space Messaging',
        category: 'Systems Programming · Coursework',
        role: 'Student developer · CMSC 421',
        color: '#78d4ff',
        icon: '>_',
        description: 'A Linux kernel messaging system with custom system calls for managing mailboxes and messages.',
        details: 'Implemented custom Linux system calls for mailbox and message management using linked lists and FIFO retrieval, with attention to user/kernel data transfer and memory safety.',
        tags: ['C', 'Linux', 'Operating Systems'],
        design: [
            'User-space request',
            'Kernel system call',
            'Mailbox and FIFO message queue',
            'Safe response to user space',
        ],
        highlights: [
            'Implemented custom mailbox and message system calls using C.',
            'Used linked lists and FIFO retrieval for message management.',
            'Tested data transfer, error handling and memory management.',
        ],
    },

    {
        id: 'kernel-setup',
        title: 'Linux Kernel & System Call Setup',
        category: 'Systems Programming · Coursework',
        role: 'Student developer · CMSC 421 · Project 0',
        color: '#78d4ff',
        icon: '>_',
        description: 'Introductory work on building a custom Linux kernel and integrating a hello-world system call.',
        details: 'Explored the relationship between kernel configuration, system call registration, the Linux build process, and user-space invocation.',
        tags: ['C', 'Linux', 'Kernel Development'],
        design: [
            'Linux kernel source',
            'System call registration',
            'Kernel build',
            'User-space invocation',
        ],
        highlights: [
            'Worked with Linux 5.15.67 kernel source and build configuration.',
            'Worked on registering a custom hello-world system call.',
            'Explored how a user-space program invokes a kernel system call.',
        ],
    },

    // ==========================================
    // FULL-STACK AND MOBILE PROJECTS
    // ==========================================

    {
        id: 'commuti',
        title: 'Commuti',
        category: 'Mobile Engineering · Personal Project',
        role: 'Founder & Software Developer',
        color: '#ad9bff',
        icon: 'C',
        description: 'A university-focused carpool platform connecting student drivers and riders.',
        details: 'A mobile and web carpooling application designed around student-only ride matching, trip discovery, seat requests, and privacy-aware coordination.',
        tags: ['React Native', 'TypeScript', 'PostgreSQL', 'PostGIS'],
        design: [
            'Expo mobile app',
            'Express REST API',
            'Prisma and PostgreSQL/PostGIS',
            'Ride discovery and seat requests',
        ],
        highlights: [
            'Designed driver and rider flows, including interest and seat requests.',
            'Built full-stack functionality with Expo, Node.js, Express and Prisma.',
            'Explored route-based matching, real-time chat and university verification.',
        ],
        url: 'https://github.com/Untimely-Software/Commuti',
        demo: '',
    },

    {
        id: 'divi',
        title: 'Divi',
        category: 'Mobile Engineering · Personal Project',
        role: 'Full-Stack Mobile Developer',
        color: '#ad9bff',
        icon: 'D',
        description: 'A social application built around distinct community identities, feeds, and progression.',
        details: 'A React Native social media project with separate community feeds, profile types, engagement features, and a progression system.',
        tags: ['React Native', 'Expo', 'Node.js', 'MongoDB'],
        design: [
            'React Native client',
            'JWT-authenticated API',
            'MongoDB + Cloudinary',
            'Feeds, engagement and progression',
        ],
        highlights: [
            'Built mobile screens for feeds, posts, profiles, search, and notifications.',
            'Implemented backend authentication and social interaction features.',
            'Designed XP-based progression, titles, badges, and leaderboards.',
        ],
        url: '',
        demo: '',
    },

    {
        id: 'retriever',
        title: 'Retriever Essentials',
        category: 'Software Engineering · Stakeholder-Sponsored Academic Project',
        role: 'Full-Stack Developer',
        color: '#ad9bff',
        icon: 'RE',
        description: 'A basic-needs impact dashboard designed for the UMBC community.',
        details: 'A team software engineering project for organizing, visualizing, and communicating basic-needs impact data.',
        tags: ['React', 'Vite', 'Express', 'MongoDB'],
        design: [
            'Dataset upload',
            'Express ingestion and organization access',
            'MongoDB records',
            'Customizable dashboard visualizations',
        ],
        highlights: [
            'Developed backend routes and role-based organization functionality.',
            'Contributed to dataset uploads, visualizations and dashboard experiences.',
            'Worked with university stakeholders and teammates on requirements, testing, documentation and integration.',
        ],
        url: '',
        demo: '',
    },

    {
        id: 'portfolio',
        title: 'Neural Portfolio',
        category: 'Web Development · Personal Portfolio',
        role: 'Portfolio Developer',
        color: '#ad9bff',
        icon: '3D',
        description: 'An interactive portfolio organized around a rotatable 3D neural-network brain.',
        details: 'A browser-based portfolio featuring a Three.js visualization and data-driven project navigation.',
        tags: ['Three.js', 'JavaScript', 'Vite', 'CSS'],
        design: [
            'Project and category data',
            'Three.js scene',
            'Interactive category nodes',
            'Project detail views',
        ],
        highlights: [
            'Built an interactive 3D network with category-based navigation.',
            'Separated project content from scene and interface logic.',
            'Added conventional project cards and category shortcuts.',
        ],
        url: '',
        demo: '',
    },

    // ==========================================
    // COMPUTER GRAPHICS — CMSC 435
    // ==========================================

    {
        id: 'ray-tracing',
        title: 'Ray Tracing',
        category: 'Computer Graphics · Coursework',
        role: 'Student developer · CMSC 435 · Project 1',
        color: '#78d4ff',
        icon: '◇',
        description: 'A C++ ray tracer that renders scene geometry into an image.',
        details: 'Implemented the foundations of a software ray tracer, including scene parsing, camera setup, geometric intersections, material representation and image output.',
        tags: ['C++', 'Eigen', 'Ray Tracing', '3D Geometry'],
        design: [
            'NFF scene input',
            'Camera rays',
            'Geometry intersections',
            'Shaded PPM image',
        ],
        highlights: [
            'Parsed NFF scene information and represented scene geometry and materials.',
            'Computed camera rays, geometry intersections and surface normals.',
            'Generated rendered images in PPM format.',
        ],
        url: '',
        demo: '',
    },

    {
        id: 'ray-tracing-extended',
        title: 'Extended Ray Tracer',
        category: 'Computer Graphics · Coursework',
        role: 'Student developer · CMSC 435 · Project 2',
        color: '#78d4ff',
        icon: '◇',
        description: 'An extension of the ray tracer with additional lighting, shadows and reflections.',
        details: 'Expanded the original rendering pipeline to account for surface materials, visibility of light sources and reflected rays.',
        tags: ['C++', 'Eigen', 'Ray Tracing', 'Lighting'],
        design: [
            'Ray-scene intersection',
            'Material and lighting evaluation',
            'Shadow and reflection rays',
            'Rendered image',
        ],
        highlights: [
            'Extended material and lighting calculations.',
            'Implemented shadow evaluation and reflected-ray calculations.',
            'Applied vector geometry to the rendering pipeline.',
        ],
        url: '',
        demo: '',
    },

    {
        id: 'rasterizer',
        title: 'Software Rasterizer',
        category: 'Computer Graphics · Coursework',
        role: 'Student developer · CMSC 435 · Project 3',
        color: '#78d4ff',
        icon: '◇',
        description: 'A CPU-based rendering pipeline that converts 3D triangles into shaded pixels.',
        details: 'Implemented software rasterization with camera, perspective and viewport transformations, triangle coverage, interpolated vertex lighting and depth buffering.',
        tags: ['C++', 'Rasterization', 'Linear Algebra', 'Z-buffer'],
        design: [
            '3D triangles',
            'Camera and projection transforms',
            'Barycentric rasterization',
            'Depth-tested pixels',
        ],
        highlights: [
            'Transformed vertices through camera, projection and viewport stages.',
            'Rasterized triangles using barycentric coordinates and interpolated vertex lighting.',
            'Used a Z-buffer to determine visible surfaces.',
        ],
        url: '',
        demo: '',
    },

    {
        id: 'mesh-fairing',
        title: 'Mesh Fairing',
        category: 'Computer Graphics · Coursework',
        role: 'Student developer · CMSC 435 · Project 4',
        color: '#78d4ff',
        icon: '◇',
        description: 'A mesh-processing implementation with multiple smoothing methods and Loop subdivision.',
        details: 'Implemented and tested six modes, including explicit and implicit Laplacian smoothing, cotangent weighting, volume preservation, biharmonic smoothing and Loop subdivision.',
        tags: ['C++', 'Eigen', 'Mesh Processing', 'Numerical Methods'],
        design: [
            'OBJ mesh',
            'Mesh adjacency and Laplacian operator',
            'Smoothing or subdivision',
            'Processed mesh',
        ],
        highlights: [
            'Implemented uniform Laplacian smoothing and implicit integration.',
            'Added cotangent weights, volume preservation and biharmonic smoothing.',
            'Implemented Loop subdivision and verified all six modes worked.',
        ],
        url: '',
        demo: '',
    },

    {
        id: 'fishtank',
        title: 'Fishtank — Boids Simulation',
        category: 'Computer Graphics · Coursework',
        role: 'Student developer · CMSC 435 · Project 5',
        color: '#78d4ff',
        icon: '◇',
        description: 'A 3D flocking simulation with spatially optimized neighbor search.',
        details: 'Implemented emergent group movement using separation, alignment and cohesion rules. Added a custom 3D KD-tree to accelerate spatial neighbor queries.',
        tags: ['C++17', 'Boids', 'KD-tree', 'Simulation'],
        design: [
            'Boid positions and velocities',
            'KD-tree neighbor search',
            'Flocking and boundary rules',
            'Updated simulation state',
        ],
        highlights: [
            'Implemented collision avoidance, velocity matching and flock centering.',
            'Built a custom 3D KD-tree for spatial neighbor queries.',
            'Validated the simulation against supplied reference cases.',
        ],
        url: '',
        demo: '',
    },

    {
        id: 'graphics',
        title: 'Seam Carving',
        category: 'Computer Graphics · Coursework',
        role: 'Student developer · CMSC 435 · Project 6',
        color: '#78d4ff',
        icon: '◇',
        description: 'Content-aware image resizing implemented in C++.',
        details: 'A computer graphics project that removes or inserts low-energy image seams while aiming to preserve important visual content during resizing.',
        tags: ['C++', 'Image Processing', 'Dynamic Programming'],
        design: [
            'Input image',
            'Pixel energy map',
            'Minimum-energy seam',
            'Resized output image',
        ],
        highlights: [
            'Implemented seam-carving logic for image resizing.',
            'Validated output against a reference image with ImageMagick.',
            'Worked with pixel energy and seam selection to reason about image quality.',
        ],
        url: '',
        demo: '',
    },

    // ==========================================
    // ARTIFICIAL INTELLIGENCE PROJECTS
    // ==========================================

    {
        id: 'ai',
        title: 'AI Basketball Lineup & Substitution Optimizer',
        category: 'Artificial Intelligence · Coursework',
        role: 'Student Developer',
        color: '#6af4cf',
        icon: '✦',
        description: 'A constraint-based basketball lineup optimizer that evaluates player combinations and substitution decisions.',
        details: 'Modeled five-player lineup selection as a constraint satisfaction problem, using backtracking to search valid lineups and a heuristic to evaluate player contributions, offense, defense and fatigue. Built an interactive Tkinter interface to demonstrate the optimizer.',
        tags: ['Python', 'python-constraint', 'Tkinter', 'CSP', 'Heuristics'],
        design: [
            'Player attributes and eligibility',
            'Constraint model and backtracking',
            'Lineup evaluation heuristic',
            'Lineup and substitution recommendations',
        ],
        highlights: [
            'Modeled player eligibility and five-player lineup constraints.',
            'Used constraint satisfaction and backtracking to explore valid combinations.',
            'Evaluated lineup and substitution choices using offensive, defensive and fatigue considerations.',
        ],
        url: '',
        demo: '',
    },

    {
        id: 'word-ladder',
        title: 'Word Ladder Search',
        category: 'Artificial Intelligence · Coursework',
        role: 'Student developer · CMSC 472',
        color: '#6af4cf',
        icon: '✦',
        description: 'A word transformation solver comparing uniform-cost search and A*.',
        details: 'Explored graph-search algorithms on word ladder problems, including step-based, Scrabble and word-frequency cost functions and a rarity-aware heuristic.',
        tags: ['Python', 'A*', 'Uniform-Cost Search', 'Heuristics'],
        design: [
            'Start and goal words',
            'Neighbor generation',
            'Uniform-cost or A* search',
            'Word transformation path',
        ],
        highlights: [
            'Represented word transformations as a search problem.',
            'Compared uniform-cost search and A* using different cost functions.',
            'Explored the effect of heuristic design on search behavior.',
        ],
        url: '',
        demo: '',
    },

    {
        id: 'magic-squares',
        title: 'Magic Squares CSP Solver',
        category: 'Artificial Intelligence · Coursework',
        role: 'Student developer · CMSC 472',
        color: '#6af4cf',
        icon: '✦',
        description: 'A constraint satisfaction solver for 3×3 and 4×4 magic squares.',
        details: 'Modeled square cells as variables subject to unique-value and equal-sum constraints. Used backtracking to solve and benchmark different problem sizes.',
        tags: ['Python', 'CSP', 'Backtracking'],
        design: [
            'Grid variables and domains',
            'Uniqueness and sum constraints',
            'Backtracking search',
            'Valid magic square',
        ],
        highlights: [
            'Represented the magic square as a constraint satisfaction problem.',
            'Used backtracking to find assignments that satisfy the constraints.',
            'Compared search behavior on 3×3 and 4×4 problem instances.',
        ],
        url: '',
        demo: '',
    },
];

// ==========================================
// NEURAL NETWORK CATEGORY NODES
// ==========================================

// Each category references projects using their IDs.
// A project can appear in multiple categories.

export const categories = [
    {
        id: 'fullstack',
        title: 'Full-Stack Engineering',
        label: 'Full-Stack',
        description: 'Applications that combine frontend interfaces, backend APIs and database systems.',
        color: '#ad9bff',
        position: [1.33, 1.03, 1.08],
        projectIds: ['divi', 'commuti', 'retriever'],
    },

    {
        id: 'mobile',
        title: 'Mobile Development',
        label: 'Mobile',
        description: 'Cross-platform mobile applications built around real user workflows.',
        color: '#ad9bff',
        position: [1.79, 0.13, 0.92],
        projectIds: ['divi', 'commuti'],
    },

    {
        id: 'web',
        title: 'Web Development',
        label: 'Web',
        description: 'Responsive web applications, interactive websites and dashboards.',
        color: '#ad9bff',
        position: [1.1, -0.94, 1.15],
        projectIds: ['retriever', 'commuti', 'portfolio'],
    },

    {
        id: 'systems',
        title: 'Systems Programming',
        label: 'Systems',
        description: 'Low-level programming, operating systems and kernel-level communication.',
        color: '#78d4ff',
        position: [-1.33, 1.07, 1.05],
        projectIds: ['kernel', 'kernel-setup'],
    },

    {
        id: 'graphics',
        title: 'Computer Graphics',
        label: 'Graphics',
        description: 'Image processing, rendering, simulations and visual computing.',
        color: '#78d4ff',
        position: [-1.35, -0.83, 1.14],
        projectIds: [
            'ray-tracing',
            'ray-tracing-extended',
            'rasterizer',
            'mesh-fairing',
            'fishtank',
            'graphics',
        ],
    },

    {
        id: 'ai',
        title: 'Artificial Intelligence',
        label: 'AI / Search',
        description: 'Search algorithms, heuristics, optimization and constraint satisfaction.',
        color: '#6af4cf',
        position: [-1.83, 0.12, 1.05],
        projectIds: [
            'ai',
            'word-ladder',
            'magic-squares',
        ],
    },
];

// ==========================================
// CONTACT INFORMATION
// ==========================================

export const profile = {
    email: '',
    linkedin: '',
};