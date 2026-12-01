const express = require("express");
const inventoryController = require("../controllers/inventoryController.js");

const router = express.Router();

router.get("/", inventoryController.inventory_index);

router.get("/perk-a-colas", inventoryController.inventory_perk_a_colas);
router.get("/gobblegums", inventoryController.inventory_gobblegums);
router.get("/item/:categoryId/:id", inventoryController.inventory_details);

router.get("/all", inventoryController.inventory_all);

router.get("/new-perk", inventoryController.inventory_new_perk);
router.get("/new-gum", inventoryController.inventory_new_gum);

router.get("/404", inventoryController.inventory_404);

router.post("/new-gum", inventoryController.inventory_gum_post);
router.post("/new-perk", inventoryController.inventory_perk_post);

module.exports = router;
