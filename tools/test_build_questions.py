"""Run: python -m unittest tools/test_build_questions.py"""
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from build_questions import parse_paper  # noqa: E402
from topics import command_word, question_type, topics_for  # noqa: E402

MCQ = """Pearson Edexcel cover
 Answer ALL questions.
1 In 2022 two firms agreed to merge.
  Which one of the following describes this merger?
  A Horizontal
  B Vertical
                 (Total for Question 1 = 1 mark)
"""
ESSAY = """2 Read the extract.
  (a) Define the term `supply'.
                                   (2)
  (b) Explain one cost of inflation.
                                   (4)
                 (Total for Question 2 = 6 marks)
"""
LOST_NUMBER = """  Which one of the following is true?
  A x
                 (Total for Question 3 = 1 mark)
"""


class ParseTests(unittest.TestCase):
    def test_mcq_gets_total_marks_and_no_cover_text(self):
        r = parse_paper([MCQ])
        self.assertEqual([(x["q"], x["part"], x["marks"]) for x in r], [(1, "", 1)])
        self.assertNotIn("Pearson", r[0]["text"])

    def test_parts_sum_marks(self):
        r = parse_paper([MCQ + ESSAY])
        parts = [(x["q"], x["part"], x["marks"]) for x in r if x["q"] == 2]
        self.assertEqual(parts, [(2, "a", 2), (2, "b", 4)])

    def test_question_with_lost_number_still_recorded(self):
        r = parse_paper([MCQ + ESSAY + LOST_NUMBER])
        self.assertTrue(any(x["q"] == 3 and x["marks"] == 1 for x in r))

    def test_repeated_answer_page_ignored(self):
        r = parse_paper([ESSAY.replace("(Total", "(Total") + "  (a) Define the term `supply'.\n (2)\n"])
        self.assertEqual(sum(1 for x in r if x["part"] == "a"), 1)


class ClassifyTests(unittest.TestCase):
    def test_command_word_and_type(self):
        self.assertEqual(command_word("Evaluate the policy"), "Evaluate")
        self.assertEqual(question_type("Evaluate", 20, "x"), "evaluate")
        self.assertEqual(question_type("Which One", 1, "x"), "mcq")
        self.assertEqual(question_type("Calculate", 2, "x"), "calculate")

    def test_topics(self):
        self.assertIn("Elasticity", topics_for("Economics", "price elasticity of demand"))
        self.assertEqual(topics_for("Business", "zzz"), [])


if __name__ == "__main__":
    unittest.main()
