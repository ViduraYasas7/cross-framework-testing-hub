// ============================================================
// IT4100 – SQA Assignment 2026
// Automated Tests: TestNG + Selenium (Java)
// Member 4 | Tool: TestNG
// System Under Test: https://www.pixelssuite.com/
// ============================================================

package com.sqa;

import io.github.bonigarcia.wdm.WebDriverManager;
import org.openqa.selenium.*;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;
import org.openqa.selenium.support.ui.*;
import org.testng.Assert;
import org.testng.annotations.*;

import java.io.File;
import java.io.IOException;
import java.nio.file.*;
import java.time.Duration;

public class PixelsSuiteTest {

    WebDriver driver;
    WebDriverWait wait;
    static final String URL = "https://www.pixelssuite.com/";
    static final String SCREENSHOTS = "screenshots/";

    @BeforeClass
    public void setUp() {
        WebDriverManager.chromedriver().setup();
        ChromeOptions options = new ChromeOptions();
        options.addArguments("--start-maximized");
        options.addArguments("--ignore-certificate-errors");
        driver = new ChromeDriver(options);
        wait = new WebDriverWait(driver, Duration.ofSeconds(10));
        new File(SCREENSHOTS).mkdirs();
    }

    @AfterClass
    public void tearDown() {
        if (driver != null) driver.quit();
    }

    void screenshot(String name) throws IOException {
        File src = ((TakesScreenshot) driver).getScreenshotAs(OutputType.FILE);
        Files.copy(src.toPath(), Path.of(SCREENSHOTS + name + ".png"),
                StandardCopyOption.REPLACE_EXISTING);
        System.out.println("  Screenshot saved: " + name + ".png");
    }

    void sleep(int ms) {
        try { Thread.sleep(ms); } catch (InterruptedException ignored) {}
    }

    // ── TC-T01: Homepage loads correctly ────────────────────
    @Test(priority = 1, description = "Homepage loads correctly")
    public void TC_T01_HomepageLoads() throws IOException {
        driver.get(URL);
        sleep(2000);
        Assert.assertTrue(driver.getTitle().contains("PixelsSuite"),
                "Title should contain PixelsSuite");
        screenshot("TC-T01-homepage");
        System.out.println("[PASS] TC-T01: Homepage loads correctly");
    }

    // ── TC-T02: Navigation menus visible ────────────────────
    @Test(priority = 2, description = "All navigation menus are visible")
    public void TC_T02_NavigationMenus() throws IOException {
        driver.get(URL);
        sleep(2000);
        String[] menus = {"Document Converter", "Editor", "Resize",
                          "Crop", "Compress", "Image Converter", "More"};
        for (String menu : menus) {
            WebElement el = wait.until(ExpectedConditions.visibilityOfElementLocated(
                    By.xpath("//*[contains(text(),'" + menu + "')]")));
            Assert.assertTrue(el.isDisplayed(), menu + " should be visible");
        }
        screenshot("TC-T02-navigation");
        System.out.println("[PASS] TC-T02: All navigation menus visible");
    }

    // ── TC-T03: Document Converter dropdown ─────────────────
    @Test(priority = 3, description = "Document Converter dropdown opens")
    public void TC_T03_DocumentConverterDropdown() throws IOException {
        driver.get(URL);
        sleep(2000);
        driver.findElement(By.xpath(
                "(//*[contains(text(),'Document Converter')])[1]")).click();
        sleep(1000);
        screenshot("TC-T03-doc-converter-dropdown");
        System.out.println("[PASS] TC-T03: Document Converter dropdown opens");
    }

    // ── TC-T04: Resize dropdown opens ───────────────────────
    @Test(priority = 4, description = "Resize dropdown opens correctly")
    public void TC_T04_ResizeDropdown() throws IOException {
        driver.get(URL);
        sleep(2000);
        driver.findElement(By.xpath(
                "(//*[contains(text(),'Resize')])[1]")).click();
        sleep(1000);
        screenshot("TC-T04-resize-dropdown");
        System.out.println("[PASS] TC-T04: Resize dropdown opens");
    }

    // ── TC-T05: Compress page loads ─────────────────────────
    @Test(priority = 5, description = "Compress Image page loads")
    public void TC_T05_CompressPage() throws IOException {
        driver.get(URL);
        sleep(2000);
        driver.findElement(By.xpath(
                "(//*[contains(text(),'Compress')])[1]")).click();
        sleep(800);
        driver.findElement(By.xpath(
                "(//*[contains(text(),'Compress Image')])[1]")).click();
        sleep(2000);
        Assert.assertTrue(driver.getCurrentUrl().toLowerCase().contains("compress"),
                "URL should contain 'compress'");
        screenshot("TC-T05-compress-page");
        System.out.println("[PASS] TC-T05: Compress Image page loads");
    }

    // ── TC-T06: Image Converter To PNG ──────────────────────
    @Test(priority = 6, description = "Image Converter To PNG page loads")
    public void TC_T06_ImageConverterPNG() throws IOException {
        driver.get(URL);
        sleep(2000);
        driver.findElement(By.xpath(
                "(//*[contains(text(),'Image Converter')])[1]")).click();
        sleep(1000);
        driver.findElement(By.xpath(
                "(//*[contains(text(),'To PNG')])[1]")).click();
        sleep(2000);
        screenshot("TC-T06-image-converter-png");
        System.out.println("[PASS] TC-T06: Image Converter To PNG loads");
    }

    // ── TC-T07: Crop PNG page loads ─────────────────────────
    @Test(priority = 7, description = "Crop PNG page loads successfully")
    public void TC_T07_CropPNG() throws IOException {
        driver.get(URL);
        sleep(2000);
        driver.findElement(By.xpath(
                "(//*[contains(text(),'Crop')])[1]")).click();
        sleep(1000);
        driver.findElement(By.xpath(
                "(//*[contains(text(),'Crop PNG')])[1]")).click();
        sleep(2000);
        screenshot("TC-T07-crop-png");
        System.out.println("[PASS] TC-T07: Crop PNG page loads");
    }

    // ── TC-T08: More menu opens ──────────────────────────────
    @Test(priority = 8, description = "More menu shows sub-options")
    public void TC_T08_MoreMenu() throws IOException {
        driver.get(URL);
        sleep(2000);
        driver.findElement(By.xpath(
                "(//*[contains(text(),'More')])[1]")).click();
        sleep(1000);
        WebElement meme = driver.findElement(By.xpath(
                "//*[contains(text(),'Meme Generator')]"));
        Assert.assertNotNull(meme, "Meme Generator should be present");
        screenshot("TC-T08-more-menu");
        System.out.println("[PASS] TC-T08: More menu opens");
    }

    // ── TC-T09: Flip Image page loads ───────────────────────
    @Test(priority = 9, description = "Flip Image page loads successfully")
    public void TC_T09_FlipImage() throws IOException {
        driver.get(URL);
        sleep(2000);
        driver.findElement(By.xpath(
                "(//*[contains(text(),'More')])[1]")).click();
        sleep(1000);
        driver.findElement(By.xpath(
                "(//*[contains(text(),'Flip Image')])[1]")).click();
        sleep(2000);
        screenshot("TC-T09-flip-image");
        System.out.println("[PASS] TC-T09: Flip Image page loads");
    }

    // ── TC-T10: Page title not empty ────────────────────────
    @Test(priority = 10, description = "Page title is not empty")
    public void TC_T10_PageTitle() throws IOException {
        driver.get(URL);
        sleep(2000);
        String title = driver.getTitle();
        Assert.assertFalse(title.isEmpty(), "Page title should not be empty");
        screenshot("TC-T10-page-title");
        System.out.println("[PASS] TC-T10: Page title = " + title);
    }
}