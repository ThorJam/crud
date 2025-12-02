import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

export type UserSchema = HydratedDocument<User>;

@Schema()

export class User {
  
@Prop()
sex: string

@Prop()
age: number

@Prop()
country: string

}

export  const UserSchema = SchemaFactory.createForClass(User);