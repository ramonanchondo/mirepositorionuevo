import { Controller, Get, Post } from "@nestjs/common";

@Controller("producto")
export class ProductoController{

    // atributos
    productos: string[] = [];
    estado: boolean;

    //constructores
    constructor(){
       this.productos.push("MONITOR");
       this.productos.push('TECLADO');
       this.productos.push('BOCINAS');

    };

    //metodos o funciones publicos
    @Get("/")
    funListarProductos(){
        return this.productos;
    }

    @Post("/")
    funGuardarProducto(){
        
    }

    //metodos o funciones privados

    //metodos o funciones protegidos
}