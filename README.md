# CRUD App - Product Management System with Selenium Automation

A complete Node.js CRUD application with integrated Jira automation and Selenium test suite.

## 🎯 Project Objectives

- ✅ Functional CRUD application for product management
- ✅ Selenium automated test suite (14+ test cases)
- ✅ Jira integration for test case management
- ✅ Comprehensive documentation and reporting
- ✅ Ready for CI/CD pipeline integration

## 📋 Features

### CRUD Operations
- **Create**: Add new products with validation
- **Read**: View all products with real-time updates
- **Update**: Edit product information
- **Delete**: Remove products with confirmation

### Automation & Testing
- 14 automated test cases covering all CRUD operations
- Happy path, negative, and boundary test cases
- Automatic screenshot capture for each test
- JSON report generation with success metrics
- Jira integration for test case tracking

### Jira Integration
- Automated user story creation
- Test case tracking as subtasks
- Bug report creation
- Test status updates
- Results synchronization

## 🚀 Quick Start

### 1. Clone & Install
```bash
git clone <your-repo>
cd crud_app

# Run setup script (recommended)
./setup.sh

# OR manual setup
npm install
pip3 install -r tests/requirements.txt
```

### 2. Start Application
```bash
npm start
# App runs on http://localhost:3000
```

### 3. Run Tests (in another terminal)
```bash
# Python tests (recommended)
cd tests
python run_tests.py

# OR JavaScript tests
npm run test:js
```

### 4. View Results
```bash
# Check test reports
ls test_results/
ls screenshots/
```

## 📦 Project Structure

```
crud_app/
├── src/
│   ├── server.js              # Express server
│   ├── routes/
│   │   ├── products.js        # Product API routes
│   │   └── jira.js            # Jira integration routes
│   ├── models/
│   │   └── Product.js         # Product data model
│   └── services/
│       └── JiraIntegration.js # Jira client service
├── views/
│   ├── index.ejs              # Home page
│   ├── products.ejs           # Products UI
│   └── 404.ejs                # Error page
├── public/
│   ├── app.js                 # Client-side logic
│   └── styles.css             # UI styling
├── data/
│   └── products.json          # Data persistence
├── tests/
│   ├── test_crud_selenium.py  # Python test suite
│   ├── test_crud_js.js        # JavaScript test suite
│   ├── run_tests.py           # Test runner with reporting
│   └── requirements.txt       # Python dependencies
├── .env                       # Jira configuration
├── package.json               # Node dependencies
└── README.md                  # This file
```

## 🔗 API Endpoints

### Products API
```
GET    /api/products           # Get all products
GET    /api/products/:id       # Get product by ID
POST   /api/products           # Create product
PUT    /api/products/:id       # Update product
DELETE /api/products/:id       # Delete product
```

### Jira Integration API
```
POST   /api/jira/create-story           # Create user story
POST   /api/jira/create-test-case       # Create test case
PUT    /api/jira/update-test-status     # Update test status
POST   /api/jira/create-bug             # Report bug
GET    /api/jira/stories                # Get all stories
GET    /api/jira/issue/:key             # Get issue details
```

## 🧪 Test Suite

### Test Coverage (14 tests)

**CREATE Tests (4)**
- Happy path: Create valid product ✅
- Negative: Missing required fields ✅
- Boundary: Negative price validation ✅
- Boundary: Negative quantity validation ✅

**READ Tests (2)**
- Happy path: View product list ✅
- Edge case: Empty list message ✅

**UPDATE Tests (2)**
- Happy path: Update product successfully ✅
- Negative: Invalid price validation ✅

**DELETE Tests (2)**
- Happy path: Delete with confirmation ✅
- User action: Cancel deletion ✅

**VALIDATION Tests (3)**
- Boundary: Empty name field ✅
- Boundary: Zero price ✅
- Boundary: Zero quantity ✅

**INTEGRATION Test (1)**
- Full CRUD workflow ✅

### Running Tests

```bash
# Python (recommended for comprehensive testing)
cd tests
python run_tests.py

# JavaScript (Node.js)
npm run test:js

# Specific test (Python)
python -m unittest test_crud_selenium.CRUDAppTestCase.test_01_create_product_happy_path -v
```

## 📊 Test Reports

Reports are automatically generated in `test_results/`:

```json
{
  "timestamp": "2025-12-01T10:30:00Z",
  "total_tests": 14,
  "passed": 12,
  "failed": 2,
  "success_rate": 85.71,
  "test_details": [...]
}
```

Screenshots saved in `screenshots/` directory.

## 🔐 Jira Integration

### Configuration
Your Jira is configured with:
- **URL**: https://hidekelaraujopinales3.atlassian.net
- **Project**: CA23
- **Integration**: Automatic test case creation and tracking

### Create User Stories
```bash
curl -X POST http://localhost:3000/api/jira/create-story \
  -H "Content-Type: application/json" \
  -d '{
    "summary": "Create product",
    "description": "User creates a new product",
    "acceptanceCriteria": "Product appears in list"
  }'
```

### Update Test Status
```bash
curl -X PUT http://localhost:3000/api/jira/update-test-status \
  -H "Content-Type: application/json" \
  -d '{
    "issueKey": "CA23-1",
    "status": "Done",
    "comment": "12/14 tests passed"
  }'
```

## 📚 Documentation

- **SELENIUM_SETUP.md** - Detailed Selenium setup and troubleshooting
- **JIRA_AUTOMATION_GUIDE.md** - Complete Jira integration guide
- **JIRA_USER_STORIES.md** - Pre-formatted user stories for Jira

## 🛠️ Tech Stack

- **Backend**: Node.js 14+, Express 4.x
- **Frontend**: EJS, Vanilla JavaScript, CSS3
- **Testing**: Selenium 4.15+, Python 3.8+
- **Integration**: Jira.js client
- **Data**: JSON file system (can be upgraded to database)

## ✅ Installation Requirements

- Node.js 14.0+
- Python 3.8+
- Google Chrome browser
- ChromeDriver (matching Chrome version)
- Git (for version control)

## 🚢 Deployment

### Development
```bash
npm start
# App runs on http://localhost:3000
```

### Production
```bash
NODE_ENV=production npm start
```

### Docker (Optional)
```bash
docker build -t crud-app .
docker run -p 3000:3000 crud-app
```

## 📈 CI/CD Integration

### GitHub Actions Example
```yaml
name: Test Suite
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
      - run: npm install
      - run: pip install -r tests/requirements.txt
      - run: npm start &
      - run: cd tests && python run_tests.py
```

## 🐛 Troubleshooting

### Tests Won't Run
```bash
# Check if app is running
curl http://localhost:3000

# Install ChromeDriver
python -m webdriver_manager chrome

# Verify Python version
python3 --version  # Should be 3.8+
```

### Jira Connection Issues
```bash
# Verify .env file exists
cat .env

# Check Jira connectivity
curl -u email:token https://hidekelaraujopinales3.atlassian.net/rest/api/3/projects/CA23
```

## 📝 Data Validation Rules

- **Name**: Required, string, max 100 characters
- **Description**: Required, string, max 500 characters
- **Price**: Required, number, >= 0
- **Quantity**: Required, integer, >= 0

## 🎓 Learning Resources

- [Selenium Documentation](https://www.selenium.dev/)
- [Express.js Guide](https://expressjs.com/)
- [Jira REST API](https://developer.atlassian.com/cloud/jira/rest/v3/)
- [Python unittest](https://docs.python.org/3/library/unittest.html)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

ISC License - See LICENSE file for details

## 📞 Support & Contact

For issues or questions:
1. Check troubleshooting section
2. Review documentation files
3. Check test reports for detailed error messages
4. Create an issue in the repository

## 🎉 Success Criteria

- ✅ Application runs without errors
- ✅ All CRUD operations functional
- ✅ Test suite passes 85%+ of cases
- ✅ Jira integration working
- ✅ Reports generated successfully
- ✅ Code committed to GitHub
- ✅ Video demonstration recorded

## 📅 Project Timeline

1. **Setup** (5 min) - Run `./setup.sh`
2. **Testing** (10 min) - Run `python tests/run_tests.py`
3. **Documentation** (5 min) - Review generated reports
4. **Deployment** (10 min) - Push to GitHub
5. **Demo** (15 min) - Record video

**Total: ~45 minutes**

---

**Status**: ✅ Production Ready

Version: 1.0.0  
Last Updated: December 1, 2025  
Maintained by: Development Team

# crud-app-prog-III
# crud-app-prog-III
