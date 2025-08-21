const checkSession = (req, res, next) => {
    try {
        if (req.session && req.session.admin) {
            next();
        } else {
            res.redirect('/admin/login');
        }
    } catch (error) {
        console.error('Session check error:', error);
        res.redirect('/admin/login');
    }
};

const isLogin = (req, res, next) => {
    try {
        if (req.session && req.session.admin) {
            res.redirect('/admin/dashBoard');
        } else {
            next();
        }
    } catch (error) {
        console.error('Login check error:', error);
        next();
    }
};
module.exports = { checkSession, isLogin }