import IconRating from "../assets/star.png"
import Img from "../assets/Quaquyt.jpg"
import Iconplay from "../assets/play.png"
const Banner = () => {
    return (
        <div className="w-full h-[700px] bg-banner bg-center bg-no-repeat bg-cover relative">
            <div className="absolute w-full h-full top-0 left-0 bg-black opacity-40" />
            <div className="w-full h-full flex items-center justify-around   space-x-[30px] p-4 relative z-20">
                <div className="flex flex-col space-y-5 items-baseline w-[50%]">
                    <p className="text-white bg-gradient-to-r from-red-600 to-red-200 text-xl py-1 px-3">MOVIE</p>
                    <div className="flex flex-col space-y-4">
                        <h2 className="text-white text-4xl font-extrabold">Khi Cuộc Đời Cho Bạn Một Quả Quýt</h2></div>
                    <div className="flex items-center space-x-3">
                        <img src={IconRating} alt="rating" className="w-8 h-8"></img>
                        <img src={IconRating} alt="rating" className="w-8 h-8"></img>
                        <img src={IconRating} alt="rating" className="w-8 h-8"></img>
                        <img src={IconRating} alt="rating" className="w-8 h-8"></img>
                        <img src={IconRating} alt="rating" className="w-8 h-8"></img>

                    </div>
                    <p className="text-white">Ở Jeju, câu chuyện về một cô nàng nhiệt huyết và chàng trai kiên cường trên đảo nảy nở thành câu chuyện trọn đời đầy thăng trầm,
                        minh chứng tình yêu vẫn trường tồn theo thời gian.</p>
                    <div className="flex items-center space-x-4">
                        <button className="p-2 text-white bg-black font-bold text-sm">Chi tiết</button>
                        <button className="p-2 text-white bg-red-500 font-bold text-sm">Xem Phim</button>
                    </div>

                </div>
                <div className="w-[50%] flex items-center justify-center">
                    <div className="w-[320px] h-[450px] relative group cursor-pointer">
                        <img src={Img}
                            alt="hinh"
                            className="w-full h-full object-cover">
                        </img>
                        <div className="w-full h-full absolute top-0 left-0 flex items-center justify-center 
                        backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out">
                            <img src={Iconplay} alt="play">
                            </img>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default Banner