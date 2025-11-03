import { useToggle } from "./CoustomHooks/useToggle";

export function TogglePassword(){

    const[showPassword,togglePassword]=useToggle(false);

return <div className="rounded-md border-2 border-gray-300 p-5 text-black focus:border-blue-500 focus:outline-none bg-gray-600">
    <p className=" flex justify-center text-5xl py-3 pb-3">Login Form</p>

    <div className=" flex justify-center items-center grid grid-cols-[150px_1fr] gap-4 ">
        <label className="text-lg font-semibold text-gray-900 " >Username</label>
    <input type="text" placeholder="enter Name"  className="w-full h-10 bg-gray-500 text-white text-base
    rounded-md px-5 pr-12 text-center mb-5 shadow-lg"/>

    </div>

    <div className="grid grid-cols-[150px_1fr] gap-4 items-center ">
        <label className="text-lg font-semibold text-gray-900 " >Password</label>
        <div className="relative w-full">
        <input type={showPassword?'text':'password'} placeholder="enter Password" className="w-full h-10 bg-gray-500 text-white text-base
        rounded-md px-5 pr-12 text-center mb-5 shadow-lg"/>

    <button onClick={togglePassword}
    className="absolute right-3 top-2 text-white text-base"
    >
        {showPassword?'🙈':'👀'}
        </button>
        </div>
        </div>

    <div className="flex justify-center py-3">
        <button onClick={()=>{alert('signup successful')}}
        className="cursor-pointer w-28 ml-4 p-3 bg-gray-800 hover:bg-gray-900 rounded-md text-white text-xl shadow-md hover:shadow-lg transition ">
            Login
        </button>
    </div>
</div>

}

