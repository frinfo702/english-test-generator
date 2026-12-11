import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";

const QUESTION_DIR = path.resolve(
  __dirname,
  "../../public/questions/toefl/listening/lecture",
);

const SPEAKER_DIR = path.resolve(__dirname, "../../public/images/speakers");

const VALID_QUESTION_TYPES = [
  "mainIdea",
  "detail",
  "inference",
  "purpose",
  "vocabulary",
  "attitude",
];

interface LectureQuestion {
  id: string;
  stem: string;
  options: string[];
  correctIndex: number;
  type: string;
  explanation: string;
}

interface AudioSegment {
  role: string;
  text: string;
}

interface LectureData {
  title: string;
  subject?: string;
  format?: string;
  speaker?: string;
  transcript: string;
  questions: LectureQuestion[];
  audioSegments: AudioSegment[];
}

function getQuestionFiles(): string[] {
  return fs
    .readdirSync(QUESTION_DIR)
    .filter((f) => f.endsWith(".json") && f !== "index.json")
    .sort();
}

function loadJson(file: string): LectureData {
  const raw = fs.readFileSync(path.join(QUESTION_DIR, file), "utf-8");
  return JSON.parse(raw) as LectureData;
}

describe("TOEFL Listening: Academic Talk (Lecture) JSON structure", () => {
  const files = getQuestionFiles();

  it("has at least one file", () => {
    expect(files.length).toBeGreaterThan(0);
  });

  it.each(files)("%s is valid JSON", (file) => {
    expect(() => loadJson(file)).not.toThrow();
  });

  it.each(files)("%s has required top-level fields", (file) => {
    const data = loadJson(file);
    expect(data).toHaveProperty("title");
    expect(typeof data.title).toBe("string");
    expect(data.title.trim()).not.toBe("");

    expect(data).toHaveProperty("transcript");
    expect(typeof data.transcript).toBe("string");
    expect(data.transcript.trim()).not.toBe("");

    expect(data).toHaveProperty("questions");
    expect(Array.isArray(data.questions)).toBe(true);

    expect(data).toHaveProperty("audioSegments");
    expect(Array.isArray(data.audioSegments)).toBe(true);
  });

  // Each lecture should have 4 questions (schema: 1講義あたり4問)
  it.each(files)("%s has 4 questions", (file) => {
    const data = loadJson(file);
    expect(data.questions.length).toBe(4);
  });

  it.each(files)("%s questions have required fields", (file) => {
    const data = loadJson(file);
    const seenIds = new Set<string>();

    for (const q of data.questions) {
      expect(q).toHaveProperty("id");
      expect(typeof q.id).toBe("string");
      expect(q.id.trim()).not.toBe("");
      expect(seenIds.has(q.id)).toBe(false);
      seenIds.add(q.id);

      expect(q).toHaveProperty("stem");
      expect(typeof q.stem).toBe("string");
      expect(q.stem.trim()).not.toBe("");

      expect(q).toHaveProperty("options");
      expect(Array.isArray(q.options)).toBe(true);
      expect(q.options.length).toBe(4);
      for (const opt of q.options) {
        expect(typeof opt).toBe("string");
        expect(opt.trim()).not.toBe("");
      }

      expect(q).toHaveProperty("correctIndex");
      expect(typeof q.correctIndex).toBe("number");
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThanOrEqual(3);

      expect(q).toHaveProperty("type");
      expect(VALID_QUESTION_TYPES).toContain(q.type);

      expect(q).toHaveProperty("explanation");
      expect(typeof q.explanation).toBe("string");
      expect(q.explanation.trim()).not.toBe("");
    }
  });

  // Audio should have Lecturer role
  it.each(files)("%s audio segments have Lecturer role", (file) => {
    const data = loadJson(file);
    expect(data.audioSegments.length).toBeGreaterThanOrEqual(1);
    for (const seg of data.audioSegments) {
      expect(seg).toHaveProperty("role");
      expect(seg.role).toBe("Lecturer");
      expect(seg).toHaveProperty("text");
      expect(typeof seg.text).toBe("string");
      expect(seg.text.trim()).not.toBe("");
    }
  });

  // At least 2 different question types per lecture
  it.each(files)("%s uses at least 2 different question types", (file) => {
    const data = loadJson(file);
    const types = new Set(data.questions.map((q) => q.type));
    expect(types.size).toBeGreaterThanOrEqual(2);
  });

  // At least 3 different types appear across all files
  it("at least 3 valid question types appear across files", () => {
    const allTypes = new Set<string>();
    for (const file of files) {
      const data = loadJson(file);
      for (const q of data.questions) {
        allTypes.add(q.type);
      }
    }
    expect(allTypes.size).toBeGreaterThanOrEqual(3);
  });

  // 本番の4問1セットは mainIdea・detail・purpose・inference。
  // "Why does the speaker mention X?" はどのセットにも出る
  it.each(files)("%s has one main-idea and a purpose question", (file) => {
    const types = loadJson(file).questions.map((q) => q.type);
    expect(types.filter((t) => t === "mainIdea")).toHaveLength(1);
    expect(types).toContain("purpose");
  });

  // 本番8本は222〜253語。旧データは174語からあるので下限だけ広げる
  it.each(files)("%s runs 170〜260 words", (file) => {
    const words = loadJson(file)
      .audioSegments.map((s) => s.text)
      .join(" ")
      .split(/\s+/)
      .filter(Boolean).length;
    expect(words).toBeGreaterThanOrEqual(170);
    expect(words).toBeLessThanOrEqual(260);
  });

  // "Listen to a talk in a biology class." / "…on a business podcast."
  it.each(files)("%s is a class or a podcast", (file) => {
    const { format } = loadJson(file);
    expect([undefined, "class", "podcast"]).toContain(format);
  });

  // 文の選択肢はピリオドあり、句はなし。1問の4つはそろえる
  it.each(files)("%s punctuates the four options alike", (file) => {
    for (const q of loadJson(file).questions) {
      const ends = new Set(q.options.map((o) => o.endsWith(".")));
      expect(ends.size).toBe(1);
    }
  });

  it.each(files)("%s speaker photo exists when set", (file) => {
    const { speaker, subject } = loadJson(file);
    if (speaker !== undefined) {
      expect(fs.existsSync(path.join(SPEAKER_DIR, `${speaker}.jpg`))).toBe(
        true,
      );
    }
    if (subject !== undefined) expect(subject.trim()).not.toBe("");
  });
});
