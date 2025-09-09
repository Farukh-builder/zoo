import { Injectable } from '@nestjs/common';

@Injectable()
export class DogService {
    public  dogHello(): string {
        return "WOW-WOW"
    }
    public  dogIntroduce(): string {
        return "My name is Rex"
    }
}
