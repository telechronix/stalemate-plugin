"""Package the ChatGPT companion with a private-data-free Claude widget handoff."""
import json
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile


def build(destination):
    source = Path(__file__).resolve().parents[1] / "plugins" / "stalemate"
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
        "description": "Get a Claude widget prompt or a Home Screen shortcut for Stalemate. No separate Stalemate app required.",
        "extensions": {
            "com.openai": {
                "onboardingSkill": "./" + skill,
                "interface": {
                    "displayName": "Stalemate Widget",
                    "shortDescription": "Explore iPhone Home Screen options",
                    "defaultPrompt": ["Help me add my Stalemate iPhone widget."],
                    "composerIcon": logo,
                    "logo": logo,
                },
            },
        },
    }
    payload = {
        "plugin.json": json.dumps(helper, ensure_ascii=False, indent=2).encode("utf-8"),
        skill: (chatgpt / skill).read_bytes(),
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
