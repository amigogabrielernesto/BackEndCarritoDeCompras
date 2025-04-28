import { InjectRepository } from '@nestjs/typeorm';
import { In, MoreThanOrEqual, Repository } from 'typeorm';
import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';

import { Order } from '../../entities/orders.entity';
import { OrderDetail } from '../../entities/orderDetails.entity';
import { Product } from '../../entities/products.entity';
import { User } from '../../entities/users.entity';
import { OrderDto } from './orders.dto';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class OrdersRepository {
  constructor(
    @InjectRepository(Order)
    private readonly ordersRepository: Repository<Order>,
    @InjectRepository(OrderDetail)
    private readonly orderDetailRepository: Repository<OrderDetail>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,
    private readonly jwtService: JwtService,
  ) {}

  async getOrder(id: string): Promise<Order> {
    const order = await this.ordersRepository.findOne({
      where: { id: id },
      relations: ['user', 'orderDetail'],
    });
    if (!order) {
      throw new NotFoundException(`❌ No Order found with ID ${id} !!`);
    }

    const orderDetail = await this.orderDetailRepository.findOne({
      where: { id: order.orderDetail.id },
      relations: ['products'],
    });
    if (!orderDetail) {
      throw new NotFoundException(`❌ No Order Details found with ID ${id} !!`);
    }
    const ordenConDetalles = { ...order, orderDetail };

    return ordenConDetalles;
  }
  //=======================================================================
  async addOrder(order: OrderDto, req): Promise<Order> {
    const { userId, products } = order;

    if (req.user.id !== userId) {
      throw new NotFoundException(
        `You can not order using the userId of another user.`,
      );
    }

    const user = await this.userRepository.findOne({ where: { id: userId } });
    if (!user) {
      console.log('usuario no encontrado');
      throw new NotFoundException(`User not found for ${order.userId}`);
    }

    const productsIds = products.map((prod) => prod.id);
    const tieneDuplicados = new Set(productsIds).size !== products.length;
    console.log('tiene duplicados', tieneDuplicados, products.length);
    if (tieneDuplicados) {
      console.log('¡Hay productos duplicados!');
      throw new BadRequestException(
        'Duplicated Products are not permitted in the order.',
      );
    }

    const prodAContar = await this.productRepository.findBy({
      id: In(productsIds),
    });

    // console.log('count', count);
    // console.log('productos:', products.length);

    if (prodAContar.length !== products.length) {
      console.log('¡The Order has productsIds that are not existing!');
      throw new BadRequestException(
        'Some Products of the order dont exist!!!!',
      );
    }

    let total = 0;
    const productos: Product[] = [];

    for (const prod of products) {
      const product = await this.productRepository.findOneBy({
        id: prod.id,
        stock: MoreThanOrEqual(1),
      });

      if (!product) {
        console.log(`Product not found: ${prod.id}`);
      } else {
        productos.push(product);
        total = total + Number(product.price);
        product.stock = product.stock - 1;
        await this.productRepository.save(product);
      }
    }

    const newOrderDetail = new OrderDetail();
    newOrderDetail.price = total;
    newOrderDetail.products = productos;
    this.orderDetailRepository.create(newOrderDetail);

    const newOrder = new Order();
    newOrder.date = new Date();
    newOrder.user = user;
    newOrder.orderDetail = newOrderDetail;

    // esto guarda Order + OrderDetails en un solo save
    const savedOrder = await this.ordersRepository.save(newOrder);
    return savedOrder;
  }
}
