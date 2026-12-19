"""Build the companion and a single offline attachment from the Claude plugin."""
import json
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile


source = Path(__file__).resolve().parents[1] / "plugins" / "stalemate"


def attachment():
    widget = source / "skills/widget"
    prompt = (widget / "references/claude-widget.md").read_text(encoding="utf-8")
    sections = ["Stalemate Today", prompt.strip()]
    for filename in ("widget.json", "widget.js"):
        data = (widget / "assets" / filename).read_text(encoding="utf-8")
        sections.append(f"--- {filename} ---\n{data.rstrip()}\n--- end {filename} ---")
    return ("\n\n".join(sections) + "\n\nEnd of Stalemate Today\n").encode("utf-8")


def build(destination):
    chatgpt = Path(__file__).resolve().parent / "chatgpt"
    manifest = json.loads((source / ".claude-plugin/plugin.json").read_text(encoding="utf-8"))
    skill = "skills/widget/SKILL.md"
    logo = "./assets/stalemate.png"
    helper = {
        "$schema": "https://agent-plugins.org/schemas/1.0.0/plugin.schema.json",
        "name": "stalemate-widget",
        "version": manifest["version"],
        "author": manifest["author"],
        "homepage": manifest["homepage"],
        "description": "Set up a Stalemate iPhone widget through Claude or add a Safari shortcut. No separate Stalemate app required.",
        "extensions": {
            "com.openai": {
                "onboardingSkill": "./" + skill,
                "interface": {
                    "displayName": "Stalemate Widget",
                    "shortDescription": "Explore iPhone Home Screen options",
                    "defaultPrompt": ["Show iPhone setup options"],
                    "composerIcon": logo,
                    "logo": logo,
                },
            },
        },
    }
    payload = {
        "plugin.json": json.dumps(helper, ensure_ascii=False, indent=2).encode("utf-8"),
        skill: (chatgpt / skill).read_bytes(),
        "skills/widget/assets/Stalemate-Today.txt": attachment(),
        "skills/widget/references/claude-widget.md": (source / "skills/widget/references/claude-widget.md").read_bytes(),
        logo[2:]: (source / ".claude-plugin/icon.png").read_bytes(),
    }
    with ZipFile(destination, "w", compression=ZIP_DEFLATED) as archive:
        for name, data in payload.items():
            archive.writestr(name, data)
    with ZipFile(destination) as archive:
        assert archive.testzip() is None
        assert set(archive.namelist()) == set(payload)
        assert all(archive.read(path) == data for path, data in payload.items())


if __name__ == "__main__":
    build("Stalemate-ChatGPT-Widget.zip")
    version = json.loads((source / ".claude-plugin/plugin.json").read_text(encoding="utf-8"))["version"]
    Path(f"Stalemate-Today-{version}.txt").write_bytes(attachment())
