const ScoreBuilder = require('../controllers/ScoreController');
module.exports = (app) => {
    app
        .route('/scores')
        .get(ScoreBuilder.list_all_scores)//will call scoreController
        .post(ScoreBuilder.create_a_score);
    
};