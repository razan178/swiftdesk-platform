/* ==========================================================================================
   BELT SYLLABUS — the ONLY file you edit to change the grading syllabus shown on belt-test.html.
   Each belt has one list of plain-text lines per topic. An empty list [] shows
   "To be provided by the academy". Belt names, colours and order live in tools/build.py (BELTS).

   SOURCE: the techniques, kata, fitness and kumite listed here come from the document
   "Kyokushin Grading Syllabus, White Belt to 3rd Dan" supplied by the dojo, which is based on
   Shihan Adnan Tarsha's published IKO Kyokushin Kaikan test requirements. The syllabus is cumulative.
   Dan 2 and Dan 3 list only what that source publishes. Please confirm everything with the
   dojo's own Shihan / Honbu before treating it as an official grading contract.
   ========================================================================================== */
(function () {
  var TOPICS = [
    { key: "kihon",    jp: "Kihon",                 en: "Basic techniques" },
    { key: "dachi",    jp: "Dachi",                 en: "Stances" },
    { key: "tsuki",    jp: "Tsuki / Uchi",          en: "Punching and striking techniques" },
    { key: "uke",      jp: "Uke",                   en: "Blocking techniques" },
    { key: "geri",     jp: "Geri",                  en: "Kicking techniques" },
    { key: "kata",     jp: "Kata",                  en: "Required forms" },
    { key: "ido",      jp: "Ido Geiko",             en: "Moving techniques" },
    { key: "kumite",   jp: "Kumite",                en: "Sparring requirements" },
    { key: "fitness",  jp: "Physical Fitness",      en: "Required conditioning" },
    { key: "theory",   jp: "Theory & Terminology",  en: "Required knowledge" }
  ];
  window.BELT_SYLLABUS = {
    topics: TOPICS,
    belts: {
          "white": {
                "requirements": [
                      "Rank: White belt (No Kyu)",
                      "Published minimum preparation: 48 training hours / 3 months"
                ],
                "kihon": [
                      "Basic techniques are examined with correct stance, direction, balance, control and breathing",
                      "Reigi (etiquette), Kamae (guard) and Kiai (spirit shout) are assessed"
                ],
                "dachi": [
                      "Heisoku Dachi",
                      "Musubi Dachi",
                      "Heiko Dachi",
                      "Shizen (Soto Hachiji) Dachi",
                      "Uchi Hachiji Dachi",
                      "Sanchin Dachi",
                      "Moroashi Dachi",
                      "Zenkutsu Dachi",
                      "Kiba Dachi",
                      "Tsuruashi Dachi"
                ],
                "tsuki": [
                      "Seiken Chudan Tsuki",
                      "Seiken Jodan Tsuki",
                      "Seiken Ago Uchi",
                      "Seiken Shita Tsuki",
                      "Seiken Kagi Tsuki",
                      "Hiji Uchi",
                      "Uraken Gammen Uchi",
                      "Uraken Sayu Uchi",
                      "Uraken Hizo Uchi",
                      "Uraken Mawashi Uchi",
                      "Shuto Gammen Uchi",
                      "Shuto Sakotsu Uchi",
                      "Shuto Sakotsu Uchikomi",
                      "Shuto Hizo Uchi",
                      "Shuto Uchi Uchi"
                ],
                "uke": [
                      "Jodan Uke",
                      "Chudan Soto Uke",
                      "Chudan Uchi Uke",
                      "Gedan Barai",
                      "Uchi Uke Gedan Barai"
                ],
                "geri": [
                      "Mae Keage",
                      "Uchimawashi",
                      "Sotomawashi",
                      "Hiza Geri",
                      "Kin Geri",
                      "Mae Geri",
                      "Mawashi Geri",
                      "Yoko Keage",
                      "Yoko Geri",
                      "Kansetsu Geri",
                      "Ushiro Geri"
                ],
                "kata": [
                      "Taikyoku Sono Ichi",
                      "Taikyoku Sono Ni",
                      "Sokugi Taikyoku Sono Ichi"
                ],
                "ido": [
                      "Perform all of the techniques above while moving, with correct stance, direction, balance, control and breathing"
                ],
                "kumite": [
                      "Yakusoku Kumite: block-only responses against attacks (hand block vs tsuki, leg block vs tsuki, hand block vs keri, leg block vs keri)",
                      "Jiyu Kumite: 30 seconds",
                      "Assessment: Reigi, Kamae and Kiai"
                ],
                "fitness": [
                      "Open-leg flexibility: head reaches the floor",
                      "Push-ups: 20",
                      "Jumping squats: 20",
                      "Supported handstand: 20 seconds",
                      "Chin-ups: 3",
                      "Jump kick (Tobi Geri) to a target at own height"
                ],
                "theory": [
                      "Written examination: terminology and philosophy for this rank"
                ]
          },
          "orange": {
                "requirements": [
                      "Rank: Orange belt (10th and 9th Kyu)",
                      "Each kyu: 48 training hours / 3 months"
                ],
                "kihon": [
                      "Retain all techniques from the previous belts (all White belt techniques)"
                ],
                "dachi": [
                      "Kokutsu Dachi (new)",
                      "Nekoashi Dachi (new)"
                ],
                "tsuki": [
                      "No new strikes. Repeated techniques are examined, for example Oi Tsuki twice, and Sanbon Tsuki"
                ],
                "uke": [
                      "No new blocks"
                ],
                "geri": [
                      "No new kicks"
                ],
                "kata": [
                      "Taikyoku Sono San",
                      "Sokugi Taikyoku Sono Ni",
                      "Sokugi Taikyoku Sono San",
                      "Previous kata remain required knowledge"
                ],
                "ido": [
                      "Kokutsu Dachi and Nekoashi Dachi moving forward, backward and turning",
                      "Repeated techniques, for example Oi Tsuki twice, and Sanbon Tsuki"
                ],
                "kumite": [
                      "Yakusoku Kumite: block-only responses against attacks (hand block vs tsuki, leg block vs tsuki, hand block vs keri, leg block vs keri) (as at White belt)",
                      "Jiyu Kumite: 30 seconds",
                      "Assessment: Reigi, Kamae and Kiai"
                ],
                "fitness": [
                      "Flexibility: White belt standard, with improvement",
                      "Push-ups: 30",
                      "Jumping squats: 30",
                      "Handstand: 30 seconds",
                      "Chin-ups: 5",
                      "Tobi Geri to own height + 10 cm"
                ],
                "theory": [
                      "Written examination: terminology and philosophy"
                ]
          },
          "blue": {
                "requirements": [
                      "Rank: Blue belt (8th and 7th Kyu)",
                      "Each kyu: 48 training hours / 3 months"
                ],
                "kihon": [
                      "Retain all techniques from the previous belts (White and Orange material)",
                      "Breathing: Ibuki (new)"
                ],
                "dachi": [
                      "Kakeashi Dachi (new)"
                ],
                "tsuki": [
                      "Tettsui (new)",
                      "Nukite (new)",
                      "Shotei (new)"
                ],
                "uke": [
                      "Morote Uke (new)",
                      "Mawashi Uke (new)",
                      "Shuto Mawashi Uke (new)"
                ],
                "geri": [
                      "No new kicks"
                ],
                "kata": [
                      "Pinan Sono Ichi",
                      "Pinan Sono Ni",
                      "Sanchin",
                      "Previous kata remain required knowledge"
                ],
                "ido": [
                      "Kokutsu Dachi with Shuto Mawashi Uke and Enkei Gyaku Tsuki",
                      "Sanchin Dachi forward, backward and turning",
                      "Kiba Dachi sideways, Mae Kosa / Ushiro Kosa and turning",
                      "Combinations: block and counter, punch and kick"
                ],
                "kumite": [
                      "Yakusoku Kumite: Uke Kaeshi (block and retaliation) using varied hand and leg attacks, blocks and counters",
                      "Jiyu Kumite: 60 seconds",
                      "Assessment: Reigi, Kamae, Kiai, speed, power, stamina and Uke Kaeshi"
                ],
                "fitness": [
                      "Open-leg flexibility: shoulders touch the floor",
                      "Push-ups: 40",
                      "Jumping squats: 40",
                      "Handstand: 40 seconds",
                      "Chin-ups: 8",
                      "Tobi Geri to own height + 15 cm"
                ],
                "theory": [
                      "Written examination: terminology and philosophy"
                ]
          },
          "yellow": {
                "requirements": [
                      "Rank: Yellow belt (6th and 5th Kyu)",
                      "Each kyu: 48 training hours / 3 months"
                ],
                "kihon": [
                      "Retain all techniques from the previous belts (White through Blue material)"
                ],
                "dachi": [
                      "No new stances"
                ],
                "tsuki": [
                      "Koken Uchi (new)",
                      "Haito Uchi (new)",
                      "Morote Tsuki (new)"
                ],
                "uke": [
                      "Koken Uke (new)",
                      "Haito Uchi (new)",
                      "Juji Uke (new)"
                ],
                "geri": [
                      "No new kicks"
                ],
                "kata": [
                      "Pinan Sono San",
                      "Pinan Sono Yon",
                      "Yantsu",
                      "Tsuki No Kata",
                      "Previous kata remain required knowledge"
                ],
                "ido": [
                      "Kaiten Ido (spinning), for example Kiba Dachi with Kaiten Tettsui",
                      "Dako Ido (45-degree angle), for example 45-degree Kiba Dachi with Gedan Barai"
                ],
                "kumite": [
                      "Yakusoku Kumite: Uke Kaeshi with varied hand and leg attack, block and retaliation combinations",
                      "Jiyu Kumite: 60 seconds x 3 rounds",
                      "Assessment: Reigi, Kamae, Kiai, speed, power, stamina and Uke Kaeshi"
                ],
                "fitness": [
                      "Flexibility: Blue belt standard with notable improvement",
                      "Push-ups: 50",
                      "Jumping squats: 50",
                      "Handstand: 50 seconds",
                      "Chin-ups: 10",
                      "Tobi Geri to own height + 20 cm"
                ],
                "theory": [
                      "Written examination: terminology and philosophy"
                ]
          },
          "green": {
                "requirements": [
                      "Rank: Green belt (4th and 3rd Kyu)",
                      "Each kyu: 96 training hours / 6 months"
                ],
                "kihon": [
                      "Retain all techniques from the previous belts (White through Yellow material)",
                      "Basic footwork in Kumite No Kamae: Okuri Ashi, Fumi Ashi, Kosa and Oiashi (Sagari)"
                ],
                "dachi": [
                      "No new stances"
                ],
                "tsuki": [
                      "No new strikes"
                ],
                "uke": [
                      "No new blocks"
                ],
                "geri": [
                      "No new kicks"
                ],
                "kata": [
                      "Pinan Sono Go",
                      "Taikyoku Sono Ichi Ura",
                      "Taikyoku Sono Ni Ura",
                      "Taikyoku Sono San Ura",
                      "Gekisai Sono Ichi",
                      "Tekki Sono Ichi",
                      "Previous kata remain required knowledge"
                ],
                "ido": [
                      "Footwork in Kumite No Kamae: Okuri Ashi, Fumi Ashi, Kosa and Oiashi (Sagari)"
                ],
                "kumite": [
                      "Yakusoku Kumite: Uke and Uke Kaeshi combinations in Kumite No Kamae with footwork",
                      "Jiyu Kumite: 60 seconds x 5 rounds",
                      "Assessment: Reigi, Kamae, Kiai, speed, power, stamina, Uke Kaeshi, rhythm, balanced hand and kick combinations, and footwork"
                ],
                "fitness": [
                      "Open-leg flexibility: chest touches the floor",
                      "Push-ups: 60",
                      "Jumping squats: 60",
                      "Handstand: 60 seconds",
                      "Chin-ups: 12",
                      "Tobi Geri to own height + 30 cm"
                ],
                "theory": [
                      "Written examination: terminology and philosophy"
                ]
          },
          "brown": {
                "requirements": [
                      "Rank: Brown belt (2nd and 1st Kyu)",
                      "Each kyu: 96 training hours / 6 months",
                      "Tameshiwari (breaking): above the IKO tournament-rule standard",
                      "Goshin Jitsu: basic self-defence movements"
                ],
                "kihon": [
                      "Retain all techniques from the previous belts (White through Green material)",
                      "Kumite No Kamae footwork while moving at various angles"
                ],
                "dachi": [
                      "No new stances"
                ],
                "tsuki": [
                      "No new strikes"
                ],
                "uke": [
                      "No new blocks"
                ],
                "geri": [
                      "No new kicks"
                ],
                "kata": [
                      "Pinan Sono Ichi to Pinan Sono Go Ura",
                      "Tensho",
                      "Saifa",
                      "Gekisai Sono Ni",
                      "Gekisai Sono San",
                      "Tekki Sono Ni",
                      "Previous kata remain required knowledge"
                ],
                "ido": [
                      "Kumite No Kamae footwork while moving at various angles"
                ],
                "kumite": [
                      "Yakusoku Kumite: Uke and Uke Kaeshi combinations in Kumite No Kamae with footwork",
                      "Jiyu Kumite: 60 seconds x 10 rounds",
                      "Assessment: Reigi, Kamae, Kiai, speed, power, stamina, Uke Kaeshi, rhythm, balanced combinations and footwork"
                ],
                "fitness": [
                      "Open-leg flexibility: chest touches the floor",
                      "Push-ups: 100",
                      "Jumping squats: 100",
                      "Handstand: 90 seconds",
                      "Chin-ups: 15",
                      "Tobi Geri to own height + 30 cm, including Tobi Ushiro Geri or Tobi Ushiro Mawashi Geri on the right and left"
                ],
                "theory": [
                      "Written examination: terminology and philosophy"
                ]
          },
          "dan1": {
                "requirements": [
                      "Rank: Black belt, 1st Dan (Shodan)",
                      "Published minimum interval: 1 year after Brown belt",
                      "Minimum age: 15 years",
                      "Standard: an excellent martial arts practitioner and a superior example for students, with conditioning exceeding the Brown belt requirements and a contribution to the IKO",
                      "Self-defence: Gyakute, by attending an official seminar"
                ],
                "kihon": [],
                "dachi": [],
                "tsuki": [],
                "uke": [],
                "geri": [],
                "kata": [
                      "Seienchin",
                      "Garyu",
                      "Tekki Sono San",
                      "Previous kata remain part of cumulative knowledge"
                ],
                "ido": [],
                "kumite": [
                      "Jiyu Kumite: 60 seconds x 10 to 15 rounds"
                ],
                "fitness": [],
                "theory": [
                      "Written examination: research about Kyokushin"
                ]
          },
          "dan2": {
                "requirements": [
                      "Rank: Black belt, 2nd Dan (Nidan)",
                      "Published minimum interval: 2 years after 1st Dan",
                      "Minimum age: 18 years",
                      "Standard: excellent conditioning exceeding the 1st Dan requirements, and consistent contribution to the IKO",
                      "Authority: test before the Kancho or officials appointed by the Kancho"
                ],
                "kihon": [],
                "dachi": [],
                "tsuki": [],
                "uke": [],
                "geri": [],
                "kata": [
                      "Superior and current kata proficiency, including Bassai"
                ],
                "ido": [],
                "kumite": [
                      "Jiyu Kumite: 60 seconds x 20 rounds"
                ],
                "fitness": [],
                "theory": []
          },
          "dan3": {
                "requirements": [
                      "Rank: Black belt, 3rd Dan (Sandan)",
                      "Published minimum interval: 3 years after 2nd Dan",
                      "Minimum age: 21 years",
                      "Standard: recognition as a model citizen, with a record of distinguished service within the IKO",
                      "Authority: test before the Kancho or officials appointed by the Kancho, with a formal written promotion recommendation from an IKO Senior Advisor"
                ],
                "kihon": [],
                "dachi": [],
                "tsuki": [],
                "uke": [],
                "geri": [],
                "kata": [
                      "Superior and current kata proficiency, including Seipai"
                ],
                "ido": [],
                "kumite": [
                      "Jiyu Kumite: 60 seconds x 30 rounds"
                ],
                "fitness": [],
                "theory": []
          }
    }
  };
})();
