from decimal import Decimal
import unittest
from calculator import order_total

class OrderTotalTests(unittest.TestCase):
    def test_multiple_units(self):
        self.assertEqual(order_total(Decimal("2.50"), 3), Decimal("7.50"))
    def test_zero_quantity(self):
        self.assertEqual(order_total(Decimal("2.50"), 0), Decimal("0.00"))
    def test_one_unit(self):
        self.assertEqual(order_total(Decimal("2.50"), 1), Decimal("2.50"))
    def test_negative_quantity(self):
        with self.assertRaises(ValueError):
            order_total(Decimal("2.50"), -1)

if __name__ == "__main__":
    unittest.main()
