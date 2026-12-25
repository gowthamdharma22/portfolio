export const links = {
  email: "gowthamdharma22@gmail.com",
  linkedin: "https://www.linkedin.com/in/gowtham-dharma-e-0a463a232/",
  github: "https://github.com/gowthamdharma22",
};

export const work = [
  {
    from: "Jun 2026", to: "Now",
    role: "Associate Software Engineer", org: "TransPerfect", place: "Chennai",
    points: [
      "Backend engineer on an enterprise eDiscovery platform used by law firms: .NET microservices, Elasticsearch, Kafka, MongoDB and Redis.",
      "Merging document download and export into one pipeline, with encrypted zips and pause, resume and retry for long jobs.",
      "Load tests with k6, penetration-test fixes, and an autoscaler bug that was stalling jobs for 5 to 6 minutes.",
    ],
  },
  {
    from: "Jul 2024", to: "Jun 2026",
    role: "Product Engineer", org: "Codingmart Technologies", place: "Coimbatore",
    points: [
      "Placed at TransPerfect as a contractor on the same platform, then hired directly by TransPerfect.",
      "Built the document export pipeline from scratch. Added HLS audio streaming and configurable video downscaling to the media viewer.",
    ],
  },
  {
    from: "Aug 2023", to: "Jun 2024",
    role: "Intern, Product Engineer", org: "Codingmart Technologies", place: "Coimbatore",
    points: [
      "Full stack work on a travel-itinerary admin portal and a recruiting platform with Next.js, TypeScript, Node.js and MySQL.",
    ],
  },
];

export const highlights = [
  {
    figure: "Jan 2026",
    title: "A document export pipeline, built from scratch",
    body: "Each document becomes natives, images and text in parallel steps: OCR into searchable PDFs, native and image to PDF conversion, redactions burned in, page stamps and load files. Live in production since January 2026.",
  },
  {
    figure: "~3x",
    title: "Faster zipping, with an honest trade-off",
    body: "Instead of compressing every file, already-compressed files are stored as they are and only text is deflated. Benchmarked with BenchmarkDotNet: about 3x faster on real documents, about 7x on a 3,000-file test set. The zip gets larger, and product signed off on that.",
    race: true,
  },
  {
    figure: "10 s",
    title: "Audio that plays before it finishes converting",
    body: "Audio used to be converted whole before anyone could listen. I moved it to HLS streaming with FFmpeg, so playback starts after the first 10-second segment.",
  },
  {
    figure: "9",
    title: "Background jobs each project can tune",
    body: "Large jobs are split into parallel sub-jobs. I made the batch size and parallel limit a per-project setting across all 9 assignment-set job types.",
  },
];

export const skills = {
  production: ["C#", ".NET Core", "Microservices", "REST APIs", "Elasticsearch", "Apache Kafka", "MongoDB", "Redis", "Hangfire", "Google Cloud", "FFmpeg", "OpenTelemetry", "k6"],
  projects: ["Node.js", "Fastify", "Next.js", "React", "TypeScript", "MySQL"],
};

export const personal = [
  { name: "Run It", what: "A 2D platform game with five levels, made in Godot.", url: "https://gowthamdev.itch.io/run-it" },
  { name: "Dice Dash", what: "A small dice game in React that keeps your best score.", url: "https://dice-dash-gd.netlify.app/" },
];

export const routes = [
  { id: "about", path: "/about" },
  { id: "experience", path: "/experience" },
  { id: "projects", path: "/projects" },
  { id: "skills", path: "/skills" },
  { id: "contact", path: "/contact" },
];

// Lines for the live log in the hero. Every value is a real fact.
export const logLines = [
  { m: "GET", p: "/experience", s: 200, v: "2.5 yrs on one platform" },
  { m: "POST", p: "/zip", s: 200, v: "1.90 s (was 5.83 s)" },
  { m: "GET", p: "/stack", s: 200, v: ".NET, Node.js, Kafka" },
  { m: "GET", p: "/location", s: 200, v: "Chennai, India" },
  { m: "GET", p: "/learning", s: 200, v: "Spring Boot" },
  { m: "PUT", p: "/export", s: 201, v: "built from scratch" },
  { m: "GET", p: "/search", s: 200, v: "Elasticsearch" },
  { m: "GET", p: "/favourite", s: 200, v: "Node.js" },
];
