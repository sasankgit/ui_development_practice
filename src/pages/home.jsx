import {useState} from 'react' 

function Home(){
    const [secretword,setSecretword] = useState("")


   function printword(){
    console.log(secretword)
    if(secretword == "pass"){
        location.href="http://localhost:5173/test"
    }
   }

   function handlething(){
    console.log("thisis pringted")
   }

    return(
        <div>
        <div className="flex justify-center items-center">
            <h1 className="bg-red-300 p-20 shadow-amber-900 shadow-2xl text-shadow-amber-400 text-shadow-2xl ">
                hello world
            </h1>
            <p className='bg-gradient-to-t  from-red-50 to-green-300 text-black p-4 shadow-red-500 shadow-xl'>
                this is a text for example
            </p>

        </div>
        <div className="flex justify-center items-center mt-10">
            <button className="bg-green-500 p-5 text-black text-2xl text-bold shadow-blue-800 shadow-xl  "
            onClick= {handlething} > 
                this is abutton
            </button>
        </div>
        <div className='flex justify-center items-center bg-gradient-to-r from-blue-500 to-purple-300'>
            <input
            type='text'
            className='p-4 bg-red-100 mt-4 text-black  '
            onChange={e => setSecretword(e.target.value)}>
            </input>
            <button className='bg-red-500 ml-20 px-6 rounded-xl shadow-green-900 shadow-xl'
            onClick={printword}>
                hello
            </button>
        </div>
        </div>

    )
}
export default Home