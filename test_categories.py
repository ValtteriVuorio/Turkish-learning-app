import json
import unittest
from pathlib import Path

from import_anki_deck import categorize, parse_cloze, parse_conjugations


class CategoryTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        source = Path(__file__).with_name("units.js").read_text(encoding="utf-8")
        cls.units = json.loads(source.removeprefix("window.TURKISH_UNITS = ").removesuffix(";\n"))

    def test_curated_ambiguous_terms(self):
        expected = {
            "âşık olmak": "feelings-ideas",
            "açmak": "actions-movement",
            "Türkiye": "places-countries",
            "turuncu": "materials-colors",
            "ıspanak": "food-meals",
            "bekâr": "family-people",
            "perişan": "describing-things",
            "Medeni Kanun": "society-culture",
        }
        actual = {word["turkish"]: unit["categoryId"] for unit in self.units for word in unit["vocabulary"]}
        for word, category in expected.items():
            with self.subTest(word=word):
                self.assertEqual(actual[word], category)

    def test_sentence_does_not_determine_category(self):
        record = {"turkish": "deneme-fiili", "english": "to wander", "partOfSpeech": "verb", "sentenceEnglish": "The cat eats fish."}
        self.assertEqual(categorize(record)[0], "actions-movement")

    def test_cloze_parsing(self):
        self.assertEqual(parse_cloze("{{c1::Abim}} bana yardım etti."), {"prompt": "___ bana yardım etti.", "answer": "Abim"})
        self.assertEqual(parse_cloze("Lütfen {{c1::acele et}}, geç kalacağız."), {"prompt": "Lütfen ___, geç kalacağız.", "answer": "acele et"})
        self.assertIsNone(parse_cloze("{{c1::At}} çiftliğinde birçok {{c1::at}} var."))

    def test_conjugation_table(self):
        parsed = parse_conjugations('<table><caption>Forms</caption><tr><th>Case</th><th colspan="2">Number</th></tr><tr><td>Nom.</td><td>abi<br>abim</td></tr></table>')
        self.assertEqual(parsed["caption"], "Forms")
        self.assertEqual(parsed["rows"][0][1]["colspan"], 2)
        self.assertEqual(parsed["rows"][1][1]["text"], "abi\nabim")
        self.assertEqual(parse_conjugations("N/A")["text"], "N/A")

    def test_imported_conjugations(self):
        words = [word for unit in self.units for word in unit["vocabulary"]]
        self.assertTrue(all("conjugations" in word for word in words))
        self.assertEqual(sum(bool(word["conjugations"]["rows"]) for word in words), 1478)

    def test_imported_cloze_entries(self):
        words = [word for unit in self.units for word in unit["vocabulary"]]
        cloze_words = [word for word in words if "cloze" in word]
        self.assertEqual(len(cloze_words), 2034)
        for word in cloze_words:
            self.assertEqual(word["cloze"]["prompt"].count("___"), 1)
            self.assertTrue(word["cloze"]["answer"])
        homonyms = {word["turkish"]: word["cloze"]["answer"] for word in cloze_words if word["turkish"] in {"boğaz", "Boğaz"}}
        self.assertEqual(homonyms, {"boğaz": "Boğazım", "Boğaz": "Boğazı"})

    def test_generated_categories_and_entry_pairs(self):
        self.assertEqual(len({unit["id"] for unit in self.units}), len(self.units))
        self.assertNotIn("everyday-words", {unit["categoryId"] for unit in self.units})
        word_ids = []
        sentence_ids = []
        for unit in self.units:
            for word in unit["vocabulary"]:
                self.assertEqual(categorize(word), (unit["categoryId"], unit["title"]))
                word_ids.append(word["id"])
            sentence_ids.extend(sentence["id"] for sentence in unit["sentences"])
        self.assertEqual(len(word_ids), len(set(word_ids)))
        self.assertCountEqual(word_ids, sentence_ids)


if __name__ == "__main__":
    unittest.main()