const { createClient } = require('jira.js');
require('dotenv').config();

let jiraClient = null;
try {
  if (process.env.JIRA_HOST && process.env.JIRA_EMAIL && process.env.JIRA_API_TOKEN) {
    jiraClient = createClient({
      host: process.env.JIRA_HOST,
      authentication: {
        basic: {
          email: process.env.JIRA_EMAIL,
          apiToken: process.env.JIRA_API_TOKEN,
        },
      },
    });
  } else {
    console.warn('JiraIntegration: JIRA_HOST or credentials not set — Jira client disabled.');
  }
} catch (err) {
  console.warn('JiraIntegration: failed to create Jira client — Jira disabled.', err && err.message ? err.message : err);
  jiraClient = null;
}

class JiraIntegration {
  /**
   * Create a user story in Jira
   */
  static async createUserStory(summary, description, acceptanceCriteria) {
    try {
      if (!jiraClient) throw new Error('Jira client not configured');
      const issue = await jiraClient.issues.createIssue({
        fields: {
          project: {
            key: process.env.JIRA_PROJECT_KEY,
          },
          summary: summary,
          description: description,
          issuetype: {
            name: 'Story',
          },
          labels: ['automation', 'crud', 'selenium'],
          customfield_10029: acceptanceCriteria, // Custom field for acceptance criteria
        },
      });
      return issue;
    } catch (error) {
      console.error('Error creating user story:', error);
      throw error;
    }
  }

  /**
   * Create a test case as a sub-task
   */
  static async createTestCase(parentIssueKey, testCaseName, testSteps) {
    try {
      if (!jiraClient) throw new Error('Jira client not configured');
      const subtask = await jiraClient.issues.createIssue({
        fields: {
          project: {
            key: process.env.JIRA_PROJECT_KEY,
          },
          parent: {
            key: parentIssueKey,
          },
          summary: testCaseName,
          description: `Test Steps:\n${testSteps}`,
          issuetype: {
            name: 'Sub-task',
          },
          labels: ['test', 'automation'],
        },
      });
      return subtask;
    } catch (error) {
      console.error('Error creating test case:', error);
      throw error;
    }
  }

  /**
   * Update test case status
   */
  static async updateTestStatus(issueKey, status, comment) {
    try {
      if (!jiraClient) throw new Error('Jira client not configured');
      await jiraClient.issues.transitionIssue({
        issueIdOrKey: issueKey,
        transition: {
          name: status, // 'To Do', 'In Progress', 'Done', etc.
        },
      });

      if (comment) {
        await jiraClient.issues.addComment({
          issueIdOrKey: issueKey,
          comment: {
            body: comment,
          },
        });
      }

      return { success: true, message: `Test case updated to ${status}` };
    } catch (error) {
      console.error('Error updating test status:', error);
      throw error;
    }
  }

  /**
   * Create a bug report
   */
  static async createBugReport(summary, description, severity) {
    try {
      if (!jiraClient) throw new Error('Jira client not configured');
      const bug = await jiraClient.issues.createIssue({
        fields: {
          project: {
            key: process.env.JIRA_PROJECT_KEY,
          },
          summary: summary,
          description: description,
          issuetype: {
            name: 'Bug',
          },
          priority: {
            name: severity, // 'Lowest', 'Low', 'Medium', 'High', 'Highest'
          },
          labels: ['bug', 'automation'],
        },
      });
      return bug;
    } catch (error) {
      console.error('Error creating bug report:', error);
      throw error;
    }
  }

  /**
   * Get all issues for the project
   */
  static async getProjectIssues() {
    try {
      if (!jiraClient) throw new Error('Jira client not configured');
      const issues = await jiraClient.issues.searchForIssuesUsingJQL({
        jql: `project = ${process.env.JIRA_PROJECT_KEY} AND type = Story ORDER BY created DESC`,
        maxResults: 50,
      });
      return issues.issues;
    } catch (error) {
      console.error('Error fetching issues:', error);
      throw error;
    }
  }

  /**
   * Get issue by key
   */
  static async getIssue(issueKey) {
    try {
      if (!jiraClient) throw new Error('Jira client not configured');
      const issue = await jiraClient.issues.getIssue({
        issueIdOrKey: issueKey,
      });
      return issue;
    } catch (error) {
      console.error('Error fetching issue:', error);
      throw error;
    }
  }

  /**
   * Add attachment to issue
   */
  static async addAttachment(issueKey, filePath) {
    try {
      if (!jiraClient) throw new Error('Jira client not configured');
      const attachment = await jiraClient.issues.addAttachment({
        issueIdOrKey: issueKey,
        file: filePath,
      });
      return attachment;
    } catch (error) {
      console.error('Error adding attachment:', error);
      throw error;
    }
  }
}

module.exports = JiraIntegration;
