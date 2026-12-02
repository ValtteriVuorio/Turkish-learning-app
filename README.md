# Open Turkish Steps

Turkish Steps is a static web app. No app dependencies need to be installed. Opening it through a local server is the most reliable option in Firefox because it ensures the page loads its CSS and JavaScript files together.

## Open in Firefox (recommended)

1. In VS Code, open **Terminal > New Terminal**.
2. Run:

	```bash
	python3 -m http.server 8000 --directory /home/valtteri/Documents/turkish-learning-prototype
	```

3. Keep the terminal open, then open [http://localhost:8000](http://localhost:8000) in Firefox.
4. To stop the server, focus the terminal and press **Ctrl+C**.

## Open directly from a file

You can also open `index.html` directly from the project folder. Keep `styles.css`, `units.js`, and `app.js` beside it, and keep the `media` folder beside those files so lesson audio can load.

In VS Code, right-click `index.html` and choose **Open in Integrated Browser**. You can also use **Open in Default Browser** if that option is available.

## First use

Choose a topic and a source-unit difficulty band. Each session randomly selects 7–10 words and their example sentences, then practises them in four stages: Turkish-to-English words, English-to-Turkish words, Turkish-to-English sentences, and English-to-Turkish sentences. Distractors come from the wider topic and level, not just the current set.

Sentence practice mixes multiple choice with occasional word-block construction. Block exercises separate punctuation and include extra topic words; word choices are drawn from the broader topic.

Learning history is stored per Anki note across topics and directions. A fully correct session schedules a review after 1, 3, 7, 14, then 30 days; a session with a miss schedules a retry after 10 minutes. Repeated prompts in one session count as one spaced-review result. **Review** is for missed individual questions.

If a word is missed, its later stages are skipped for that session and the card is added to Review. On the first Turkish-to-English word prompt, **I already know this word** marks it mastered and skips its remaining stages. The Check/Continue bar stays pinned to the bottom of the lesson while scrolling.

## Unit content

The app groups terms into topic categories. The deck's original `Unit` field (0–17) is retained on every card and used as a difficulty signifier: Foundation (0–5), Developing (6–11), and Advanced (12–17). These are source-deck levels, not CEFR certifications.

The generated `units.js` and `media/` files come from `The_Delights_of_Learning_Turkish_Vocabulary__Sentences.apkg`. To regenerate them after replacing or updating the deck, run `python3 import_anki_deck.py` in the project folder. The importer uses the four vocabulary/sentence directions and does not import the deck's cloze cards.

Word and sentence audio is stored locally in `media/`, so it works without browser text-to-speech or an internet connection. See [Content credits](CONTENT-CREDITS.md) for source and redistribution notes.

## Install on Android

The Capacitor wrapper packages the app and audio locally; it does not host a website. Building requires Node.js 24+ plus Android Studio and its Android SDK.

1. Install Node.js 24+ and Android Studio/Android SDK on your build computer.
2. In the project folder, run `npm install`.
3. Create the Android project once with `npm run android:init`.
4. Build the installable APK with `npm run android:apk`.
5. Transfer `android/app/build/outputs/apk/debug/app-debug.apk` to your phone and open it to install. Android may ask you to allow installs from that file manager.

`npm run prepare:web` refreshes the packaged `www/` folder from the current app files and local media. After changing lessons or audio, run `npm run android:sync` before building again.

## Build through GitHub Actions

The project includes a workflow at `.github/workflows/build-android.yml`. It builds a debug APK on pushes to `main` and can also be started manually. It does not publish or host a website. APK compilation runs Gradle directly on GitHub's Ubuntu 24.04 runner; no third-party APK-builder action is used.

1. Create an empty **private** repository on GitHub. Do not initialize it with a README or license.
2. In the VS Code terminal, connect this folder to it. Replace the example remote with your repository URL:

	```bash
	cd /home/valtteri/Documents/turkish-learning-prototype
	git init -b main
	git add .
	git commit -m "Initial Turkish Steps app"
	git remote add origin https://github.com/YOUR-NAME/YOUR-REPOSITORY.git
	git push -u origin main
	```

	The `.gitignore` excludes the original Anki package and generated Android files; commit `units.js` and the `media/` folder because the build needs them.
3. In the repository on GitHub, open **Actions**, choose **Build Android APK**, then select **Run workflow**. Future pushes to `main` also build an APK.
4. When the run finishes, download the `turkish-steps-debug-apk` artifact from the run summary.
5. Extract `app-debug.apk`, transfer it to your Android phone, and open it to install. Android may ask you to allow installs from that file manager.

This is a debug APK for personal testing, not a Play Store release. No signing secrets are needed. Keep the repository private unless you confirm the Anki deck's audio/content redistribution rights.