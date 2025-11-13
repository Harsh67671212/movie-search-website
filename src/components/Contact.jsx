import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { resetForm, setName, setEmail, setQuery } from '../redux/contactslice';

const Contact = () => {
  const  dispatch=useDispatch();
  const { name, email, query }=useSelector((state)=>state.contact);

  return (
    <div>
     
    <div className='flex justify-center items-center flex-col'>
 <h1 className='text-white text-3xl m-4'>CONTACT US</h1> 
    <div className=' w-3xl flex flex-col'>
      <form>


        <div className='m-4'>
        <label htmlFor="" className="text-white m-2 font-bold">NAME : </label>
        <input type="text"
        value={name}
        className='border border-white text-white p-2 rounded-2xl'
        placeholder='Enter your name'
        onChange={(e)=>dispatch(setName(e.target.value))} />
       </div>

       
      <div className='m-4'>
       <label className="text-white m-2 font-bold">EMAIL : </label>
        <input type="text"
        value={email}
        className='border border-white text-white p-2 rounded-2xl'
        placeholder='Enter your email address'
        onChange={(e)=>dispatch(setEmail(e.target.value))} />
      </div>
      

      <div className='m-4 flex flex-col'>
       <label htmlFor="" className="text-white m-2 font-bold">WRITE YOUR QUERY HERE : </label>
        <textarea type="text"
        rows={10}
        value={query}
        className='border border-white text-white p-2 rounded-2xl'
        placeholder='Write your Query '
        onChange={(e)=>dispatch(setQuery(e.target.value))} />
      </div>
      

      <div className='flex justify-center items-center'>
        <button onClick={(e)=>dispatch(resetForm)} type='submit' className='text-black border border-white  bg-white font-bold rounded-2xl p-2 transition-transform duration-300 ease-in-out hover:scale-110'>SUBMIT</button>
      </div>
    


      </form>
    </div>
    </div>

   <footer className='flex justify-end flex-row mt-10'>
    <div className='text-white mt-4 m-3'>you may also contact us</div>
    <a href='https://www.instagram.com/saini_99himanshu?igsh=ZG82MGQwbW13NjY3'>
      <img src="insta.gif" alt="" className='rounded-3xl m-2' />
    </a>

     <a href='https://github.com/Himanshusaini99'>
      <img src="github.gif" alt="" className='rounded-3xl m-2' />
    </a>

     <a href='https://www.linkedin.com/in/himanshusaini99/'>
      <img src="linkedin.gif" alt="" className='rounded-3xl m-2' />
    </a>
   </footer>


    </div>
  )
}

export default Contact;
