import { useDispatch } from "react-redux"
import {  AddToCart, RemoveFromCart } from "../store/totalValue/totalVal"

export function Items({name , price}:{
    name : string,
    price : number
}){
    const dispatch = useDispatch()
    return <div style={{width : "150px" , height : "140px" , background:"green",border:"2px solid black"}}>
        <h3>{name}</h3>
        <h3>{price}</h3>
        <button onClick={()=> dispatch(AddToCart(price))}>Add to cart</button>
        <button onClick={()=>dispatch(RemoveFromCart(price))}> Remove From cart</button>
        </div>
}