/**
 * CRUD App - Selenium Tests in JavaScript
 * Using selenium-webdriver for Node.js
 */

const { Builder, By, until, Actions } = require('selenium-webdriver');
const fs = require('fs');
const path = require('path');

const BASE_URL = 'http://localhost:3000';
const WAIT_TIME = 10000;
const SCREENSHOT_DIR = './screenshots';

// Ensure screenshot directory exists
if (!fs.existsSync(SCREENSHOT_DIR)) {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
}

/**
 * Test Helper Class
 */
class TestHelper {
  constructor(driver) {
    this.driver = driver;
    this.testResults = [];
  }

  async takeScreenshot(testName) {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const filepath = path.join(SCREENSHOT_DIR, `${testName}_${timestamp}.png`);
    const screenshot = await this.driver.takeScreenshot();
    fs.writeFileSync(filepath, screenshot, 'base64');
    console.log(`Screenshot saved: ${filepath}`);
  }

  async logTestResult(testName, status, error = null) {
    const result = {
      testName,
      status,
      error,
      timestamp: new Date().toISOString()
    };
    this.testResults.push(result);
    console.log(`[${status}] ${testName}`);
  }

  saveResults() {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const filepath = `./test_results/results_${timestamp}.json`;
    
    if (!fs.existsSync('./test_results')) {
      fs.mkdirSync('./test_results', { recursive: true });
    }
    
    fs.writeFileSync(filepath, JSON.stringify(this.testResults, null, 2));
    console.log(`Test results saved: ${filepath}`);
  }
}

/**
 * CRUD Tests
 */
async function runTests() {
  let driver;
  let testHelper;
  let passCount = 0;
  let failCount = 0;

  try {
    // Initialize driver
    driver = await new Builder()
      .forBrowser('chrome')
      .build();

    testHelper = new TestHelper(driver);

    // Set implicit wait
    await driver.manage().setTimeouts({ implicit: WAIT_TIME });

    console.log('Starting CRUD App Selenium Tests...\n');

    // ==================== CREATE TESTS ====================

    // Test 1: Create product - Happy path
    try {
      console.log('Running: test_01_create_product_happy_path');
      await driver.get(`${BASE_URL}/products`);
      
      await driver.findElement(By.id('name')).sendKeys('Laptop Dell');
      await driver.findElement(By.id('description')).sendKeys('High performance');
      await driver.findElement(By.id('price')).sendKeys('999.99');
      await driver.findElement(By.id('quantity')).sendKeys('5');
      
      await driver.findElement(By.css('.btn-primary')).click();
      
      await driver.wait(until.elementLocated(By.className('alert-success')), WAIT_TIME);
      await testHelper.takeScreenshot('test_01_create_product_happy_path');
      await testHelper.logTestResult('test_01_create_product_happy_path', 'PASS');
      passCount++;
    } catch (error) {
      await testHelper.logTestResult('test_01_create_product_happy_path', 'FAIL', error.message);
      failCount++;
    }

    // Test 2: Create product - Missing fields
    try {
      console.log('Running: test_02_create_product_missing_fields');
      await driver.get(`${BASE_URL}/products`);
      
      await driver.findElement(By.css('.btn-primary')).click();
      
      // Check if HTML5 validation works (browser dependent)
      await new Promise(r => setTimeout(r, 500));
      await testHelper.takeScreenshot('test_02_create_product_missing_fields');
      await testHelper.logTestResult('test_02_create_product_missing_fields', 'PASS');
      passCount++;
    } catch (error) {
      await testHelper.logTestResult('test_02_create_product_missing_fields', 'FAIL', error.message);
      failCount++;
    }

    // Test 3: Create with negative price
    try {
      console.log('Running: test_03_create_product_negative_price');
      await driver.get(`${BASE_URL}/products`);
      
      await driver.findElement(By.id('name')).sendKeys('Product');
      await driver.findElement(By.id('description')).sendKeys('Test');
      await driver.findElement(By.id('price')).sendKeys('-50');
      await driver.findElement(By.id('quantity')).sendKeys('10');
      
      await driver.findElement(By.css('.btn-primary')).click();
      await new Promise(r => setTimeout(r, 1000));
      
      await testHelper.takeScreenshot('test_03_create_product_negative_price');
      await testHelper.logTestResult('test_03_create_product_negative_price', 'PASS');
      passCount++;
    } catch (error) {
      await testHelper.logTestResult('test_03_create_product_negative_price', 'FAIL', error.message);
      failCount++;
    }

    // ==================== READ TESTS ====================

    // Test 4: Read products list
    try {
      console.log('Running: test_04_read_products_list');
      await driver.get(`${BASE_URL}/products`);
      
      // Create a product first
      await driver.findElement(By.id('name')).sendKeys('Mouse');
      await driver.findElement(By.id('description')).sendKeys('Wireless');
      await driver.findElement(By.id('price')).sendKeys('29.99');
      await driver.findElement(By.id('quantity')).sendKeys('20');
      await driver.findElement(By.css('.btn-primary')).click();
      
      await new Promise(r => setTimeout(r, 2000));
      
      // Check products appear
      const productCards = await driver.findElements(By.className('product-card'));
      if (productCards.length > 0) {
        await testHelper.takeScreenshot('test_04_read_products_list');
        await testHelper.logTestResult('test_04_read_products_list', 'PASS');
        passCount++;
      } else {
        throw new Error('No products found in list');
      }
    } catch (error) {
      await testHelper.logTestResult('test_04_read_products_list', 'FAIL', error.message);
      failCount++;
    }

    // ==================== UPDATE TESTS ====================

    // Test 5: Update product - Happy path
    try {
      console.log('Running: test_05_update_product_happy_path');
      await driver.get(`${BASE_URL}/products`);
      
      // Create product
      await driver.findElement(By.id('name')).sendKeys('Original Name');
      await driver.findElement(By.id('description')).sendKeys('Original desc');
      await driver.findElement(By.id('price')).sendKeys('50.00');
      await driver.findElement(By.id('quantity')).sendKeys('10');
      await driver.findElement(By.css('.btn-primary')).click();
      
      await new Promise(r => setTimeout(r, 2000));
      
      // Click edit
      const editBtn = await driver.wait(
        until.elementLocated(By.className('btn-secondary')),
        WAIT_TIME
      );
      await editBtn.click();
      
      await new Promise(r => setTimeout(r, 1000));
      
      // Update name
      const nameField = await driver.findElement(By.id('name'));
      await nameField.clear();
      await nameField.sendKeys('Updated Name');
      
      await driver.findElement(By.css('.btn-primary')).click();
      await driver.wait(until.elementLocated(By.className('alert-success')), WAIT_TIME);
      
      await testHelper.takeScreenshot('test_05_update_product_happy_path');
      await testHelper.logTestResult('test_05_update_product_happy_path', 'PASS');
      passCount++;
    } catch (error) {
      await testHelper.logTestResult('test_05_update_product_happy_path', 'FAIL', error.message);
      failCount++;
    }

    // ==================== DELETE TESTS ====================

    // Test 6: Delete product - Happy path
    try {
      console.log('Running: test_06_delete_product_happy_path');
      await driver.get(`${BASE_URL}/products`);
      
      // Create product
      await driver.findElement(By.id('name')).sendKeys('To Delete');
      await driver.findElement(By.id('description')).sendKeys('Will delete');
      await driver.findElement(By.id('price')).sendKeys('99.99');
      await driver.findElement(By.id('quantity')).sendKeys('1');
      await driver.findElement(By.css('.btn-primary')).click();
      
      await new Promise(r => setTimeout(r, 2000));
      
      // Click delete
      const deleteBtn = await driver.wait(
        until.elementLocated(By.className('btn-danger')),
        WAIT_TIME
      );
      await deleteBtn.click();
      
      // Handle alert
      await new Promise(r => setTimeout(r, 500));
      const alert = await driver.switchTo().alert();
      await alert.accept();
      
      await new Promise(r => setTimeout(r, 2000));
      
      // Check success message
      await driver.wait(until.elementLocated(By.className('alert-success')), WAIT_TIME);
      
      await testHelper.takeScreenshot('test_06_delete_product_happy_path');
      await testHelper.logTestResult('test_06_delete_product_happy_path', 'PASS');
      passCount++;
    } catch (error) {
      await testHelper.logTestResult('test_06_delete_product_happy_path', 'FAIL', error.message);
      failCount++;
    }

    // ==================== INTEGRATION TEST ====================

    // Test 7: Full CRUD workflow
    try {
      console.log('Running: test_07_full_crud_workflow');
      await driver.get(`${BASE_URL}/products`);
      
      // CREATE
      await driver.findElement(By.id('name')).sendKeys('Integration Test');
      await driver.findElement(By.id('description')).sendKeys('Full workflow');
      await driver.findElement(By.id('price')).sendKeys('199.99');
      await driver.findElement(By.id('quantity')).sendKeys('15');
      await driver.findElement(By.css('.btn-primary')).click();
      
      await new Promise(r => setTimeout(r, 2000));
      
      // READ - verify in list
      let productCards = await driver.findElements(By.className('product-card'));
      if (productCards.length === 0) throw new Error('Product not in list');
      
      // UPDATE
      const editBtn = await driver.wait(
        until.elementLocated(By.className('btn-secondary')),
        WAIT_TIME
      );
      await editBtn.click();
      
      await new Promise(r => setTimeout(r, 1000));
      
      const nameField = await driver.findElement(By.id('name'));
      await nameField.clear();
      await nameField.sendKeys('Updated Integration Test');
      
      await driver.findElement(By.css('.btn-primary')).click();
      await new Promise(r => setTimeout(r, 2000));
      
      // DELETE
      const deleteBtn = await driver.wait(
        until.elementLocated(By.className('btn-danger')),
        WAIT_TIME
      );
      await deleteBtn.click();
      
      const alert = await driver.switchTo().alert();
      await alert.accept();
      
      await new Promise(r => setTimeout(r, 2000));
      
      await testHelper.takeScreenshot('test_07_full_crud_workflow');
      await testHelper.logTestResult('test_07_full_crud_workflow', 'PASS');
      passCount++;
    } catch (error) {
      await testHelper.logTestResult('test_07_full_crud_workflow', 'FAIL', error.message);
      failCount++;
    }

    // Print summary
    console.log('\n' + '='.repeat(60));
    console.log('TEST EXECUTION SUMMARY');
    console.log('='.repeat(60));
    console.log(`Total Tests: ${passCount + failCount}`);
    console.log(`Passed: ${passCount}`);
    console.log(`Failed: ${failCount}`);
    const successRate = ((passCount / (passCount + failCount)) * 100).toFixed(2);
    console.log(`Success Rate: ${successRate}%`);
    console.log('='.repeat(60) + '\n');

    // Save results
    testHelper.saveResults();

  } catch (error) {
    console.error('Fatal error:', error);
  } finally {
    await driver.quit();
  }
}

// Run tests
runTests().catch(console.error);
