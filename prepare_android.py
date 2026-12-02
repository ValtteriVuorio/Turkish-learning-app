import shutil
from pathlib import Path


ROOT = Path(__file__).resolve().parent
WEB_DIR = ROOT / "www"
WEB_FILES = ("index.html", "styles.css", "app.js", "units.js", "CONTENT-CREDITS.md")


def prepare_web_assets():
    WEB_DIR.mkdir(exist_ok=True)
    for filename in WEB_FILES:
        source = ROOT / filename
        if not source.is_file():
            raise FileNotFoundError(f"Required app asset is missing: {source}")
        shutil.copy2(source, WEB_DIR / filename)

    source_media = ROOT / "media"
    if not source_media.is_dir():
        raise FileNotFoundError(f"Required audio folder is missing: {source_media}")
    shutil.copytree(source_media, WEB_DIR / "media", dirs_exist_ok=True)

    audio_count = sum(1 for path in (WEB_DIR / "media").iterdir() if path.is_file())
    print(f"Prepared {len(WEB_FILES)} web files and {audio_count} local audio files in {WEB_DIR}")


if __name__ == "__main__":
    prepare_web_assets()