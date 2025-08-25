import React from "react";
import {Table,TableBody,TableCell,TableHead,TableHeadCell,TableRow} from "flowbite-react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";

export default function EnquiryList({data,getAllenquiry,Swal,setFormdata}) {
  let deleteRow=(delId)=>{
    Swal.fire({
      title:"Do you want to delete the data?",
      icon: "warning",
      showCancelButton:true,
      confirmButtonText:"Yes",
    }).then((result)=>{
      if(result.isConfirmed){
        axios.delete(`http://localhost:8002/api/website/enquiry/delete/${delId}`)
        .then((res)=>{
          toast.success("Deleted Successfully")
          getAllenquiry()
        })
      }
    });
  }

  let editRow=(editId)=>{
    axios.get(`http://localhost:8002/api/website/enquiry/single/${editId}`)
    .then((res)=>{
      let data=res.data
      setFormdata(data.enquiry)
    })
  }

  return (
    <div>
      <div className="bg-[#5E548E] p-4 m-7">
        <ToastContainer/>
        <h2 className="text-[20px] font-bold text-[#ccc] mb-2 ml-2">
          Enquiry List
        </h2>
        <div className="overflow-x-auto m-2">
          <Table hoverable>
            <TableHead>
              <TableRow>
                <TableHeadCell className="px-4 py-3 text-left">Sr. No.</TableHeadCell>
                <TableHeadCell className="px-4 py-3 text-left">Name</TableHeadCell>
                <TableHeadCell className="px-4 py-3 text-left">Email</TableHeadCell>
                <TableHeadCell className="px-4 py-3 text-left">Phone</TableHeadCell>
                <TableHeadCell className="px-4 py-3 text-left">Message</TableHeadCell>
                <TableHeadCell className="px-4 py-3 text-left">
                  <span className="sr-only">Edit</span>
                </TableHeadCell>
                <TableHeadCell className="px-4 py-3 text-left">
                  <span className="sr-only">Delete</span>
                </TableHeadCell>
              </TableRow>
            </TableHead>
            <TableBody className="divide-y">
              {
                data.length>=1 ?
                  data.map((item,index)=>{
                    return(
                      <TableRow key={index} className="bg-white dark:border-gray-700 dark:bg-gray-800">
                        <TableCell className="whitespace-nowrap font-medium text-gray-900 dark:text-white px-4 py-3 text-left">{index+1}</TableCell>
                        <TableCell className="px-4 py-3 text-left">{item.name}</TableCell>
                        <TableCell className="px-4 py-3 text-left">{item.email}</TableCell>
                        <TableCell className="px-4 py-3 text-left">{item.phone}</TableCell>
                        <TableCell className="px-4 py-3 text-left">{item.message}</TableCell>
                        <TableCell className="px-4 py-3 text-left">
                          <a href="#" onClick={()=>editRow(item._id)} className="font-medium text-blue-600 hover:underline dark:text-blue-500">Edit</a>
                        </TableCell>
                        <TableCell className="px-4 py-3 text-left">
                          <a href="#" onClick={()=>deleteRow(item._id)} className="font-medium text-blue-600 hover:underline dark:text-blue-500">Delete</a>
                        </TableCell>
                      </TableRow>
                    )
                  })
                  :
                  <TableRow key="no data" className="bg-white dark:border-gray-700 dark:bg-gray-800">
                    <TableCell colSpan={7} className="text-center">No Data Found</TableCell>
                  </TableRow>
              }
              
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
