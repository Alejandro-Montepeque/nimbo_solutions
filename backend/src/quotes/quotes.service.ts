import { Injectable, Logger } from "@nestjs/common";
import * as nodemailer from "nodemailer";
import type { CreateQuoteDto } from "./dto/create-quote.dto";

@Injectable()
export class QuotesService {
  private readonly logger = new Logger(QuotesService.name);
  private readonly transporter = this.buildTransporter();

  /**
   * Procesa una cotización entrante. Si hay SMTP configurado, la envía por
   * correo; si no, solo la registra en logs (modo desarrollo) sin fallar.
   */
  async handle(dto: CreateQuoteDto): Promise<void> {
    this.logger.log(
      `Cotización recibida — ${dto.nombre} (${dto.contacto}) · ${dto.tipo}`,
    );

    if (!this.transporter) {
      this.logger.warn(
        "SMTP no configurado: la cotización no se envió por correo (modo demo).",
      );
      return;
    }

    const to = process.env.QUOTE_TO ?? process.env.SMTP_USER;
    const from = process.env.MAIL_FROM ?? process.env.SMTP_USER ?? "no-reply@nimbo";

    try {
      await this.transporter.sendMail({
        from,
        to,
        replyTo: dto.contacto.includes("@") ? dto.contacto : undefined,
        subject: `Nueva cotización — ${dto.tipo}`,
        text: [
          `Nombre:   ${dto.nombre}`,
          `Contacto: ${dto.contacto}`,
          `Proyecto: ${dto.tipo}`,
          "",
          "Mensaje:",
          dto.mensaje ?? "(sin mensaje)",
        ].join("\n"),
      });
      this.logger.log(`Cotización enviada por correo a ${to}`);
    } catch (err) {
      // No tiramos el error al cliente: la cotización igual queda en logs.
      this.logger.error(
        `No se pudo enviar el correo de la cotización: ${
          err instanceof Error ? err.message : String(err)
        }`,
      );
    }
  }

  private buildTransporter(): nodemailer.Transporter | null {
    const host = process.env.SMTP_HOST;
    if (!host) return null;

    return nodemailer.createTransport({
      host,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: process.env.SMTP_SECURE === "true",
      auth:
        process.env.SMTP_USER && process.env.SMTP_PASS
          ? {
              user: process.env.SMTP_USER,
              pass: process.env.SMTP_PASS,
            }
          : undefined,
    });
  }
}
