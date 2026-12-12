#!/usr/bin/env python3
"""
Pick the 10 Complete the Words blanks from a paragraph, the way the real test does.

Usage:
    python3 fill-blanks.py <question.json>   # rewrites "items" from "paragraph"
    python3 fill-blanks.py --check           # self-check against real-test layouts

Rule (observed on official-style items):
- Sentence 1 is never blanked.
- From sentence 2 on, each sentence starts at its 2nd word and blanks every other word.
- A word that can't be blanked is stepped over and the next word is blanked instead:
  a sentence-initial or capitalized word, a 1-letter word, a number, a hyphenated or
  apostrophe word (bottom-up, world's).
- Stop at 10. hint = first floor(len/2) letters.
- Re-running keeps an item's "explanation" when its index and answer are unchanged.
"""

import json
import re
import sys

N_BLANKS = 10


def blankable(word: str) -> bool:
    return re.fullmatch(r"[a-z]{2,}", word) is not None


def pick_blanks(paragraph: str) -> list[dict]:
    sentences = re.split(r"(?<=[.!?])\s+", paragraph.strip())
    answers: list[str] = []
    for sentence in sentences[1:]:
        words = [w.strip(".,;:!?\"()—") for w in sentence.split()]
        i = 1
        while i < len(words) and len(answers) < N_BLANKS:
            if blankable(words[i]):
                answers.append(words[i])
                i += 2
            else:
                i += 1
        if len(answers) == N_BLANKS:
            break
    if len(answers) < N_BLANKS:
        raise SystemExit(f"Only {len(answers)} blanks fit; lengthen sentences 2-3.")
    return [
        {"index": n, "hint": a[: len(a) // 2], "answer": a}
        for n, a in enumerate(answers)
    ]


def check() -> None:
    # Sentences 1-3 of real items, with the answers the test blanked.
    cases = [
        (
            "Child development is the process by which children grow and learn. "
            "It includes both physical and mental growth. As young children become "
            "taller, they also learn to communicate and to solve problems.",
            "includes physical mental young become they learn communicate to problems",
        ),
        (
            "Mars is the fourth planet from the Sun. Its surface is a dry, rocky "
            "desert, and its thin air holds very little oxygen. Without special "
            "suits, astronauts would be unable to breathe or stay warm there.",
            "surface dry desert its air very oxygen special astronauts be",
        ),
        (
            "What is the difference between microeconomics and macroeconomics? "
            "Microeconomics takes a bottom-up approach by focusing on individual "
            "decisions, for example, how a person chooses which car to purchase. "
            "Macroeconomics, on the other hand, adopts a top-down perspective.",
            "takes approach focusing individual for how person which to on",
        ),
        (
            "In the late thirteenth century, craftsmen in Italy made the first "
            "eyeglasses. These early glasses were very costly to make, so only "
            "scholars and wealthy families could afford them. Their frames had no "
            "arms, so people held them up to their eyes.",
            "early were costly make only and families afford frames no",
        ),
    ]
    for paragraph, expected in cases:
        got = " ".join(item["answer"] for item in pick_blanks(paragraph))
        assert got == expected, f"\n got: {got}\nwant: {expected}"
    assert pick_blanks(cases[0][0])[7]["hint"] == "commu"
    print("ok")


def main() -> int:
    if len(sys.argv) != 2:
        print(__doc__)
        return 1
    if sys.argv[1] == "--check":
        check()
        return 0
    path = sys.argv[1]
    with open(path, encoding="utf-8") as f:
        data = json.load(f)
    previous = {
        item.get("index"): item
        for item in data.get("items", [])
        if isinstance(item, dict)
    }
    items = pick_blanks(data["paragraph"])
    # Keep a hand-written explanation when the blank itself did not change.
    for item in items:
        old = previous.get(item["index"])
        if old and old.get("answer") == item["answer"] and old.get("explanation"):
            item["explanation"] = old["explanation"]
    data["items"] = items
    with open(path, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2, ensure_ascii=False)
        f.write("\n")
    print(" ".join(f"{i['hint']}[{i['answer'][len(i['hint']):]}]" for i in data["items"]))
    return 0


if __name__ == "__main__":
    sys.exit(main())
