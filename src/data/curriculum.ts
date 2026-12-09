/**
 * Curriculum catalog: real course titles + lesson topic banks
 * used to generate full study text for every program/tier/course.
 */

export type LessonTemplate = {
  title: string;
  body: string[];
  keyPoints?: string[];
  practice?: string;
  remember?: string;
};

export type CourseTemplate = {
  title: string;
  description: string;
  lessons: LessonTemplate[];
};

const vedicCardsFoundation: CourseTemplate[] = [
  {
    title: "Introduction to the Vedic Card System",
    description: "Origins, philosophy, and how cards encode planets, houses, and elements.",
    lessons: [
      {
        title: "What Are Vedic Cards?",
        body: [
          "Vedic Cards are a symbolic language that maps classical Jyotish principles onto a portable, visual medium. Each card is not a fortune-telling token; it is a structured carrier of planetary, house, elemental, and nakshatra information.",
          "The system rests on the same foundations as the birth chart: the nine grahas (planets including Rahu and Ketu), the twelve bhavas (houses), the five mahabhutas (elements), and the twenty-seven nakshatras. A card reading is a way of activating and relating these factors without requiring a full chart calculation at every step.",
          "Historically, symbolic cards and lots appear in several Indian traditions of divination and teaching. The modern Vedic Card curriculum organises that symbolism into a clear syllabus: first the building blocks (planets, houses, elements), then combinations, then spreads, then professional interpretation.",
        ],
        keyPoints: [
          "Cards encode Jyotish factors — they are not separate from astrology.",
          "Nine grahas, twelve houses, five elements, and nakshatras form the base set.",
          "Study order: single-card meaning → combinations → spreads → case work.",
        ],
        practice: "List the nine grahas from memory and write one keyword for each. Compare with the standard list in the next lesson.",
        remember: "A card is a symbol of a Jyotish factor. Accuracy comes from knowing the factor, not from memorising slogans alone.",
      },
      {
        title: "The Nine Planetary Cards",
        body: [
          "The nine planetary cards correspond to the Navagraha: Surya (Sun), Chandra (Moon), Mangala (Mars), Budha (Mercury), Guru (Jupiter), Shukra (Venus), Shani (Saturn), Rahu, and Ketu.",
          "Surya rules soul, authority, father, government, and vitality. Chandra rules mind, mother, emotions, and public. Mangala rules energy, siblings, land, and conflict. Budha rules intellect, speech, trade, and analysis. Guru rules wisdom, teachers, children, and expansion. Shukra rules relationships, arts, luxury, and vehicles. Shani rules discipline, delay, labour, and longevity. Rahu rules obsession, foreign, amplification, and unconventional paths. Ketu rules detachment, past-life residue, spirituality, and sudden cuts.",
          "When a planetary card appears in a reading, first recall its natural significations (naisargika karakatva), then modify by house context if a house card is also present, and by elemental colour if an element card is present.",
        ],
        keyPoints: [
          "Navagraha = Sun, Moon, Mars, Mercury, Jupiter, Venus, Saturn, Rahu, Ketu.",
          "Start every planetary card with its natural karaka meanings.",
          "Context (house + element + neighbouring cards) refines the message.",
        ],
        practice: "Draw or write nine cards. For each, write: one body part, one relative, one profession, one psychological trait.",
        remember: "Planet first, then house, then element — that order keeps interpretations stable.",
      },
      {
        title: "The Twelve House Cards",
        body: [
          "House cards represent the twelve bhavas of the horoscope. They show the life area in which a planetary or elemental force is operating.",
          "1st house: self, body, appearance, vitality. 2nd: wealth, speech, family, food. 3rd: courage, siblings, short travel, skills. 4th: home, mother, property, emotional base. 5th: intelligence, children, creativity, mantra. 6th: enemies, disease, service, debts. 7th: partnership, marriage, public dealing. 8th: longevity, transformation, occult, inheritance. 9th: dharma, father, guru, long travel, fortune. 10th: career, status, authority, karma. 11th: gains, friends, aspirations, elder siblings. 12th: loss, liberation, foreign residence, expenses, sleep.",
          "A house card alone points to the field of life under question. Combined with a planet, it shows who or what acts in that field. Combined with an element, it shows the quality of energy moving through that field.",
        ],
        keyPoints: [
          "Houses answer: which department of life?",
          "Always name the house in plain language before elaborating.",
        ],
        practice: "Take any personal question (career, relationship, health). Name the primary house and one supporting house. Justify both.",
        remember: "House = arena. Planet = actor. Element = texture of energy.",
      },
      {
        title: "The Five Element Cards",
        body: [
          "The five mahabhuta cards — Prithvi (Earth), Jala (Water), Agni (Fire), Vayu (Air), and Akasha (Space/Ether) — describe the quality of the energy in a reading.",
          "Earth: stability, body, land, material result, slow change. Water: emotion, flow, bonding, intuition, adaptability. Fire: heat, will, digestion, transformation, visibility. Air: movement, thought, communication, restlessness, breadth. Space: openness, sound, subtlety, expansion, and the container of the other four.",
          "In card work, an element card colours the planet–house pair: Mars + 10th + Fire is decisive career action; Mars + 10th + Water is career driven by emotion or care work.",
        ],
        keyPoints: [
          "Elements answer: what is the quality of the force?",
          "Element never replaces planet or house — it qualifies them.",
        ],
        practice: "For the same planet–house pair, write three one-line readings changing only the element (Fire, Water, Earth).",
        remember: "Element is the adverb of the sentence; planet is the subject; house is the object.",
      },
      {
        title: "Single-Card Reading Method",
        body: [
          "A single-card pull is the foundation skill. Ask a clear question, shuffle with intention, draw one card, and interpret in three layers: (1) literal factor, (2) question context, (3) practical advice.",
          "Example: Question — What is the main theme of this month for my work? Card — Jupiter. Literal: expansion, teaching, guidance, growth. Context: work month → growth through mentoring, learning, or ethical leadership. Advice: take the teaching role; avoid over-promising.",
          "Avoid vague language. Prefer precise Jyotish vocabulary tied to the question.",
        ],
        keyPoints: [
          "One card → three layers: factor, context, advice.",
          "Write the interpretation in one clear paragraph before elaborating.",
        ],
        practice: "Do five single-card draws for five different question types (self, money, relationship, health, decision). Write one paragraph each.",
        remember: "Clarity of question multiplies clarity of card.",
      },
    ],
  },
  {
    title: "Planetary Card Deep Dive — Luminaries and Inner Planets",
    description: "Sun, Moon, Mars, Mercury in full card language with combinations.",
    lessons: [
      {
        title: "Surya Card — Authority and Vitality",
        body: [
          "The Surya card represents the core self, vitality, father figures, government, and the will to be seen. In a reading it often marks leadership, recognition, or the need to act from centre rather than periphery.",
          "Strengthened Surya: confident decisions, healthy pride, clear hierarchy. Afflicted themes: ego friction, conflict with authority, low vitality, or identity confusion.",
          "With house cards: Surya + 10th = career visibility; Surya + 9th = father, dharma, or higher study; Surya + 1st = personal presence and health of the body-ego.",
        ],
        keyPoints: ["Surya = soul direction, father, status, vitality."],
        practice: "Write three Surya interpretations: career, health, relationship.",
        remember: "Sun shows where life asks for conscious, responsible presence.",
      },
      {
        title: "Chandra Card — Mind and Emotion",
        body: [
          "Chandra is the mind (manas), mother, public, and fluctuating emotional weather. A Chandra card answers how the person feels and what nourishes or unsettles them.",
          "Stable Chandra: emotional intelligence, care, public sympathy. Unstable themes: mood swings, dependency, over-sensitivity.",
          "Chandra + 4th = home and mother; Chandra + 7th = emotional tone of partnership; Chandra + 10th = public-facing career.",
        ],
        keyPoints: ["Chandra = mind, mother, mood, public."],
        practice: "Contrast Chandra vs Surya in a leadership question.",
        remember: "Moon shows what the mind is doing; Sun shows what the will is doing.",
      },
      {
        title: "Mangala Card — Drive and Conflict",
        body: [
          "Mangala (Mars) is energy, courage, initiative, siblings, land, tools, and conflict. The card can mean act now or watch for friction, depending on houses and elements.",
          "Constructive Mars: disciplined effort, precision, sport, protection. Destructive Mars: anger, accidents, haste, argument.",
          "Mars + 3rd = courage and skills; Mars + 6th = fighting disease or competition; Mars + 8th = surgical or crisis energy.",
        ],
        keyPoints: ["Mars = energy that can build or burn."],
        practice: "Interpret Mars in 6th, 7th, and 10th for the same querent profile.",
        remember: "Mars without direction is irritation; Mars with dharma is courage.",
      },
      {
        title: "Budha Card — Intellect and Exchange",
        body: [
          "Budha (Mercury) rules analysis, speech, trade, writing, calculation, and adaptability. The card appears when the situation needs clarity, negotiation, or skillful communication.",
          "Strong Mercury: clear contracts, learning, humour, agile problem-solving. Weak themes: nervousness, scattered attention, misleading speech.",
          "Mercury + 2nd = speech and finance literacy; Mercury + 3rd = media and short journeys; Mercury + 10th = analytical career.",
        ],
        keyPoints: ["Mercury = mind as tool: learn, explain, trade, adjust."],
        practice: "Draft a reading for Should I sign this contract? using Mercury.",
        remember: "Mercury’s gift is precision; its shadow is cleverness without integrity.",
      },
    ],
  },
  {
    title: "Planetary Card Deep Dive — Benefics and Nodes",
    description: "Jupiter, Venus, Saturn, Rahu, and Ketu as card factors.",
    lessons: [
      {
        title: "Guru Card — Wisdom and Expansion",
        body: [
          "Guru (Jupiter) is dharma, teaching, children, wealth through wisdom, and the principle of growth. The card often says: enlarge the frame, seek counsel, act ethically.",
          "Positive: mentoring, higher study, generosity. Excess: over-optimism, dogma, wasteful expansion.",
          "Jupiter + 5th = education and children; Jupiter + 9th = fortune and gurus; Jupiter + 11th = gains through networks of meaning.",
        ],
        keyPoints: ["Jupiter = meaning, ethics, growth, guidance."],
        practice: "Write a Jupiter reading for a student choosing between two courses.",
        remember: "Jupiter grows what you feed it — feed it truth.",
      },
      {
        title: "Shukra Card — Bonding and Value",
        body: [
          "Shukra (Venus) rules relationships, arts, comfort, vehicles, and the sense of value and pleasure.",
          "Healthy Venus: mutual respect, aesthetic sense, fair exchange. Shadow: indulgence, people-pleasing.",
          "Venus + 7th = partnership quality; Venus + 2nd = income and speech sweetness; Venus + 4th = comfort at home.",
        ],
        keyPoints: ["Venus = relating, valuing, enjoying, creating beauty."],
        practice: "Interpret Venus for marriage timing and business branding.",
        remember: "Venus asks: what do you truly value, and is the exchange fair?",
      },
      {
        title: "Shani Card — Structure and Time",
        body: [
          "Shani (Saturn) is time, duty, delay, labour, longevity, and the structures that outlast mood. The card rarely means no; it more often means not yet or through disciplined effort.",
          "Mature Saturn: mastery, reliability, earned authority. Heavy Saturn: fear, isolation, chronic burden.",
          "Saturn + 10th = career built slowly; Saturn + 8th = deep research; Saturn + 12th = solitude or long foreign stay.",
        ],
        keyPoints: ["Saturn = time + responsibility + structure."],
        practice: "Rewrite a harsh Saturn blocks you reading into a constructive timeline.",
        remember: "Saturn rewards what you repeat with integrity.",
      },
      {
        title: "Rahu and Ketu Cards — Desire and Release",
        body: [
          "Rahu amplifies, foreignises, and obsesses. Ketu detaches, spiritualises, and cuts. Together they are the axis of hunger and renunciation.",
          "Rahu: unconventional opportunity, foreign connection, technology, sudden rise — also confusion and ethical risk. Ketu: past-life skill, moksha orientation, sharp intuitive cuts.",
          "Never read either node as purely good or bad; read the vector of desire and the call to awareness.",
        ],
        keyPoints: ["Rahu = amplify / foreign / hunger", "Ketu = release / insight / residual mastery."],
        practice: "Draw Rahu + 10th and Ketu + 4th and write the life-direction story in five sentences.",
        remember: "Nodes show the stretch between worldly pull and inner freedom.",
      },
    ],
  },
  {
    title: "House Cards in Practice",
    description: "Reading life areas with precision using bhava cards.",
    lessons: [
      {
        title: "Self and Resources — Houses 1 and 2",
        body: [
          "House 1 is the lagna of the reading: identity, health baseline, and how the person shows up. House 2 is accumulation: money, speech, family support, and food patterns.",
          "When House 1 is central, the answer is about the querent’s stance. When House 2 is central, examine income streams, speech, and family money patterns.",
        ],
        keyPoints: ["1st = being", "2nd = having and speaking"],
        practice: "For a self-worth question, decide whether 1st or 2nd is primary.",
        remember: "Self without resources strains; resources without self-direction stagnate.",
      },
      {
        title: "Courage and Roots — Houses 3 and 4",
        body: [
          "House 3 is effort, siblings, short trips, and skills. House 4 is home, mother, land, and emotional foundation.",
          "3rd-house cards push action and practice. 4th-house cards ask about safety, belonging, and private life.",
        ],
        keyPoints: ["3rd = try and skill", "4th = settle and belong"],
        practice: "Differentiate a 3rd-house career move from a 4th-house career move.",
        remember: "Courage without roots burns out; roots without courage stagnate.",
      },
      {
        title: "Creativity and Service — Houses 5 and 6",
        body: [
          "House 5 is intelligence, romance, children, and mantra. House 6 is conflict, illness, debt, service, and daily labour.",
          "5th favours creative risk and learning. 6th favours process, medicine, contests, and competitive work.",
        ],
        keyPoints: ["5th = create", "6th = repair and serve"],
        practice: "Write opposing advice for the same job offer under 5th vs 6th.",
        remember: "Joy (5) and duty (6) both build a life; know which is speaking.",
      },
      {
        title: "Partnership and Depth — Houses 7 and 8",
        body: [
          "House 7 is the other: spouse, partner, client. House 8 is shared resources, longevity, crisis, occult, and transformation.",
          "7th makes the reading relational. 8th makes it deeper, slower, sometimes secret.",
        ],
        keyPoints: ["7th = other", "8th = shared and hidden"],
        practice: "Map a marriage question across 7th and 8th.",
        remember: "Partnership without depth is social; depth without partnership can isolate.",
      },
      {
        title: "Dharma, Status, Gains, Release — Houses 9 to 12",
        body: [
          "House 9: dharma, higher learning, father, long travel, grace. House 10: career, status, public karma. House 11: gains, networks. House 12: loss, expenditure, foreign residence, sleep, moksha.",
          "9 and 10 form the dharma-karma axis. 11 shows whether efforts pay. 12 shows what must be released.",
        ],
        keyPoints: ["9 = meaning", "10 = role", "11 = return", "12 = release"],
        practice: "Build a four-card story using 9–10–11–12 for a mid-life career change.",
        remember: "Fortune without work is theory; work without gains needs review.",
      },
    ],
  },
  {
    title: "Spreads and Layouts",
    description: "From two-card pairs to classic multi-card spreads.",
    lessons: [
      {
        title: "Two-Card and Three-Card Spreads",
        body: [
          "Two-card spreads answer binary or relational questions. Three-card spreads commonly use Past–Present–Future, or Situation–Action–Outcome.",
          "Define positions before drawing so the narrative stays disciplined.",
        ],
        keyPoints: ["Define positions before the draw."],
        practice: "Design a three-card spread for a job-change question.",
        remember: "Positions do half the interpretive work — respect them.",
      },
      {
        title: "The Five-Card Decision Spread",
        body: [
          "Layout: (1) current situation, (2) hidden factor, (3) advised action, (4) obstacle, (5) likely outcome if advice is followed.",
          "Read the spine 1–3–5 as the main story. Cards 2 and 4 are modifiers.",
        ],
        keyPoints: ["Spine = situation–action–outcome"],
        practice: "Run one five-card decision spread on a low-stakes choice.",
        remember: "Outcome cards describe trajectory, not absolute fate.",
      },
      {
        title: "Celtic Cross Adapted to Vedic Factors",
        body: [
          "Adapt Celtic Cross positions to Jyotish questions while keeping Navagraha and bhava vocabulary primary.",
          "Do not force Western tarot planet meanings onto Vedic planetary cards.",
        ],
        keyPoints: ["Adapt positions; keep Jyotish language."],
        practice: "Map ten Cross positions to the closest bhava themes.",
        remember: "Structure serves clarity.",
      },
    ],
  },
];

const vedicCardsIntermediate: CourseTemplate[] = [
  {
    title: "Combination Rules — Planet + House",
    description: "Systematic synthesis of graha and bhava cards.",
    lessons: [
      {
        title: "The Synthesis Formula",
        body: [
          "Core formula: Planet (who/what force) + House (where/which life area) + Element (how it feels/moves) = statement.",
          "Write every combination as a full sentence before expanding.",
        ],
        keyPoints: ["Sentence first, story second"],
        practice: "Create ten planet–house sentences, then add elements.",
        remember: "If you cannot say it in one sentence, the combination is not yet clear.",
      },
      {
        title: "Benefic and Malefic Colouring",
        body: [
          "Benefics tend to support growth and ease. Malefics demand effort, heat, or detachment — not bad outcomes by default.",
          "Mars in 6th can defeat illness; Saturn in 10th can build lasting career. Name the function, then the cost.",
        ],
        keyPoints: ["Function over label"],
        practice: "Describe Saturn in 7th gift and price in a marriage reading.",
        remember: "Malefic energy well-directed is often the breakthrough.",
      },
    ],
  },
  {
    title: "Timing Indicators in Card Spreads",
    description: "Using planetary nature and house cycles for rough timing.",
    lessons: [
      {
        title: "Natural Timing of Planets",
        body: [
          "Moon and Mercury suggest shorter arcs. Sun and Mars suggest weeks to months. Jupiter and Saturn describe longer arcs. Rahu/Ketu often mark abrupt turns.",
          "House context adjusts timing: 3rd and 6th speed events; 8th and 12th prolong or hide them.",
        ],
        keyPoints: ["Planet sets tempo", "House sets friction or flow"],
        practice: "Assign timing windows to five sample cards for a relocation question.",
        remember: "Cards give windows, not clock times.",
      },
    ],
  },
  {
    title: "Question Types and Card Ethics",
    description: "Matching spreads to questions and reading with responsibility.",
    lessons: [
      {
        title: "Choosing the Right Spread",
        body: [
          "Yes/no and simple advice: 1–3 cards. Process and decision: 5 cards. Life review: larger layouts.",
          "Medical, legal, and crisis topics require referrals and cautious language.",
        ],
        keyPoints: ["Match size of spread to size of question"],
        practice: "List five questions you would reframe and write the reframed version.",
        remember: "Ethical reading increases trust and accuracy.",
      },
    ],
  },
];

const vedicCardsAdvanced: CourseTemplate[] = [
  {
    title: "Nakshatra Overlay on Cards",
    description: "Adding lunar mansion nuance to planetary cards.",
    lessons: [
      {
        title: "Why Nakshatras Matter in Card Work",
        body: [
          "Nakshatras are twenty-seven lunar mansions that refine planetary expression. Moon in Rohini differs from Moon in Jyeshtha.",
          "If nakshatra data is absent, do not invent it — stay with planet and house.",
        ],
        keyPoints: ["Nakshatra = fine brush on the planetary stroke"],
        practice: "Pick three nakshatras and write how they would tint a Venus card.",
        remember: "Missing data is better than invented data.",
      },
    ],
  },
  {
    title: "Professional Case Protocol",
    description: "From intake to written report using cards.",
    lessons: [
      {
        title: "Intake, Draw, Record, Deliver",
        body: [
          "Intake: clarify question, consent, and limits. Draw: fixed positional method. Record: note card order. Interpret: sentence → paragraph → advice. Deliver: spoken summary plus optional written bullets.",
        ],
        keyPoints: ["Protocol protects both reader and querent"],
        practice: "Write a one-page intake form for your practice.",
        remember: "Consistency of method beats occasional brilliance.",
      },
    ],
  },
];

const vedicCardsMaster: CourseTemplate[] = [
  {
    title: "Integrated Chart-and-Card Method",
    description: "Using birth chart anchors to stabilise card readings.",
    lessons: [
      {
        title: "When to Open the Birth Chart",
        body: [
          "Cards excel at situational focus. The birth chart excels at lifelong patterns. Use the chart for lagna, dasha, and major yogas when the question is life-path scale.",
          "Treat tension between systems as a prompt to ask better questions.",
        ],
        keyPoints: ["Chart = climate", "Cards = weather"],
        practice: "Design a card spread that explores the current dasha theme only.",
        remember: "Chart sets the field, cards explore the moment.",
      },
    ],
  },
  {
    title: "Teaching and Mentoring with Cards",
    description: "How to transmit the system without dilution.",
    lessons: [
      {
        title: "Curriculum Design for Students",
        body: [
          "Teach in order: factors → combinations → spreads → ethics → case work. Require written single-card paragraphs before multi-card performances.",
        ],
        keyPoints: ["Sequence protects students from confusion"],
        practice: "Outline an 8-week beginner syllabus with weekly outcomes.",
        remember: "A good teacher multiplies accurate readers, not followers.",
      },
    ],
  },
];

const numerologyFoundation: CourseTemplate[] = [
  {
    title: "Foundations of Vedic Numerology",
    description: "Moolank, Bhagyank, and the logic of reducing numbers.",
    lessons: [
      {
        title: "What Vedic Numerology Studies",
        body: [
          "Vedic numerology relates numbers 1–9 to planetary forces. Moolank is from the birth day; Bhagyank from the full date of birth reduced.",
          "Number–planet map: 1 Sun, 2 Moon, 3 Jupiter, 4 Rahu, 5 Mercury, 6 Venus, 7 Ketu, 8 Saturn, 9 Mars.",
        ],
        keyPoints: ["Moolank = day reduced", "Bhagyank = full DOB reduced"],
        practice: "Calculate your Moolank and Bhagyank and write one paragraph on each.",
        remember: "Reduction is a method; meaning comes from planetary linkage.",
      },
      {
        title: "Calculating Moolank and Bhagyank",
        body: [
          "Moolank: day of month reduced to 1–9. Bhagyank: day + month + year digits reduced to 1–9.",
          "Note compound numbers before final reduction when teaching for extra nuance.",
        ],
        keyPoints: ["Show every arithmetic step"],
        practice: "Calculate for three sample DOBs and verify.",
        remember: "Arithmetic errors destroy interpretations — double-check every sum.",
      },
      {
        title: "Number–Planet Map",
        body: [
          "1–Sun leadership. 2–Moon sensitivity. 3–Jupiter wisdom. 4–Rahu innovation. 5–Mercury communication. 6–Venus harmony. 7–Ketu analysis. 8–Saturn discipline. 9–Mars energy.",
        ],
        keyPoints: ["Instant recall of 1–9 map is non-negotiable"],
        practice: "Write the map from memory twice a day for a week.",
        remember: "Number is a door; planet is the room behind it.",
      },
    ],
  },
  {
    title: "Lo Shu Grid Basics",
    description: "Placing birth digits into the 3×3 grid and reading patterns.",
    lessons: [
      {
        title: "Building the Lo Shu Grid",
        body: [
          "From the date of birth, tally how many times each digit appears and place marks in the corresponding cells of the 3×3 Lo Shu grid.",
          "Empty cells show missing qualities; repeated digits show intensified themes.",
        ],
        keyPoints: ["Grid = distribution of birth digits"],
        practice: "Build grids for yourself and two family members.",
        remember: "The grid shows emphasis, not a fixed prison.",
      },
      {
        title: "Yogas in the Grid",
        body: [
          "Certain lines and combinations are traditionally named as yogas. Study each with conditions and exceptions.",
          "Do not announce a yoga without checking supporting and missing numbers.",
        ],
        keyPoints: ["Yoga = patterned combination with defined results"],
        practice: "Identify any complete plane in your grid and write a balanced interpretation.",
        remember: "Name the yoga, then qualify it with missing numbers.",
      },
    ],
  },
];

const numerologyIntermediate: CourseTemplate[] = [
  {
    title: "Compound Numbers and Name Numbers",
    description: "Two-digit meanings and name-based calculations.",
    lessons: [
      {
        title: "Reading Compound Numbers",
        body: [
          "Before reducing 14 to 5, note that 14 carries a traditional compound meaning distinct from pure 5.",
          "Learn one reliable compound list and stick to it.",
        ],
        keyPoints: ["Compound = path; single digit = core"],
        practice: "Take compounds 10–19 and write one line each linked to their reduced planet.",
        remember: "Consistency of reference table matters.",
      },
    ],
  },
];

const numerologyAdvanced: CourseTemplate[] = [
  {
    title: "Personal Year and Pinpoint Timing",
    description: "Cycles for yearly and monthly guidance.",
    lessons: [
      {
        title: "Personal Year Calculation",
        body: [
          "Personal year = reduced sum of birth day + birth month + current year. The 1–9 result sets the annual theme.",
          "Combine with Moolank for a personalised annual note.",
        ],
        keyPoints: ["Personal year = annual planetary weather"],
        practice: "Calculate current personal year for three people.",
        remember: "Annual numbers guide emphasis; they do not erase birth numbers.",
      },
    ],
  },
];

const numerologyMaster: CourseTemplate[] = [
  {
    title: "Integrating Numerology with Jyotish",
    description: "Cross-checking numbers with dasha and chart yogas.",
    lessons: [
      {
        title: "When Numbers and Chart Agree",
        body: [
          "Agreement between a strong number theme and a matching dasha increases confidence. The chart usually carries more structural weight for life events; numbers refine yearly emphasis.",
        ],
        keyPoints: ["Chart for structure", "Numbers for cycle emphasis"],
        practice: "Find one case where personal year and current dasha planet align.",
        remember: "Integration is confirmation, not forced equality.",
      },
    ],
  },
];

const astrologyFoundation: CourseTemplate[] = [
  {
    title: "Jyotish Fundamentals",
    description: "Signs, houses, planets, and the language of the chart.",
    lessons: [
      {
        title: "The Twelve Rasis",
        body: [
          "The twelve signs from Mesha to Meena each have element, quality, and ruling planet.",
          "Memorise sign rulers: Aries/Scorpio–Mars, Taurus/Libra–Venus, Gemini/Virgo–Mercury, Cancer–Moon, Leo–Sun, Sagittarius/Pisces–Jupiter, Capricorn/Aquarius–Saturn.",
        ],
        keyPoints: ["Sign = style of expression"],
        practice: "Write element and quality for all twelve signs from memory.",
        remember: "Signs colour planets; planets activate signs.",
      },
      {
        title: "Houses as Life Departments",
        body: [
          "Houses are counted from the lagna. Strength, aspects, and lords modify every house.",
        ],
        keyPoints: ["Lagna sets house 1", "House lord placement is critical"],
        practice: "For a sample lagna, list all twelve house lords.",
        remember: "Empty house is not dead — its lord still speaks.",
      },
    ],
  },
];

const astrologyIntermediate: CourseTemplate[] = [
  {
    title: "Planetary Aspects and Yogas",
    description: "Drishti rules and major combination patterns.",
    lessons: [
      {
        title: "Special Aspects",
        body: [
          "All planets aspect the 7th. Mars also 4th and 8th; Jupiter 5th and 9th; Saturn 3rd and 10th.",
        ],
        keyPoints: ["Memorise special aspects without fail"],
        practice: "Mark Mars, Jupiter, and Saturn aspects from a chosen sign on a blank wheel.",
        remember: "Aspect = influence without occupation.",
      },
    ],
  },
];

const astrologyAdvanced: CourseTemplate[] = [
  {
    title: "Dasha Systems Overview",
    description: "Vimshottari and the logic of planetary periods.",
    lessons: [
      {
        title: "Vimshottari Logic",
        body: [
          "Vimshottari assigns planetary periods totaling 120 years based on the Moon’s nakshatra at birth. Mahadasha sets the long theme; antardasha refines it.",
          "Interpret by the planet’s chart strength, house ownership, and current transits.",
        ],
        keyPoints: ["Dasha planet activates its chart portfolio"],
        practice: "For a known birth Moon nakshatra, state the starting mahadasha planet.",
        remember: "Dasha is timing; chart is content.",
      },
    ],
  },
];

const astrologyMaster: CourseTemplate[] = [
  {
    title: "Synthesis and Client Delivery",
    description: "Building coherent narratives from multiple techniques.",
    lessons: [
      {
        title: "The Hierarchy of Evidence",
        body: [
          "Prioritise: lagna and its lord, Moon, dasha, yogas, then finer varga charts. Present findings as a coherent story with practical options.",
        ],
        keyPoints: ["Hierarchy prevents contradiction overload"],
        practice: "Write a one-page synthesis outline for a career reading.",
        remember: "The client needs a path, not a catalogue.",
      },
    ],
  },
];

const karakasFoundation: CourseTemplate[] = [
  {
    title: "Naisargika Karakas",
    description: "Natural planetary significators for life topics.",
    lessons: [
      {
        title: "Natural Significators List",
        body: [
          "Sun: soul, father, authority. Moon: mind, mother, public. Mars: siblings, courage, land. Mercury: speech, trade. Jupiter: children, wisdom. Venus: spouse, vehicles, arts. Saturn: longevity, labour. Rahu: foreign. Ketu: moksha, occult.",
          "When judging a topic, check the natural karaka as well as the house and its lord.",
        ],
        keyPoints: ["Karaka + house + lord = triangulated judgment"],
        practice: "For marriage, list Venus, 7th house, and 7th lord roles.",
        remember: "Ignoring the karaka is a common beginner error.",
      },
    ],
  },
];

const karakasIntermediate: CourseTemplate[] = [
  {
    title: "Chara Karakas",
    description: "Variable significators from planetary degrees.",
    lessons: [
      {
        title: "Atmakaraka and the Soul Significator",
        body: [
          "In the Jaimini system, the planet with the highest degrees becomes Atmakaraka — the soul indicator. Its placement describes core life lessons.",
        ],
        keyPoints: ["Atmakaraka = primary chara karaka"],
        practice: "From a sample degree list, identify Atmakaraka and Amatyakaraka.",
        remember: "Chara karakas change with the chart; naisargika do not.",
      },
    ],
  },
];

const vaastuFoundation: CourseTemplate[] = [
  {
    title: "Directions and Devatas",
    description: "The eight directions and their governing forces.",
    lessons: [
      {
        title: "Cardinal and Ordinal Directions",
        body: [
          "North (wealth), East (growth), South (structure), West (stability). Northeast is sensitive for purity; Southwest for weight and authority.",
          "Vastu analysis begins with accurate orientation, then function placement, then remedies.",
        ],
        keyPoints: ["Measure orientation before advising"],
        practice: "Sketch a square plan and label all eight directions with primary themes.",
        remember: "Wrong orientation makes every later rule unreliable.",
      },
    ],
  },
];

const palmistryFoundation: CourseTemplate[] = [
  {
    title: "Hand Shape and Major Lines",
    description: "Elementary Samudrika reading of the hand.",
    lessons: [
      {
        title: "Four Elemental Hand Types",
        body: [
          "Earth: square palm, short fingers — practical. Air: square palm, long fingers — intellectual. Fire: rectangular palm, short fingers — energetic. Water: rectangular palm, long fingers — sensitive.",
        ],
        keyPoints: ["Shape first, lines second"],
        practice: "Observe five hands and classify type with reasons.",
        remember: "Lines on an Earth hand read differently than on a Water hand.",
      },
      {
        title: "Life, Head, and Heart Lines",
        body: [
          "Life line: vitality and major life changes. Head line: thought pattern. Heart line: emotional expression.",
          "Note start, end, depth, breaks, and islands. Cross-check both hands.",
        ],
        keyPoints: ["Depth and quality over pure length"],
        practice: "Draw the three major lines from a volunteer hand and label features.",
        remember: "Palmistry is probabilistic pattern language, not fixed decree.",
      },
    ],
  },
];

const baziFoundation: CourseTemplate[] = [
  {
    title: "Four Pillars Overview",
    description: "Year, month, day, hour stems and branches.",
    lessons: [
      {
        title: "What a Pillar Contains",
        body: [
          "Each pillar pairs a Heavenly Stem with an Earthly Branch. Day pillar is central to the self; year relates to social context; month to climate of youth and career; hour to children and later life in classical schemes.",
        ],
        keyPoints: ["Day pillar ≈ self anchor"],
        practice: "Identify the four pillars concept map without numbers first.",
        remember: "Learn structure before software output.",
      },
    ],
  },
];

const devtasFoundation: CourseTemplate[] = [
  {
    title: "Vastu Purusha Mandala Devatas",
    description: "The grid of deities over the site plan.",
    lessons: [
      {
        title: "Purpose of the 45 Devatas",
        body: [
          "The Vastu Purusha Mandala assigns deities to zones of a site. Respecting sensitive zones and the governing devata of a room function is the classical basis of placement rules.",
        ],
        keyPoints: ["Devata = functional intelligence of a zone"],
        practice: "Name the primary guardians of the four cardinal directions.",
        remember: "Devata study supports design decisions, not superstition.",
      },
    ],
  },
];

type TierKey = "foundation" | "intermediate" | "advanced" | "master";

const CURRICULUM: Record<string, Partial<Record<TierKey, CourseTemplate[]>>> = {
  "vedic-cards": {
    foundation: vedicCardsFoundation,
    intermediate: vedicCardsIntermediate,
    advanced: vedicCardsAdvanced,
    master: vedicCardsMaster,
  },
  "vedic-numerology": {
    foundation: numerologyFoundation,
    intermediate: numerologyIntermediate,
    advanced: numerologyAdvanced,
    master: numerologyMaster,
  },
  "introduction-to-vedic-astrology": {
    foundation: astrologyFoundation,
    intermediate: astrologyIntermediate,
    advanced: astrologyAdvanced,
    master: astrologyMaster,
  },
  "karakas-the-significators": {
    foundation: karakasFoundation,
    intermediate: karakasIntermediate,
    advanced: karakasFoundation,
    master: karakasIntermediate,
  },
  "vedic-vaastu": {
    foundation: vaastuFoundation,
    intermediate: vaastuFoundation,
    advanced: vaastuFoundation,
    master: vaastuFoundation,
  },
  "vedic-palmistry": {
    foundation: palmistryFoundation,
    intermediate: palmistryFoundation,
    advanced: palmistryFoundation,
    master: palmistryFoundation,
  },
  "bazi-four-pillars": {
    foundation: baziFoundation,
    intermediate: baziFoundation,
    advanced: baziFoundation,
    master: baziFoundation,
  },
  "45-devtas": {
    foundation: devtasFoundation,
    intermediate: devtasFoundation,
    advanced: devtasFoundation,
    master: devtasFoundation,
  },
};

function expandCourses(
  templates: CourseTemplate[] | undefined,
  needed: number,
  programTitle: string,
  tierName: string
): CourseTemplate[] {
  if (!templates || templates.length === 0) {
    return Array.from({ length: needed }, (_, i) => ({
      title: `${programTitle} · ${tierName} · Module ${i + 1}`,
      description: `Core study module ${i + 1} in ${programTitle} (${tierName}).`,
      lessons: [
        {
          title: "Orientation",
          body: [
            `This module introduces a major theme of ${programTitle} at the ${tierName} level.`,
            "Read slowly, take notes, and complete the practice before moving on.",
          ],
          keyPoints: ["Understand the theme", "Apply one practice"],
          practice: "Write a half-page summary of what you already know about this topic.",
          remember: "Steady study beats rushed completion.",
        },
      ],
    }));
  }
  const out: CourseTemplate[] = [];
  for (let i = 0; i < needed; i++) {
    const base = templates[i % templates.length];
    if (i < templates.length) out.push(base);
    else {
      const cycle = Math.floor(i / templates.length) + 1;
      out.push({
        ...base,
        title: `${base.title} (Part ${cycle + 1})`,
        description: `${base.description} Extended practice set ${cycle + 1}.`,
      });
    }
  }
  return out;
}

function expandLessons(
  lessons: LessonTemplate[],
  needed: number,
  courseTitle: string
): LessonTemplate[] {
  if (lessons.length === 0) {
    return Array.from({ length: needed }, (_, i) => ({
      title: `Lesson ${i + 1}: Study block`,
      body: [
        `Focused study block ${i + 1} for ${courseTitle}.`,
        "Review definitions, write examples, and test yourself without notes.",
      ],
      keyPoints: ["Define", "Example", "Self-test"],
      practice: "Close the notes and teach the point aloud in two minutes.",
      remember: "What you can teach, you know.",
    }));
  }
  const out: LessonTemplate[] = [];
  for (let i = 0; i < needed; i++) {
    const base = lessons[i % lessons.length];
    if (i < lessons.length) out.push(base);
    else {
      out.push({
        ...base,
        title: `${base.title} — Review ${Math.floor(i / lessons.length) + 1}`,
        body: [
          ...base.body,
          "Review focus: restate the key points in your own words and solve a fresh example.",
        ],
      });
    }
  }
  return out;
}

export function getCourseTemplate(
  programSlug: string,
  tierSlug: string,
  courseIndex: number,
  totalCourses: number,
  programTitle: string,
  tierName: string
): CourseTemplate {
  const tierKey = tierSlug as TierKey;
  const templates = CURRICULUM[programSlug]?.[tierKey];
  const expanded = expandCourses(templates, totalCourses, programTitle, tierName);
  return expanded[Math.max(0, Math.min(courseIndex, expanded.length - 1))];
}

export function getLessonsForCourseTemplate(
  template: CourseTemplate,
  lessonCount: number
): LessonTemplate[] {
  return expandLessons(template.lessons, lessonCount, template.title);
}

export function formatLessonBody(lesson: LessonTemplate): string {
  const parts: string[] = [];
  for (const p of lesson.body) parts.push(p);
  if (lesson.keyPoints?.length) {
    parts.push("Key points: " + lesson.keyPoints.map((k) => `• ${k}`).join(" "));
  }
  if (lesson.practice) parts.push("Practice: " + lesson.practice);
  if (lesson.remember) parts.push("Must remember: " + lesson.remember);
  return parts.join("\n\n");
}
