-- Cart totals are derived from CartItem + Jewelry.price on read.
ALTER TABLE "Cart" DROP COLUMN "totalPrice";
