const UserBuilder = require('../controllers/UserInfoControllers');
module.exports = (app) => {
    app
        .route('/users')
        .get(UserBuilder.list_all_users)//will call userController
        .post(UserBuilder.create_a_user);
    
    app
        .route('/users/:userId')
        .get(UserBuilder.read_a_user)
        .put(UserBuilder.update_a_user)
        .delete(UserBuilder.delete_a_user);
        
    app.route('/login')
        .post(UserBuilder.login_user);
};