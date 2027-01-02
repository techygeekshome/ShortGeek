"""See what's new is offered once after an update, and never on a first install."""
import tempfile
import unittest
from pathlib import Path

from app.updated import just_updated


class JustUpdated(unittest.TestCase):
    def test_first_install_then_update(self):
        with tempfile.TemporaryDirectory() as d:
            folder = Path(d)
            self.assertFalse(just_updated("1.0", folder, used_before=False))
            self.assertFalse(just_updated("1.0", folder, used_before=True))
            self.assertTrue(just_updated("1.1", folder, used_before=True))
            self.assertFalse(just_updated("1.1", folder, used_before=True))

    def test_update_from_a_version_that_kept_no_note(self):
        with tempfile.TemporaryDirectory() as d:
            self.assertTrue(just_updated("1.1", Path(d), used_before=True))

    def test_a_folder_that_cannot_be_written_is_not_an_error(self):
        self.assertFalse(just_updated("1.1", Path("no such folder"), used_before=True))


if __name__ == "__main__":
    unittest.main()
