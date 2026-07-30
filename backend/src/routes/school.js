const pool = require("../db");

async function schoolRoutes(fastify, options) {
  fastify.get("/schools", async (request, reply) => {
    const result = await pool.query(
      "SELECT id, school_name, address FROM school ORDER BY school_name"
    );

    return result.rows;
  });
}

module.exports = schoolRoutes;