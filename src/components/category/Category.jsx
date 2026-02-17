import { useNavigate } from "react-router";
import adidasImg from '../../image/adidas.png';
import pumaImg from '../../image/puma.png';
import nikeImg from '../../image/nike.png';
import sparxImg from '../../image/sparx.png';
import newbImg from '../../image/new.png';
import campusImg from '../../image/campus.png';
import asicsImg from '../../image/asics.png';
import reebokImg from '../../image/reebok.png';
// category 
const category = [
    {
        image: adidasImg,
        name: 'Adidas'
    },
    {
        image: pumaImg,
        name: 'Puma'
    },
    {
        image: nikeImg,
        name: 'Nike123'
    },
    {
        image: sparxImg,
        name: 'Sparx'
    },
    {
        image: newbImg,
        name: 'New Balance'
    },
    {
        image: campusImg,
        name: 'Campus'
    },
    {
        image: asicsImg,
        name: 'Asics'
    },
    {
        image:reebokImg,
        name: 'Reebok'
    }
]

const Category = () => {
    // naviaget 
    const navigate = useNavigate();
    return (
        <div>
            <div className="flex flex-col mt-5">
                {/* main 1 */}
                <div className="flex overflow-x-scroll lg:justify-center  hide-scroll-bar">
                    {/* main 2  */}
                    <div className="flex ">
                        {/* category  */}
                        {category.map((item, index) => {
                            return (
                                <div key={index} className="px-3 lg:px-10">
                                    {/* Image  */}
                                    <div onClick={() => navigate(`/category/${item.name}`)} className="w-16 h-16 lg:w-24 lg:h-24 max-w-xs rounded-full cursor-pointer mb-1">
                                        <div className="flex justify-center mb-12">
                                            <img src={item.image} alt="img" />
                                        </div>
                                    </div>


                                    {/* Name Text  */}
                                    <h1 className=' text-sm lg:text-lg text-center font-medium title-font first-letter:uppercase '>{item.name}</h1>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>

            {/* style  */}
            <style dangerouslySetInnerHTML={{ __html: "\n.hide-scroll-bar {\n  -ms-overflow-style: none;\n  scrollbar-width: none;\n}\n.hide-scroll-bar::-webkit-scrollbar {\n  display: none;\n}\n" }} />
        </div>
    );
}

export default Category;