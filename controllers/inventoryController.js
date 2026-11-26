const db = require("../db/queries");

function inventory_index(req, res) {
  res.render("index");
}

async function inventory_perk_a_colas(req, res) {
  const perks = await db.getPerks();
  res.render("perk-a-colas", { perks: perks });
}

async function inventory_gobblegums(req, res) {
  const gums = await db.getGums();
  res.render("gobblegums", { gums: gums });
}

function inventory_all(req, res) {
  res.render("all");
}

function inventory_details(req, res) {}

function inventory_new_perk(req, res) {
  res.render("new-perk");
}

function inventory_new_gum(req, res) {
  res.render("new-gum");
}

async function inventory_gum_post(req, res) {
  const name = req.body.nameField;
  const rarity = req.body.rarityField;
  const color = req.body.colorField;
  const quantity = req.body.quantityField;

  await db.insertGum(name, rarity, color, quantity);

  res.redirect("/gobblegums");
}

async function inventory_perk_post(req, res) {
  const name = req.body.nameField;
  const cost = req.body.costField;
  const color = req.body.colorField;
  const quantity = req.body.quantityField;

  await db.insertPerk(name, cost, color, quantity);

  res.redirect("/perk-a-colas");
}

module.exports = {
  inventory_index,
  inventory_perk_a_colas,
  inventory_gobblegums,
  inventory_all,
  inventory_details,
  inventory_new_perk,
  inventory_new_gum,
  inventory_gum_post,
  inventory_perk_post,
};
