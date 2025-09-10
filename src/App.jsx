import { useState } from "react"

export default function App() {
  const [phones , setPhones] = useState(
    [
       {name: "iphone 11" , price: 500 , qty: 3},
       {name: "iphone 12" , price: 550 , qty: 2},
       {name: "iphone 13" , price: 600 , qty: 5},
       {name: "iphone 14" , price: 650 , qty: 4},

     ]
  );

  const addNewPhone = ()=> {
    let newName = prompt("Enter New phone name");
    let newPrice = +prompt("Enter New phone Price");
    let newQty = +prompt("Enter New phone Quantity");
    let newPhone = {
      name: newName,
      price: newPrice,
      qty: newQty
    };
    let copy = [...phones];
    copy.push(newPhone);
    setPhones(copy);
  };

  const deletePhone = (index) => {
    let copy = [...phones];   
    copy.splice(index, 1);     
    setPhones(copy);     
  };

  const updatePhone = (index) => {
    let oldPhone = phones[index];

    let newName = prompt("Update phone name", oldPhone.name);
    let newPrice = +prompt("Update phone price", oldPhone.price);
    let newQty = +prompt("Update phone qty", oldPhone.qty);

    let updatedPhone = {
      name: newName,
      price: newPrice,
      qty: newQty,
    };

    let copy = [...phones];
    copy[index] = updatedPhone;
    setPhones(copy);

  };

  




  return (
      <div>
        <button onClick={()=>{addNewPhone()}} className="btn btn-primary">Add New Phone</button>
        <table className="table">
          <thead>
            <tr>              
              <th>#</th>
              <th>Item Name</th>
              <th>Item Price</th>
              <th>Item Quantity</th>
              <th>Total Price</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {
              phones.map((el , index)=> {
                return (
                  <tr>
                    <td>{index + 1}</td>
                    <td>{el.name}</td>
                    <td>{el.price}</td>
                    <td>{el.qty}</td>
                    <td>{el.price * el.qty}</td>
                    <td className="flex gap-2">
                      <button onClick={()=> {updatePhone(index)}} className="btn btn-warning">Update</button>
                      <button onClick={()=> {deletePhone(index)}} className="btn btn-error">Delete</button>
                    </td>
                  </tr>
                )
              })
            }
          </tbody>
        </table>

        
      </div>

  )
}

