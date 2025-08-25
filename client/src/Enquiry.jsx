import React, { useEffect, useState } from "react";
import { ToastContainer, toast } from 'react-toastify';
import { Button, Label, Textarea, TextInput } from "flowbite-react";
import EnquiryList from "./enquiry/EnquiryList";
import axios from "axios";
import Swal from 'sweetalert2/dist/sweetalert2.js'

export default function Enquiry() {
  let [enquiryList,setEnquiryList]=useState([])
  let [formData,setFormdata]=useState({
    name:'',
    email:'',
    phone:'',
    message:'',
    _id:''
  });

  let saveEnquiry = (e) => {
    e.preventDefault();
    // let formData={
    //   name:e.target.name.value,
    //   email:e.target.email.value,
    //   phone:e.target.phone.value, 
    //   message:e.target.message.value
    // }
    if(formData._id){
      axios.put(`http://localhost:8002/api/website/enquiry/update/${formData._id}`, formData)
        .then((res) => {
          toast.success("Enquiry saved successfully");
          setFormdata({
            name: "",
            email: "",
            phone: "",
            message: "",
            _id:""
          });
          getAllenquiry();
        });
    }else{
      axios.post(`http://localhost:8002/api/website/enquiry/insert`, formData)
        .then((res) => {
          toast.success("Enquiry saved successfully");
          setFormdata({
            name: "",
            email: "",
            phone: "",
            message: "",
          });
          getAllenquiry();
        });
    }
  };

  let getAllenquiry=()=>{
    axios.get(`http://localhost:8002/api/website/enquiry/view`)
    .then((res)=>{
      return res.data
    })
    .then((finalData)=>{
      if(finalData.status){
        setEnquiryList(finalData.enquiryList)
      }
    })
  }

  let getValue=(e)=>{
    let inputName=e.target.name
    let inputValue=e.target.value
    let oldData={...formData}

    oldData[inputName]=inputValue
    setFormdata(oldData)
  }
  useEffect(()=>{
    getAllenquiry()
  },[])
  return (
    <div className="bg-[#cdb4db] h-screen">
      <ToastContainer/>
      <h1 className="text-[30px] text-center font-bold text-[#231942] py-6">User Enquiry</h1>

      <div className="grid grid-cols-[30%_auto] gap-10">
        <div className="bg-[#5E548E] p-4 m-7">
          <h2 className="text-[20px] font-bold text-[#ccc] text-center">Enquiry Form</h2>
          <form action="" onSubmit={saveEnquiry}>
            <div className="py-3 block">
              <Label htmlFor="name">Name</Label>
              <TextInput name="name" value={formData.name} onChange={getValue} type="text" placeholder="Enter Your Name" className="w-full" required/>
            </div>
            <div className="py-3">
              <Label htmlFor="email">Email</Label>
              <TextInput name="email" value={formData.email} onChange={getValue} type="text" placeholder="Enter Your Email Id" className="w-full" required/>
            </div>
            <div className="py-3">
              <Label htmlFor="phone">Mobile</Label>
              <TextInput name="phone" value={formData.phone} onChange={getValue} type="text" placeholder="Enter Your Mobile Number" className="w-full" required/>
            </div>
            <div className="py-3">
              <Label htmlFor="message">Your Message</Label>
              <Textarea name="message" value={formData.message} onChange={getValue} placeholder="Message..." required  rows={4} className="w-full"/>
            </div>
            <div className="py-3">
              <Button type="submit" className="bg-[#212529] p-2 w-full">
                {formData._id ? 'Update' : 'Save'}
              </Button>
            </div>
          </form>
        </div>
      <EnquiryList data={enquiryList} getAllenquiry={getAllenquiry} Swal={Swal} setFormdata={setFormdata}/>
      </div>
    </div>
  );
}
