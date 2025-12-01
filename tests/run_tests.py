"""
Test Runner with HTML Report Generation
Executes all Selenium tests and generates an HTML report
"""

import unittest
import sys
import os
import json
import time
from datetime import datetime
from htmlreport import TestHTMLReport
from test_crud_selenium import CRUDAppTestCase, TestCRUDAppIntegration


class JiraReportIntegration:
    """Integrate test results with Jira"""
    
    @staticmethod
    def generate_test_report(results):
        """Generate comprehensive test report"""
        report = {
            'timestamp': datetime.now().isoformat(),
            'total_tests': results.testsRun,
            'passed': results.testsRun - len(results.failures) - len(results.errors),
            'failed': len(results.failures),
            'errors': len(results.errors),
            'success_rate': ((results.testsRun - len(results.failures) - len(results.errors)) / results.testsRun * 100) if results.testsRun > 0 else 0,
            'test_details': []
        }
        
        # Add failure details
        for test, traceback in results.failures:
            report['test_details'].append({
                'test': str(test),
                'status': 'FAILED',
                'error': traceback
            })
        
        # Add error details
        for test, traceback in results.errors:
            report['test_details'].append({
                'test': str(test),
                'status': 'ERROR',
                'error': traceback
            })
        
        return report


def run_tests():
    """Run all tests and generate report"""
    
    # Create results directory
    os.makedirs('test_results', exist_ok=True)
    os.makedirs('screenshots', exist_ok=True)
    
    # Create test suite
    loader = unittest.TestLoader()
    suite = unittest.TestSuite()
    
    # Add test cases
    suite.addTests(loader.loadTestsFromTestCase(CRUDAppTestCase))
    suite.addTests(loader.loadTestsFromTestCase(TestCRUDAppIntegration))
    
    # Run tests with verbose output
    runner = unittest.TextTestRunner(verbosity=2)
    results = runner.run(suite)
    
    # Generate JSON report
    report = JiraReportIntegration.generate_test_report(results)
    
    # Save JSON report
    report_path = f"test_results/test_report_{datetime.now().strftime('%Y%m%d_%H%M%S')}.json"
    with open(report_path, 'w') as f:
        json.dump(report, f, indent=2)
    
    print(f"\n{'='*60}")
    print("TEST EXECUTION SUMMARY")
    print(f"{'='*60}")
    print(f"Total Tests: {report['total_tests']}")
    print(f"Passed: {report['passed']}")
    print(f"Failed: {report['failed']}")
    print(f"Errors: {report['errors']}")
    print(f"Success Rate: {report['success_rate']:.2f}%")
    print(f"Report saved to: {report_path}")
    print(f"Screenshots saved to: screenshots/")
    print(f"{'='*60}\n")
    
    # Return success if all tests passed
    return len(results.failures) == 0 and len(results.errors) == 0


if __name__ == '__main__':
    success = run_tests()
    sys.exit(0 if success else 1)
