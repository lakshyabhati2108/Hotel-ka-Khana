import React, { useState } from 'react'

export default function App() {

  const [FormData, SetFormdata] = useState(JSON.parse(localStorage.getItem('formdata')) || [])
  console.log(FormData)

  let formhandling = (e) => {
    e.preventDefault();
    e.target.reset();

    let name = e.target.name.value;
    let email = e.target.email.value;
    let phone = e.target.phone.value;
    let message = e.target.phone.value;

    if (!name || !email || !phone) {
      return alert("Please Fill the Fields First.🙏")
    }

    let Obj = {
      Username: name,
      Useremail: email,
      Userphone: phone,
      Message: message
    }
    
    let newArray = JSON.parse(localStorage.getItem('formdata')) || [];

    newArray.push(Obj);

    localStorage.setItem('formdata', JSON.stringify(newArray));

    SetFormdata(Obj);
  }
  return (
    <>
      <div className=' bg-linear-150 from-[#FFEBAF] to-[#4C9DB0] border--500 max-w-[700px] mx-auto my-15 rounded-2xl'>
        <h1 className='text-center py-10 text-4xl font-bold'>Contact Form</h1>
        <form className="max-w-md mx-auto" onSubmit={formhandling}>
          <div className="relative z-0 w-full mb-5 group">
            <input
              type="text"
              name="floating_name"
              id="name"
              className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer"
              placeholder=" "
              required=""
            />
            <label
              htmlFor="floating_first_name"
              className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto"
            >
              Name
            </label>
          </div>

          <div className="relative z-0 w-full mb-5 group">
            <input
              type="email"
              name="floating_email"
              id="email"
              className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer"
              placeholder=" "
              required=""
            />
            <label
              htmlFor="floating_email"
              className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto"
            >
              Email address
            </label>
          </div>

          <div className="grid md:grid-cols-2 md:gap-6">
            <div className="relative z-0 w-full mb-5 group">
              <input
                type="tel"
                name="floating_phone"
                id="phone"
                className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer"
                placeholder=" "
                required=""
                maxLength={10}
              />
              <label
                htmlFor="floating_phone"
                className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto"
              >
                Phone number
              </label>
            </div>

          </div>
          <div >
            <label
              htmlFor="message"
              className="block mb-2.5 text-sm font-medium text-heading"
            >
              Your message
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full p-3.5 shadow-xs placeholder:text-body"
              placeholder="Write your thoughts here..."
              defaultValue={""}
            />
          </div>

          <button
            type="submit"
            className="text-white text-lg bg-cyan-600 box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2 my-4 rounded-3xl focus:outline-none"
          >
            Submit
          </button>
        </form>
      </div>
    </>
  )
}
