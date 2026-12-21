"""Build the Gemini upload from an explicit allowlist. No network or dependencies."""
import argparse
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

HERE = Path(__file__).resolve().parent
ICON = HERE.parent / 'plugins/stalemate/.claude-plugin/icon.png'


def build(destination):
    files = {
        'SKILL.md': (HERE / 'SKILL.md').read_text(encoding='utf-8').encode('utf-8'),
        'assets/stalemate.png': ICON.read_bytes(),
    }
    destination = Path(destination)
    if destination.suffix.lower() != '.zip':
        raise ValueError('Choose a .zip destination')
    with ZipFile(destination, 'w') as archive:
        for name, data in files.items():
            info = ZipInfo(name)  # Fixed timestamp for reproducible builds.
            info.create_system = 3
            info.external_attr = 0o100644 << 16
            archive.writestr(info, data, compress_type=ZIP_DEFLATED)
    return destination


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('output', nargs='?', default='stalemate-gemini.zip')
    print(build(parser.parse_args().output))
