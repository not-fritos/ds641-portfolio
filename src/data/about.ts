export interface AboutConfig {
  /** Short statement shown in the "about" section on the home page. */
  homeStatement: string;
  /** Meta description for /about. */
  description: string;
  /** Highlighted current work shown in the "now" section on /about. */
  now: string;
  /** Biographical paragraphs rendered under "before" on /about. */
  before: readonly string[];
  /** Optional attritubtions note rendered at the bottom of /about. */
  attribution?: string;
}

export const ABOUT: AboutConfig = {
  homeStatement:
    'Ryan Lay is learning scientist with a background in computer science. He has experience as an engineer, working in under-served communities, working with non-career-bound engineering students, and interest-driven learning pedagogies. He is interested in modeling empathetic and creative approaches to empower learners to systematically improve their community and to dismantle algorithmic agnotology, the exploitation of technical complexity to obscure accountability.',
  description: 'About Your Name: current work, background, links, and attributions.',
  now: 'I am currently a research M.S. student in Curriculum and Instruction at University of Wisconsin-Madison',
  before: [
    'I studied Computer Science and Engineering at University of California, San Diego, focusing on web development, computer science education, and student leadership',
    'I tackled interdisciplinary technical work as a software engineer, designer, and curriculum developer on projects from extended reality to programmable lanterns; led educational programs from workshops to hackathons; and worked with students from the housing-challenged to high school start-up founders.',
  ],
  attribution:
    'This portfolio site uses an Astro template, detailed under docs.'
};
