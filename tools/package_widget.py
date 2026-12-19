"""Export the shared iPhone setup skill for workspaces with ChatGPT plugin uploads."""
import json
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile


def build(destination):
    source = Path(__file__).resolve().parents[1] / "plugins" / "stalemate"
    manifest = json.loads((source / ".claude-plugin/plugin.json").read_text(encoding="utf-8"))
    skill = "skills/widget/SKILL.md"
    logo = "./assets/stalemate.png"
    helper = {
        "$schema": "https://agent-plugins.org/schemas/1.0.0/plugin.schema.json",
        "name": "stalemate-widget",
        "version": manifest["version"],
        "author": manifest["author"],
        "homepage": manifest["homepage"],
        "description": "Set up the premade iPhone Home Screen widget included in compatible Stalemate builds.",
        "extensions": {
            "com.openai": {
                "onboardingSkill": "./" + skill,
                "interface": {
                    "displayName": "Stalemate Widget",
                    "shortDescription": "Add the Stalemate iPhone widget",
                    "defaultPrompt": ["Help me add my Stalemate iPhone widget."],
                    "composerIcon": logo,
                    "logo": logo,
                },
            },
        },
    }
    payload = {
        "plugin.json": json.dumps(helper, ensure_ascii=False, indent=2).encode("utf-8"),
        skill: (source / skill).read_bytes(),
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
