import { Module } from "@nestjs/common";
import { ProductoController } from "./producto.controller";

@Module({
    imports: [], //importar modulos locales o de terceros
    controllers:[ProductoController], // habilitar los controladores
    providers: []  // Servicios - logica de negocios 

})

export class ProductoModule{

}


