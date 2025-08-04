import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
} from 'typeorm';

export enum PurchasePlatform {
    APPLE = 'apple',
    GOOGLE = 'google',
}

export enum ProductType {
    CONSUMABLE = 'consumable',
    NON_CONSUMABLE = 'non-consumable',
    SUBSCRIPTION = 'subscription',
}

@Entity()
export class Purchase {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    userId: string;

    @Column()
    productId: string;

    @Column({ type: 'enum', enum: ProductType })
    productType: ProductType;

    @Column({ type: 'enum', enum: PurchasePlatform })
    platform: PurchasePlatform;

    @Column()
    purchaseToken: string;

    @Column()
    transactionId: string;

    @Column({ nullable: true })
    orderId: string;

    @Column({ default: false })
    isVerified: boolean;

    @CreateDateColumn()
    purchasedAt: Date;
}
