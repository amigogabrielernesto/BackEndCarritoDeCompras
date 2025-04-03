/* eslint-disable @typescript-eslint/require-await */
/* eslint-disable prettier/prettier */
import { Injectable ,  NotFoundException, BadRequestException} from "@nestjs/common";
import { Product } from "./product.interface";

@Injectable()
export class ProductsRepository {
  private nextId = 6; 

  private products = [
          {
            id: 1,
            name: "Guantes de Nitrilo",
            description: "Guantes desechables de nitrilo sin látex, resistentes y flexibles.",
            price: 12.99,
            stock: true,
            imgUrl: "https://example.com/images/guantes-nitrilo.jpg"
          },
          {
            id: 2,
            name: "Termómetro Digital",
            description: "Termómetro digital con pantalla LCD y medición rápida en segundos.",
            price: 19.50,
            stock: true,
            imgUrl: "https://example.com/images/termometro-digital.jpg"
          },
          {
            id: 3,
            name: "Mascarilla N95",
            description: "Mascarilla N95 con filtro de alta eficiencia para protección respiratoria.",
            price: 8.75,
            stock: false,
            imgUrl: "https://example.com/images/mascarilla-n95.jpg"
          },
          {
            id: 4,
            name: "Bata Desechable",
            description: "Bata quirúrgica desechable de material transpirable y resistente.",
            price: 15.20,
            stock: true,
            imgUrl: "https://example.com/images/bata-desechable.jpg"
          },
          {
            id: 5,
            name: "Oxímetro de Pulso",
            description: "Dispositivo portátil para medir la saturación de oxígeno en sangre.",
            price: 25.99,
            stock: true,
            imgUrl: "https://example.com/images/oximetro-pulso.jpg"
          }
        ]
        
        async getProducts(): Promise<Product[]> {
          return this.products
        };

        async getById(id: number): Promise<Product> {
          const producto = this.products.find(producto => producto.id === id);
          if (!producto) {
            throw new NotFoundException(`❌ Producto con ID ${id} no encontrado`);}
          return producto;
        }
        
        async createProduct(product: Omit<Product, 'id'>): Promise<number> { 
          const newProduct = { id: this.nextId, ...product };
          this.products.push(newProduct);
          this.nextId++;
          return newProduct.id;  
        }

        async putById(id: number, productData: Partial<Product>): Promise<number> {
          const indice = this.products.findIndex(product => product.id === id);
          if (indice === -1) {
            throw new NotFoundException(`❌ Producto con ID ${id} no encontrado`);
          }
          
          this.products[indice] = { ...this.products[indice], ...productData };
          return this.products[indice].id;
          }

        async deleteById(id: number): Promise<number> {
          const indice =  this.products.findIndex(product => product.id === id);
          if (indice === -1) {
            throw new NotFoundException(`❌ Producto con ID ${id} no encontrado`);
          }
      
          this.products.splice(indice, 1); 
          return this.products[indice].id;
        }
      
      }