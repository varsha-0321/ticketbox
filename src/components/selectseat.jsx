import React from "react";

import { useEffect,useState } from "react";
import { Button, Row ,Col} from "react-bootstrap";
import { useLocation, useNavigate} from "react-router-dom";

export default function Selectseat() {
const location = useLocation('')
const navigate= useNavigate()
const {title} = location.state;
const [seatsmatrix, setSeatsmatrix] = useState([]);
const [selectedseats,setSelectedseats]=useState([])
const createSeats = () => {
let totalRows = 5;
let numberofSeatsInaRow = 8;
let tempSeats = [];
let row = 0;
let ch = 'A';
while(row < totalRows){
let col = 1;
let rowArr = [];
while(col <= numberofSeatsInaRow) {
rowArr.push(ch+col);
col++;
}
tempSeats.push(rowArr);
row++;
ch = String.fromCharCode(ch.charCodeAt(0) +1);
}
setSeatsmatrix(tempSeats);
}
useEffect(() => {
createSeats();
})

const handleselect=(newseat)=>{
setSelectedseats([...selectedseats,newseat])
}

return(
    <div style={{padding: 50}}>
        <div>
          <div style={{marginLeft: 100}} className='d-inline-block'>Screen this side</div>
        </div>
        <h3 className='d-inline-block'>{title}</h3>
        <div style={{marginTop:45}}>
           {seatsmatrix.map((seatsArr)=> {
           return (
           <Row style={{marginBottom:20}}>
           {seatsArr.map((seat) =>{
           let isSelected = selectedseats.indexOf(seat) > -1;
           return <Col><Button style={{backgroundColor: isSelected ? 'green' : 'grey', border: 'none'}} onClick={()=>handleselect(seat)}>{seat}</Button></Col>
           })}
           </Row>
           )
          })
          }
       </div>
       <div style={{marginTop: 45}}>
        {
         selectedseats.length > 0 ?
        <div>
         {selectedseats.map((seat) => {
          return <span style={{marginRight: 5}}>{seat}</span>
         })}
         seats selected
          <div>
            <h4>Total: Rs.{selectedseats.length * 200}</h4>
             <Button onClick={()=>navigate('/success')}>Checkout</Button>
          </div>
       </div> :
       <div>No seats selected</div>
        }
       </div>
    </div>
    )
}