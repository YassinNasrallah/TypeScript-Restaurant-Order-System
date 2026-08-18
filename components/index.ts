type menuType={
    name:string
    prix:number
    
}

type order={
    id:number
    order:menuType
    status:string
}


const menu:menuType[] = [
    {name:'margaritha', prix:10},
    {name:'burger', prix:50},
    {name:'tajin', prix:30}
]


let ChashInrrgister = 100
let orders:order[] = []
let nextId = 1

function addnewitem(item:menuType){
   menu.push(item)
}

function placeOrder(ordername:string){
    const userorder = menu.find(item => item.name === ordername)
    if(!userorder){
        console.error(`${ordername} does not exist in menu`)
        return
    }
    ChashInrrgister += userorder.prix 
    
    const newOrder = {id:nextId++ ,order:userorder, status:'ordered'}
    
    orders.push(newOrder)
    return newOrder
}

function CommpletOrder(orderId:number){
    const order = orders.find(order => order.id === orderId)
    if(!order){
        console.error(`${orderId} does not exist`)
        return
    } 
    order.status = "complete"
    return order
}

//add items
addnewitem({name:'chiken', prix:30})
addnewitem({name:'cola', prix:5})

//add orders
placeOrder('chiken')

CommpletOrder(1)

console.log('menu new item :', menu )
console.log('cash :', ChashInrrgister)
