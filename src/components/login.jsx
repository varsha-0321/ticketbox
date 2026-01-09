import React  from "react";
import { Col, Container, Row } from "react-bootstrap";
import loginPageImg from '../assets/login.png'
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { useNavigate } from "react-router-dom";
import { useState } from "react";
export default function Login({setUser}){
 const navigate=useNavigate()
 const[email,setEmail]=useState('')
 const handlelogin=()=>{
  localStorage.setItem('userEmail',email),
  setUser(email)
  navigate('/')
}
    return(
     <div className="auth-container">
       <Container >
        <Row>
          <Col className="auth-inner-container">
          <img src={loginPageImg} width={550} height={425}/>
          </Col>
          <Col  className="auth-inner-container" >
          <Card style={{ width: '23rem', padding:20,}}>
          <Card.Body>
          <Form>
            <Form.Group className="mb-3" controlId="formBasicEmail">
              <Form.Label>Email address</Form.Label>
              <Form.Control type="email" placeholder="Enter email" onChange={(e)=>setEmail(e.currentTarget.value)} />
            </Form.Group>
      
            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Password</Form.Label>
              <Form.Control type="password" placeholder="Password" />
            </Form.Group>
           
            <Button variant="primary" type="submit" className="loginbutton" onClick={()=>handlelogin()}>
              Login
            </Button>
           
         </Form>
         <div style={{display:"flex",justifyContent:'center',padding:25}}>New here? please<a href="/signup">sign up</a></div>
          </Card.Body>
          </Card>
          </Col>
        </Row>
       </Container>
     </div>
    )
}