import {Box} from "lucide-react";
import {useRef} from "react";
import Button from "./UI/Button";
import {useOutletContext} from "react-router";
const Navbar = () => {
    const { isSignedIn,  userName,  signIn,  signOut } = useOutletContext<AuthContext>()

    const handleAuthClick= async()=> {
        if(isSignedIn) {
            try {
                await signOut();
            } catch (e) {
                console.error(`Puter sign out failed: ${e}`);
            }
            return;
        }

            try{
           await signIn();
            }catch(e){
               console.error(`Puter sign in failed: ${e}`);
            }



    };
    return (

        <header className="navbar">

                <div className="flex items-center gap-10">
                    <div className="flex items-center gap-2 font-bold text-lg">
                        <Box className="w-6 h-6 text-orange-500" />


                        <span className="name">
                            Archify
                        </span>
                    </div>

                    <ul className="flex items-center gap-6">
                       <li><a className="navbar-link" href="#">Products</a></li>
                        <li><a className="navbar-link" href="#">Pricing</a></li>
                        <li><a className="navbar-link" href="#">Community</a></li>
                        <li><a className="navbar-link" href="#">Enterprise</a></li>
                    </ul>
                </div>
                <div className="flex items-center gap-4">
                    {isSignedIn ? (
                        <>
                            <span className="greeting">
                                {userName? `Hi,${userName}`:'Signed in'}
                            </span>
                            <Button size="sm" onClick={handleAuthClick} className="btn">
                                Log Out
                            </Button>
                        </>

                    ) :(
                        <>
                        <Button onClick={handleAuthClick} size = "sm" variant= "ghost">
                            Log In
                        </Button>
                            <a href="#upload" className="bg-orange-500 text-white px-4 py-2 rounded-md hover:bg-orange-600 transition">
                                Get Started
                            </a>
                        </>
                    )}



                </div>


        </header>

    );
};
export  default Navbar;
