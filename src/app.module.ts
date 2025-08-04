import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PurchaseModule } from './purchase/purchase.module';
import { Purchase } from './entities/purchase.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'postgres',
      database: 'in-app-purchase',
      entities: [Purchase],
      synchronize: true,
    }),
    PurchaseModule,
  ],
})
export class AppModule { }
