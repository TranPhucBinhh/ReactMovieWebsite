const Header = () => {
    return (
        <div className="p-6 bg-black flex items-center justify-between">
            <div className="flex items-center space-x-4"></div>
            <h1 className="text-[30px] uppercase font-bold text-red-600">TPB Movie</h1>
            <nav className="flex items-center space-x-4">
                <a href="#" className="text-white">Trang Chủ</a>
                <a href="#" className="text-white">Giới Thiệu</a>
                <a href="#" className="text-white">Liên Hệ</a>
            </nav>
            <div className="flex items-center space-x-4">
                <input type="text" placeholder="Search" className="p-2 text-black" />
                <button className="p-2 text-white bg-red-500">Search</button>
            </div>
        </div>
    )
}
export default Header;