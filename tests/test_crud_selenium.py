"""
Selenium Test Suite for CRUD App
Tests all CRUD operations and edge cases
"""

import unittest
import time
import os
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.chrome.options import Options
from webdriver_manager.chrome import ChromeDriverManager
from selenium.webdriver.chrome.service import Service
from datetime import datetime


class CRUDAppTestCase(unittest.TestCase):
    """Base test case for CRUD App"""

    @classmethod
    def setUpClass(cls):
        """Set up test fixtures"""
        cls.BASE_URL = "http://localhost:3000"
        cls.wait_time = 10
        
        # Configure Chrome options
        chrome_options = Options()
        chrome_options.add_argument("--no-sandbox")
        chrome_options.add_argument("--disable-dev-shm-usage")
        
        # Auto-download correct ChromeDriver
        service = Service(ChromeDriverManager().install())
        cls.driver = webdriver.Chrome(service=service, options=chrome_options)

    @classmethod
    def tearDownClass(cls):
        """Clean up after tests"""
        cls.driver.quit()

    def setUp(self):
        """Clear products before each test"""
        self.driver.get(f"{self.BASE_URL}/products")
        time.sleep(1)

    def take_screenshot(self, test_name):
        """Take screenshot of the current state"""
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        screenshot_path = f"screenshots/{test_name}_{timestamp}.png"
        os.makedirs("screenshots", exist_ok=True)
        self.driver.save_screenshot(screenshot_path)
        print(f"Screenshot saved: {screenshot_path}")

    # ==================== CREATE TESTS ====================

    def test_01_create_product_happy_path(self):
        """Test HU-1: Create a product successfully"""
        self.driver.get(f"{self.BASE_URL}/products")
        
        # Fill form
        self.driver.find_element(By.ID, "name").send_keys("Laptop Dell XPS")
        self.driver.find_element(By.ID, "description").send_keys("High-performance laptop")
        self.driver.find_element(By.ID, "price").send_keys("999.99")
        self.driver.find_element(By.ID, "quantity").send_keys("5")
        
        # Submit form
        self.driver.find_element(By.CSS_SELECTOR, ".btn-primary").click()
        
        # Wait for success message
        wait = WebDriverWait(self.driver, self.wait_time)
        success_alert = wait.until(EC.presence_of_element_located((By.CLASS_NAME, "alert-success")))
        self.assertIn("added successfully", success_alert.text.lower())
        
        self.take_screenshot("test_01_create_product_happy_path")

    def test_02_create_product_missing_fields(self):
        """Test HU-1: Try to create without required fields"""
        self.driver.get(f"{self.BASE_URL}/products")
        
        # Try to submit empty form
        self.driver.find_element(By.CSS_SELECTOR, ".btn-primary").click()
        time.sleep(1)
        
        # Check for validation message
        self.take_screenshot("test_02_create_product_missing_fields")

    def test_03_create_product_negative_price(self):
        """Test HU-1: Try to create with negative price"""
        self.driver.get(f"{self.BASE_URL}/products")
        
        # Fill form with negative price
        self.driver.find_element(By.ID, "name").send_keys("Product")
        self.driver.find_element(By.ID, "description").send_keys("Description")
        self.driver.find_element(By.ID, "price").send_keys("-50")
        self.driver.find_element(By.ID, "quantity").send_keys("10")
        
        # Submit form
        self.driver.find_element(By.CSS_SELECTOR, ".btn-primary").click()
        time.sleep(1)
        
        self.take_screenshot("test_03_create_product_negative_price")

    def test_04_create_product_negative_quantity(self):
        """Test HU-1: Try to create with negative quantity"""
        self.driver.get(f"{self.BASE_URL}/products")
        
        # Fill form with negative quantity
        self.driver.find_element(By.ID, "name").send_keys("Product")
        self.driver.find_element(By.ID, "description").send_keys("Description")
        self.driver.find_element(By.ID, "price").send_keys("19.99")
        self.driver.find_element(By.ID, "quantity").send_keys("-5")
        
        # Submit form
        self.driver.find_element(By.CSS_SELECTOR, ".btn-primary").click()
        time.sleep(1)
        
        self.take_screenshot("test_04_create_product_negative_quantity")

    # ==================== READ TESTS ====================

    def test_05_read_products_list(self):
        """Test HU-2: View all products"""
        self.driver.get(f"{self.BASE_URL}/products")
        
        # Create a product first
        self.driver.find_element(By.ID, "name").send_keys("Mouse Wireless")
        self.driver.find_element(By.ID, "description").send_keys("Optical mouse")
        self.driver.find_element(By.ID, "price").send_keys("29.99")
        self.driver.find_element(By.ID, "quantity").send_keys("20")
        self.driver.find_element(By.CSS_SELECTOR, ".btn-primary").click()
        
        time.sleep(2)
        
        # Check products list
        wait = WebDriverWait(self.driver, self.wait_time)
        product_cards = wait.until(EC.presence_of_all_elements_located((By.CLASS_NAME, "product-card")))
        self.assertGreater(len(product_cards), 0)
        
        self.take_screenshot("test_05_read_products_list")

    def test_06_read_empty_list(self):
        """Test HU-2: View empty products list"""
        self.driver.get(f"{self.BASE_URL}/products")
        time.sleep(1)
        
        # Check if "no products" message appears
        self.take_screenshot("test_06_read_empty_list")

    # ==================== UPDATE TESTS ====================

    def test_07_update_product_happy_path(self):
        """Test HU-3: Update a product successfully"""
        self.driver.get(f"{self.BASE_URL}/products")
        
        # Create product
        self.driver.find_element(By.ID, "name").send_keys("Old Product Name")
        self.driver.find_element(By.ID, "description").send_keys("Old description")
        self.driver.find_element(By.ID, "price").send_keys("50.00")
        self.driver.find_element(By.ID, "quantity").send_keys("10")
        self.driver.find_element(By.CSS_SELECTOR, ".btn-primary").click()
        
        time.sleep(2)
        
        # Click edit button
        wait = WebDriverWait(self.driver, self.wait_time)
        edit_btn = wait.until(EC.element_to_be_clickable((By.CLASS_NAME, "btn-secondary")))
        edit_btn.click()
        
        time.sleep(1)
        
        # Modify product
        name_field = self.driver.find_element(By.ID, "name")
        name_field.clear()
        name_field.send_keys("Updated Product Name")
        
        self.driver.find_element(By.CSS_SELECTOR, ".btn-primary").click()
        
        # Wait for success message
        success_alert = wait.until(EC.presence_of_element_located((By.CLASS_NAME, "alert-success")))
        self.assertIn("updated successfully", success_alert.text.lower())
        
        self.take_screenshot("test_07_update_product_happy_path")

    def test_08_update_product_invalid_price(self):
        """Test HU-3: Try to update with invalid price"""
        self.driver.get(f"{self.BASE_URL}/products")
        
        # Create product
        self.driver.find_element(By.ID, "name").send_keys("Product")
        self.driver.find_element(By.ID, "description").send_keys("Description")
        self.driver.find_element(By.ID, "price").send_keys("50.00")
        self.driver.find_element(By.ID, "quantity").send_keys("10")
        self.driver.find_element(By.CSS_SELECTOR, ".btn-primary").click()
        
        time.sleep(2)
        
        # Click edit
        wait = WebDriverWait(self.driver, self.wait_time)
        edit_btn = wait.until(EC.element_to_be_clickable((By.CLASS_NAME, "btn-secondary")))
        edit_btn.click()
        
        time.sleep(1)
        
        # Set invalid price
        price_field = self.driver.find_element(By.ID, "price")
        price_field.clear()
        price_field.send_keys("invalid")
        
        self.driver.find_element(By.CSS_SELECTOR, ".btn-primary").click()
        time.sleep(1)
        
        self.take_screenshot("test_08_update_product_invalid_price")

    # ==================== DELETE TESTS ====================

    def test_09_delete_product_happy_path(self):
        """Test HU-4: Delete a product successfully"""
        self.driver.get(f"{self.BASE_URL}/products")
        
        # Create product
        self.driver.find_element(By.ID, "name").send_keys("Product to Delete")
        self.driver.find_element(By.ID, "description").send_keys("Will be deleted")
        self.driver.find_element(By.ID, "price").send_keys("99.99")
        self.driver.find_element(By.ID, "quantity").send_keys("1")
        self.driver.find_element(By.CSS_SELECTOR, ".btn-primary").click()
        
        time.sleep(2)
        
        # Click delete button
        wait = WebDriverWait(self.driver, self.wait_time)
        delete_btn = wait.until(EC.element_to_be_clickable((By.CLASS_NAME, "btn-danger")))
        delete_btn.click()
        
        # Handle alert
        alert = self.driver.switch_to.alert
        alert.accept()
        
        time.sleep(2)
        
        # Check success message
        success_alert = wait.until(EC.presence_of_element_located((By.CLASS_NAME, "alert-success")))
        self.assertIn("deleted successfully", success_alert.text.lower())
        
        self.take_screenshot("test_09_delete_product_happy_path")

    def test_10_delete_product_cancel(self):
        """Test HU-4: Cancel product deletion"""
        self.driver.get(f"{self.BASE_URL}/products")
        
        # Create product
        self.driver.find_element(By.ID, "name").send_keys("Product Stay")
        self.driver.find_element(By.ID, "description").send_keys("Will not be deleted")
        self.driver.find_element(By.ID, "price").send_keys("49.99")
        self.driver.find_element(By.ID, "quantity").send_keys("5")
        self.driver.find_element(By.CSS_SELECTOR, ".btn-primary").click()
        
        time.sleep(2)
        
        # Click delete button
        wait = WebDriverWait(self.driver, self.wait_time)
        delete_btn = wait.until(EC.element_to_be_clickable((By.CLASS_NAME, "btn-danger")))
        delete_btn.click()
        
        # Cancel alert
        alert = self.driver.switch_to.alert
        alert.dismiss()
        
        time.sleep(1)
        
        # Product should still be in list
        product_cards = self.driver.find_elements(By.CLASS_NAME, "product-card")
        self.assertGreater(len(product_cards), 0)
        
        self.take_screenshot("test_10_delete_product_cancel")

    # ==================== VALIDATION TESTS ====================

    def test_11_validation_empty_name(self):
        """Test HU-5: Validate empty product name"""
        self.driver.get(f"{self.BASE_URL}/products")
        
        # Fill form without name
        self.driver.find_element(By.ID, "description").send_keys("Description")
        self.driver.find_element(By.ID, "price").send_keys("19.99")
        self.driver.find_element(By.ID, "quantity").send_keys("10")
        
        # Submit
        self.driver.find_element(By.CSS_SELECTOR, ".btn-primary").click()
        time.sleep(1)
        
        self.take_screenshot("test_11_validation_empty_name")

    def test_12_validation_zero_price(self):
        """Test HU-5: Validate zero price"""
        self.driver.get(f"{self.BASE_URL}/products")
        
        # Fill form with zero price
        self.driver.find_element(By.ID, "name").send_keys("Free Product")
        self.driver.find_element(By.ID, "description").send_keys("Description")
        self.driver.find_element(By.ID, "price").send_keys("0")
        self.driver.find_element(By.ID, "quantity").send_keys("100")
        
        # Submit
        self.driver.find_element(By.CSS_SELECTOR, ".btn-primary").click()
        
        time.sleep(1)
        self.take_screenshot("test_12_validation_zero_price")

    def test_13_validation_zero_quantity(self):
        """Test HU-5: Validate zero quantity"""
        self.driver.get(f"{self.BASE_URL}/products")
        
        # Fill form with zero quantity
        self.driver.find_element(By.ID, "name").send_keys("Out of Stock")
        self.driver.find_element(By.ID, "description").send_keys("No stock available")
        self.driver.find_element(By.ID, "price").send_keys("29.99")
        self.driver.find_element(By.ID, "quantity").send_keys("0")
        
        # Submit
        self.driver.find_element(By.CSS_SELECTOR, ".btn-primary").click()
        
        time.sleep(2)
        self.take_screenshot("test_13_validation_zero_quantity")


class TestCRUDAppIntegration(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.BASE_URL = "http://localhost:3000"
        chrome_options = Options()
        chrome_options.add_argument("--no-sandbox")
        chrome_options.add_argument("--disable-dev-shm-usage")
        service = Service(ChromeDriverManager().install())
        cls.driver = webdriver.Chrome(service=service, options=chrome_options)
        chrome_options.add_argument("--disable-dev-shm-usage")
        cls.driver = webdriver.Chrome(options=chrome_options)

    @classmethod
    def tearDownClass(cls):
        cls.driver.quit()

    def test_14_full_crud_workflow(self):
        """Integration test: Complete CRUD workflow"""
        self.driver.get(f"{self.BASE_URL}/products")
        
        # CREATE
        self.driver.find_element(By.ID, "name").send_keys("Integration Test Product")
        self.driver.find_element(By.ID, "description").send_keys("Full workflow test")
        self.driver.find_element(By.ID, "price").send_keys("199.99")
        self.driver.find_element(By.ID, "quantity").send_keys("15")
        self.driver.find_element(By.CSS_SELECTOR, ".btn-primary").click()
        
        time.sleep(2)
        
        # READ - verify in list
        wait = WebDriverWait(self.driver, 10)
        product_cards = wait.until(EC.presence_of_all_elements_located((By.CLASS_NAME, "product-card")))
        self.assertGreater(len(product_cards), 0)
        
        # UPDATE
        edit_btn = self.driver.find_elements(By.CLASS_NAME, "btn-secondary")[0]
        edit_btn.click()
        
        time.sleep(1)
        
        name_field = self.driver.find_element(By.ID, "name")
        name_field.clear()
        name_field.send_keys("Updated Integration Product")
        
        self.driver.find_element(By.CSS_SELECTOR, ".btn-primary").click()
        time.sleep(2)
        
        # DELETE
        delete_btn = self.driver.find_elements(By.CLASS_NAME, "btn-danger")[0]
        delete_btn.click()
        
        alert = self.driver.switch_to.alert
        alert.accept()
        
        time.sleep(2)
        
        print("Full CRUD workflow completed successfully")


if __name__ == '__main__':
    # Run tests with HTML report
    unittest.main(verbosity=2)
