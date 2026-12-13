export interface MenuItem {id:string;name:string;price:number;icon:string;}
export interface PreviewOrder {table:string;items:{id:string;quantity:number}[];}
export const menu:MenuItem[];
export function calculatePreview(order:PreviewOrder):{preview:boolean;table:string;currency:string;items:{id:string;name:string;quantity:number;unitPrice:number;total:number}[];total:number};
