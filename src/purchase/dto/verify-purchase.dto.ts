import { IsEnum, IsNotEmpty, IsOptional } from 'class-validator';
import { PurchasePlatform, ProductType } from '../../entities/purchase.entity';

export class VerifyPurchaseDto {
    @IsNotEmpty()
    userId: string;

    @IsNotEmpty()
    productId: string;

    @IsEnum(ProductType)
    productType: ProductType;

    @IsEnum(PurchasePlatform)
    platform: PurchasePlatform;

    @IsNotEmpty()
    purchaseToken: string;

    @IsNotEmpty()
    transactionId: string;

    @IsOptional()
    orderId?: string;
}
