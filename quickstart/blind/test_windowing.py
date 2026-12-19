import unittest
from windowing import merge_windows

class SmokeTests(unittest.TestCase):
    def test_empty(self):
        self.assertEqual(merge_windows([]), [])
    def test_disjoint_sorted(self):
        self.assertEqual(merge_windows([(4, 6), (0, 2)]), [(0, 2), (4, 6)])
    def test_overlap(self):
        self.assertEqual(merge_windows([(0, 4), (2, 6)]), [(0, 6)])
    def test_touch(self):
        self.assertEqual(merge_windows([(0, 2), (2, 4)]), [(0, 4)])

if __name__ == "__main__":
    unittest.main()
