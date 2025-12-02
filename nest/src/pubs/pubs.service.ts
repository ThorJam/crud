import { Injectable } from '@nestjs/common';
import { CreatePubDto } from './dto/create-pub.dto';
import { UpdatePubDto } from './dto/update-pub.dto';
import { Model } from 'mongoose';
import { Pub } from './schema/schema.pub';
import { InjectModel } from '@nestjs/mongoose';


@Injectable()
export class PubsService {

  constructor(
    @InjectModel(Pub.name) private PubModel: Model<Pub>,
  ) {}

  create(createPubDto: CreatePubDto) {
    const createdPub = new this.PubModel(createPubDto);
    return createdPub.save();
  }

  findAll() {
    return this.PubModel.find().exec();
  }

  findOne(id: string) {
    return this.PubModel.findById(id).exec();
  }

  update(id: string, updatePubDto: UpdatePubDto) {
    return this.PubModel.findByIdAndUpdate(id, updatePubDto, { new: true }).exec();
  }

  remove(id: string) {
    return this.PubModel.findByIdAndDelete(id).exec();
  }
}