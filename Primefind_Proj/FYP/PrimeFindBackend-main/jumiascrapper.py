import asyncio
import json
import sys
from playwright.async_api import async_playwright
import re
async def scrape_jumia(query="query", output_format="json", max_pages=5):
    result = {
        "status": "success",
        "message": "",
        "data": []
    }
    try:
        async with async_playwright() as p:
            browser = await p.chromium.launch(headless=False)
            page = await browser.new_page()

            await page.goto("https://www.jumia.co.ke/")
            await page.wait_for_selector('input[name="q"]')
            await page.fill('input[name="q"]', query)
            await page.press('input[name="q"]', 'Enter')
            await page.wait_for_selector('article.prd')

            products = []
            page_number = 1

            while page_number <= max_pages:
                print(f"Scraping page {page_number}...", file=sys.stderr)
                await page.wait_for_selector('article.prd')
                product_elements = await page.query_selector_all('article.prd')

                for product in product_elements:
                    try:
                        title = await (await product.query_selector('.name')).inner_text()
                        raw_price = await (await product.query_selector('.prc')).inner_text()
                        price_match = re.search(r'[\d,]+', raw_price)
                        price = int(price_match.group(0).replace(',', '')) if price_match else 0
                        discount_elem = await product.query_selector('.bdg._dsct')
                        discount = await discount_elem.inner_text() if discount_elem else "No discount"
                        link = await (await product.query_selector('a.core')).get_attribute('href')
                        image_elem = await product.query_selector('img.img')
                        image = await image_elem.get_attribute('data-src') or await image_elem.get_attribute('src')

                        detail_page = await browser.new_page()
                        await detail_page.goto(f"https://www.jumia.co.ke{link}", timeout=60000)

                        try:
                            product_details_elem = await detail_page.query_selector('div.card.aim.-mtm .markup')
                            product_details = await product_details_elem.inner_text() if product_details_elem else "N/A"
                        except Exception as e:
                            print(f"Error extracting product details: {e}", file=sys.stderr)
                            product_details = "N/A"
                        try:
                            await detail_page.wait_for_selector('p.-fs16.-pts', timeout=5000)
                            rating_paragraphs = await detail_page.query_selector_all('p.-fs16.-pts')
                            rating_count = "0"

                            for para in rating_paragraphs:
                                text = await para.inner_text()
                                if "verified ratings" in text:
                                    match = re.search(r"(\d[\d,]*)", text)
                                    rating_count = match.group(1).replace(",", "") if match else "0"
                                break
                        except Exception as e:
                            print(f"Error extracting rating count: {e}", file=sys.stderr)
                            rating_count = "0"
                        try:
                            features_elem = await detail_page.query_selector('article.col8.-pvs .markup')
                            key_features = await features_elem.inner_text() if features_elem else "N/A"
                        except Exception as e:
                            print(f"Error extracting key features: {e}", file=sys.stderr)
                            key_features = "N/A"

                        try:
                            rating_elem = await detail_page.query_selector('section.card.aim.-mtm .-fs29 span')
                            rating = await rating_elem.inner_text() if rating_elem else "N/A"
                        except Exception as e:
                            print(f"Error extracting rating: {e}", file=sys.stderr)
                            rating = "N/A"

                        # ✅ BRAND NAME extraction
                        try:
                            brand_containers = await detail_page.query_selector_all('div.-pvxs')
                            brand_name = ""
                            for container in brand_containers:
                                text_content = await container.inner_text()
                                if "Brand:" in text_content:
                                    brand_link = await container.query_selector('a._more')
                                    brand_name = await brand_link.inner_text() if brand_link else ""
                                    break
                        except Exception as e:
                                print(f"Error extracting brand name: {e}", file=sys.stderr)
                                brand_name = ""
                            

                        # Extract reviews
                        reviews = []
                        try:
                            await detail_page.wait_for_selector('div.cola article', timeout=5000)
                            review_articles = await detail_page.query_selector_all('div.cola article')

                            for article in review_articles:
                                try:
                                    star_elem = await article.query_selector('.stars')
                                    stars = await star_elem.inner_text() if star_elem else "N/A"

                                    title_elem = await article.query_selector('h3')
                                    review_title = await title_elem.inner_text() if title_elem else "N/A"

                                    content_elem = await article.query_selector('p')
                                    content = await content_elem.inner_text() if content_elem else "N/A"

                                    meta_elem = await article.query_selector('div.-df.-j-bet span')
                                    meta = await meta_elem.inner_text() if meta_elem else "N/A"

                                    reviews.append({
                                        "stars": stars,
                                        "title": review_title,
                                        "content": content,
                                        "meta": meta
                                    })
                                except Exception as e:
                                    print(f"Error extracting individual review: {e}", file=sys.stderr)
                                    continue
                        except Exception as e:
                            print(f"Error extracting reviews: {e}", file=sys.stderr)
                            reviews = []

                        await detail_page.close()

                        products.append({
                            "name": title,
                            "actual_price": price,
                            "Discount": discount,
                            "Product_URL": f"https://www.jumia.co.ke{link}",
                            "image_url": image,
                            "description": product_details,
                            "features": key_features,
                            "ratings": rating,
                            "no_of_ratings":rating_count,
                            "brand": brand_name,
                            "reviews": reviews
                        })

                    except Exception as e:
                        print(f"Error extracting product: {e}", file=sys.stderr)
                        continue

                next_button = await page.query_selector('a[aria-label="Next Page"]')
                if not next_button:
                    break
                await next_button.click()
                page_number += 1

            await browser.close()

            result["data"] = products
            result["message"] = f"Scraped {len(products)} products for '{query}'"

    except Exception as e:
        result["status"] = "error"
        result["message"] = f"An error occurred: {str(e)}"

    print(json.dumps(result))

if __name__ == "__main__":
    query = sys.argv[1] if len(sys.argv) > 1 else "mobiles"
    output_format = sys.argv[2] if len(sys.argv) > 2 else "json"
    asyncio.run(scrape_jumia(query=query, output_format=output_format, max_pages=2))
