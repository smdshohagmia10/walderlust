"use client";
import { authClient } from "@/lib/client";
import { Button, Card, Description, FieldError, Form, Input, Label, TextField } from "@heroui/react";
import { object } from "better-auth";
import { Check } from "lucide-react";
import { redirect } from "next/navigation";
import React from "react";

const SignUpPage = () => {

    const onSubmit=async (e)=>{
        e.preventDefault()
        const formData=new FormData(e.currentTarget)
        const user= Object.fromEntries(formData.entries())
        console.log(user)

        const { data, error } = await authClient.signUp.email({

            email:user.email,
            password:user.password,
            image:user.image,
            name:user.name
        })
        if(data){
            redirect('/')
        }
        if(error){
            //toast

            alert("fahhhhhhhhh")
        }
    }
  return (
    <div className="max-w-2xl mx-auto">
         <div className=" text-center m-5">
            <h1 className="text-2xl font-bold ">Create Account</h1>
            <p>Start your adventure with Wanderlust</p>
        </div>
      <Card className="border">
       
        <Form onSubmit={onSubmit} className="flex  flex-col gap-4">

            <TextField
            isRequired
            name="name"
            type="text"
            
          >
            <Label>Name</Label>
            <Input placeholder="Enter Your Name" />
            <FieldError />
          </TextField> 


           <TextField
            isRequired
            name="image"
            type="url"
            
          >
            <Label>Image Url</Label>
            <Input placeholder="Image url" />
            <FieldError />
          </TextField> 

          <TextField
            isRequired
            name="email"
            type="email"
            
          >
            <Label>Email</Label>
            <Input placeholder="john@example.com" />
            <FieldError />
          </TextField>
          <TextField
            isRequired
            minLength={8}
            name="password"
            type="password"
            // validate={(value) => {
            //   if (value.length < 8) {
            //     return "Password must be at least 8 characters";
            //   }
            //   if (!/[A-Z]/.test(value)) {
            //     return "Password must contain at least one uppercase letter";
            //   }
            //   if (!/[0-9]/.test(value)) {
            //     return "Password must contain at least one number";
            //   }
            //   return null;
            // }}
          >
            <Label>Password</Label>
            <Input placeholder="Enter your password" />
            <Description>Must be at least 8 characters with 1 uppercase and 1 number</Description>
            <FieldError />
          </TextField>
          <div className="flex gap-2">
            <Button type="submit" className={'rounded-none w-full'}>
              <Check />
              Create Account Now
            </Button>
          </div>
        </Form>
      </Card>
    </div>
  );
};

export default SignUpPage;
