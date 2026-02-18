import { Controller, Get, Param, Query } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('/saludo')
  getSaludos(){
    return "Mis saludos desde la función getSaludo()"
  }

  @Get('/tecnologias')
  funListaTecnologias(){
    return ["JAVA","TYPESCRIPT","PHP","JAVASCRIPT"]
  }

  @Get('/productos/:nombre/:edad')
  obtenerProductos(@Param() param,@Query() query):String[]{

    let nombre = param.nombre;
    //let edad = param.edad;
    let color = query.color;

    return ["TECLADO","MONITOR",nombre,color];
  }
}
