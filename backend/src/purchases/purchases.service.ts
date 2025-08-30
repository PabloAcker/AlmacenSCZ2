import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { Purchase } from './purchase.entity';
import { CreatePurchaseDto } from './dto/create-purchase.dto';
import { UpdatePurchaseDto } from './dto/update-purchase.dto';
import { Supplier } from 'src/supliers/supplier.entity';
import { PurchaseItem } from 'src/purchase-items/purchase-item.entity';
import { Product } from 'src/products/product.entity';
import { ProductStockMovement } from 'src/product-stock-movements/product-stock-movement.entity';

@Injectable()
export class PurchaseService {
  constructor(
    @InjectRepository(Purchase)
    private readonly purchaseRepository: Repository<Purchase>,

    @InjectRepository(Supplier)
    private readonly supplierRepository: Repository<Supplier>,

    @InjectRepository(PurchaseItem)
    private readonly purchaseItemRepository: Repository<PurchaseItem>,

    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,

    @InjectRepository(ProductStockMovement)
    private readonly psmRepository: Repository<ProductStockMovement>,
  ) {}

  async createPurchase(purchaseDto: CreatePurchaseDto) {
    const { supplier_id, user_id, total_amount } = purchaseDto as any;

    const supplier = await this.supplierRepository.findOne({
      where: { id: supplier_id },
    });
    if (!supplier) {
      throw new HttpException('Proveedor no encontrado', HttpStatus.BAD_REQUEST);
    }

    // 1) Cabecera
    const newPurchase = new Purchase();
    newPurchase.supplier = supplier;
    newPurchase.user = { id: user_id } as any;
    if (total_amount !== undefined) newPurchase.total_amount = total_amount;

    const savedPurchase = await this.purchaseRepository.save(newPurchase);

    // 2) Detalle + inventario
    const rawItems: Array<{ product_id: number; quantity: number; unit_price?: number; price?: number }> =
      (purchaseDto as any).purchaseItems || [];

    if (Array.isArray(rawItems) && rawItems.length > 0) {
      const productIds = rawItems.map((i) => i.product_id);
      const products = await this.productRepository.find({ where: { id: In(productIds) } });
      const productsMap = new Map(products.map((p) => [p.id, p]));

      const itemsToSave: PurchaseItem[] = [];

      for (const it of rawItems) {
        const product = productsMap.get(it.product_id);
        if (!product) {
          throw new HttpException(`Producto ${it.product_id} no encontrado`, HttpStatus.BAD_REQUEST);
        }

        const pi = new PurchaseItem();
        pi.purchase = savedPurchase;
        pi.product = product;
        pi.quantity = Number(it.quantity);
        pi.unit_price = Number(it.unit_price ?? it.price ?? 0);
        itemsToSave.push(pi);

        product.stock = Number(product.stock || 0) + Number(it.quantity);
      }

      await this.purchaseItemRepository.save(itemsToSave);
      await this.productRepository.save(products);

      // Movimientos de stock (sin 'reference', ya que no existe en tu entity)
      const psmToSave: ProductStockMovement[] = itemsToSave.map((pi) => {
        const mv = new ProductStockMovement();
        mv.product = pi.product;
        mv.quantity = pi.quantity;
        mv.movement_type = 'in' as any; // ajusta si usas enum
        mv.reason = `Compra #${savedPurchase.id}`;
        return mv;
      });
      await this.psmRepository.save(psmToSave);
    }

    // 3) Respuesta con relaciones
    return this.purchaseRepository.findOne({
      where: { id: savedPurchase.id },
      relations: ['supplier', 'purchaseItems', 'purchaseItems.product'],
    });
  }

  async getPurchases() {
    return this.purchaseRepository.find({
      relations: ['supplier', 'purchaseItems', 'purchaseItems.product'],
      order: { purchase_date: 'DESC', id: 'DESC' },
    });
  }

  async getPurchase(id: number) {
    const purchaseFound = await this.purchaseRepository.findOne({
      where: { id },
      relations: ['supplier', 'user', 'purchaseItems', 'purchaseItems.product'],
    });

    if (!purchaseFound) {
      throw new HttpException('Compra no encontrada', HttpStatus.NOT_FOUND);
    }

    return purchaseFound;
  }

  async deletePurchase(id: number) {
    const purchaseFound = await this.purchaseRepository.findOne({ where: { id } });
    if (!purchaseFound) {
      throw new HttpException('Compra no encontrada', HttpStatus.NOT_FOUND);
    }
    return this.purchaseRepository.delete({ id });
  }

  async updatePurchase(id: number, purchase: UpdatePurchaseDto) {
    const purchaseFound = await this.purchaseRepository.findOne({ where: { id } });
    if (!purchaseFound) {
      throw new HttpException('Compra no encontrada', HttpStatus.NOT_FOUND);
    }
    const updatePurchase = Object.assign(purchaseFound, purchase);
    return this.purchaseRepository.save(updatePurchase);
  }
}
