import { Body, Controller, Get, Post, Req, Res } from '@nestjs/common';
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
    
    @Post("greet/:id")
    public modify(@Body() body:  any, ): string {
       console.log(body)
         return this.catService.modify();
        }
    
}
