package com.jobportal.tests;

import io.github.bonigarcia.wdm.WebDriverManager;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;

import java.time.Duration;

import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.junit.jupiter.api.Assertions.assertEquals;

public class JobPortalAppTest {

    private WebDriver driver;
    private WebDriverWait wait;
    private final String BASE_URL = "http://localhost:3000";

    @BeforeEach
    public void setUp() {
        // Setup ChromeDriver automatically
        WebDriverManager.chromedriver().setup();
        driver = new ChromeDriver();
        driver.manage().window().maximize();
        wait = new WebDriverWait(driver, Duration.ofSeconds(10));
    }

    @Test
    public void testHomePageLoadsSuccessfully() {
        driver.get(BASE_URL);

        // Verify the title of the React App
        assertEquals("React App", driver.getTitle());

        // Wait for the hero title to be visible
        WebElement heroTitle = wait.until(ExpectedConditions.visibilityOfElementLocated(By.className("hero-title")));
        assertTrue(heroTitle.getText().contains("Discover Your Dream Career"));

        // Verify the updated footer text is present
        WebElement footer = driver.findElement(By.tagName("footer"));
        assertTrue(footer.getText().contains("Designed by Devansh and Jay"));
    }

    @Test
    public void testNavigateToLoginPage() {
        driver.get(BASE_URL);

        // Find the login link in the navbar
        WebElement loginLink = wait.until(ExpectedConditions.elementToBeClickable(By.linkText("Login")));
        loginLink.click();

        // Wait for the login form to appear
        WebElement loginHeader = wait.until(ExpectedConditions.visibilityOfElementLocated(By.tagName("h2")));
        assertEquals("Login", loginHeader.getText());

        // Check for Email and Password fields
        assertTrue(driver.findElements(By.cssSelector("input[type='email']")).size() > 0);
        assertTrue(driver.findElements(By.cssSelector("input[type='password']")).size() > 0);
    }

    @AfterEach
    public void tearDown() {
        if (driver != null) {
            driver.quit();
        }
    }
}
