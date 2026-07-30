async function authRoutes(fastify, options) {
  fastify.post("/login", async (request, reply) => {
    return {
      success: true,
    };
  });
}

module.exports = authRoutes;