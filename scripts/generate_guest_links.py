r"""Generate personalized wedding invitation links and ready-to-send messages.

Usage (from D:\sopheak-sierlik-wedding):
    python scripts\generate_guest_links.py
"""

from __future__ import annotations

import base64
import re
import sys
from pathlib import Path

from openpyxl import Workbook, load_workbook
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.worksheet.views import Selection

BASE_URL = "https://kayoeung.github.io/sopheak-sierlik-wedding/"

# Set to True to send English messages automatically when a guest name has no
# Khmer script (unless overridden by a Language column in guests.xlsx).
AUTO_ENGLISH_FOR_LATIN_NAMES = False

# Set to True to strip invisible zero-width spaces (U+200B) from guest names.
# Note: stripping them changes the ?g= link for rows that contained U+200B.
STRIP_INVISIBLE_SPACES = True

ROOT_DIR = Path(__file__).resolve().parent.parent
INPUT_PATH = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT_DIR / "raw-assets" / "guests.xlsx"
OUTPUT_PATH = Path(sys.argv[2]) if len(sys.argv) > 2 else ROOT_DIR / "raw-assets" / "guests_with_links.xlsx"

NAME_HEADER_CANDIDATES = (
    "guest name",
    "guest_name",
    "full name",
    "full_name",
    "name",
    "guest",
    "ឈ្មោះភ្ញៀវ",
    "ឈ្មោះ",
)

LANG_HEADER_CANDIDATES = ("language", "lang", "ភាសា")
GENERATED_COLUMNS = ("invite_link", "ready_message", "sent")
KHMER_CHAR_RE = re.compile(r"[\u1780-\u17FF]")


def clean_text(value: object, strip_invisible: bool = STRIP_INVISIBLE_SPACES) -> str:
    if value is None:
        return ""
    text = str(value).replace("\u00a0", " ")
    if strip_invisible:
        text = text.replace("\u200b", "").replace("\ufeff", "")
    return re.sub(r"\s+", " ", text).strip()


def encode_guest_name(name: str) -> str:
    """Encode UTF-8 guest name to URL-safe Base64 without '=' padding."""
    raw = clean_text(name).encode("utf-8")
    return base64.urlsafe_b64encode(raw).decode("ascii").rstrip("=")


def build_invite_link(name: str) -> str:
    return f"{BASE_URL}?g={encode_guest_name(name)}"


def build_khmer_message(name: str, link: str) -> str:
    clean_name = clean_text(name)
    return (
        f"សូមគោរពអញ្ជើញ {clean_name}\n\n"
        f"ចូលរួមក្នុងពិធីសិរីមង្គលអាពាហ៍ពិពាហ៍របស់ ឃឹម សុភ័ក្ត្រ និង តាន់ សៀលិ "
        f"នៅថ្ងៃចន្ទ ទី១៨ ខែមករា ឆ្នាំ២០២៧ វេលាម៉ោង ៥:៣០ ល្ងាច "
        f"នៅវិមានជ័យ អៀងអាយ ខេត្តកោះកុង។\n\n"
        f"យើងខ្ញុំសូមអភ័យទោសទុកជាមុន ដែលមិនបានទៅអញ្ជើញដោយផ្ទាល់ "
        f"និងសូមថ្លែងអំណរគុណចំពោះការអធ្យាស្រ័យ។ "
        f"យើងខ្ញុំពិតជាទន្ទឹងរង់ចាំស្វាគមន៍វត្តមានដ៏ខ្ពង់ខ្ពស់ក្នុងថ្ងៃពិសេសរបស់យើងខ្ញុំ។\n\n"
        f"សូមចុចតំណភ្ជាប់ខាងក្រោមដើម្បីបើកធៀបការ៖\n"
        f"{link}"
    )


def build_english_message(name: str, link: str) -> str:
    clean_name = clean_text(name)
    return (
        f"Dear {clean_name},\n\n"
        f"You are warmly invited to celebrate the wedding dinner reception of "
        f"Khim Sopheak and Tan SierLik on Monday, January 18, 2027 at 5:30 PM "
        f"at Vimeanchey Eang Oay, Koh Kong Province.\n\n"
        f"We sincerely apologize for not being able to invite you in person, "
        f"and we truly appreciate your understanding. "
        f"Your presence would mean so much to us on our special day.\n\n"
        f"Please tap the link below to open your invitation:\n"
        f"{link}"
    )


def resolve_language(name: str, lang_value: object) -> str:
    explicit = clean_text(lang_value).lower()
    if explicit.startswith("en"):
        return "en"
    if explicit.startswith(("kh", "km")):
        return "kh"
    if AUTO_ENGLISH_FOR_LATIN_NAMES and not KHMER_CHAR_RE.search(name):
        return "en"
    return "kh"


def build_telegram_message(name: str, link: str, lang: str = "kh") -> str:
    if lang == "en":
        return build_english_message(name, link)
    return build_khmer_message(name, link)


def find_column_index(headers: list[str], candidates: tuple[str, ...]) -> int | None:
    normalized = [clean_text(h).lower() for h in headers]
    for candidate in candidates:
        if candidate in normalized:
            return normalized.index(candidate)
    return None


def main() -> None:
    if not INPUT_PATH.exists():
        print(f"ERROR: Could not find input file: {INPUT_PATH}")
        print(r"Put your guest Excel file at raw-assets\guests.xlsx and run again.")
        sys.exit(1)

    src_wb = load_workbook(INPUT_PATH, data_only=True)
    src_ws = src_wb.active

    raw_headers = [clean_text(cell.value) for cell in src_ws[1]]
    if not any(raw_headers):
        print("ERROR: Row 1 of guests.xlsx is empty. Add a column header such as 'Name'.")
        sys.exit(1)

    name_idx = find_column_index(raw_headers, NAME_HEADER_CANDIDATES)
    if name_idx is None:
        name_idx = 0
        print(
            f"Note: No standard name header matched. Using first column: '{raw_headers[0] or 'Column A'}'."
        )

    lang_idx = find_column_index(raw_headers, LANG_HEADER_CANDIDATES)
    sent_src_idx = find_column_index(raw_headers, ("sent",))

    # Keep non-empty source columns (drop blank unnamed columns and old generated columns)
    keep_cols: list[tuple[int, str]] = []
    for col_idx in range(len(raw_headers)):
        header = raw_headers[col_idx]
        if header.lower() in GENERATED_COLUMNS:
            continue
        has_data = any(
            clean_text(src_ws.cell(row=r, column=col_idx + 1).value) != ""
            for r in range(2, src_ws.max_row + 1)
        )
        if header or has_data:
            keep_cols.append((col_idx, header or f"Column_{col_idx + 1}"))

    # Build a fresh workbook so no old scroll position, cursor, filter, or hidden rows carry over
    out_wb = Workbook()
    out_ws = out_wb.active
    out_ws.title = "Guests"

    out_headers = [label for _, label in keep_cols] + ["Invite_Link", "Ready_Message", "Sent"]
    link_col = len(out_headers) - 2
    msg_col = len(out_headers) - 1
    sent_col = len(out_headers)

    header_fill = PatternFill(start_color="1E2E4F", end_color="1E2E4F", fill_type="solid")
    header_font = Font(bold=True, color="FAFBFD")
    for col_idx, header in enumerate(out_headers, start=1):
        cell = out_ws.cell(row=1, column=col_idx, value=header)
        cell.fill = header_fill
        cell.font = header_font
        cell.alignment = Alignment(horizontal="left", vertical="center")
    out_ws.row_dimensions[1].height = 24

    processed = 0
    english_count = 0
    khmer_count = 0
    sample_kh: tuple[str, str, str] | None = None
    sample_en: tuple[str, str, str] | None = None

    out_row = 2
    for row_num in range(2, src_ws.max_row + 1):
        raw_name = src_ws.cell(row=row_num, column=name_idx + 1).value
        guest_name = clean_text(raw_name)
        if not guest_name:
            continue

        for out_col_idx, (src_col_idx, _) in enumerate(keep_cols, start=1):
            val = src_ws.cell(row=row_num, column=src_col_idx + 1).value
            if src_col_idx == name_idx:
                val = guest_name
            cell = out_ws.cell(row=out_row, column=out_col_idx, value=val)
            cell.alignment = Alignment(vertical="top", wrap_text=True)

        lang_val = src_ws.cell(row=row_num, column=lang_idx + 1).value if lang_idx is not None else None
        lang = resolve_language(guest_name, lang_val)
        link = build_invite_link(guest_name)
        message = build_telegram_message(guest_name, link, lang)

        link_cell = out_ws.cell(row=out_row, column=link_col, value=link)
        link_cell.hyperlink = link
        link_cell.font = Font(color="1D4ED8", underline="single")
        link_cell.alignment = Alignment(vertical="top", wrap_text=False)

        msg_cell = out_ws.cell(row=out_row, column=msg_col, value=message)
        msg_cell.alignment = Alignment(vertical="top", wrap_text=True)

        existing_sent = (
            src_ws.cell(row=row_num, column=sent_src_idx + 1).value
            if sent_src_idx is not None
            else ""
        )
        sent_cell = out_ws.cell(row=out_row, column=sent_col, value="" if existing_sent is None else existing_sent)
        sent_cell.alignment = Alignment(horizontal="center", vertical="top")

        out_ws.row_dimensions[out_row].height = 130
        out_row += 1
        processed += 1

        if lang == "en":
            english_count += 1
            if sample_en is None:
                sample_en = (guest_name, link, message)
        else:
            khmer_count += 1
            if sample_kh is None:
                sample_kh = (guest_name, link, message)

    # Guarantee the file always opens at row 1/2 with no filters or hidden rows
    out_ws.freeze_panes = "A2"
    out_ws.sheet_view.topLeftCell = "A1"
    out_ws.sheet_view.selection = [Selection(pane="bottomLeft", activeCell="A2", sqref="A2")]
    out_ws.auto_filter.ref = None

    for idx, header in enumerate(out_headers, start=1):
        letter = out_ws.cell(row=1, column=idx).column_letter
        h_lower = header.lower()
        if h_lower == "invite_link":
            out_ws.column_dimensions[letter].width = 48
        elif h_lower == "ready_message":
            out_ws.column_dimensions[letter].width = 68
        elif h_lower == "sent":
            out_ws.column_dimensions[letter].width = 12
        elif h_lower == "no":
            out_ws.column_dimensions[letter].width = 8
        elif h_lower in NAME_HEADER_CANDIDATES:
            out_ws.column_dimensions[letter].width = 32
        else:
            out_ws.column_dimensions[letter].width = max(16, len(header) + 6)

    OUTPUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    try:
        out_wb.save(OUTPUT_PATH)
    except PermissionError:
        print(f"ERROR: Close '{OUTPUT_PATH.name}' in Excel first, then run again.")
        sys.exit(1)

    print(f"Done! Generated {processed} personalized invite links ({khmer_count} Khmer, {english_count} English).")
    print(f"Saved to: {OUTPUT_PATH}")
    if sample_kh:
        name, link, msg = sample_kh
        print("\n--- Sample Khmer Output ---")
        print(f"Guest: {name}")
        print(f"Link : {link}")
        print(msg)
    if sample_en:
        name, link, msg = sample_en
        print("\n--- Sample English Output ---")
        print(f"Guest: {name}")
        print(f"Link : {link}")
        print(msg)


if __name__ == "__main__":
    main()
