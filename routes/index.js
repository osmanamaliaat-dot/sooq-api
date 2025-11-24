const express = require("express");
const {Router} = require("express");
const session = require("express-session");

const rateLimit = require("express-rate-limit");


const {body, validationResult, matchedData} = require("express-validator");
const authRouter = require("./auth.js")
const productsRouter = require("./products.js");
const USERNAME = process.env.USERNAME || "admin";
const PASSWORD = process.env.PASSWORD || "admin12345";
const SECRET = process.env.SECRET || "123456789"
const router = Router();

router.use(session({
	secret: SECRET,
	resave: true,
	saveUninitialized: true,
	cookie: {
		maxAge: 60000 * 24,
		
	}
}));

function authMiddleware(req, res, next) {
    if (!req.session.isLogin) {
        return res.status(401).send({ message: "unauthorized" , data: false});
    }
    next();
}

router.use("/login", rateLimit({
    windowMs:  60 * 1000,
    max: 5
}));

router.use(authRouter);
router.use("/products", authMiddleware, productsRouter);




router.post("/login", [
	body("username").isString().notEmpty().isLength({min: 3, max: 32}),
	body("password").isString().notEmpty().isLength({min: 6, max: 32})
] ,(req, res) => {
const reqSession = req.session;
	
	const result = validationResult(req);
	const data = matchedData(req);
	if(!result.isEmpty() || (data.username !== USERNAME) || (data.password !== PASSWORD)) {
		return res.status(400).send({massage: "login fials incurrect username or password", data: false})
	}
	
	req.session.isLogin = true;
	return res.status(201).send({massage: "login completed succesfully", data: true});
});



router.get("/logout", (req, res) => {
	req.session.destroy(err => {
		if(err)
			return res.send({massage: "logout fails", data: false});
		res.send({massage: "logout session", data: true});
	});
	
});


module.exports =  router;