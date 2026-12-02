# Open Turkish Steps

Turkish Steps is a static web app. No app dependencies need to be installed. Opening it through a local server is the most reliable option in Firefox because it ensures the page loads its CSS and JavaScript files together.

## Open in Firefox (recommended)

1. In VS Code, open **Terminal > New Terminal**.
2. Run:

	```bash
	python3 -m http.server 8000 --directory /home/valtteri/Documents/turkish-learning-prototype/Turkish-learning-app
	```

3. Keep the terminal open, then open [http://localhost:8000](http://localhost:8000) in Firefox.
4. To stop the server, focus the terminal and press **Ctrl+C**.

## Open directly from a file

You can also open `index.html` directly from the project folder. Keep `styles.css`, `units.js`, and `app.js` beside it, and keep the `media` folder beside those files so lesson audio can load.

In VS Code, right-click `index.html` and choose **Open in Integrated Browser**. You can also use **Open in Default Browser** if that option is available.

## First use

Choose a topic and a source-unit difficulty band. A standard session randomly selects 7–10 words and their example sentences, then practises them in four stages: Turkish-to-English words, English-to-Turkish words, Turkish-to-English sentences, and English-to-Turkish sentences. Distractors come from the wider topic and level, not just the current set.

After choosing a topic, select **Standard** or **Custom**. Custom lets you choose a focused type: word or sentence translation, sentence blocks, listening, fill in the blank, or word matching. Each focused type tracks mastery separately: two correct answers at least eight hours apart master a word, and a miss resets it for that type. Overall mastery counts only the four word and sentence translation directions; standard sessions also update those four trackers. The other types do not determine overall mastery. Counts reflect the selected topic and difficulty. **Another set** repeats the selected session type.

Before a session, words that have not been studied or introduced appear one at a time with their meaning, part of speech, source level, example sentence, literal translation, audio, and available conjugation or declension table. **I have already mastered this word** marks it known across all lesson types and removes it from the upcoming session. Introductions are saved in browser progress and backups.

Sentence practice mixes multiple choice with occasional word-block construction. Block exercises separate punctuation and include extra topic words; word choices are drawn from the broader topic.

Learning history is stored per Anki note across topics and directions. A fully correct session schedules a review after 1, 3, 7, 14, then 30 days; a session with a miss schedules a retry after 10 minutes. Repeated prompts in one session count as one spaced-review result. **Review** is for missed individual questions.

If a word is missed, its later stages are skipped for that session and the card is added to Review. On the first Turkish-to-English word prompt or in a focused session, **I already know this word** marks it mastered in all lesson types and skips its remaining stages. In focused sessions, the app confirms which word will be marked. The Check/Continue bar stays pinned to the bottom of the lesson while scrolling.

## Save and restore progress

Progress is saved automatically in the current browser. Select **Turkish Steps** in the header to return to the welcome screen, where you can download a JSON save file or load one on another device. A load replaces existing browser progress only after confirmation. Save files include learning history, focused-session mastery, review items, sound preference, and the selected difficulty; they do not include lesson content or audio.

## Unit content

The app groups terms into topic categories. The deck's original `Unit` field (0–17) is retained on every card and used as a difficulty signifier: Foundation (0–5), Developing (6–11), and Advanced (12–17). These are source-deck levels, not CEFR certifications.

Category assignments combine curated term mappings with rules based on the word's meaning and part of speech. Some words have multiple meanings, so their topic is a practical choice rather than their only possible category. Run `python3 -m unittest -v test_categories` in the project folder to check the generated categories.

The generated `units.js` and `media/` files come from `The_Delights_of_Learning_Turkish_Vocabulary__Sentences.apkg`. To regenerate them after replacing or updating the deck, run `python3 import_anki_deck.py` in the project folder. The importer links single-blank cloze notes to vocabulary entries; ambiguous or multi-blank notes are skipped.

Word and sentence audio is stored locally in `media/`, so it works without browser text-to-speech or an internet connection. See [Content credits](CONTENT-CREDITS.md) for source and redistribution notes.