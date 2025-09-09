import { Controller, Get, Req, Res } from '@nestjs/common';
import { DogService } from './dog.service';
import {} from "./dog.service";
import type { Request, response } from 'express';

@Controller('dog')
export class DogController {
    constructor(private readonly catService: DogService) {}
    
    @Get()
    public dogHello(): string {
        return this.catService.dogHello();
    }
    
    @Get("greet/:id")
    public dogIntroduce(@Req() request: Request, @Res() response: Response): string {
        console.log("params:" , request.params)
         return this.catService.dogIntroduce();
        }
    
}
