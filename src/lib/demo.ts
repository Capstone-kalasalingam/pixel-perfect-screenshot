import p1 from '@/assets/product-1.asset.json';
import p2 from '@/assets/product-2.asset.json';
import p3 from '@/assets/product-3.asset.json';
import p4 from '@/assets/product-4.asset.json';
import p5 from '@/assets/product-5.asset.json';
import p6 from '@/assets/product-6.asset.json';
import p7 from '@/assets/product-7.asset.json';
import p8 from '@/assets/product-8.asset.json';
import p9 from '@/assets/product-9.asset.json';
import p10 from '@/assets/product-10.asset.json';
import p11 from '@/assets/product-11.asset.json';
import p12 from '@/assets/product-12.asset.json';
import p13 from '@/assets/product-13.asset.json';
import p14 from '@/assets/product-14.asset.json';
import p15 from '@/assets/product-15.asset.json';
import p16 from '@/assets/product-16.asset.json';
import p17 from '@/assets/product-17.asset.json';
import p18 from '@/assets/product-18.asset.json';
import p19 from '@/assets/product-19.asset.json';
import p20 from '@/assets/product-20.asset.json';
export const categories = ['Tablets', 'Capsules', 'Syrups', 'Vitamins & Supplements', 'Healthcare Essentials', 'Medical Supplies'];
export type Product = { id: string; name: string; brand: string; category: string; price: number; image: string; stock: number; featured: boolean; popular: boolean; prescription: boolean; pack: string; description: string };
const names = ['Paracetamol 500mg Tablets','Vitamin C Tablets','Calcium + Vitamin D3 Tablets','Multivitamin Capsules','Vitamin B Complex','Antacid Tablets','Cough Syrup','Digestive Syrup','ORS Powder','Zinc Tablets','Pain Relief Gel','Antiseptic Solution','Hand Sanitizer','First Aid Cream','Protein Supplement','Glucose Powder','Iron Supplements','Allergy Relief Tablets','Eye Lubricant Drops','Medical Bandages'];
const cats = [0,3,3,1,3,0,2,2,4,0,4,4,4,4,3,3,1,0,4,5];
const prices = [45,180,225,320,150,85,110,140,28,95,120,75,99,65,650,130,210,90,155,60];
const images = [p1,p2,p3,p4,p5,p6,p7,p8,p9,p10,p11,p12,p13,p14,p15,p16,p17,p18,p19,p20];
export const initialProducts: Product[] = names.map((name,i)=>({id:String(i+1),name,brand:'NovaCare',category:categories[cats[i] ?? 0] ?? 'Tablets',price:prices[i] ?? 100,image:images[i]?.url ?? '',stock:40+i*3,featured:[0,1,2,3,6,8,12,19].includes(i),popular:[4,5,9,10].includes(i),prescription:i===17,pack:i===6||i===7?'100 ml bottle':i===12?'250 ml bottle':i===19?'Pack of 10':i===14?'500 g tub':'Pack of 10',description:`${name} from the fictional NovaCare collection. Sample packaging and product information for a pharmaceutical distribution website demonstration. Not a real medicine listing or medical advice.`}));
export const money=(n:number)=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(n);
export type CartItem = {productId:string; quantity:number};
export type Order = {id:string; customer:string; email:string; phone:string; address:string; date:string; status:string; items:{name:string;quantity:number;price:number}[]; total:number};
export type Customer = {name:string;email:string;phone:string;date:string};
export const statuses=['Pending','Confirmed','Processing','Shipped','Delivered','Cancelled'];
export const initialCustomers:Customer[]=[{name:'Arjun Kumar',email:'arjun@example.com',phone:'98765 00001',date:'2026-12-12'},{name:'Priya Sharma',email:'priya@example.com',phone:'98765 00002',date:'2026-12-15'},{name:'Rahul Patel',email:'rahul@example.com',phone:'98765 00003',date:'2026-12-18'}];
export const initialOrders:Order[]=[{id:'MP-1024',customer:'Arjun Kumar',email:'arjun@example.com',phone:'98765 00001',address:'Sample address, Chennai',date:'2026-12-28',status:'Processing',items:[{name:'Vitamin C Tablets',quantity:2,price:180},{name:'Paracetamol 500mg Tablets',quantity:3,price:45}],total:495},{id:'MP-1023',customer:'Priya Sharma',email:'priya@example.com',phone:'98765 00002',address:'Sample address, Chennai',date:'2026-12-27',status:'Delivered',items:[{name:'Multivitamin Capsules',quantity:2,price:320}],total:640},{id:'MP-1022',customer:'Rahul Patel',email:'rahul@example.com',phone:'98765 00003',address:'Sample address, Chennai',date:'2026-12-26',status:'Pending',items:[{name:'Hand Sanitizer',quantity:3,price:99}],total:297}];
export function canAdd(product:Product,quantity:number){return !product.prescription && Number.isInteger(quantity) && quantity>0 && quantity<=product.stock;}
export function cartTotal(cart:CartItem[],products:Product[]){return cart.reduce((sum,item)=>sum+(products.find(p=>p.id===item.productId)?.price ?? 0)*item.quantity,0);}
export function filterProducts(products:Product[],q:string,category:string,sort:string,collection:string){const list=products.filter(p=>p.name.toLowerCase().includes(q.toLowerCase())&&(!category||p.category===category)&&(!collection||(collection==='featured'?p.featured:p.popular)));return sort==='low'?list.sort((a,b)=>a.price-b.price):sort==='high'?list.sort((a,b)=>b.price-a.price):list;}
export function pageHead(title:string){const description='Medicare Pharma Distributors. Explore a fictional pharmaceutical catalogue and connected UI demonstration. No real sales or dispensing.';return {meta:[{title:`${title} | Medicare Pharma Distributors`},{name:'description',content:description},{property:'og:title',content:`${title} | Medicare Pharma Distributors`},{property:'og:description',content:description},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]};}
