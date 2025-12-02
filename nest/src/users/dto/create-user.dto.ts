import { IsInt, IsOptional, IsString, MaxLength, Min } from "class-validator";

export class CreateUserDto {

    @IsString()
    @MaxLength(50  )
    sex: string;

    @IsInt()
    @Min(1)
    age: number;

    @IsOptional()
    @IsString()
    country: string;



}
