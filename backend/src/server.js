require("dotenv").config();

const Fastify = require("fastify");

const app = Fastify({
  logger: true,
});

app.register(require("./routes/auth"));
app.register(require("./routes/school"));

const start = async () => {
  try {
    await app.listen({
      port: process.env.PORT || 3000,
      host: "0.0.0.0",
    });

    console.log(`Server running on http://localhost:${process.env.PORT || 3000}`);
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();