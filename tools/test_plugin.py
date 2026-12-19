"""Offline checks for Stalemate's Claude shortcuts and optional ChatGPT handoff."""
import json
import unittest
from io import BytesIO
from pathlib import Path
from zipfile import ZipFile

from package_widget import build


ROOT = Path(__file__).resolve().parents[1]
PLUGIN = ROOT / "plugins" / "stalemate"
URL = "https://stalemate-production.up.railway.app/mcp"
NAMES = {"setup", "check-in", "weekly-review", "commitments", "verify", "widget"}


class PluginTests(unittest.TestCase):
    def test_marketplace_connector_and_docs(self):
        market = json.loads((ROOT / ".claude-plugin/marketplace.json").read_bytes())
        manifest = json.loads((PLUGIN / ".claude-plugin/plugin.json").read_bytes())
        entry, = market["plugins"]
        self.assertEqual(entry["name"], manifest["name"])
        self.assertEqual(ROOT / entry["source"], PLUGIN)
        self.assertTrue((PLUGIN / manifest["icon"]).is_file())
        servers = json.loads((PLUGIN / ".mcp.json").read_bytes())["mcpServers"]
        self.assertEqual(servers, {"stalemate": {"type": "http", "url": URL}})
        for directory in (ROOT, PLUGIN):
            readme = (directory / "README.md").read_text(encoding="utf-8")
            self.assertIn(manifest["version"], readme)
            self.assertIn(URL, readme)
            self.assertIn(f"`{next(iter(servers))}`", readme)
            self.assertIn("Set up Stalemate using the connected Stalemate MCP server.", readme)

    def test_each_command_requests_its_own_live_workflow(self):
        folder = PLUGIN / "skills"
        self.assertEqual({p for p in folder.rglob("*") if p.is_file()},
                         {folder / name / "SKILL.md" for name in NAMES})
        for name in NAMES:
            with self.subTest(name=name):
                text = (folder / name / "SKILL.md").read_text(encoding="utf-8")
                self.assertTrue(text.startswith(f"---\nname: {name}\ndescription: "))
                self.assertEqual(text.count("get_stalemate_skill"), 1)
                self.assertEqual(text.count('{"name":'), 1)
                self.assertIn('{"name":"' + name + '"}', text)
                self.assertIn("Never use a cached guide", text)
                self.assertNotRegex(text, r"https?://|assets/|references/|\.\./|/stalemate:")

    def test_helper_zip_has_no_offline_guide_or_widget_payload(self):
        output = BytesIO()
        build(output)
        with ZipFile(output) as archive:
            manifest = json.loads(archive.read("plugin.json"))
            helper = manifest["extensions"]["com.openai"]
            skill = helper["onboardingSkill"].removeprefix("./")
            icon = helper["interface"]["logo"].removeprefix("./")
            self.assertCountEqual(archive.namelist(), ["plugin.json", skill, icon])
            prompt = archive.read(skill).decode("utf-8")
            self.assertIn(URL, prompt)
            self.assertNotRegex(prompt, r"assets/|references/|/stalemate:")


if __name__ == "__main__":
    unittest.main()
