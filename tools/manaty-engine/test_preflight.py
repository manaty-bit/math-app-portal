import os
import subprocess
import tempfile
import unittest
from pathlib import Path
from preflight import probe

class PreflightTest(unittest.TestCase):
    def test_cases(self):
        cwd = os.getcwd()
        with tempfile.TemporaryDirectory() as tmp:
            os.chdir(tmp)
            try:
                def g(*args):
                    return subprocess.check_output(['git', *args], stderr=subprocess.DEVNULL).decode().strip()
                def commit(name, content):
                    Path(name).write_text(content)
                    g('add', name); g('commit', '-m', name)
                g('init', '-b', 'main'); g('config', 'user.name', 'Test'); g('config', 'user.email', 'test@example.invalid')
                commit('shared.txt', 'initial\n'); g('branch', 'feature'); g('branch', 'identical'); g('branch', 'conflicting')
                commit('shared.txt', 'main\n')
                g('switch', 'feature'); commit('app.txt', 'app\n')
                self.assertTrue(probe('main','feature')['merge_tree_clean'])
                self.assertEqual(probe('main','feature')['overlapping_paths'], [])
                g('switch', 'identical'); commit('shared.txt', 'main\n'); g('commit', '--amend', '-m', 'independent identical change')
                self.assertTrue(probe('main','identical')['merge_tree_clean'])
                self.assertEqual(probe('main','identical')['overlapping_paths'], ['shared.txt'])
                g('switch', 'conflicting'); commit('shared.txt', 'different\n')
                before = (g('rev-parse','HEAD'), g('status','--porcelain'))
                result = probe('main','conflicting')
                self.assertFalse(result['merge_tree_clean']); self.assertFalse(result['release_approved'])
                self.assertEqual(before, (g('rev-parse','HEAD'), g('status','--porcelain')))
                with self.assertRaises(RuntimeError): probe('missing-ref','conflicting')
            finally:
                os.chdir(cwd)

if __name__ == '__main__': unittest.main()
