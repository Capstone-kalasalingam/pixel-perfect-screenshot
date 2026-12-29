import {describe,it,expect} from 'vitest';
import {initialProducts,canAdd,cartTotal,filterProducts} from '@/lib/demo';
describe('Pharmaceutical UI demonstration rules',()=>{
 it('blocks prescription-only products from unrestricted cart additions',()=>{const p=initialProducts.find(p=>p.prescription);expect(p).toBeDefined();expect(canAdd(p!,1)).toBe(false);});
 it('allows only positive integer quantities within available stock',()=>{const p=initialProducts[0]!;expect(canAdd(p,1)).toBe(true);expect(canAdd(p,0)).toBe(false);expect(canAdd(p,1.5)).toBe(false);expect(canAdd(p,p.stock+1)).toBe(false);});
 it('calculates sample cart totals from product prices and quantities',()=>{expect(cartTotal([{productId:'1',quantity:2},{productId:'2',quantity:3}],initialProducts)).toBe(630);});
 it('searches by product name and applies category filters',()=>{expect(filterProducts(initialProducts,'vitamin','Vitamins & Supplements','','').map(p=>p.id)).toEqual(['2','3','5']);});
 it('sorts sample prices from low to high',()=>{const list=filterProducts(initialProducts,'','','low','');expect(list[0]?.price).toBe(28);expect(list.at(-1)?.price).toBe(650);});
});
