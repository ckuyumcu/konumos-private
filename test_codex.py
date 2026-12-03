import io
import unittest
from unittest.mock import patch
import codex_private as app


class PrivateRun(unittest.TestCase):
    def invoke(self, text, result=0):
        with patch.object(app.shutil, 'which', return_value='codex'), patch('sys.stdin', io.StringIO(text)), patch('sys.stdout', new_callable=io.StringIO) as output, patch.object(app.tempfile, 'TemporaryDirectory') as temp, patch.object(app.subprocess, 'run') as run:
            temp.return_value.__enter__.return_value = 'isolated'
            run.return_value.returncode = result
            run.return_value.stdout = 'Deneme yanıtı'
            status = app.main()
            return status, run, output.getvalue()

    def test_private_stdin(self):
        status, run, output = self.invoke('Sentetik soru\n/gonder\n')
        self.assertEqual(status, 0)
        argv = run.call_args.args[0]
        self.assertIn('--ephemeral', argv)
        self.assertIn('read-only', argv)
        self.assertNotIn('Sentetik soru', argv)
        self.assertEqual(run.call_args.kwargs['input'], 'Sentetik soru')
        self.assertEqual(run.call_args.kwargs['cwd'], 'isolated')
        self.assertIn('Deneme yanıtı', output)

    def test_no_fallback(self):
        status, run, output = self.invoke('Deneme\n/gonder\n', 1)
        self.assertEqual(status, 1)
        run.assert_called_once()
        self.assertNotIn('Deneme yanıtı', output)

    def test_cancel_empty_or_eof(self):
        for text in ['/cik\n', 'unfinished', '/gonder\n']:
            with self.subTest(text=text):
                _, run, _ = self.invoke(text)
                run.assert_not_called()
