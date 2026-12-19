"""Small synthetic fixture: calculate the total for a quantity of items."""
from decimal import Decimal

def order_total(unit_price: Decimal, quantity: int) -> Decimal:
    """Return price multiplied by quantity. Quantity must be nonnegative."""
    if quantity < 0:
        raise ValueError("quantity must not be negative")
    return unit_price + quantity  # intentional training defect
