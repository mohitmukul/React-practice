import { useState } from "react";

export function SimpleForm() {
  const [input, setInput] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [showData, setShowData] = useState(false);
  const [submitData, setSubmitData] = useState(false);


  function handleSubmit(e) {
    e.preventDefault();
    if (!input.name || !input.password || !input.email) {
      alert("please fill all the feilds");
      return;
    }
    setShowData(true);
    setSubmitData(input);
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setInput((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  function toggledata() {
    setShowData((c) => !c);
  }

   function handleClear() {
   setInput({name:'',email:'',password:''});
    setSubmitData("");
    setShowData(false); // hide data if visible
  }


  return (
    <div className="rounded-md border-2 border-gray-300 p-5 text-black focus:border-blue-500 focus:outline-none bg-gray-600">
      <form onSubmit={handleSubmit}>
        <p className=" flex justify-center text-5xl py-3 pb-3">Login Form</p>

        <div className=" flex justify-center items-center grid grid-cols-[150px_1fr] gap-4 ">
          <label className="text-lg font-semibold text-gray-900 ">
            Username
          </label>
          <input
            name="name"
            type="text"
            placeholder="enter name"
            className="w-full h-10 bg-gray-500 text-white text-base
    rounded-md px-5 pr-12 text-center mb-5 shadow-lg"
            value={input.name}
            onChange={handleChange}
          />
        </div>
        <div className=" flex justify-center items-center grid grid-cols-[150px_1fr] gap-4 ">
          <label className="text-lg font-semibold text-gray-900 ">Email</label>
          <input
            name="email"
            type="text"
            placeholder="enter email"
            className="w-full h-10 bg-gray-500 text-white text-base
    rounded-md px-5 pr-12 text-center mb-5 shadow-lg"
            value={input.email}
            onChange={handleChange}
          />
        </div>
        <div className=" flex justify-center items-center grid grid-cols-[150px_1fr] gap-4 ">
          <label className="text-lg font-semibold text-gray-900 ">
            Password
          </label>
          <input
            name="password"
            type="text"
            placeholder="enter password"
            className="w-full h-10 bg-gray-500 text-white text-base
    rounded-md px-5 pr-12 text-center mb-5 shadow-lg"
            value={input.password}
            onChange={handleChange}
          />
        </div>
        <div className="flex justify-center space-x-4">
          <button type="submit" className="bg-gray-700 px-4 py-2
           rounded-md text-gray-300">Submit</button>
           {submitData && (
          <button
            onClick={handleClear}
            className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-md text-xl font-semibold shadow-md"
          >
            Clear
          </button>
        )}

        </div>
      </form>
      {submitData && (
        <button
          onClick={toggledata}
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-md text-lg font-medium shadow"
        >
          {showData ? "🙈hide" : "👀show"}
        </button>
      )}
      {submitData && showData && (
        <div className="mt-6 p-4 bg-gray-200 rounded-md text-lg text-gray-800 space-y-2">
          <p>
            <strong>Username:</strong> {input.name}
          </p>
          <p>
            <strong>Password:</strong> {input.password}
          </p>
        </div>
      )}
    </div>
  );
}
