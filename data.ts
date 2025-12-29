import { Level, QuestionType } from './types';

export const LEVELS: Level[] = [
  {
    id: 1,
    title: "Federal Statutes Basics",
    description: "Master the fundamentals of citing the United States Code (U.S.C.).",
    xpReward: 100,
    questions: [
      {
        id: "1-1",
        type: QuestionType.MultipleChoice,
        prompt: "Which of the following is the correct citation format for a federal statute currently in force?",
        options: [
          "28 U.S. Code § 1291 (2018).",
          "28 U.S.C. 1291 (2018).",
          "28 U.S.C. § 1291 (2018).",
          "U.S.C. tit. 28, § 1291 (2018)."
        ],
        correctOptionIndex: 2,
        explanation: "Rule 12.2.1 requires the title number, the abbreviated code name (U.S.C.), the section symbol (§), the section number, and the year of the code edition in parentheses. Correct: 28 U.S.C. § 1291 (2018).",
        points: 10
      },
      {
        id: "1-2",
        type: QuestionType.BuildCitation,
        prompt: "Construct the citation for Title 42, Section 1983 of the United States Code, 2018 edition.",
        segments: ["(2018).", "§ 1983", "42", "U.S.C."],
        correctOrder: ["42", "U.S.C.", "§ 1983", "(2018)."],
        explanation: "Format: [Title Number] [Code Abbreviation] [Section Symbol] [Section Number] [Year]. There must be a space between each element. Correct: 42 U.S.C. § 1983 (2018).",
        points: 15
      },
      {
        id: "1-3",
        type: QuestionType.Redlining,
        prompt: "Fix the errors in this federal statute citation.",
        context: "A summer associate drafted this citation.",
        tokens: [
          { id: 1, text: "15", isError: false, type: "interactive" },
          { id: 2, text: " ", isError: false, type: "static" },
          { id: 3, text: "USC", isError: true, correction: "U.S.C.", type: "interactive" },
          { id: 4, text: " ", isError: false, type: "static" },
          { id: 5, text: "§", isError: false, type: "interactive" },
          { id: 6, text: "1125", isError: false, type: "interactive" },
          { id: 7, text: "(2018).", isError: false, type: "interactive" }
        ],
        explanation: "U.S.C. must have periods (U.S.C.), not USC. See Rule 12.2.1 and Table T1. Correct: 15 U.S.C. § 1125 (2018).",
        points: 20
      }
    ]
  },
  {
    id: 2,
    title: "State Statutes & Dates",
    description: "Navigate the complexities of state codes and official vs. unofficial reporters.",
    xpReward: 150,
    questions: [
      {
        id: "2-1",
        type: QuestionType.MultipleChoice,
        prompt: "Identify the correct citation for a California Civil Code section using the West code.",
        options: [
          "Cal. Civ. Code § 1632 (West 2020).",
          "Cal. Civil Code § 1632 (West 2020).",
          "Ca. Civ. Code § 1632 (2020).",
          "Cal. Civ. Code s. 1632 (West 2020)."
        ],
        correctOptionIndex: 0,
        explanation: "Table T1 (California) abbreviates California Civil Code as 'Cal. Civ. Code'. When citing an unofficial code (like West), include the publisher in the parenthetical. Correct: Cal. Civ. Code § 1632 (West 2020).",
        points: 10
      },
      {
        id: "2-2",
        type: QuestionType.BuildCitation,
        prompt: "Construct a citation for Mass. Gen. Laws ch. 93A, § 9 (2019) (Official).",
        segments: ["§ 9", "Mass.", "Gen.", "ch. 93A,", "Laws", "(2019)."],
        correctOrder: ["Mass.", "Gen.", "Laws", "ch. 93A,", "§ 9", "(2019)."],
        explanation: "Table T1 for Massachusetts requires 'Mass. Gen. Laws ch. x, § x'. Note that the chapter number precedes the section number. Correct: Mass. Gen. Laws ch. 93A, § 9 (2019).",
        points: 15
      },
      {
        id: "2-3",
        type: QuestionType.Redlining,
        prompt: "Review this Delaware Code citation.",
        context: "Brief filing for Delaware Chancery Court.",
        tokens: [
          { id: 1, text: "Del.", isError: false, type: "interactive" },
          { id: 2, text: " ", isError: false, type: "static" },
          { id: 3, text: "Code", isError: false, type: "interactive" },
          { id: 4, text: " ", isError: false, type: "static" },
          { id: 5, text: "Ann.", isError: false, type: "interactive" },
          { id: 6, text: " ", isError: false, type: "static" },
          { id: 7, text: "tit.", isError: false, type: "interactive" },
          { id: 8, text: " ", isError: false, type: "static" },
          { id: 9, text: "8", isError: false, type: "interactive" },
          { id: 10, text: ",", isError: true, correction: "", type: "interactive" }, // Remove comma
          { id: 11, text: " ", isError: false, type: "static" },
          { id: 12, text: "§", isError: false, type: "interactive" },
          { id: 13, text: " ", isError: false, type: "static" },
          { id: 14, text: "102", isError: false, type: "interactive" },
          { id: 15, text: " ", isError: false, type: "static" },
          { id: 16, text: "(2015).", isError: false, type: "interactive" }
        ],
        explanation: "Do not use a comma between the title number and the section symbol unless strictly required by Table T1 (which is rare). Correct: Del. Code Ann. tit. 8, § 102 (2015).",
        points: 20
      }
    ]
  },
  {
    id: 3,
    title: "Constitutions",
    description: "Citing fundamental laws of the land: The U.S. and State Constitutions.",
    xpReward: 150,
    questions: [
      {
        id: "3-1",
        type: QuestionType.MultipleChoice,
        prompt: "How do you cite Article III, Section 2, Clause 1 of the U.S. Constitution?",
        options: [
          "U.S. Const. art. III, § 2, cl. 1.",
          "U.S. Constitution art. 3, § 2, cl. 1.",
          "U.S. Const. Art. III, Sec. 2, Cl. 1.",
          "United States Const. art. III, § 2, cl. 1."
        ],
        correctOptionIndex: 0,
        explanation: "Rule 11 requires 'U.S. Const.' followed by abbreviations 'art.', '§', and 'cl.'. Use Roman numerals for Articles. Correct: U.S. Const. art. III, § 2, cl. 1.",
        points: 10
      },
      {
        id: "3-2",
        type: QuestionType.BuildCitation,
        prompt: "Construct a citation for the New Mexico Constitution, Article 2, Section 4.",
        segments: ["§ 4.", "Const.", "art. II,", "N.M."],
        correctOrder: ["N.M.", "Const.", "art. II,", "§ 4."],
        explanation: "State constitution citations generally follow the format: [State Abbrev.] Const. [part] [number]. Correct: N.M. Const. art. II, § 4.",
        points: 15
      }
    ]
  },
  {
    id: 4,
    title: "Subsections & Multiple Sections",
    description: "Handling precision: spans of sections and specific subsections.",
    xpReward: 200,
    questions: [
      {
        id: "4-1",
        type: QuestionType.Redlining,
        prompt: "Correct the citation referencing subsections (a) through (c).",
        context: "Drafting a memo on copyright law.",
        tokens: [
          { id: 1, text: "17", isError: false, type: "interactive" },
          { id: 2, text: " ", isError: false, type: "static" },
          { id: 3, text: "U.S.C.", isError: false, type: "interactive" },
          { id: 4, text: " ", isError: false, type: "static" },
          { id: 5, text: "§", isError: true, correction: "§§", type: "interactive" },
          { id: 6, text: " ", isError: false, type: "static" },
          { id: 7, text: "106(a)-(c)", isError: false, type: "interactive" },
          { id: 8, text: " ", isError: false, type: "static" },
          { id: 9, text: "(2018).", isError: false, type: "interactive" }
        ],
        explanation: "When citing subsections within a single section, use a single section symbol (§). Use double section symbols (§§) only when citing multiple distinct sections (e.g., §§ 101-103). Correct: 17 U.S.C. § 106(a)-(c) (2018).",
        points: 20
      },
      {
        id: "4-2",
        type: QuestionType.MultipleChoice,
        prompt: "Which is correct for citing Sections 101 through 103 inclusive?",
        options: [
          "17 U.S.C. §§ 101-103 (2018).",
          "17 U.S.C. §§ 101-03 (2018).",
          "17 U.S.C. § 101 et seq. (2018).",
          "17 U.S.C. §§ 101, 102, 103 (2018)."
        ],
        correctOptionIndex: 0,
        explanation: "Rule 3.3(b) governs spans of consecutive sections. Use a hyphen to indicate the range. Correct: 17 U.S.C. §§ 101-103 (2018).",
        points: 15
      }
    ]
  },
  {
    id: 5,
    title: "Electronic Databases & Named Statutes",
    description: "Citing Lexis/Westlaw versions and Official Names.",
    xpReward: 250,
    questions: [
      {
        id: "5-1",
        type: QuestionType.BuildCitation,
        prompt: "Cite Tenn. Code Ann. § 39-13-101 from Westlaw (current through 2024 session).",
        segments: ["(West,", "Tenn.", "through", "Code", "Ann.", "§ 39-13-101", "current", "2024", "Sess.).", "Westlaw"],
        correctOrder: ["Tenn.", "Code", "Ann.", "§ 39-13-101", "(West,", "Westlaw", "current", "through", "2024", "Sess.)."],
        explanation: "Rule 12.5: Cite the code as you would a printed code, but include the name of the database and the currency information in the parenthetical. For unofficial codes, also include the publisher (West) if clear. Correct: Tenn. Code Ann. § 39-13-101 (West, Westlaw current through 2024 Sess.).",
        points: 20
      },
      {
        id: "5-2",
        type: QuestionType.Redlining,
        prompt: "Correct the citation for the Americans with Disabilities Act.",
        context: "Introductory paragraph of a brief.",
        explanation: "When citing an act by its official name, follow the name with a comma. Additionally, Rule 6.2(c) requires a space between the section symbol (§) and the section number. Correct: Americans with Disabilities Act, 42 U.S.C. § 12101 (2018).",
        tokens: [
             { id: 1, text: "Americans with Disabilities Act", isError: true, correction: "Americans with Disabilities Act,", type: "interactive" },
             { id: 2, text: " ", isError: false, type: "static" },
             { id: 3, text: "42", isError: false, type: "interactive" },
             { id: 4, text: " ", isError: false, type: "static" },
             { id: 5, text: "U.S.C.", isError: false, type: "interactive" },
             { id: 6, text: "§12101", isError: true, correction: "§ 12101", type: "interactive" },
             { id: 7, text: " ", isError: false, type: "static" },
             { id: 8, text: "(2018).", isError: false, type: "interactive" }
        ],
        points: 20
      }
    ]
  },
  {
    id: 6,
    title: "The Partner's Review",
    description: "Mastery Level. Complex scenarios and obscure rules.",
    xpReward: 500,
    questions: [
      {
        id: "6-1",
        type: QuestionType.MultipleChoice,
        prompt: "Cite the Internal Revenue Code (Title 26) correctly without repeating the title number.",
        options: [
          "26 U.S.C. § 61 (2018).",
          "I.R.C. § 61 (2018).",
          "IRC § 61 (2018).",
          "Int. Rev. Code § 61 (2018)."
        ],
        correctOptionIndex: 1,
        explanation: "Rule 12.9.1 allows citing Title 26 as 'I.R.C.'. If using I.R.C., do not use '26' before it. I.R.C. substitutes for '26 U.S.C.'. Correct: I.R.C. § 61 (2018).",
        points: 50
      },
      {
        id: "6-2",
        type: QuestionType.BuildCitation,
        prompt: "Cite a repealed statute: 20 U.S.C. § 123 (1988), repealed by Act of Oct. 20, 1994.",
        segments: ["(repealed 1994).", "§ 123", "20", "U.S.C.", "(1988),"],
        correctOrder: ["20", "U.S.C.", "§ 123", "(1988),", "(repealed 1994)."],
        explanation: "Rule 12.6 requires giving the year of the code edition used, followed by the repealing information in a separate parenthetical. Correct: 20 U.S.C. § 123 (1988) (repealed 1994).",
        points: 50
      },
       {
        id: "6-3",
        type: QuestionType.Redlining,
        prompt: "Review this complex citation with multiple errors.",
        context: "Final review of a Supreme Court brief.",
        tokens: [
          { id: 1, text: "Lanham", isError: false, type: "interactive" },
          { id: 2, text: " ", isError: false, type: "static" },
          { id: 3, text: "Act", isError: false, type: "interactive" },
          { id: 4, text: " ", isError: false, type: "static" },
          { id: 5, text: "§", isError: false, type: "interactive" },
          { id: 6, text: " ", isError: false, type: "static" },
          { id: 7, text: "43(a),", isError: false, type: "interactive" },
          { id: 8, text: " ", isError: false, type: "static" },
          { id: 9, text: "15", isError: false, type: "interactive" },
          { id: 10, text: " ", isError: false, type: "static" },
          { id: 11, text: "U.S.C.", isError: false, type: "interactive" },
          { id: 12, text: " ", isError: false, type: "static" },
          { id: 13, text: "§", isError: false, type: "interactive" },
          { id: 14, text: "1125(a)", isError: false, type: "interactive" },
          { id: 15, text: " ", isError: false, type: "static" },
          { id: 16, text: "(2012)", isError: true, correction: "(2018)", type: "interactive" },
          { id: 17, text: ".", isError: false, type: "interactive" }
        ],
        explanation: "Citations should generally refer to the current code edition. Unless historical context requires the 2012 version, you must update the year to the current edition (e.g., 2018). Correct: Lanham Act § 43(a), 15 U.S.C. § 1125(a) (2018).",
        points: 50
      }
    ]
  }
];