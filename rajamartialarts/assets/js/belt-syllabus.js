/* ==========================================================================================
   BELT SYLLABUS — the ONLY file you edit to fill in the grading syllabus.
   For each belt, add the real requirements as plain text lines inside the [ ] brackets, e.g.
       kihon: ["First line", "Second line"],
   Leave a topic as [] and the page shows "To be provided by the academy". Nothing here is invented.
   Belt names, colours and order live in tools/build.py (BELTS). The ids below match them.
   ========================================================================================== */
(function () {
  var TOPICS = [
    { key: "kihon",    jp: "Kihon",         en: "Basic techniques" },
    { key: "dachi",    jp: "Dachi",         en: "Stances" },
    { key: "tsuki",    jp: "Tsuki",         en: "Punching techniques" },
    { key: "uke",      jp: "Uke",           en: "Blocking techniques" },
    { key: "geri",     jp: "Geri",          en: "Kicking techniques" },
    { key: "kata",     jp: "Kata",          en: "Required forms" },
    { key: "ido",      jp: "Ido Geiko",     en: "Moving techniques" },
    { key: "kumite",   jp: "Kumite",        en: "Sparring requirements" },
    { key: "fitness",  jp: "Physical Fitness", en: "Required conditioning" },
    { key: "theory",   jp: "Theory & Terminology", en: "Required knowledge" }
  ];
  function empty() { return { requirements: [], kihon: [], dachi: [], tsuki: [], uke: [], geri: [], kata: [], ido: [], kumite: [], fitness: [], theory: [] }; }
  window.BELT_SYLLABUS = {
    topics: TOPICS,
    belts: {
      white:  empty(),
      orange: empty(),
      blue:   empty(),
      yellow: empty(),
      green:  empty(),
      brown:  empty(),
      brown2: empty(),
      dan1:   empty(),
      dan2:   empty(),
      dan3:   empty()
    }
  };
})();
