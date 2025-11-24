const {Router} = require("express");
const authRouter = Router();

authRouter.get("/auth", (req, res) => {
	req.sessionStore.get(req.session.id, (err, data) => {
		if(err || !data || !data.isLogin)
			return res.status(400).send({massage: "not autharized", data: false});
		return res.send({massage: "user autharized", data: true});
	});
});

module.exports =  authRouter;