import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Purchase } from '../entities/purchase.entity';
import { VerifyPurchaseDto } from './dto/verify-purchase.dto';

@Injectable()
export class PurchaseService {
    constructor(
        @InjectRepository(Purchase)
        private readonly purchaseRepo: Repository<Purchase>,
    ) { }

    async verifyAndSavePurchase(dto: VerifyPurchaseDto): Promise<Purchase> {

        console.log('Verifying Purchase Token:', dto.purchaseToken);
        console.log('Product:', dto.productId, '| Type:', dto.productType);
        console.log('Platform:', dto.platform);

        // Simulate fake verification logic
        const isValid = dto.purchaseToken.length > 10;

        console.log('Purchase is valid:', isValid);

        const purchase = this.purchaseRepo.create({
            ...dto,
            isVerified: isValid,
        });

        return this.purchaseRepo.save(purchase);
    }

    async findAll(): Promise<Purchase[]> {
        return this.purchaseRepo.find();
    }
}
