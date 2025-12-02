import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

export type PubSchema = HydratedDocument<Pub>;

@Schema()

export class Pub {
  
@Prop()
title: string

@Prop()
body: string

}

export  const PubSchema = SchemaFactory.createForClass(Pub);