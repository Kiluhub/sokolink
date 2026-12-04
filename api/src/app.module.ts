import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { PrismaModule } from './prisma/prisma.module.js';
import { AuthModule } from './auth/auth.module.js';
import { ProduceModule } from './produce/produce.module.js';
import { OrdersModule } from './orders/orders.module.js';
import { MarketPricesModule } from './market-prices/market-prices.module.js';
import { MarketsModule } from './markets/markets.module.js';
import { CategoriesModule } from './categories/categories.module.js';
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    PrismaModule,
    AuthModule,
    ProduceModule,
    OrdersModule,
    MarketPricesModule,
    MarketsModule,
    CategoriesModule,
  ],
})
export class AppModule {}