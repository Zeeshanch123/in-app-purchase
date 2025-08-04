import { Body, Controller, Get, Post } from '@nestjs/common';
import { PurchaseService } from './purchase.service';
import { VerifyPurchaseDto } from './dto/verify-purchase.dto';

@Controller('iap')
export class PurchaseController {
    constructor(private readonly purchaseService: PurchaseService) { }

    @Post('verify')
    verify(@Body() dto: VerifyPurchaseDto) {
        return this.purchaseService.verifyAndSavePurchase(dto);
    }

    @Get('all')
    all() {
        return this.purchaseService.findAll();
    }
}
