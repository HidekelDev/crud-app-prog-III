const express = require('express');
const router = express.Router();
const JiraIntegration = require('../services/JiraIntegration');

// Create a user story for a product CRUD operation
router.post('/create-story', async (req, res) => {
  try {
    const { summary, description, acceptanceCriteria } = req.body;

    if (!summary || !description) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const story = await JiraIntegration.createUserStory(
      summary,
      description,
      acceptanceCriteria || 'No criteria specified'
    );

    res.status(201).json({
      message: 'User story created successfully',
      issue: story,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create test case as subtask
router.post('/create-test-case', async (req, res) => {
  try {
    const { parentIssueKey, testCaseName, testSteps } = req.body;

    if (!parentIssueKey || !testCaseName || !testSteps) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const testCase = await JiraIntegration.createTestCase(
      parentIssueKey,
      testCaseName,
      testSteps
    );

    res.status(201).json({
      message: 'Test case created successfully',
      issue: testCase,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update test case status
router.put('/update-test-status', async (req, res) => {
  try {
    const { issueKey, status, comment } = req.body;

    if (!issueKey || !status) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const result = await JiraIntegration.updateTestStatus(
      issueKey,
      status,
      comment
    );

    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create bug report
router.post('/create-bug', async (req, res) => {
  try {
    const { summary, description, severity } = req.body;

    if (!summary || !description) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const bug = await JiraIntegration.createBugReport(
      summary,
      description,
      severity || 'Medium'
    );

    res.status(201).json({
      message: 'Bug report created successfully',
      issue: bug,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all project stories
router.get('/stories', async (req, res) => {
  try {
    const stories = await JiraIntegration.getProjectIssues();
    res.json(stories);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get specific issue
router.get('/issue/:key', async (req, res) => {
  try {
    const issue = await JiraIntegration.getIssue(req.params.key);
    res.json(issue);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
