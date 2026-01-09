import React, { useState } from "react";
import { Col, Container, Row } from "react-bootstrap";
import loginPageImg from '../assets/login.png'
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { useNavigate } from "react-router-dom";
export default function Signup({setUser}){
  const [email,setEmail]=useState('');
  const navigate =useNavigate();
  const handlesubmit=()=>{
    localStorage.setItem('userEmail',email),
    setUser(email)
    navigate('/')
  }
  
    return(
     <div className="auth-container">
       <Container >
        <Row>
          <Col className="auth-inner-container">
          <img src={loginPageImg} width={550} height={495}/>
          </Col>
          <Col  className="auth-inner-container" >
          <Card style={{ width: '23rem', padding:25,}}>
          <Card.Body >
          <Form>
            <Form.Group className="mb-3" controlid="formBasicEmail">
              <Form.Label>Email address</Form.Label>
              <Form.Control type="email" placeholder="Enter email"
               onChange={(e)=>setEmail(e.target.value)} value={email}/>
            </Form.Group>
      
            <Form.Group className="mb-3" controlid="formBasicPassword">
              <Form.Label>Password</Form.Label>
              <Form.Control type="password" placeholder="Password" />
            </Form.Group>
            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Confirm Password</Form.Label>
              <Form.Control type="password" placeholder="Confirm Password" />
            </Form.Group>
           
            <Button variant="primary" type="submit" className="loginbutton" onClick={handlesubmit}>
              Sign up
            </Button>
           
         </Form>
         <div style={{display:"flex",justifyContent:'center',padding:25}}>
            Already have an account? please<a href="login"> login</a></div>
          </Card.Body>
          </Card>
          </Col>
        </Row>
       </Container>
     </div>
    )
}