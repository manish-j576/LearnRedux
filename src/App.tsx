import { Header } from "./components/Headers"
import { Items } from "./components/Items"
import {items}  from "./items"
 function App() {

  return (
    <div>
      <Header></Header>
      <div style={{display:"flex" ,flexWrap:"wrap", gap:"3px"}}>

      {items.map((e) => (
        <Items name={e.name} price={e.price} ></Items>
      ))}
    </div>
      </div>
  );
}

export default App
