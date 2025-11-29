export default function Login(){
    return(
        <div className="min-h-screen flex bg-gradient-to-b from-blue-600 to-green-500 justify-center items-center">
            <div className="bg-orange-600 max-w-sm w-full p-8 rounded-lg shadow-pink-700 shadow-md">
                <h2 className="text-bold text-2xl text-center text-blue-600 shadow-green-50  text-shadow-lg mb-5 ">
                    Login page
                </h2>
                <form className="bg-red-500 flex p-5 shadow-md">
                    <label>
                        USERNAME
                    </label>
                    
                    <input 
                    type = "text"
                    className="border rounded-2xl p-1 shadow-green-500 shadow-2xl"
                    />

                </form>

            </div>
            
        </div>

    )
}