"""Generate personalized GitHub Pages wedding invitation links from a 2-column Excel file.

Expected input file: raw-assets/guests.xlsx
Expected columns: No, Name
Output file: raw-assets/guests_with_links.xlsx (includes Invite_Link, Ready_Message, and Sent)
"""

import base64
from pathlib import Path
import pandas as pd

# Update BASE_URL to match your deployed GitHub Pages URL (keep trailing slash)
BASE_URL = "https://kayoeung.github.io/sopheak-sierlik-wedding/"

ROOT_DIR = Path(__file__).resolve().parent.parent
INPUT_FILE = ROOT_DIR / "raw-assets" / "guests.xlsx"
OUTPUT_FILE = ROOT_DIR / "raw-assets" / "guests_with_links.xlsx"


def encode_guest_name(name: str) -> str:
    """Encode UTF-8 Khmer/Latin guest name into URL-safe Base64 without padding."""
    clean_name = str(name).strip()
    token = base64.urlsafe_b64encode(clean_name.encode("utf-8")).decode("ascii")
    return token.rstrip("=")


def build_link(name: str) -> str:
    return f"{BASE_URL}?g={encode_guest_name(name)}"


def build_telegram_message(name: str, link: str) -> str:
    clean_name = str(name).strip()
    return (
        f"សូមគោរពអញ្ជើញ {clean_name}\n"
        f"ចូលរួមក្នុងពិធីសិរីមង្គលអាពាហ៍ពិពាហ៍របស់ ឃឹម សុភ័ក្ត្រ និង តាន់ សៀលិ "
        f"នៅថ្ងៃចន្ទ ទី១៨ ខែមករា ឆ្នាំ២០២៧ វេលាម៉ោង ៥:៣០ ល្ងាច "
        f"នៅវិមានជ័យ អៀងអាយ ខេត្តកោះកុង។\n"
        f"យើងខ្ញុំសូមអភ័យទោសទុកជាមុន ដែលមិនបានទៅអញ្ជើញដោយផ្ទាល់ "
        f"និងសូមថ្លែងអំណរគុណចំពោះការអធ្យាស្រ័យ។ "
        f"យើងខ្ញុំពិតជាទន្ទឹងរង់ចាំស្វាគមន៍វត្តមានដ៏ខ្ពង់ខ្ពស់ក្នុងថ្ងៃពិសេសរបស់យើងខ្ញុំ។\n"
        f"សូមចុចតំណភ្ជាប់ខាងក្រោមដើម្បីបើកធៀបការ៖\n"
        f"{link}"
    )


def main() -> None:
    if not INPUT_FILE.exists():
        raise FileNotFoundError(
            f"Input Excel file not found at: {INPUT_FILE}\n"
            "Place your 2-column Excel file (No, Name) in raw-assets/guests.xlsx and try again."
        )

    df = pd.read_excel(INPUT_FILE)
    df.columns = [str(c).strip() for c in df.columns]

    required_cols = {"No", "Name"}
    missing = required_cols - set(df.columns)
    if missing:
        raise ValueError(f"Excel file is missing required column(s): {', '.join(sorted(missing))}")

    df = df.dropna(subset=["Name"]).copy()
    df["Name"] = df["Name"].astype(str).str.strip()
    df["Invite_Link"] = df["Name"].apply(build_link)
    df["Ready_Message"] = [
        build_telegram_message(name, link)
        for name, link in zip(df["Name"], df["Invite_Link"])
    ]
    df["Sent"] = ""

    OUTPUT_FILE.parent.mkdir(parents=True, exist_ok=True)
    df.to_excel(OUTPUT_FILE, index=False)
    print(f"Success: generated {len(df)} personalized links at {OUTPUT_FILE}")


if __name__ == "__main__":
    main()
