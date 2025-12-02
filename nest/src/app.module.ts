import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { StudentsModule } from './students/students.module';
import { UsersModule } from './users/users.module';
import { PubsModule } from './pubs/pubs.module';

@Module({
  imports: [MongooseModule.forRoot('mongodb+srv://admin:1234@cluster0.bceh9os.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0'), StudentsModule, UsersModule, PubsModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
