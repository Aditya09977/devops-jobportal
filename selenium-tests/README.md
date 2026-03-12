# Selenium Tests For Job Portal

This directory contains automated Selenium tests written in Java for testing the frontend of the Job Portal application.

## Prerequisites
- Java 11 or higher installed on your system.
- Maven installed, OR use your IDE's built-in Maven support (like in Eclipse or IntelliJ).
- Google Chrome installed.

## How to Run Tests in Eclipse
Since Eclipse is your preferred IDE, follow these steps to import and run the test suite:

1. **Import the Project:**
   - Open Eclipse.
   - Go to `File` > `Import...`
   - Select `Maven` > `Existing Maven Projects` and click `Next`.
   - In the "Root Directory" field, browse to the `flexi-final/selenium-tests` folder (where the `pom.xml` file is located).
   - Click `Finish`. Eclipse will now download the dependencies (Selenium, JUnit, WebDriverManager) defined in the `pom.xml`.

2. **Run the Tests:**
   - In the "Package Explorer" on the left, navigate to `src/test/java` > `com.jobportal.tests` > `JobPortalAppTest.java`.
   - **Right-click** on the `JobPortalAppTest.java` file.
   - Select `Run As` > `JUnit Test`.

3. **View Results:**
   - A Chrome browser window will automatically open and execute the automated scenarios (testing the Home page and navigating to the Login page).
   - The results will appear in the JUnit view tab inside Eclipse. Green indicates all tests passed!

## How to Run Tests via Command Line (Alternative)
If you have Maven installed in your terminal/command prompt, simply navigate to the `selenium-tests` directory and run:

```bash
mvn test
```
