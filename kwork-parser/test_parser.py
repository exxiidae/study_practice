import csv
import os
import tempfile
import unittest

from parser import parse_page, save_csv

HTML = """
<article class="product_pod">
  <img src="media/book.jpg">
  <h3><a href="catalogue/book.html" title="Test Book">Test...</a></h3>
  <p class="price_color">£10.50</p>
  <p class="availability"> In stock </p>
</article>
<ul><li class="next"><a href="page-2.html">next</a></li></ul>
"""


class ParserTest(unittest.TestCase):
    def test_card(self):
        items, nxt = parse_page(HTML, "https://site.test/")
        self.assertEqual(items[0], {
            "name": "Test Book", "price": "10.50", "availability": "In stock",
            "image": "https://site.test/media/book.jpg",
            "url": "https://site.test/catalogue/book.html"})
        self.assertEqual(nxt, "https://site.test/page-2.html")

    def test_empty_page(self):
        self.assertEqual(parse_page("<html></html>", "https://site.test/"), ([], None))

    def test_csv(self):
        items, _ = parse_page(HTML, "https://site.test/")
        with tempfile.TemporaryDirectory() as folder:
            path = os.path.join(folder, "out.csv")
            save_csv(items, path)
            with open(path, encoding="utf-8-sig", newline="") as f:
                self.assertEqual(list(csv.DictReader(f, delimiter=";")), items)


if __name__ == "__main__":
    unittest.main()
