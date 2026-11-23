const pool = require("./pool");

async function getPerks() {
  const { rows } = await pool.query("SELECT * FROM perk_a_colas");
  return rows;
}
async function getGums() {
  const { rows } = await pool.query("SELECT * FROM gobblegums");
  return rows;
}

module.exports = {
  getPerks,
  getGums,
};
