type menuItem={
    name:string
    prix:Number
}


const menu:menuItem[] = [
    {name:'margaritha', prix:10},
    {name:'burger', prix:50},
    {name:'tajin', prix:30}
]


let ChashInrrgister = 100
let orders = []
let nextId = 1

function addnewitem(item:menuItem){
   menu.push(item)
}

function placeOrder(ordername:string){
    const userorder = menu.find(item => item.name === ordername)
    ChashInrrgister += userorder.prix 
    const newOrder = {id:nextId++ ,order:userorder, status:'ordered'}
    orders.push(newOrder)
    return newOrder
}

function CommpletOrder(orderId){
    const order = orders.find(order => order.id === orderId)
    order.status = "complete"
    return order
}

//add items
addnewitem({name:'chiken', prix:30})
addnewitem({name:'cola', prix:5})

//add orders
placeOrder('chiken')

CommpletOrder('1')

console.log('menu new item :'+ menu )
console.log('cash :'+ ChashInrrgister)
