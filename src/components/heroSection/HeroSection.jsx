import adsImg from '../../image/image.png';

const HeroSection = () => {
    return (
        <div className="w-full">
            <img
                className="w-full"
                style={{ height: '576px', maxWidth: '1920px' }}
                src={adsImg}
                alt="Ad"
            />
        </div>
    );
};

export default HeroSection;
