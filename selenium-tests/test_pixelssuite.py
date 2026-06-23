# ============================================================
# IT4100 – SQA Assignment 2026
# Automated Tests: Selenium (Python)
# Member 3 | Tool: Selenium WebDriver
# System Under Test: https://www.pixelssuite.com/
# ============================================================

import time
import os
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from webdriver_manager.chrome import ChromeDriverManager

URL = "https://www.pixelssuite.com/"

# Create screenshots folder
os.makedirs("screenshots", exist_ok=True)

# Setup Chrome driver
options = webdriver.ChromeOptions()
options.add_argument("--start-maximized")
options.add_argument("--ignore-certificate-errors")
driver = webdriver.Chrome(service=Service(ChromeDriverManager().install()), options=options)
wait = WebDriverWait(driver, 10)

results = []

def screenshot(name):
    driver.save_screenshot(f"screenshots/{name}.png")
    print(f"  Screenshot saved: {name}.png")

def log(tc_id, name, status, note=""):
    mark = "PASS" if status else "FAIL"
    results.append((tc_id, name, mark, note))
    print(f"  [{mark}] {tc_id}: {name}" + (f" — {note}" if note else ""))

# ── TC-S01: Homepage loads correctly ────────────────────────
print("\nTC-S01: Homepage loads correctly")
try:
    driver.get(URL)
    time.sleep(2)
    assert "PixelsSuite" in driver.title
    screenshot("TC-S01-homepage")
    log("TC-S01", "Homepage loads correctly", True)
except Exception as e:
    screenshot("TC-S01-homepage-fail")
    log("TC-S01", "Homepage loads correctly", False, str(e))

# ── TC-S02: All navigation menus visible ────────────────────
print("\nTC-S02: All navigation menus visible")
try:
    driver.get(URL)
    time.sleep(2)
    menus = ["Document Converter", "Editor", "Resize", "Crop", "Compress", "Image Converter", "More"]
    for menu in menus:
        el = wait.until(EC.visibility_of_element_located((By.XPATH, f"//*[contains(text(), '{menu}')]")))
        assert el.is_displayed(), f"{menu} not visible"
    screenshot("TC-S02-navigation")
    log("TC-S02", "All navigation menus visible", True)
except Exception as e:
    screenshot("TC-S02-navigation-fail")
    log("TC-S02", "All navigation menus visible", False, str(e))

# ── TC-S03: Document Converter dropdown opens ───────────────
print("\nTC-S03: Document Converter dropdown opens")
try:
    driver.get(URL)
    time.sleep(2)
    driver.find_element(By.XPATH, "//*[contains(text(), 'Document Converter')]").click()
    time.sleep(1)
    screenshot("TC-S03-doc-converter-dropdown")
    log("TC-S03", "Document Converter dropdown opens", True)
except Exception as e:
    screenshot("TC-S03-fail")
    log("TC-S03", "Document Converter dropdown opens", False, str(e))

# ── TC-S04: Resize dropdown opens ───────────────────────────
print("\nTC-S04: Resize dropdown opens")
try:
    driver.get(URL)
    time.sleep(2)
    driver.find_element(By.XPATH, "(//*[contains(text(), 'Resize')])[1]").click()
    time.sleep(1)
    screenshot("TC-S04-resize-dropdown")
    log("TC-S04", "Resize dropdown opens", True)
except Exception as e:
    screenshot("TC-S04-fail")
    log("TC-S04", "Resize dropdown opens", False, str(e))

# ── TC-S05: Compress Image page loads ───────────────────────
print("\nTC-S05: Compress Image page loads")
try:
    driver.get(URL)
    time.sleep(2)
    driver.find_element(By.XPATH, "(//*[contains(text(), 'Compress')])[1]").click()
    time.sleep(1)
    driver.find_element(By.XPATH, "(//*[contains(text(), 'Compress Image')])[1]").click()
    time.sleep(2)
    assert "compress" in driver.current_url.lower()
    screenshot("TC-S05-compress-page")
    log("TC-S05", "Compress Image page loads", True)
except Exception as e:
    screenshot("TC-S05-fail")
    log("TC-S05", "Compress Image page loads", False, str(e))

# ── TC-S06: Image Converter To WebP page loads ──────────────
print("\nTC-S06: Image Converter To WebP page loads")
try:
    driver.get(URL)
    time.sleep(2)
    driver.find_element(By.XPATH, "(//*[contains(text(), 'Image Converter')])[1]").click()
    time.sleep(1)
    driver.find_element(By.XPATH, "(//*[contains(text(), 'To WebP')])[1]").click()
    time.sleep(2)
    screenshot("TC-S06-image-converter-webp")
    log("TC-S06", "Image Converter To WebP page loads", True)
except Exception as e:
    screenshot("TC-S06-fail")
    log("TC-S06", "Image Converter To WebP page loads", False, str(e))

# ── TC-S07: Crop WebP page loads ────────────────────────────
print("\nTC-S07: Crop WebP page loads")
try:
    driver.get(URL)
    time.sleep(2)
    driver.find_element(By.XPATH, "(//*[contains(text(), 'Crop')])[1]").click()
    time.sleep(1)
    driver.find_element(By.XPATH, "(//*[contains(text(), 'Crop WebP')])[1]").click()
    time.sleep(2)
    screenshot("TC-S07-crop-webp")
    log("TC-S07", "Crop WebP page loads", True)
except Exception as e:
    screenshot("TC-S07-fail")
    log("TC-S07", "Crop WebP page loads", False, str(e))

# ── TC-S08: More menu opens ──────────────────────────────────
print("\nTC-S08: More menu opens with sub-options")
try:
    driver.get(URL)
    time.sleep(2)
    driver.find_element(By.XPATH, "(//*[contains(text(), 'More')])[1]").click()
    time.sleep(1)
    el = driver.find_element(By.XPATH, "//*[contains(text(), 'Meme Generator')]")
    assert el is not None
    screenshot("TC-S08-more-menu")
    log("TC-S08", "More menu opens with sub-options", True)
except Exception as e:
    screenshot("TC-S08-fail")
    log("TC-S08", "More menu opens with sub-options", False, str(e))

# ── TC-S09: Rotate Image page loads ─────────────────────────
print("\nTC-S09: Rotate Image page loads")
try:
    driver.get(URL)
    time.sleep(2)
    driver.find_element(By.XPATH, "(//*[contains(text(), 'More')])[1]").click()
    time.sleep(1)
    driver.find_element(By.XPATH, "(//*[contains(text(), 'Rotate Image')])[1]").click()
    time.sleep(2)
    screenshot("TC-S09-rotate-image")
    log("TC-S09", "Rotate Image page loads", True)
except Exception as e:
    screenshot("TC-S09-fail")
    log("TC-S09", "Rotate Image page loads", False, str(e))

# ── TC-S10: Page title check on homepage ────────────────────
print("\nTC-S10: Page title check")
try:
    driver.get(URL)
    time.sleep(2)
    title = driver.title
    assert len(title) > 0, "Title is empty"
    screenshot("TC-S10-page-title")
    log("TC-S10", f"Page title is '{title}'", True)
except Exception as e:
    screenshot("TC-S10-fail")
    log("TC-S10", "Page title check", False, str(e))

# ── Close browser ────────────────────────────────────────────
driver.quit()

# ── Print summary ────────────────────────────────────────────
print("\n" + "="*55)
print("  SELENIUM TEST RESULTS SUMMARY")
print("="*55)
passed = sum(1 for r in results if r[2] == "PASS")
failed = sum(1 for r in results if r[2] == "FAIL")
for r in results:
    mark = "✓" if r[2] == "PASS" else "✗"
    print(f"  {mark} {r[0]}: {r[1]}")
print("="*55)
print(f"  {passed} passed  |  {failed} failed  |  {len(results)} total")
print("="*55)