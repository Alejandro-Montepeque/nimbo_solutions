import { Body, Controller, HttpCode, Post } from "@nestjs/common";
import { CreateQuoteDto } from "./dto/create-quote.dto";
import { QuotesService } from "./quotes.service";

@Controller("quotes")
export class QuotesController {
  constructor(private readonly quotes: QuotesService) {}

  @Post()
  @HttpCode(202)
  async create(@Body() dto: CreateQuoteDto): Promise<{ ok: true }> {
    await this.quotes.handle(dto);
    return { ok: true };
  }
}
