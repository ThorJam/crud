import { IsInt, IsOptional, IsString, MaxLength, Min } from "class-validator";

export class CreatePubDto {

        @IsString()
        @MaxLength(50)
        title: string;
    
        @IsString()
        @MaxLength(50)
        body: string;

}
