const IssueBuilder = require('../controllers/IssueSupportControllers');
module.exports = (app) => {
    app
        .route('/issues')
        .get(IssueBuilder.list_all_issues)//will call vocabController
        .post(IssueBuilder.create_an_issue);
    
    app
        .route('/issues/:issueId')
        .get(IssueBuilder.read_an_issue)
        .put(IssueBuilder.update_an_issue)
        .delete(IssueBuilder.delete_an_issue);
};