import Alert from "./Alert";
import Pagination from "./Pagination";
import Navbar from "./Navbar";
import Student from "@/pages/student";
function Layout({ children }) {
    return (
        <>
            <div className="container-xl">
                <div className="table-responsive d-flex flex-column">
                    <div className="table-wrapper">
                        <Navbar/>
                        <div>
                            {children}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
export default Layout;