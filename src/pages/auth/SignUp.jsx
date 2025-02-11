import { Link } from "react-router"

const SignUp = () => {
  return (
    <main className="mx-auto flex min-h-screen w-full items-center justify-center bg-gray-900 text-white">
    <section className="flex w-[30rem] flex-col space-y-10">
        <div className="text-center text-4xl font-medium">Sign Up</div>

        <div className="w-full transform border-b-2 bg-transparent text-lg duration-300 focus-within:border-indigo-500">
            <input type="password" placeholder="First Name" className="w-full border-none bg-transparent outline-none placeholder:italic focus:outline-none"/>
        </div>

        <div className="w-full transform border-b-2 bg-transparent text-lg duration-300 focus-within:border-indigo-500">
            <input type="password" placeholder="Last Name" className="w-full border-none bg-transparent outline-none placeholder:italic focus:outline-none"/>
        </div>

        <div className="w-full transform border-b-2 bg-transparent text-lg duration-300 focus-within:border-indigo-500">
            <input type="text" placeholder="Email address" className="w-full border-none bg-transparent outline-none placeholder:italic focus:outline-none"/>
        </div>

        <div className="w-full transform border-b-2 bg-transparent text-lg duration-300 focus-within:border-indigo-500">
            <input type="password" placeholder="Password" className="w-full border-none bg-transparent outline-none placeholder:italic focus:outline-none"/>
        </div>

        <div className="w-full transform border-b-2 bg-transparent text-lg duration-300 focus-within:border-indigo-500">
            <input type="password" placeholder="confirm Password" className="w-full border-none bg-transparent outline-none placeholder:italic focus:outline-none"/>
        </div>

        <Link to="/" className="transform rounded-sm bg-indigo-600 py-2 text-center font-bold duration-300 hover:bg-indigo-400">SIGN UP</Link>


        <p className="text-center text-lg">
            you have one already ? <Link to="/login" className="font-medium text-indigo-500 underline-offset-4 hover:underline">Login</Link>
        </p>
    </section>
</main>
  )
}

export default SignUp