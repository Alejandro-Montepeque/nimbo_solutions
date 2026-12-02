import { Module } from "@nestjs/common";
import { HealthController } from "./health.controller";
import { QuotesModule } from "./quotes/quotes.module";

@Module({
  imports: [QuotesModule],
  controllers: [HealthController],
})
export class AppModule {}
