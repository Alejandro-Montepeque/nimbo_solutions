import { IsNotEmpty, IsString, MaxLength, IsOptional } from "class-validator";

export class CreateQuoteDto {
  @IsString()
  @IsNotEmpty({ message: "El nombre es obligatorio." })
  @MaxLength(120)
  nombre!: string;

  // Correo o número de WhatsApp: se acepta texto libre.
  @IsString()
  @IsNotEmpty({ message: "El contacto es obligatorio." })
  @MaxLength(160)
  contacto!: string;

  @IsString()
  @IsNotEmpty({ message: "El tipo de proyecto es obligatorio." })
  @MaxLength(80)
  tipo!: string;

  @IsOptional()
  @IsString()
  @MaxLength(4000)
  mensaje?: string;
}
