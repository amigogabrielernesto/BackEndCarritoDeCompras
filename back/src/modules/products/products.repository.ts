/* eslint-disable @typescript-eslint/require-await */
/* eslint-disable prettier/prettier */
import { Injectable } from "@nestjs/common";

@Injectable()
export class ProductsRepository {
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


    async getProducts() {
        return this.products
    };


}