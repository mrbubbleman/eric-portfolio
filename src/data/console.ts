/** What the console panel prints as each section is reached. */
export const consoleBlocks: Readonly<Record<string, string>> = {
  top: `▓▓▓▓▓▓▓..▓▓......
▓▓.......▓▓......
▓▓▓▓▓....▓▓......
▓▓.......▓▓......
▓▓▓▓▓▓▓..▓▓▓▓▓▓▓.

hello(you) {
  this.is
  eric.portfolio();
  print('Welcome');
}`,
  problem: `// THE PROBLEM
!while (typing.byHand()) {
!  hours
!    .disappear();
!  backlog
!    .grows();
!}`,
  eric: `// ERIC
meet(eric) {
  studied
    .at('U of Alberta');
  climbs
    .boulders();
  reads
    .manga('Berserk');
}`,
  experience: `// WORK HISTORY
for (job of jobs) {
  find(slow_step);
  automate(slow_step);
  test(everything);
}`,
  live: `// CALGARY 311
raw = await fetch(
  'data.calgary.ca'
);
if (checks.fail()) {
  publish(nothing);
}`,
  work: `// PROJECTS
rollback({
  latency: '300 ms',
  loss: '25%'
});
stay.in_sync();`,
  skills: `// SKILLS
where_used('Python');`,
  contact: `// YOUR MOVE
if (you.are_hiring()) {
  email(eric);
}`,
  about: `// ABOUT
about(eric) {
  return the_long_version;
}`,
  'work-history': `// WORK HISTORY
jobs.forEach(read);`,
  education: `// EDUCATION
degree = 'BSc, CS';`,
}
