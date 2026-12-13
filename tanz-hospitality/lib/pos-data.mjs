// Illustrative café prices in Kenyan shillings, not a live merchant menu.
export const menu = [
  {id:'coffee',name:'Kenyan brewed coffee',price:450,icon:'coffee'},
  {id:'sandwich',name:'Chicken & avocado sandwich',price:950,icon:'food'},
  {id:'juice',name:'Passion fruit juice',price:400,icon:'coffee'},
  {id:'chips',name:'Masala chips',price:350,icon:'food'},
  {id:'chai',name:'Chai ya tangawizi',price:200,icon:'coffee'},
  {id:'mandazi',name:'Mandazi pair',price:100,icon:'food'},
];
export function calculatePreview(order) {
  if (!order || !Array.isArray(order.items) || order.items.length<1 || order.items.length>100 || typeof order.table!=='string' || !/^\d{1,3}$/.test(order.table)) throw new Error('Provide a table and 1–100 items');
  const items=order.items.map(line=>{
    const item=menu.find(item=>item.id===line?.id);
    if (!item || !Number.isInteger(line.quantity) || line.quantity<1 || line.quantity>99) throw new Error('Invalid item or quantity');
    return {id:item.id,name:item.name,quantity:line.quantity,unitPrice:item.price,total:item.price*line.quantity};
  });
  return {preview:true,table:order.table,currency:'KES',items,total:items.reduce((sum,line)=>sum+line.total,0)};
}
