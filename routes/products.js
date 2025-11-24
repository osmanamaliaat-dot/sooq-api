const {Router} = require("express");
const {body, validationResult, matchedData, param} = require("express-validator");
const productsRouter = Router();

const products = [
  { "id": 1,  "name": "Smartphone X10",        "description": "Latest 6.5-inch smartphone with 128GB storage", "price": 320, "category": "Electronics", "stock": 15, "status": "active" },
  { "id": 2,  "name": "Wireless Headphones",   "description": "Noise-cancelling wireless headphones",         "price": 80,  "category": "Electronics", "stock": 40, "status": "active" },
  { "id": 3,  "name": "Laptop Pro 14",         "description": "Powerful laptop for work and gaming",         "price": 750, "category": "Computers",   "stock": 10, "status": "active" },
  { "id": 4,  "name": "Office Chair",          "description": "Ergonomic comfortable office chair",          "price": 120, "category": "Furniture",   "stock": 25, "status": "active" },
  { "id": 5,  "name": "LED Monitor 24\"",      "description": "24-inch Full HD LED monitor",                 "price": 150, "category": "Computers",   "stock": 18, "status": "active" },
  { "id": 6,  "name": "Gaming Keyboard",       "description": "Mechanical RGB gaming keyboard",              "price": 55,  "category": "Accessories", "stock": 35, "status": "active" },
  { "id": 7,  "name": "Bluetooth Speaker",     "description": "Portable Bluetooth speaker with deep bass",   "price": 35,  "category": "Electronics", "stock": 50, "status": "active" },
  { "id": 8,  "name": "Running Shoes",         "description": "Lightweight running shoes for men",           "price": 60,  "category": "Sports",      "stock": 28, "status": "active" },
  { "id": 9,  "name": "Backpack Travel Bag",   "description": "Stylish waterproof travel backpack",          "price": 45,  "category": "Bags",        "stock": 22, "status": "active" },
  { "id": 10, "name": "Digital Watch",         "description": "Water-resistant digital sports watch",        "price": 25,  "category": "Accessories", "stock": 48, "status": "active" },
  { "id": 11, "name": "Coffee Maker",          "description": "Electric coffee maker with auto-brew",        "price": 70,  "category": "Home",        "stock": 14, "status": "active" },
  { "id": 12, "name": "Electric Kettle",       "description": "Stainless steel fast-boiling kettle",         "price": 20,  "category": "Home",        "stock": 55, "status": "active" },
  { "id": 13, "name": "Air Fryer",             "description": "Oil-free healthy cooking air fryer",          "price": 90,  "category": "Home",        "stock": 19, "status": "inactive" },
  { "id": 14, "name": "Smart TV 43\"",         "description": "Full HD smart TV with Wi-Fi",                "price": 280, "category": "Electronics", "stock": 8,  "status": "active" },
  { "id": 15, "name": "USB Flash 64GB",        "description": "High-speed USB 3.0 flash memory",             "price": 12,  "category": "Accessories", "stock": 100,"status": "active" },
  { "id": 16, "name": "Water Bottle",          "description": "Insulated stainless steel water bottle",      "price": 18,  "category": "Sports",      "stock": 60, "status": "active" },
  { "id": 17, "name": "T-Shirt Cotton",        "description": "100% cotton casual T-shirt",                  "price": 15,  "category": "Clothes",     "stock": 80, "status": "active" },
  { "id": 18, "name": "Wireless Mouse",        "description": "Slim and ergonomic wireless mouse",          "price": 10,  "category": "Accessories", "stock": 52, "status": "active" },
  { "id": 19, "name": "Desk Lamp",             "description": "LED desk lamp with adjustable brightness",    "price": 22,  "category": "Home",        "stock": 30, "status": "active" },
  { "id": 20, "name": "Power Bank 20000mAh",   "description": "Fast-charging portable power bank",           "price": 35,  "category": "Electronics", "stock": 26, "status": "active" }
];

const auth = (req, res, next) => {
	req.sessionStore.get(req.session.id, (err, data) => {
		if(err || !data || !data.isLogin)
			return res.status(400).send({massage: "not autharized", data: false});
		
	next();
	});
}

productsRouter.get("/", (req, res) => {
	return res.json({massage: "user autharized", data:products});
});

productsRouter.post("/", [
	body("name").isString().notEmpty().isLength({min: 3, max: 24}),
	body("description").isString().notEmpty().isLength({min: 16, max: 256}),
	body("price").isInt({min: 0}).notEmpty(),
	body("category").isString().notEmpty().isLength({min: 3, max: 24}),
	body("stock").isInt({min: 0}).notEmpty(),
	body("status").isIn(["active", "inactive"])
], (req, res) => {
	const result = validationResult(req);
	const data = matchedData(req);
	
	if(!result.isEmpty()) {
		return res.status(400).json({massage: "add product fials incurrect product information", data: false})
	}
	products.push({id: products[products.length - 1].id + 1, ...data});
	return res.status(201).json({massage: "product added succesfully", data: true});
	
});


productsRouter.put("/:id", [
	body("name").isString().notEmpty().isLength({min: 5, max: 24}),
	body("description").isString().notEmpty().isLength({min: 16, max: 256}),
	body("price").isInt({min: 0}).notEmpty(),
	body("category").isString().notEmpty().isLength({min: 3, max: 24}),
	body("stock").isInt({min: 0}).notEmpty(),
	body("status").isIn(["active", "inactive"]),
	param("id").isInt({min: 0}).notEmpty()
], (req, res) => {
	const {id} = req.params;
	const result = validationResult(req);
	const data = matchedData(req);
	
	if(!result.isEmpty()) {
		return res.status(400).json({massage: "update product fials incurrect product information", data: false})
	}
	const productIndex = products.findIndex(product => product.id == id);
	if(productIndex < 0) {
		return res.status(404).json({massage: "product not found", data: false})
	}
	products[productIndex] = {...data, id: products[productIndex].id};
	return res.status(201).json({massage: "product updated succesfully", data: true});
	
});

productsRouter.delete("/:id", [
	param("id").isInt({min: 0}).notEmpty()
], (req, res) => {
	const {id} = req.params;
	const result = validationResult(req);
	const data = matchedData(req);
	
	if(!result.isEmpty()) {
		return res.status(400).json({massage: "delete fails incurrect id ", data: false})
	}
	
	const productIndex = products.findIndex(product => product.id == id);
	if(productIndex < 0) {
	return res.status(404).json({massage: "product not found", data: false})
	}
	products.splice(productIndex, 1);
	return res.status(201).json({massage: "product deleted succesfully", data: true});
});






module.exports =  productsRouter;