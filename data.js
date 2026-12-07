/* Add verified BAC Libre subjects here. Do not invent curriculum data. */
window.BAC = {
  title: "BAC Libre — From Zero to Success",
  subtitle: "Un espace clair pour comprendre, pratiquer et progresser.",
  subjects: [],
  glossary: [],
  papers: [],
  studyPlan: [],
  examDates: [],
  addSubject(subject) {
    if (!subject || !subject.id || !subject.name) throw new Error("A subject needs an id and a name.");
    this.subjects.push(subject);
  }
};