const db = require("../db");

async function authRoutes(fastify, options) {
  fastify.post("/login", async (request, reply) => {
    const { mobile, password } = request.body;

    if (!mobile || !password) {
      return reply.code(400).send({
        success: false,
        message: "Mobile and password are required",
      });
    }

    try {
      const result = await db.query(
        "SELECT * FROM admin WHERE mobile = $1",
        [mobile]
      );

      if (result.rows.length === 0) {
        return reply.code(401).send({
          success: false,
          message: "Invalid mobile number or password",
        });
      }

      const admin = result.rows[0];

      if (admin.password !== password) {
        return reply.code(401).send({
          success: false,
          message: "Invalid mobile number or password",
        });
      }

      return {
        success: true,
        message: "Login successful",
      };
    } catch (err) {
      console.error(err);

      return reply.code(500).send({
        success: false,
        message: "Internal server error",
      });
    }
  });
}

module.exports = authRoutes;