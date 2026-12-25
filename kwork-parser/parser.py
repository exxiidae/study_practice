"""Парсер карточек товаров: название, цена, наличие, фото -> CSV."""
import argparse
import csv
from urllib.parse import urljoin

import requests
from bs4 import BeautifulSoup

START = "https://books.toscrape.com/"
FIELDS = ["name", "price", "availability", "image", "url"]


def parse_page(html, page_url):
    soup = BeautifulSoup(html, "html.parser")
    items = []
    for card in soup.select("article.product_pod"):
        link = card.select_one("h3 a")
        items.append({
            "name": link["title"],
            "price": card.select_one(".price_color").text.lstrip("Â£"),
            "availability": card.select_one(".availability").text.strip(),
            "image": urljoin(page_url, card.select_one("img")["src"]),
            "url": urljoin(page_url, link["href"]),
        })
    nxt = soup.select_one("li.next a")
    return items, urljoin(page_url, nxt["href"]) if nxt else None


def save_csv(items, path):
    with open(path, "w", newline="", encoding="utf-8-sig") as f:
        writer = csv.DictWriter(f, fieldnames=FIELDS, delimiter=";")
        writer.writeheader()
        writer.writerows(items)


def main():
    args = argparse.ArgumentParser(description="Парсер карточек товаров")
    args.add_argument("--pages", type=int, default=2, help="сколько страниц")
    args.add_argument("--out", default="products.csv", help="имя CSV-файла")
    opt = args.parse_args()

    items, url = [], START
    for _ in range(opt.pages):
        if not url:
            break
        try:
            response = requests.get(url, timeout=15)
            response.raise_for_status()
        except requests.RequestException as error:
            raise SystemExit(f"Ошибка загрузки: {error}")
        response.encoding = "utf-8"
        found, url = parse_page(response.text, url)
        items += found
    save_csv(items, opt.out)
    print(f"Сохранено товаров: {len(items)} -> {opt.out}")


if __name__ == "__main__":
    main()
