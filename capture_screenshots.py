#!/usr/bin/env python3
"""Capture all Valued AI screenshots using Playwright."""

import asyncio
from playwright.async_api import async_playwright

SCREENSHOTS_DIR = "/Users/varun/Downloads/startup_ideas/procurement-ai/demo_screenshots"
BASE_URL = "http://localhost:3001"

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        context = await browser.new_context(
            viewport={"width": 1400, "height": 900},
            device_scale_factor=2,  # Retina quality
        )
        page = await context.new_page()

        # Helper to set role via localStorage before navigating
        async def set_role(role):
            await page.evaluate(f"""() => {{
                const raw = localStorage.getItem('valued-ai-store');
                if (raw) {{
                    const data = JSON.parse(raw);
                    data.state = data.state || {{}};
                    data.state.role = '{role}';
                    localStorage.setItem('valued-ai-store', JSON.stringify(data));
                }}
            }}""")

        # 1. Dashboard - SC role
        print("1. Dashboard (SC)...")
        await page.goto(f"{BASE_URL}/", wait_until="networkidle", timeout=15000)
        await page.wait_for_timeout(2000)  # Let hydration + render complete
        await page.screenshot(path=f"{SCREENSHOTS_DIR}/01_dashboard_sc.png", full_page=False)
        print("   ✓ saved")

        # 2. Pipeline - Vendor
        print("2. Pipeline (Vendor)...")
        await page.goto(f"{BASE_URL}/pipeline", wait_until="networkidle", timeout=15000)
        await page.wait_for_timeout(1500)
        await page.screenshot(path=f"{SCREENSHOTS_DIR}/02_pipeline_vendor.png", full_page=False)
        print("   ✓ saved")

        # 3. Pipeline - Marketplace
        print("3. Pipeline (Marketplace)...")
        mkt_btn = page.locator("button", has_text="Marketplace Pipeline")
        await mkt_btn.click()
        await page.wait_for_timeout(1000)
        await page.screenshot(path=f"{SCREENSHOTS_DIR}/03_pipeline_marketplace.png", full_page=False)
        print("   ✓ saved")

        # Scroll right to see marketplace cards
        pipeline_area = page.locator("main")
        await pipeline_area.evaluate("el => el.querySelector('.overflow-x-auto')?.scrollTo(600, 0)")
        await page.wait_for_timeout(800)
        await page.screenshot(path=f"{SCREENSHOTS_DIR}/03b_pipeline_marketplace_shipped.png", full_page=False)
        print("   ✓ saved (scrolled)")

        # 4. Orders list
        print("4. Orders list...")
        await page.goto(f"{BASE_URL}/orders", wait_until="networkidle", timeout=15000)
        await page.wait_for_timeout(1500)
        await page.screenshot(path=f"{SCREENSHOTS_DIR}/04_orders_list.png", full_page=False)
        print("   ✓ saved")

        # 5. Order detail
        print("5. Order detail...")
        await page.goto(f"{BASE_URL}/orders/PO-2024-1861", wait_until="networkidle", timeout=15000)
        await page.wait_for_timeout(1500)
        await page.screenshot(path=f"{SCREENSHOTS_DIR}/05_order_detail_top.png", full_page=False)
        print("   ✓ saved (top)")

        # Scroll down to see email thread
        await page.evaluate("window.scrollBy(0, 500)")
        await page.wait_for_timeout(800)
        await page.screenshot(path=f"{SCREENSHOTS_DIR}/05b_order_detail_email.png", full_page=False)
        print("   ✓ saved (email thread)")

        # 6. New Request - Vendor PO
        print("6. New Request (Vendor PO)...")
        await page.goto(f"{BASE_URL}/new-request", wait_until="networkidle", timeout=15000)
        await page.wait_for_timeout(1500)
        await page.screenshot(path=f"{SCREENSHOTS_DIR}/06_new_request_vendor.png", full_page=False)
        print("   ✓ saved")

        # Switch to Marketplace
        print("6b. New Request (Marketplace)...")
        mkt_radio = page.locator("text=Marketplace").first
        await mkt_radio.click()
        await page.wait_for_timeout(800)
        await page.screenshot(path=f"{SCREENSHOTS_DIR}/06b_new_request_marketplace.png", full_page=False)
        print("   ✓ saved")

        # 7. Vendors
        print("7. Vendors...")
        await page.goto(f"{BASE_URL}/vendors", wait_until="networkidle", timeout=15000)
        await page.wait_for_timeout(1500)
        await page.screenshot(path=f"{SCREENSHOTS_DIR}/07_vendors.png", full_page=False)
        print("   ✓ saved")

        # 8. Analytics - top
        print("8. Analytics...")
        await page.goto(f"{BASE_URL}/analytics", wait_until="networkidle", timeout=15000)
        await page.wait_for_timeout(1500)
        await page.screenshot(path=f"{SCREENSHOTS_DIR}/08_analytics_top.png", full_page=False)
        print("   ✓ saved (top)")

        # Analytics - scrolled
        await page.evaluate("window.scrollBy(0, 500)")
        await page.wait_for_timeout(800)
        await page.screenshot(path=f"{SCREENSHOTS_DIR}/08b_analytics_middle.png", full_page=False)
        print("   ✓ saved (middle)")

        await page.evaluate("window.scrollBy(0, 400)")
        await page.wait_for_timeout(800)
        await page.screenshot(path=f"{SCREENSHOTS_DIR}/08c_analytics_insights.png", full_page=False)
        print("   ✓ saved (AI insights)")

        # 9. Engineer Dashboard
        print("9. Engineer Dashboard...")
        await page.goto(f"{BASE_URL}/", wait_until="networkidle", timeout=15000)
        await page.wait_for_timeout(1500)
        # Change role to engineer
        role_select = page.locator("select")
        await role_select.select_option("engineer")
        await page.wait_for_timeout(1500)
        await page.screenshot(path=f"{SCREENSHOTS_DIR}/09_engineer_dashboard.png", full_page=False)
        print("   ✓ saved")

        # 10. Finance Dashboard
        print("10. Finance Dashboard...")
        await role_select.select_option("finance")
        await page.wait_for_timeout(1500)
        await page.screenshot(path=f"{SCREENSHOTS_DIR}/10_finance_dashboard.png", full_page=False)
        print("   ✓ saved")

        await browser.close()
        print("\n✅ All screenshots captured!")

asyncio.run(main())
