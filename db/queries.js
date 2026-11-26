const pool = require("./pool");

async function getPerks() {
  const { rows } = await pool.query("SELECT * FROM perk_a_colas");
  return rows;
}

async function getGums() {
  const { rows } = await pool.query("SELECT * FROM gobblegums");
  return rows;
}

async function insertPerk(name, cost, color, quantity) {
  await pool.query(
    "INSERT INTO perk_a_colas (name, cost, color, quantity) VALUES ($1, $2, $3, $4)",
    [name, cost, color, quantity],
  );
}

async function insertGum(name, rarity, color, quantity) {
  await pool.query(
    "INSERT INTO gobblegums (name, rarity, color, quantity) VALUES ($1, $2, $3, $4)",
    [name, rarity, color, quantity],
  );
}

module.exports = {
  getPerks,
  getGums,
  insertGum,
  insertPerk,
};
