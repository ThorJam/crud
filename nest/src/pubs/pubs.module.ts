import { Module } from '@nestjs/common';
import { PubsService } from './pubs.service';
import { PubsController } from './pubs.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Pub, PubSchema } from './schema/schema.pub'; // 2. Importa el esquema

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Pub.name, schema: PubSchema }]) // 3. Añádelo a imports
  ],
  controllers: [PubsController],
  providers: [PubsService],
})
export class PubsModule {}