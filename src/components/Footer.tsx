export default function Footer() {
    return (
        <footer className="border-t-4 border-black bg-black text-white p-8 mt-auto">
            <div className="container mx-auto text-center">
                <h2 className="text-2xl font-black mb-4">2 MINUTES ROBOTICS</h2>
                <p className="mb-4 font-bold">Learn robotics in 2 minutes or less. Maybe.</p>
                <div className="flex justify-center gap-6 font-bold">
                    <a href="#" className="hover:text-primary transition-colors">Facebook</a>
                    <a href="#" className="hover:text-primary transition-colors">YouTube</a>
                    <a href="#" className="hover:text-primary transition-colors">Twitter</a>
                </div>
                <p className="mt-8 text-sm opacity-70">&copy; {new Date().getFullYear()} 2 Minutes Robotics. All rights reserved.</p>
            </div>
        </footer>
    );
}
