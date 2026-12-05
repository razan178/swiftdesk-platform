/* ==========================================================================================
   BELT SYLLABUS — the ONLY file you edit to change the grading syllabus shown on belt-test.html.
   Each belt has one list of plain-text lines per topic. An empty list [] shows
   "To be provided by the academy". Belt names, colours and order live in tools/build.py (BELTS).

   SOURCES: White, Orange and 3rd Dan come from "Kyokushin Grading Syllabus, White Belt to 3rd Dan" (based on Shihan
   Adnan Tarsha's published IKO Kyokushin Kaikan requirements). Blue, Yellow, Green, Brown, 1st Dan and 2nd Dan come from
   the International Karate Kyokushinkaikan (IKK) grading pages: those belts use a "grades" list (techniques with photos,
   renraku, kata, fitness). Please confirm everything with the dojo's own Shihan / Honbu before treating it as official.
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
        "grades": [
          {
            "id": "light-blue-belt-8th-kyu",
            "label": "Light Blue",
            "sub": "8th Kyu",
            "title": "Light Blue Belt — 8th Kyu",
            "fitness": "20 Push-ups, 20 Sit-ups & 20 Squats",
            "note": "8th Kyu Advanced — Light Blue Belt with 1 Stripe: All previous techniques to be performed whilst moving in stances. Kata: Taikyoku Sono San — Physical Training Exercise 3.",
            "groups": [
              {
                "name": "Stances",
                "items": [
                  {
                    "jp": "Kiba Dachi",
                    "en": "Horse Straddle Stance",
                    "img": "syl/light-blue-belt-8th-kyu-01.webp"
                  }
                ]
              },
              {
                "name": "Strikes",
                "items": [
                  {
                    "jp": "Shita Tsuki",
                    "en": "Lower Punch",
                    "img": "syl/light-blue-belt-8th-kyu-02.webp"
                  },
                  {
                    "jp": "Seiken Tate Tsuki Jodan",
                    "en": "Upper Vertical Punch",
                    "img": "syl/light-blue-belt-8th-kyu-03.webp"
                  },
                  {
                    "jp": "Seiken Tate Tsuki Chudan",
                    "en": "Middle Vertical Punch",
                    "img": "syl/light-blue-belt-8th-kyu-04.webp"
                  },
                  {
                    "jp": "Seiken Tate Tsuki Gedan",
                    "en": "Lower Vertical Punch",
                    "img": "syl/light-blue-belt-8th-kyu-05.webp"
                  },
                  {
                    "jp": "Jun Tsuki Jodan",
                    "en": "Upper Thrusting Punch in Kiba Dachi",
                    "img": "syl/light-blue-belt-8th-kyu-06.webp"
                  },
                  {
                    "jp": "Jun Tsuki Chudan",
                    "en": "Middle Thrusting Punch in Kiba Dachi",
                    "img": "syl/light-blue-belt-8th-kyu-07.webp"
                  },
                  {
                    "jp": "Jun Tsuki Gedan",
                    "en": "Lower Thrusting Punch in Kiba Dachi",
                    "img": "syl/light-blue-belt-8th-kyu-08.webp"
                  }
                ]
              },
              {
                "name": "Blocks",
                "items": [
                  {
                    "jp": "Seiken Morote Chudan Uchi Uke",
                    "en": "Assisted Outside to Inside Block",
                    "img": "syl/light-blue-belt-8th-kyu-09.webp"
                  },
                  {
                    "jp": "Seiken Uchi Uke Gedan Barai",
                    "en": "Windmill Block",
                    "img": "syl/light-blue-belt-8th-kyu-10.webp"
                  }
                ]
              },
              {
                "name": "Kicks",
                "items": [
                  {
                    "jp": "Mae Geri Chusoku Jodan",
                    "en": "Upper Front Kick with the Ball of the Foot",
                    "img": "syl/light-blue-belt-8th-kyu-11.webp"
                  }
                ]
              }
            ]
          },
          {
            "id": "blue-belt-7th-kyu",
            "label": "Blue",
            "sub": "7th Kyu",
            "title": "Blue Belt — 7th Kyu",
            "fitness": "20 Push-ups, 20 Sit-ups & 20 Squats",
            "note": "7th Kyu Advanced — Blue Belt with 1 Stripe: All previous techniques to be performed whilst moving in stances. Kata: Pinan Sono Ichi — Safety and Security Exercise 1.",
            "groups": [
              {
                "name": "Stances",
                "items": [
                  {
                    "jp": "Neko Ashi Dachi",
                    "en": "Cat Stance",
                    "img": "syl/blue-belt-7th-kyu-01.webp"
                  }
                ]
              },
              {
                "name": "Hand Position",
                "items": [
                  {
                    "jp": "Tettsui",
                    "en": "Hammer Fist",
                    "img": "syl/blue-belt-7th-kyu-02.webp"
                  },
                  {
                    "jp": "Shuto",
                    "en": "Knife Hand",
                    "img": "syl/blue-belt-7th-kyu-03.webp"
                  }
                ]
              },
              {
                "name": "Strikes",
                "items": [
                  {
                    "jp": "Tetsui Oroshi Ganmen Uchi",
                    "en": "Hammer Fist Descending on to Face",
                    "img": "syl/blue-belt-7th-kyu-04.webp"
                  },
                  {
                    "jp": "Tetsui Kome Kame",
                    "en": "Hammer Fist to Temple",
                    "img": "syl/blue-belt-7th-kyu-05.webp"
                  },
                  {
                    "jp": "Tetsui Hizo Uchi",
                    "en": "Hammer Fist to Spleen",
                    "img": "syl/blue-belt-7th-kyu-06.webp"
                  },
                  {
                    "jp": "Tetsui Mae Yoku Uchi Jodan",
                    "en": "Upper Hammer Fist to Side",
                    "img": "syl/blue-belt-7th-kyu-07.webp"
                  },
                  {
                    "jp": "Tetsui Mae Yoku Uchi Chudan",
                    "en": "Middle Hammer Fist to Side",
                    "img": "syl/blue-belt-7th-kyu-08.webp"
                  },
                  {
                    "jp": "Tetsui Maae Yoku Uchi Gedan",
                    "en": "Lower Hammer Fist to Side",
                    "img": "syl/blue-belt-7th-kyu-09.webp"
                  }
                ]
              },
              {
                "name": "Blocks",
                "items": [
                  {
                    "jp": "Seiken Mawashi Gedan Barai",
                    "en": "Sweeping Lower Block",
                    "img": "syl/blue-belt-7th-kyu-10.webp"
                  },
                  {
                    "jp": "Shuto Mawashi Uke",
                    "en": "Knife Hand Circular Block",
                    "img": "syl/blue-belt-7th-kyu-11.webp"
                  }
                ]
              },
              {
                "name": "Foot Positions",
                "items": [
                  {
                    "jp": "Teisoku",
                    "en": "Arch of the Foot",
                    "img": "syl/blue-belt-7th-kyu-12.webp"
                  },
                  {
                    "jp": "Heisoku",
                    "en": "Instep of the Foot (toes bunched into fist)",
                    "img": "syl/blue-belt-7th-kyu-13.webp"
                  }
                ]
              },
              {
                "name": "Kicks",
                "items": [
                  {
                    "jp": "Mae Keage Chusoku",
                    "en": "Rising Front Kick with the ball of the foot",
                    "img": "syl/blue-belt-7th-kyu-14.webp"
                  },
                  {
                    "jp": "Soto Mawashi Keage Teisoku",
                    "en": "Circular Rising Kick with the Arch of the Foot (outside to inside)",
                    "img": "syl/blue-belt-7th-kyu-15.webp"
                  },
                  {
                    "jp": "Uchi Mawashi Keage Heisoku",
                    "en": "Circular Rising Kick with the Instep of the Foot (inside to outside)",
                    "img": "syl/blue-belt-7th-kyu-16.webp"
                  }
                ]
              },
              {
                "name": "Renraku",
                "items": [
                  {
                    "jp": "Renraku 1",
                    "en": "Gyaku Tsuki Cover, Mae Geri Chudan off the back foot, Seikan Gyaku Tsuki, pull back and cover",
                    "img": ""
                  },
                  {
                    "jp": "Renraku 2",
                    "en": "Push forward, Chudan Soto Uke, Seikan Mae Gedan Barai, Seikan Gyaku Tsuki, pull back and cover",
                    "img": ""
                  }
                ]
              }
            ]
          }
        ]
      },
      "yellow": {
        "grades": [
          {
            "id": "light-yellow-belt-6th-kyu",
            "label": "Light Yellow",
            "sub": "6th Kyu",
            "title": "Light Yellow Belt — 6th Kyu",
            "fitness": "40 Push-ups, 40 Sit-ups & 40 Squats",
            "note": "6th Kyu Advanced — Light Yellow Belt with 1 Stripe: All previous techniques to be performed whilst moving in stances. Kata: Pinan Sono Ni — Safety and Security Exercise 2.",
            "groups": [
              {
                "name": "Stances",
                "items": [
                  {
                    "jp": "Tsuru Ashi Dachi",
                    "en": "Crane Stance",
                    "img": "syl/light-yellow-belt-6th-kyu-01.webp"
                  }
                ]
              },
              {
                "name": "Hand Positions",
                "items": [
                  {
                    "jp": "Uraken",
                    "en": "Back Fist",
                    "img": "syl/light-yellow-belt-6th-kyu-02.webp"
                  },
                  {
                    "jp": "Nihon Nukite",
                    "en": "2 Finger Spearhand",
                    "img": "syl/light-yellow-belt-6th-kyu-03.webp"
                  },
                  {
                    "jp": "Yonhon Nukite",
                    "en": "4 Finger Spearhand",
                    "img": "syl/light-yellow-belt-6th-kyu-04.webp"
                  }
                ]
              },
              {
                "name": "Strikes",
                "items": [
                  {
                    "jp": "Uraken Shomen Ganmen Uchi",
                    "en": "Back Fist to Front of Face",
                    "img": "syl/light-yellow-belt-6th-kyu-05.webp"
                  },
                  {
                    "jp": "Uraken Sayu Ganmen Uchi",
                    "en": "Back Fist to Side of Face",
                    "img": "syl/light-yellow-belt-6th-kyu-06.webp"
                  },
                  {
                    "jp": "Uraken Hizo Uchi",
                    "en": "Back Fist to Spleen",
                    "img": "syl/light-yellow-belt-6th-kyu-07.webp"
                  },
                  {
                    "jp": "Uraken Oroshi Ganmen Uchi",
                    "en": "Back Fist Descending to Face",
                    "img": "syl/light-yellow-belt-6th-kyu-08.webp"
                  },
                  {
                    "jp": "Uraken Mawashi Ganmen Uchi",
                    "en": "Back Fist Strike to the Side of the Head",
                    "img": "syl/light-yellow-belt-6th-kyu-09.webp"
                  },
                  {
                    "jp": "Nihon Nukite (Me Tsuki)",
                    "en": "2 Finger Spearhand Strike to Eyes",
                    "img": "syl/light-yellow-belt-6th-kyu-10.webp"
                  },
                  {
                    "jp": "Yonhon Nukite Jodan",
                    "en": "Upper 4 Finger Spearhand Strike",
                    "img": "syl/light-yellow-belt-6th-kyu-11.webp"
                  },
                  {
                    "jp": "Yonhon Nukite Chudan",
                    "en": "Middle 4 Finger Spearhand Strike",
                    "img": "syl/light-yellow-belt-6th-kyu-12.webp"
                  }
                ]
              },
              {
                "name": "Blocks",
                "items": [
                  {
                    "jp": "Seiken Juji Uke Jodan",
                    "en": "Upper Crossed or X Shaped Block",
                    "img": "syl/light-yellow-belt-6th-kyu-13.webp"
                  },
                  {
                    "jp": "Seiken Juji Uke Gedan",
                    "en": "Lower Crossed or X Shaped Block",
                    "img": "syl/light-yellow-belt-6th-kyu-14.webp"
                  }
                ]
              },
              {
                "name": "Foot Position",
                "items": [
                  {
                    "jp": "Sokuto",
                    "en": "Foot Edge with Big Toe Pulled Up",
                    "img": "syl/light-yellow-belt-6th-kyu-15.webp"
                  }
                ]
              },
              {
                "name": "Kicks",
                "items": [
                  {
                    "jp": "Gedan Mawashi Geri Haisoku",
                    "en": "Lower Roundhouse Kick with Instep of the Foot",
                    "img": "syl/light-yellow-belt-6th-kyu-16.webp"
                  },
                  {
                    "jp": "Gedan Mawashi Geri Chuoku",
                    "en": "Lower Roundhouse Kick with the Ball of the Foot",
                    "img": "syl/light-yellow-belt-6th-kyu-17.webp"
                  },
                  {
                    "jp": "Kansetsu Geri (Sokuto)",
                    "en": "Knee Joint Kick",
                    "img": "syl/light-yellow-belt-6th-kyu-18.webp"
                  },
                  {
                    "jp": "Chudan Yoku Geri (Sokuto)",
                    "en": "Middle Side Kick with Foot Edge",
                    "img": "syl/light-yellow-belt-6th-kyu-19.webp"
                  }
                ]
              }
            ]
          },
          {
            "id": "yellow-belt-5th-kyu",
            "label": "Yellow",
            "sub": "5th Kyu",
            "title": "Yellow Belt — 5th Kyu",
            "fitness": "40 Push-ups, 40 Sit-ups & 40 Squats",
            "note": "5th Kyu Advanced — Yellow Belt with 1 Stripe: All previous techniques to be performed whilst moving in stances. Kata: Pinan Sono San — Safety and Security Exercise 3. Belt image on website: belts-yellow.",
            "groups": [
              {
                "name": "Stances",
                "items": [
                  {
                    "jp": "Moro Ashi Dachi",
                    "en": "One Foot Forward Stance",
                    "img": "syl/yellow-belt-5th-kyu-01.webp"
                  }
                ]
              },
              {
                "name": "Hand Positions",
                "items": [
                  {
                    "jp": "Hiji",
                    "en": "Elbow",
                    "img": "syl/yellow-belt-5th-kyu-02.webp"
                  },
                  {
                    "jp": "Shotei",
                    "en": "Palm Heel Hand",
                    "img": "syl/yellow-belt-5th-kyu-03.webp"
                  }
                ]
              },
              {
                "name": "Strikes",
                "items": [
                  {
                    "jp": "Jodan Hiji Ate",
                    "en": "Upper Elbow Strike",
                    "img": "syl/yellow-belt-5th-kyu-04.webp"
                  },
                  {
                    "jp": "Shotei Uchi Jodan",
                    "en": "Upper Palm Heel Hand Strike",
                    "img": "syl/yellow-belt-5th-kyu-05.webp"
                  },
                  {
                    "jp": "Shotei Uchi Chudan",
                    "en": "Middle Palm Heel Hand Strike",
                    "img": "syl/yellow-belt-5th-kyu-06.webp"
                  },
                  {
                    "jp": "Shotei Uchi Gedan",
                    "en": "Lower Palm Heel Hand Strike",
                    "img": "syl/yellow-belt-5th-kyu-07.webp"
                  }
                ]
              },
              {
                "name": "Blocks",
                "items": [
                  {
                    "jp": "Shotei Uke Jodan",
                    "en": "Upper Palm Heel Hand Block",
                    "img": "syl/yellow-belt-5th-kyu-08.webp"
                  },
                  {
                    "jp": "Shotei Uke Chudan",
                    "en": "Middle Palm Heel Hand Block",
                    "img": "syl/yellow-belt-5th-kyu-09.webp"
                  },
                  {
                    "jp": "Shotei Uke Gedan",
                    "en": "Lower Palm Heel Hand Block",
                    "img": "syl/yellow-belt-5th-kyu-10.webp"
                  }
                ]
              },
              {
                "name": "Kicks",
                "items": [
                  {
                    "jp": "Mawashi Geri Chudan Haisoku",
                    "en": "Middle Roundhouse Kick with Instep of Foot",
                    "img": "syl/yellow-belt-5th-kyu-11.webp"
                  },
                  {
                    "jp": "Mawashi Geri Chudan Chusoku",
                    "en": "Middle Roundhouse Kick with Ball of Foot",
                    "img": "syl/yellow-belt-5th-kyu-12.webp"
                  },
                  {
                    "jp": "Ushiro Geri Chudan (Method 1)",
                    "en": "Middle Back Kick — Step across, spin on stepping foot, kick",
                    "img": "syl/yellow-belt-5th-kyu-13.webp"
                  },
                  {
                    "jp": "Ushiro Geri Chudan (Method 2)",
                    "en": "Middle Back Kick — Spin, kick",
                    "img": "syl/yellow-belt-5th-kyu-14.webp"
                  },
                  {
                    "jp": "Ushiro Geri Chudan (Method 3)",
                    "en": "Middle Back Kick — Back foot steps through, kick",
                    "img": "syl/yellow-belt-5th-kyu-15.webp"
                  }
                ]
              },
              {
                "name": "Renraku",
                "items": [
                  {
                    "jp": "Renraku (5th Kyu)",
                    "en": "Gyaku Tsuki Chudan Cover, Mae Geri Chudan, Yoko Geri Chudan, Ushiro Geri Chudan, Gyaku Tsuki Chudan, pull back and cover",
                    "img": ""
                  }
                ]
              }
            ]
          }
        ]
      },
      "green": {
        "grades": [
          {
            "id": "light-green-belt-4th-kyu",
            "label": "Light Green",
            "sub": "4th Kyu",
            "title": "Light Green Belt — 4th Kyu",
            "fitness": "50 Push-ups, 50 Sit-ups & 50 Squats",
            "note": "4th Kyu Advanced — Light Green Belt with 1 Stripe: All previous techniques to be performed whilst moving in stances. Kata: Sanchin No Kata — Three Battles.",
            "groups": [
              {
                "name": "Stances",
                "items": [
                  {
                    "jp": "Heisoku Dachi",
                    "en": "Parallel Closed Stance",
                    "img": "syl/light-green-belt-4th-kyu-01.webp"
                  },
                  {
                    "jp": "Heiko Dachi",
                    "en": "Parallel Open Stance",
                    "img": "syl/light-green-belt-4th-kyu-02.webp"
                  }
                ]
              },
              {
                "name": "Hand Position",
                "items": [
                  {
                    "jp": "Shuto",
                    "en": "Knife Hand",
                    "img": "syl/light-green-belt-4th-kyu-03.webp"
                  }
                ]
              },
              {
                "name": "Strikes",
                "items": [
                  {
                    "jp": "Shuto Sakotsu Uchi",
                    "en": "Knife Hand Strike to Collar Bone",
                    "img": "syl/light-green-belt-4th-kyu-04.webp"
                  },
                  {
                    "jp": "Shuto Yoko Ganmen Uchi",
                    "en": "Knife Hand Strike to Temple",
                    "img": "syl/light-green-belt-4th-kyu-05.webp"
                  },
                  {
                    "jp": "Shuto Uchi Komi",
                    "en": "Knife Hand to Solar Plexus",
                    "img": "syl/light-green-belt-4th-kyu-06.webp"
                  },
                  {
                    "jp": "Shuto Hizo Uchi",
                    "en": "Knife Hand to Spleen",
                    "img": "syl/light-green-belt-4th-kyu-07.webp"
                  },
                  {
                    "jp": "Shuto Jodan Uchi Uchi",
                    "en": "Knife Hand Upper Inside Strike",
                    "img": "syl/light-green-belt-4th-kyu-08.webp"
                  }
                ]
              },
              {
                "name": "Blocks",
                "items": [
                  {
                    "jp": "Shuto Jodan Uchi Uke",
                    "en": "Knife Hand upper inside Block",
                    "img": "syl/light-green-belt-4th-kyu-09.webp"
                  },
                  {
                    "jp": "Shuto Jodan Uke",
                    "en": "Knife Hand Upper Block",
                    "img": "syl/light-green-belt-4th-kyu-10.webp"
                  },
                  {
                    "jp": "Shuto Chudan Uchi Uke",
                    "en": "Middle Knife Hand Inside to Outside Block",
                    "img": "syl/light-green-belt-4th-kyu-11.webp"
                  },
                  {
                    "jp": "Shuto Chudan Soto Uke",
                    "en": "Middle Knife Hand Outside to Inside Block",
                    "img": "syl/light-green-belt-4th-kyu-12.webp"
                  },
                  {
                    "jp": "Shuto Mae Gedan Barai",
                    "en": "Lower Knife Hand Sweeping Block",
                    "img": "syl/light-green-belt-4th-kyu-13.webp"
                  },
                  {
                    "jp": "Shuto Mawashi Uke in Sanchin Dachi",
                    "en": "Front Knife Hand Roundhouse Block",
                    "img": "syl/light-green-belt-4th-kyu-14.webp"
                  }
                ]
              },
              {
                "name": "Kicks",
                "items": [
                  {
                    "jp": "Jodan Mawashi Geri Haisoku",
                    "en": "Upper Roundhouse Kick with Instep",
                    "img": "syl/light-green-belt-4th-kyu-15.webp"
                  },
                  {
                    "jp": "Jodan Mawashi Geri Chusoku",
                    "en": "Upper Roundhouse Kick with the Ball of the Foot",
                    "img": "syl/light-green-belt-4th-kyu-16.webp"
                  },
                  {
                    "jp": "Jodan Yoko Geri (Sokuto)",
                    "en": "Upper Side Kick with Foot Edge",
                    "img": "syl/light-green-belt-4th-kyu-17.webp"
                  },
                  {
                    "jp": "Jodan Ushiro Geri (Sokuto)",
                    "en": "Upper Back Kick",
                    "img": "syl/light-green-belt-4th-kyu-18.webp"
                  }
                ]
              }
            ]
          },
          {
            "id": "green-belt-3rd-kyu",
            "label": "Green",
            "sub": "3rd Kyu",
            "title": "Green Belt — 3rd Kyu",
            "fitness": "50 Push-ups, 50 Sit-ups & 50 Squats",
            "note": "3rd Kyu Advanced — Green Belt with 1 Stripe: All previous techniques to be performed whilst moving in stances. Kata: Pinan Sono Yon — Safety and Security Exercise 4. Belt image on website: belts-green.",
            "groups": [
              {
                "name": "Stances",
                "items": [
                  {
                    "jp": "Kake Dachi",
                    "en": "Hooked stance",
                    "img": "syl/green-belt-3rd-kyu-01.webp"
                  }
                ]
              },
              {
                "name": "Hand Position",
                "items": [
                  {
                    "jp": "Hiji",
                    "en": "Elbow",
                    "img": "syl/green-belt-3rd-kyu-02.webp"
                  }
                ]
              },
              {
                "name": "Strikes",
                "items": [
                  {
                    "jp": "Chudan Hiji Ate",
                    "en": "Middle Elbow Strike",
                    "img": "syl/green-belt-3rd-kyu-03.webp"
                  },
                  {
                    "jp": "Chudan Mae Hiji Ate",
                    "en": "Middle Front Elbow Strike",
                    "img": "syl/green-belt-3rd-kyu-04.webp"
                  },
                  {
                    "jp": "Jodan Age Hiji Ate",
                    "en": "Upper Rising Elbow Strike",
                    "img": "syl/green-belt-3rd-kyu-05.webp"
                  },
                  {
                    "jp": "Chudan Age Hiji Ate",
                    "en": "Middle Rising Elbow Strike",
                    "img": "syl/green-belt-3rd-kyu-06.webp"
                  },
                  {
                    "jp": "Ushiro Hiji Ate",
                    "en": "Rear Elbow Strike",
                    "img": "syl/green-belt-3rd-kyu-07.webp"
                  },
                  {
                    "jp": "Oroshi Hiji Ate",
                    "en": "Descending Elbow Strike",
                    "img": "syl/green-belt-3rd-kyu-08.webp"
                  }
                ]
              },
              {
                "name": "Blocks",
                "items": [
                  {
                    "jp": "Shuto Juji Uke Jodan",
                    "en": "Upper Knife Hand Crossed or X Shaped Block",
                    "img": "syl/green-belt-3rd-kyu-09.webp"
                  },
                  {
                    "jp": "Shuto Juji Uke Gedan",
                    "en": "Knife Hand Crossed or X Shaped Block",
                    "img": "syl/green-belt-3rd-kyu-10.webp"
                  }
                ]
              },
              {
                "name": "Foot Position",
                "items": [
                  {
                    "jp": "Kakato",
                    "en": "Heel Kick",
                    "img": "syl/green-belt-3rd-kyu-11.webp"
                  }
                ]
              },
              {
                "name": "Kicks",
                "items": [
                  {
                    "jp": "Mae Kakato Geri Jodan",
                    "en": "Upper Front Heel Kick",
                    "img": "syl/green-belt-3rd-kyu-12.webp"
                  },
                  {
                    "jp": "Mae Kakato Geri Chudan",
                    "en": "Middle Front Heel Kick",
                    "img": "syl/green-belt-3rd-kyu-13.webp"
                  },
                  {
                    "jp": "Mae Kakato Geri Gedan",
                    "en": "Lower Front Heel Kick",
                    "img": "syl/green-belt-3rd-kyu-14.webp"
                  },
                  {
                    "jp": "Ago Geri",
                    "en": "Jaw kick",
                    "img": "syl/green-belt-3rd-kyu-15.webp"
                  }
                ]
              }
            ]
          }
        ]
      },
      "brown": {
        "grades": [
          {
            "id": "2nd-kyu-1st-brown-belt",
            "label": "Brown",
            "sub": "2nd Kyu",
            "title": "2nd Kyu — 1st Brown Belt",
            "fitness": "70 Push-ups, 70 Sit-ups & 70 Squats",
            "note": "",
            "groups": [
              {
                "name": "Strikes",
                "items": [
                  {
                    "jp": "Jodan Hiraken Tsuki",
                    "en": "Upper flat fist punch (throat)",
                    "img": ""
                  },
                  {
                    "jp": "Chudan Hiraken Tsuki",
                    "en": "Middle flat fist punch (solar plexus)",
                    "img": ""
                  },
                  {
                    "jp": "Hiraken Oroshi Uchi",
                    "en": "Descending flat fist strike (across face)",
                    "img": ""
                  },
                  {
                    "jp": "Hiraken Mawashi Uchi",
                    "en": "Roundhouse flat fist strike (ear)",
                    "img": ""
                  },
                  {
                    "jp": "Haisho Jodan",
                    "en": "Upper backhand (jaw)",
                    "img": ""
                  },
                  {
                    "jp": "Haisho Chudan",
                    "en": "Lower backhand (solar plexus)",
                    "img": ""
                  },
                  {
                    "jp": "Ago Jodan Tsuki",
                    "en": "Rising upper punch (upper cut to jaw)",
                    "img": ""
                  }
                ]
              },
              {
                "name": "Blocks",
                "items": [
                  {
                    "jp": "Koken Uke Jodan",
                    "en": "Upper Wrist top block",
                    "img": ""
                  },
                  {
                    "jp": "Koken Uke Chudan",
                    "en": "Middle Wrist top block",
                    "img": ""
                  },
                  {
                    "jp": "Koken Uke Gedan",
                    "en": "Lower Wrist top block",
                    "img": ""
                  }
                ]
              },
              {
                "name": "Kicks",
                "items": [
                  {
                    "jp": "Tobi Nidan Geri",
                    "en": "Jumping double kick",
                    "img": ""
                  },
                  {
                    "jp": "Tobi Mae Geri (Method 1)",
                    "en": "Standing Jumping Front Kick",
                    "img": ""
                  },
                  {
                    "jp": "Tobi Mae Geri (Method 2)",
                    "en": "Jumping front kick",
                    "img": ""
                  },
                  {
                    "jp": "Tobi Mae Geri (Method 3)",
                    "en": "Travelling Jumping front kick",
                    "img": ""
                  }
                ]
              },
              {
                "name": "Renraku",
                "items": [
                  {
                    "jp": "Renraku (2nd Kyu)",
                    "en": "Step back Mae Gedan Barai, slide forward Ago Uchi, step, Mae Geri, Jodan Mawashi Geri, Ushiro Geri, Mae Gedan Barai, Gyaku Tsuki, Pull back and cover.",
                    "img": ""
                  }
                ]
              },
              {
                "name": "Kata",
                "items": [
                  {
                    "jp": "Pinan Sono Go",
                    "en": "Safety and security exercise 5",
                    "img": ""
                  },
                  {
                    "jp": "Gekisai Dai",
                    "en": "Attack and Destroy",
                    "img": ""
                  }
                ]
              }
            ]
          },
          {
            "id": "1st-kyu-2nd-brown-belt",
            "label": "Brown",
            "sub": "1st Kyu",
            "title": "1st Kyu — 2nd Brown Belt",
            "fitness": "80 Push-ups, 80 Sit-ups & 80 Squats",
            "note": "",
            "groups": [
              {
                "name": "Strikes",
                "items": [
                  {
                    "jp": "Jodan Ryutoken Tsuki",
                    "en": "Dragons head fist strike to cheek",
                    "img": ""
                  },
                  {
                    "jp": "Chudan Ryutoken Tsuki",
                    "en": "Dragons head fist strike to ribs",
                    "img": ""
                  },
                  {
                    "jp": "Naykayubi Ippon Ken Jodan",
                    "en": "Middle finger knuckle fist strike to throat",
                    "img": ""
                  },
                  {
                    "jp": "Naykayubi Ippon Ken Chudan",
                    "en": "Middle finger knuckle fist strike to body",
                    "img": ""
                  },
                  {
                    "jp": "Oyayubi Ippon Ken Jodan",
                    "en": "Thumb knuckle fist to temple",
                    "img": ""
                  },
                  {
                    "jp": "Oyayabi Ippon Ken Chudan",
                    "en": "Thumb knuckle fist to ribs",
                    "img": ""
                  }
                ]
              },
              {
                "name": "Blocks",
                "items": [
                  {
                    "jp": "Kake Uke Jodan",
                    "en": "Upper hooked block",
                    "img": ""
                  },
                  {
                    "jp": "Chudan Haito Uchi Uke",
                    "en": "Middle inner knife hand block",
                    "img": ""
                  }
                ]
              },
              {
                "name": "Kicks",
                "items": [
                  {
                    "jp": "Jodan Uchi Haisoku Geri",
                    "en": "Upper inside instep kick to jaw",
                    "img": ""
                  },
                  {
                    "jp": "Oroshi Uchi Kakato Geri",
                    "en": "Descending inside to outside axe heel kick",
                    "img": ""
                  },
                  {
                    "jp": "Oroshi Soto Kakato Geri",
                    "en": "Descending outside to inside axe heel kick",
                    "img": ""
                  },
                  {
                    "jp": "Tobi Yoko Geri",
                    "en": "Jumping side kick",
                    "img": ""
                  }
                ]
              },
              {
                "name": "Renraku",
                "items": [
                  {
                    "jp": "Renraku 1 (1st Kyu)",
                    "en": "Seikan Oi Tsuki, Seikan Gyaku Tsuki, Seikan Oi Tsuki, Shita tsuki, pull back and cover (with facial cover)",
                    "img": ""
                  },
                  {
                    "jp": "Renraku 2 (1st Kyu)",
                    "en": "Front leg Mawashi Geri, Seikan Oi Tsuki, Seikan Gyaku Tsuki, Back leg Mawashi Geri",
                    "img": ""
                  }
                ]
              },
              {
                "name": "Kata",
                "items": [
                  {
                    "jp": "Yantsu",
                    "en": "3 Defenses",
                    "img": ""
                  },
                  {
                    "jp": "Tsuki No Kata",
                    "en": "Punching Kata",
                    "img": ""
                  }
                ]
              }
            ]
          }
        ]
      },
      "dan1": {
        "grades": [
          {
            "id": "shodan-1st-dan-black-belt-i",
            "label": "Black",
            "sub": "Shodan, 1st Dan",
            "title": "Shodan — 1st Dan Black Belt I",
            "fitness": "100 Push-ups, 100 Sit-ups & 100 Squats",
            "note": "",
            "groups": [
              {
                "name": "Strikes",
                "items": [
                  {
                    "jp": "Morote Haito Uchi Jodan",
                    "en": "Upper double inner knife hand strike",
                    "img": ""
                  },
                  {
                    "jp": "Morote Haito Uchi Chudan",
                    "en": "Middle double inner knife hand strike",
                    "img": ""
                  },
                  {
                    "jp": "Haito Uchi Jodan",
                    "en": "Upper inner knife hand strike",
                    "img": ""
                  },
                  {
                    "jp": "Haito Uchi Chudan",
                    "en": "Middle inner knife hand strike",
                    "img": ""
                  },
                  {
                    "jp": "Haito Uchi Gedan",
                    "en": "Lower inner knife hand strike",
                    "img": ""
                  }
                ]
              },
              {
                "name": "Blocks",
                "items": [
                  {
                    "jp": "Morote Kake Uke Jodan",
                    "en": "Assisted hooked block",
                    "img": ""
                  },
                  {
                    "jp": "Osae Uke",
                    "en": "Block down with palm of hand",
                    "img": ""
                  }
                ]
              },
              {
                "name": "Kicks",
                "items": [
                  {
                    "jp": "Kake Geri Kakato Jodan & Chudan",
                    "en": "Backwards rotating heel kick",
                    "img": ""
                  },
                  {
                    "jp": "Kake Geri Chusoku Jodan & Chudan",
                    "en": "Reverse heel kick",
                    "img": ""
                  },
                  {
                    "jp": "Ushiro Mawashi Geri Jodan, Chudan & Gedan",
                    "en": "Backwards rotating kick",
                    "img": ""
                  }
                ]
              },
              {
                "name": "Renraku",
                "items": [
                  {
                    "jp": "Renraku (Shodan)",
                    "en": "Gedan Mawashi Geri, Jodan Ushiro Mawashi Geri, Jodan Mae Geri, Jodan Mawashi Geri, Jodan Ushiro Mawashi Geri",
                    "img": ""
                  }
                ]
              },
              {
                "name": "Kata",
                "items": [
                  {
                    "jp": "Tensho",
                    "en": "Revolving Hands",
                    "img": ""
                  },
                  {
                    "jp": "Saiha",
                    "en": "Extreme Destruction / Tsunami",
                    "img": ""
                  },
                  {
                    "jp": "Taikyoku Ichi, Ni & San in Ura",
                    "en": "Taikyoku 1, 2 & 3 in Ura (spinning)",
                    "img": ""
                  }
                ]
              }
            ]
          }
        ]
      },
      "dan2": {
        "grades": [
          {
            "id": "nidan-2nd-dan-black-belt-ii",
            "label": "Black",
            "sub": "Nidan, 2nd Dan",
            "title": "Nidan — 2nd Dan Black Belt II",
            "fitness": "100 Push-ups, 100 Sit-ups & 100 Squats",
            "note": "",
            "groups": [
              {
                "name": "Strikes",
                "items": [
                  {
                    "jp": "Toho Uchi Jodan",
                    "en": "Sword peak hand strike",
                    "img": ""
                  },
                  {
                    "jp": "Keiko Uchi",
                    "en": "Chicken beak strike",
                    "img": ""
                  },
                  {
                    "jp": "Ippon Nukite",
                    "en": "Single finger spear hand strike",
                    "img": ""
                  }
                ]
              },
              {
                "name": "Blocks",
                "items": [
                  {
                    "jp": "Hiji Uke Chudan",
                    "en": "Middle shoulder block",
                    "img": ""
                  },
                  {
                    "jp": "Shotei Morote Gedan Uke",
                    "en": "Lower double palm heel block",
                    "img": ""
                  },
                  {
                    "jp": "Shuto Morote Gedan Uke",
                    "en": "Lower double knife edge block",
                    "img": ""
                  }
                ]
              },
              {
                "name": "Kicks",
                "items": [
                  {
                    "jp": "Tobi Mawashi Geri",
                    "en": "Jumping rotating kick",
                    "img": ""
                  },
                  {
                    "jp": "Tobi Ushiro Geri",
                    "en": "Jumping backwards kick",
                    "img": ""
                  },
                  {
                    "jp": "Tobi Ushiro Mawashi Geri",
                    "en": "Jumping reverse rotating kick",
                    "img": ""
                  },
                  {
                    "jp": "Age Kakato Ushiro Geri",
                    "en": "Backwards heel kick",
                    "img": ""
                  }
                ]
              },
              {
                "name": "Kata",
                "items": [
                  {
                    "jp": "Kanku Dai",
                    "en": "Rising Sun",
                    "img": ""
                  },
                  {
                    "jp": "Gekisai Sho",
                    "en": "Attack and Destroy (Small)",
                    "img": ""
                  },
                  {
                    "jp": "Pinan Sono Ichi in Ura",
                    "en": "Pinan Sono Ichi in Ura (spinning)",
                    "img": ""
                  }
                ]
              }
            ]
          }
        ]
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
