import { NestFactory } from "@nestjs/core";
import { ValidationPipe, Logger } from "@nestjs/common";
import { AppModule } from "./app.module";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // CORS: por defecto refleja cualquier origen. En producción conviene
  // limitarlo al dominio del frontend con CORS_ORIGIN (lista separada por comas).
  const corsOrigin = process.env.CORS_ORIGIN;
  app.enableCors({
    origin: corsOrigin ? corsOrigin.split(",").map((o) => o.trim()) : true,
    methods: ["GET", "POST"],
  });

  // /api para todo, salvo el health check.
  app.setGlobalPrefix("api", { exclude: ["_health"] });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Cloud Run inyecta PORT (por defecto 8080 aquí).
  const port = Number(process.env.PORT) || 8080;
  await app.listen(port, "0.0.0.0");
  Logger.log(`Nimbo API escuchando en el puerto ${port}`, "Bootstrap");
}

void bootstrap();
