import tempfile
import unittest
from pathlib import Path
from zipfile import ZipFile

from package import ICON, build


class UploadTests(unittest.TestCase):
    def test_reproducible_upload_contains_only_skill_and_app_icon(self):
        with tempfile.TemporaryDirectory() as temp:
            first = build(Path(temp) / 'one.zip')
            self.assertEqual(first.read_bytes(), build(Path(temp) / 'two.zip').read_bytes())
            with ZipFile(first) as archive:
                self.assertIsNone(archive.testzip())
                self.assertEqual(archive.namelist(), ['SKILL.md', 'assets/stalemate.png'])
                self.assertLess(sum(i.file_size for i in archive.infolist()), 100_000_000)
                icon = archive.read('assets/stalemate.png')
                self.assertTrue(icon.startswith(b'\x89PNG\r\n\x1a\n'))
                self.assertEqual(icon, ICON.read_bytes())
                skill = archive.read('SKILL.md').decode()
                self.assertRegex(skill, r'^---\nname: stalemate\ndescription: [^\n]+\n---\n')
                for term in ('list_commitments', 'get_report', 'Show a Stalemate sample', 'assets/stalemate.png'):
                    self.assertIn(term, skill)
                for term in ('https://', 'get_stalemate_skill', 'submit_proof', 'create_commitment'):
                    self.assertNotIn(term, skill)

    def test_reject_non_archive_destination(self):
        with self.assertRaises(ValueError):
            build('SKILL.md')


if __name__ == '__main__':
    unittest.main()
