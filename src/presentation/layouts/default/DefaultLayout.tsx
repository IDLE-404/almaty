
import Header from "../sections/default/header/Header";
import Footer from "../sections/default/footer/Footer";

const DefaultLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="min-h-screen flex flex-col bg-gray-50">
            <Header />
            <main className="flex-1">
                {children}
            </main>
            <Footer />
        </div>
    );
};

export default DefaultLayout;
