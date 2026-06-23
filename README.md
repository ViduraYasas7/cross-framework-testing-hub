# PixelsSuite Cross-Framework Test Automation Suite

This repository contains a comprehensive suite of automated tests for the website **[PixelsSuite](https://www.pixelssuite.com/)**. Built as part of the **IT4100 – Software Quality Assurance (SQA) Assignment 2026**, this project showcases the same testing scope implemented across four different major test automation frameworks.

## Student Metadata
* **Course:** IT4100 – Software Quality Assurance
* **Academic Year:** 2026
* **Student Name:** Yasassri W.H.V
* **IT Number:** IT22054890

---

## 🚀 Supported Testing Frameworks

The tests verify key functionalities including homepage loads, navigation menu visibility, dropdown functionality (Document Converter, Resize, Crop, Compress, and More), tool-specific page loads (Color Picker, Compress Image), and viewport responsiveness.

### 1. Playwright (JavaScript)
* **Location:** Root directory
* **Key Spec:** [`tests/pixelssuite.spec.js`](tests/pixelssuite.spec.js)
* **How to Run:**
  ```bash
  # Install dependencies
  npm install
  
  # Run Playwright tests
  npx playwright test
  ```

### 2. Cypress (JavaScript)
* **Location:** [`cypress-tests/`](cypress-tests/)
* **Key Spec:** [`cypress-tests/cypress/e2e/pixelssuite.cy.js`](cypress-tests/cypress/e2e/pixelssuite.cy.js)
* **How to Run:**
  ```bash
  cd cypress-tests
  
  # Install dependencies
  npm install
  
  # Run Cypress tests headlessly
  npx cypress run
  
  # Or open Cypress runner
  npx cypress open
  ```

### 3. Selenium (Python)
* **Location:** [`selenium-tests/`](selenium-tests/)
* **Key Script:** [`selenium-tests/test_pixelssuite.py`](selenium-tests/test_pixelssuite.py)
* **How to Run:**
  ```bash
  cd selenium-tests
  
  # Install dependencies (ensure you have Python and Chrome/WebDriver setup)
  pip install selenium pytest
  
  # Run tests using PyTest
  pytest test_pixelssuite.py
  ```

### 4. TestNG (Java / Maven)
* **Location:** [`testng-tests/testng-sqa/`](testng-tests/testng-sqa/)
* **Key Test Class:** [`testng-tests/testng-sqa/src/test/java/PixelsSuiteTest.java`](testng-tests/testng-sqa/src/test/java/PixelsSuiteTest.java)
* **How to Run:**
  ```bash
  cd testng-tests/testng-sqa
  
  # Run tests using Maven
  mvn clean test
  ```

---

## 🧪 Test Case Coverage (TC-A01 - TC-A10)

Each framework implements the following 10 automated test cases:

* **TC-A01:** Homepage loads correctly (Verify Page Title).
* **TC-A02:** All top navigation menu items are visible.
* **TC-A03:** Document Converter dropdown opens and shows sub-options.
* **TC-A04:** Resize dropdown menu opens correctly.
* **TC-A05:** Compress Image page loads successfully upon selection.
* **TC-A06:** Image Converter To JPG page loads successfully.
* **TC-A07:** Crop JPG page loads successfully.
* **TC-A08:** More menu opens and displays Meme Generator, Color Picker, etc.
* **TC-A09:** Color Picker tool page loads successfully.
* **TC-A10:** Homepage is fully responsive on a mobile viewport (375x812).

---

## 📂 Project Structure
```
├── cypress-tests/              # Cypress implementation
│   ├── cypress/e2e/            # Cypress test cases
│   ├── cypress.config.js       # Cypress config
│   └── package.json            
├── selenium-tests/             # Selenium (Python) implementation
│   └── test_pixelssuite.py     # Python test scripts
├── testng-tests/               # TestNG (Java) implementation
│   └── testng-sqa/             
│       ├── src/test/java/      # TestNG test scripts
│       ├── pom.xml             # Maven configuration
│       └── testng.xml          # TestNG execution config
├── tests/                      # Playwright implementation
│   └── pixelssuite.spec.js     # Playwright test scripts
├── .gitignore                  # Filtered build outputs & caches
├── package.json                # Root Node dependencies
└── README.md                   # Project Documentation (this file)
```
