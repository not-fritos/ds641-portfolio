export type Month = `${number}-${0 | 1}${number}`;

export interface TraceRole {
  role?: string;
  name?: string;
  start: Month;
  end?: Month; /** Left out while the role is current. */
}

export interface TraceGroup {
  id: string;
  name: string;
  place: string;
  kind: 'work' | 'study';
  systems?: string;
  context?: string;
  /** Roles in this group; group bounds are derived from the oldest start and newest end. */
  roles: TraceRole[];
}

/** Career and education trace, most recent first. Edit this file when a role changes. */
export const TRACE: TraceGroup[] = [
  {
    id: 'mlh',
    name: 'Major League Hacking',
    place: 'remote / north america',
    kind: 'work',
    systems: 'developer relations · workshops · streaming',
    context:
      'Supported local developer competitions across North America as a developer relations representative for multiple MLH partners (ie. Google Gemini, ElevenLabs, Databricks). Streamed technical workshops on various topics (ie. web development, design, creative coding, agentic programming).',
    roles: [{ role: 'Hackathon Coach', start: '2023-11' }]
  },
  {
    id: 'uw-madison-ci',
    name: 'UW-Madison',
    place: 'madison, wi',
    kind: 'study',
    systems: 'teaching · game studies · research',
    context: 'Roles across research, teaching, game lab support, and advising in the Department of Curriculum and Instruction.',
    roles: [
      { role: 'M.S. Curriculum and Instruction', start: '2025-09'},
      { role: 'Graduate Experience Advising Committee Member', start: '2026-01'},
      { role: 'Guest in M.S. Design Innovation', start: '2026-09' },
      { role: 'Board of Trustees Member', start: '2026-09'},
      { role: 'Coding Club Instructor', start: '2026-09'},
      { role: 'TA Video Games and Learning', start: '2026-09', end: '2026-12'},
      { role: 'Game Lab Librarian', start: '2026-09', end: '2026-12'},
      { role: 'Project Assistant', start: '2026-01', end: '2026-06'},
    ]
  },
  {
    id: 'atisa-code-with-her',
    name: 'Ätisa, Code With Her',
    place: 'remote',
    kind: 'work',
    systems: 'curriculum design · software engineering · creative coding',
    context:
      'Directed various programs for interns and volunteers under the "Coding Culture" branch which later transitioned into a product launch, Ätisa. Developed and facilitated various, culturally-responsive curriculum, tools, and software for programming lanterns for cultural celebrations (Diwali, Lunar New Year, Pasko, Hanukkah).',
    roles: [{ role: 'Curriculum Developer and Software Engineer', start: '2023-11', end: '2025-08' }]
  },
  {
    id: 'monarch-school',
    name: 'Monarch School',
    place: 'san diego, ca',
    kind: 'work',
    systems: 'stem education · robotics · creative coding',
    context: 'Taught various classes across robotics and creative coding at a school serving housing-challenged and low-income students.',
    roles: [{ role: 'Curriculum Developer and STEM Instructor', start: '2023-06', end: '2025-08' }]
  },
  {
    id: 'inc',
    name: 'Institute for Neural Computation',
    place: 'la jolla, ca',
    kind: 'work',
    systems: 'Expressjs · Unity · XR',
    context: 'Developed an Extended Reality (XR) embodied coding environment (ECE), using a mix of tools from Unity to Express.js to create a node-based coding experience to manipulate 3D objects and scenes.',
    roles: [
      { role: 'Research and Development Engineer 1', start: '2023-06', end: '2024-06' },
    ]
  },
  {
    id: 'cs-foreach',
    name: 'CS foreach',
    place: 'uc san diego, la jolla, ca',
    kind: 'work',
    systems: 'community · workshops · hackathons · mentorship',
    context:
      'Managed and supported programs serving students through workshops, fellowship, and hackathon initiatives; later continued as alumni advisor.',
    roles: [
      { role: 'Alumni Advisor', start: '2023-01' },
      { role: 'Workshop Lead, President', start: '2021-01', end: '2023-12' },
      { role: 'Director of TritonHacks', start: '2021-01', end: '2022-12' }
    ]
  },
  {
    id: 'ucsd',
    name: 'UC San Diego',
    place: 'la jolla, ca',
    kind: 'study',
    context: 'Roles across teaching, research, and engineering.',
    roles: [
      { role: 'B.S. Computer Science', start: '2019-09', end: '2023-06' },
      { role: 'Research and Development Engineer 1', start: '2023-06', end: '2024-06' },
      { role: 'Technical Mentor and Socials Lead @SPIS', start: '2023-06', end: '2023-09' },
      { role: 'IA Computer Programming for the Arts 1', start: '2023-01', end: '2023-06' },
      { role: 'Workshop Lead @IEEE-HKN', start: '2022-01', end: '2022-12' },
    ]
  },
  {
    id: 'zwift',
    name: 'Zwift',
    place: 'long beach, ca',
    kind: 'work',
    systems: 'java spring boot · docker · kubernetes · postgres · kafka · aws',
    context:
      'Developed push notification micro-service on AWS using Java Springboot, Docker/Kubernetes, Postgres SQL handling over 5 million notifications per week through Kafka message queues and REST API.',
    roles: [{ role: 'Software Engineering Intern', start: '2022-06', end: '2022-09' }]
  },
];
