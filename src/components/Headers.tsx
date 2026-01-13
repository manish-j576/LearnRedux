import { useSelector } from "react-redux"
import type { RootState } from "../store/store"

export function Header (){
    const totalValue = useSelector((state : RootState) => state.total.value)
    return <div style={{width:"100vw" ,}}>

        <div style={{fontSize:"32px"}}>
        Total  - {totalValue}


        </div>
        <div style={{width:"90%" , height : "2px" , border:"1px" , backgroundColor:"black"}}> </div>
    </div>
}